(()=>{var wu="yungu.horizon";function $f(){try{let s=localStorage.getItem(wu);if(s!==null)return s==="on"}catch{}return!matchMedia("(pointer:coarse), (max-width:840px)").matches&&!(navigator.deviceMemory<6||navigator.connection?.saveData)}function Su(s,e=()=>{}){let t=document.getElementById("horizon"),n=document.getElementById("horizon-status"),i=!1;function r(o){n?n.textContent=o:t.textContent=o}async function a(o,l){if(!t.disabled){t.disabled=!0,t.setAttribute("aria-busy","true"),r("加载中");try{if(await s.enhance(o),t.setAttribute("aria-pressed",String(o)),r(n?o?"已开启":"标准":"云影远景"),e(o,l),l)try{localStorage.setItem(wu,o?"on":"off")}catch{}}catch(c){console.warn("未能加载云影远景，保留标准画面",c),r(n?"加载失败，可重试":"重试远景")}finally{t.setAttribute("aria-busy","false"),t.disabled=!1}}}return t.onclick=()=>{i=!0,a(t.getAttribute("aria-pressed")!=="true",!0)},{start(){!i&&$f()&&a(!0,!1)},click(){t.click()}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ch=0,Zc=1,lh=2;var $c=1,uh=2,Kn=3,Ln=0,Ft=1,nt=2,di=0,Hi=1,On=2,Qc=3,el=4,hh=5,wi=100,dh=101,fh=102,ph=103,mh=104,gh=200,bh=201,xh=202,vh=203,Ta=204,Ea=205,yh=206,_h=207,Mh=208,wh=209,Sh=210,Th=211,Eh=212,Ah=213,Rh=214,Za=0,zs=1,$a=2,Gi=3,Qa=4,eo=5,to=6,no=7,io=0,Ch=1,Ih=2,fi=0,Ph=1,Dh=2,Lh=3,Fh=4,Uh=5,Nh=6,Oh=7,Vc="attached",Bh="detached",tl=300,es=301,ts=302,so=303,ro=304,zr=306,Qt=1e3,Mn=1001,Rs=1002,jt=1003,ao=1004;var ns=1005;var tt=1006,Hs=1007;var Xt=1008;var bn=1009,nl=1010,il=1011,Gs=1012,oo=1013,hn=1014,dn=1015,Ti=1016,co=1017,lo=1018,Vs=1020,sl=35902,rl=35899,al=1021,ol=1022,Nt=1023,Cs=1026,Ws=1027,Ei=1028,uo=1029,is=1030,ho=1031;var fo=1033,Hr=33776,Gr=33777,Vr=33778,Wr=33779,po=35840,mo=35841,go=35842,bo=35843,xo=36196,vo=37492,yo=37496,_o=37808,Mo=37809,wo=37810,So=37811,To=37812,Eo=37813,Ao=37814,Ro=37815,Co=37816,Io=37817,Po=37818,Do=37819,Lo=37820,Fo=37821,Uo=36492,No=36494,Oo=36495,Bo=36283,ko=36284,zo=36285,Ho=36286,kh=2200,zh=2201,Hh=2202,Vi=2300,Wi=2301,Sa=2302,ki=2400,zi=2401,gr=2402,Go=2500,Gh=2501,cl=0,qr=1,qs=2,Vh=3200,Wh=3201;var Vo=0,qh=1,pi="",Ke="srgb",Yt="srgb-linear",br="linear",ut="srgb";var Bi=7680;var Wc=519,Xh=512,jh=513,Yh=514,Xr=515,Kh=516,Jh=517,Zh=518,$h=519,Aa=35044,ll=35048;var ul="300 es",Pn=2e3,xr=2001;var Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,dr=Math.PI/180,qi=180/Math.PI;function Dn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[s&255]+Zt[s>>8&255]+Zt[s>>16&255]+Zt[s>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Xe(s,e,t){return Math.max(e,Math.min(t,s))}function hl(s,e){return(s%e+e)%e}function Qf(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ep(s,e,t){return s!==e?(t-s)/(e-s):0}function fr(s,e,t){return(1-t)*s+t*e}function tp(s,e,t,n){return fr(s,e,1-Math.exp(-t*n))}function np(s,e=1){return e-Math.abs(hl(s,e*2)-e)}function ip(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function sp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function rp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function ap(s,e){return s+Math.random()*(e-s)}function op(s){return s*(.5-Math.random())}function cp(s){s!==void 0&&(Tu=s);let e=Tu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lp(s){return s*dr}function up(s){return s*qi}function hp(s){return(s&s-1)===0&&s!==0}function dp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function fp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function pp(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function In(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ct(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:dr,RAD2DEG:qi,generateUUID:Dn,clamp:Xe,euclideanModulo:hl,mapLinear:Qf,inverseLerp:ep,lerp:fr,damp:tp,pingpong:np,smoothstep:ip,smootherstep:sp,randInt:rp,randFloat:ap,randFloatSpread:op,seededRandom:cp,degToRad:lp,radToDeg:up,isPowerOfTwo:hp,ceilPowerOfTwo:dp,floorPowerOfTwo:fp,setQuaternionFromProperEuler:pp,normalize:ct,denormalize:In},re=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(u!==b||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*b,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),S=Math.atan2(w,p*v);g=Math.sin(g*S)/w,o=Math.sin(o*S)/w}let x=o*v;if(l=l*g+d*x,c=c*g+f*x,h=h*g+m*x,u=u*g+b*x,g===1-o){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new I,Eu=new It,ze=class s{constructor(e,t,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],b=i[0],g=i[3],p=i[6],v=i[1],y=i[4],x=i[7],w=i[2],S=i[5],T=i[8];return r[0]=a*b+o*v+l*w,r[3]=a*g+o*y+l*S,r[6]=a*p+o*x+l*T,r[1]=c*b+h*v+u*w,r[4]=c*g+h*y+u*S,r[7]=c*p+h*x+u*T,r[2]=d*b+f*v+m*w,r[5]=d*g+f*y+m*S,r[8]=d*p+f*x+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=u*b,e[1]=(i*c-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=d*b,e[4]=(h*t-i*l)*b,e[5]=(i*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new ze;function dl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Is(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qh(){let s=Is("canvas");return s.style.display="block",s}var Au={};function Ps(s){s in Au||(Au[s]=!0,console.warn(s))}function ed(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ru=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mp(){let s={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?br:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ps("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ps("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Yt]:{primaries:e,whitePoint:n,transfer:br,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),s}var $e=mp();function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function As(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fs,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Is("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Is("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gp=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(mc(i[a].image)):r.push(mc(i[a]))}else r=mc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function mc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bp=0,gc=new I,Ht=class s extends Gn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mn,i=Mn,r=tt,a=Xt,o=Nt,l=bn,c=s.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Dn(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qt:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Rs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qt:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Rs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=tl;Ht.DEFAULT_ANISOTROPY=1;var We=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],b=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+b)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(f+1)/2,w=(p+1)/2,S=(h+d)/4,T=(u+b)/4,E=(m+g)/4;return y>x&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=T/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=E/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=E/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-b)*(u-b)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-b)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new We(0,0,e,t),this.scissorTest=!1,this.viewport=new We(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Ht(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Et=class extends Ca{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ai=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ls=class extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pt=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),ea.subVectors(this.max,sr),ps.subVectors(e.a,sr),ms.subVectors(e.b,sr),gs.subVectors(e.c,sr),gi.subVectors(ms,ps),bi.subVectors(gs,ms),Fi.subVectors(ps,gs);let t=[0,-gi.z,gi.y,0,-bi.z,bi.y,0,-Fi.z,Fi.y,gi.z,0,-gi.x,bi.z,0,-bi.x,Fi.z,0,-Fi.x,-gi.y,gi.x,0,-bi.y,bi.x,0,-Fi.y,Fi.x,0];return!bc(t,ps,ms,gs,ea)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,ps,ms,gs,ea))?!1:(ta.crossVectors(gi,bi),t=[ta.x,ta.y,ta.z],bc(t,ps,ms,gs,ea))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new I,new I,new I,new I,new I,new I,new I,new I],An=new I,Qr=new Pt,ps=new I,ms=new I,gs=new I,gi=new I,bi=new I,Fi=new I,sr=new I,ea=new I,ta=new I,Ui=new I;function bc(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ui.fromArray(s,r);let o=i.x*Math.abs(Ui.x)+i.y*Math.abs(Ui.y)+i.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xp=new Pt,rr=new I,xc=new I,_t=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(xc)),this.expandByPoint(rr.copy(e.center).sub(xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ei=new I,vc=new I,na=new I,xi=new I,yc=new I,ia=new I,_c=new I,Xi=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vc.copy(e).add(t).multiplyScalar(.5),na.copy(t).sub(e).normalize(),xi.copy(this.origin).sub(vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(na),o=xi.dot(this.direction),l=-xi.dot(na),c=xi.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let b=1/h;u*=b,d*=b,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vc).addScaledVector(na,d),f}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,i,r){yc.subVectors(t,e),ia.subVectors(n,e),_c.crossVectors(yc,ia);let a=this.direction.dot(_c),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xi.subVectors(this.origin,e);let l=o*this.direction.dot(ia.crossVectors(xi,ia));if(l<0)return null;let c=o*this.direction.dot(yc.cross(xi));if(c<0||l+c>a)return null;let h=-o*xi.dot(_c);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class s{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,m,b,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,b,g)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,m,b,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,m=c*h,b=c*u;t[0]=d+b*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,m=c*h,b=c*u;t[0]=d-b*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,b=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+b,t[1]=l*u,t[5]=b*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,m=o*l,b=o*c;t[0]=l*h,t[4]=b-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-b*u}else if(e.order==="XZY"){let d=a*l,f=a*c,m=o*l,b=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+b,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=b*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,yp)}lookAt(e,t,n){let i=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),vi.crossVectors(n,mn),vi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),vi.crossVectors(n,mn)),vi.normalize(),sa.crossVectors(mn,vi),i[0]=vi.x,i[4]=sa.x,i[8]=mn.x,i[1]=vi.y,i[5]=sa.y,i[9]=mn.y,i[2]=vi.z,i[6]=sa.z,i[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],v=n[3],y=n[7],x=n[11],w=n[15],S=i[0],T=i[4],E=i[8],_=i[12],M=i[1],C=i[5],L=i[9],F=i[13],k=i[2],X=i[6],V=i[10],z=i[14],G=i[3],J=i[7],$=i[11],ue=i[15];return r[0]=a*S+o*M+l*k+c*G,r[4]=a*T+o*C+l*X+c*J,r[8]=a*E+o*L+l*V+c*$,r[12]=a*_+o*F+l*z+c*ue,r[1]=h*S+u*M+d*k+f*G,r[5]=h*T+u*C+d*X+f*J,r[9]=h*E+u*L+d*V+f*$,r[13]=h*_+u*F+d*z+f*ue,r[2]=m*S+b*M+g*k+p*G,r[6]=m*T+b*C+g*X+p*J,r[10]=m*E+b*L+g*V+p*$,r[14]=m*_+b*F+g*z+p*ue,r[3]=v*S+y*M+x*k+w*G,r[7]=v*T+y*C+x*X+w*J,r[11]=v*E+y*L+x*V+w*$,r[15]=v*_+y*F+x*z+w*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+b*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],v=u*g*c-b*d*c+b*l*f-o*g*f-u*l*p+o*d*p,y=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,x=h*b*c-m*u*c+m*o*f-a*b*f-h*o*p+a*u*p,w=m*u*l-h*b*l-m*o*d+a*b*d+h*o*g-a*u*g,S=t*v+n*y+i*x+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return e[0]=v*T,e[1]=(b*d*r-u*g*r-b*i*f+n*g*f+u*i*p-n*d*p)*T,e[2]=(o*g*r-b*l*r+b*i*c-n*g*c-o*i*p+n*l*p)*T,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*T,e[4]=y*T,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*T,e[6]=(m*l*r-a*g*r-m*i*c+t*g*c+a*i*p-t*l*p)*T,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*T,e[8]=x*T,e[9]=(m*u*r-h*b*r-m*n*f+t*b*f+h*n*p-t*u*p)*T,e[10]=(a*b*r-m*o*r+m*n*c-t*b*c-a*n*p+t*o*p)*T,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*T,e[12]=w*T,e[13]=(h*b*i-m*u*i+m*n*d-t*b*d-h*n*g+t*u*g)*T,e[14]=(m*o*i-a*b*i-m*n*l+t*b*l+a*n*g-t*o*g)*T,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,b=a*h,g=a*u,p=o*u,v=l*c,y=l*h,x=l*u,w=n.x,S=n.y,T=n.z;return i[0]=(1-(b+p))*w,i[1]=(f+x)*w,i[2]=(m-y)*w,i[3]=0,i[4]=(f-x)*S,i[5]=(1-(d+p))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(m+y)*T,i[9]=(g-v)*T,i[10]=(1-(d+b))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=bs.set(i[0],i[1],i[2]).length(),a=bs.set(i[4],i[5],i[6]).length(),o=bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Rn.copy(this);let c=1/r,h=1/a,u=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),m,b;if(l)m=r/(a-r),b=a*r/(a-r);else if(o===Pn)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===xr)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),m,b;if(l)m=1/(a-r),b=a/(a-r);else if(o===Pn)m=-2/(a-r),b=-(a+r)/(a-r);else if(o===xr)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new I,Rn=new oe,vp=new I(0,0,0),yp=new I(1,1,1),vi=new I,sa=new I,mn=new I,Iu=new oe,Pu=new It,on=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_p=0,Du=new I,xs=new It,ti=new oe,ra=new I,ar=new I,Mp=new I,wp=new It,Lu=new I(1,0,0),Fu=new I(0,1,0),Uu=new I(0,0,1),Nu={type:"added"},Sp={type:"removed"},vs={type:"childadded",child:null},Mc={type:"childremoved",child:null},xt=class s extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new I,t=new on,n=new It,i=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new ze}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Lu,e)}rotateY(e){return this.rotateOnAxis(Fu,e)}rotateZ(e){return this.rotateOnAxis(Uu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lu,e)}translateY(e){return this.translateOnAxis(Fu,e)}translateZ(e){return this.translateOnAxis(Uu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ra.copy(e):ra.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ar,ra,this.up):ti.lookAt(ra,ar,this.up),this.quaternion.setFromRotationMatrix(ti),i&&(ti.extractRotation(i.matrixWorld),xs.setFromRotationMatrix(ti),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nu),vs.child=e,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nu),vs.child=e,this.dispatchEvent(vs),vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,Mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,wp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};xt.DEFAULT_UP=new I(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new I,ni=new I,wc=new I,ii=new I,ys=new I,_s=new I,Ou=new I,Sc=new I,Tc=new I,Ec=new I,Ac=new We,Rc=new We,Cc=new We,Mi=class s{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Cn.subVectors(e,t),i.cross(Cn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Cn.subVectors(i,t),ni.subVectors(n,t),wc.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(ni),l=Cn.dot(wc),c=ni.dot(ni),h=ni.dot(wc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Ac,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(e,t,n,i){return Cn.subVectors(n,t),ni.subVectors(e,t),Cn.cross(ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Cn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;ys.subVectors(i,n),_s.subVectors(r,n),Sc.subVectors(e,n);let l=ys.dot(Sc),c=_s.dot(Sc);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,i);let h=ys.dot(Tc),u=_s.dot(Tc);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ys,a);Ec.subVectors(e,r);let f=ys.dot(Ec),m=_s.dot(Ec);if(m>=0&&f<=m)return t.copy(r);let b=f*c-l*m;if(b<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(_s,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Ou.subVectors(r,i),o=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Ou,o);let p=1/(g+b+d);return a=b*p,o=d*p,t.copy(n).addScaledVector(ys,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Ic(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=$e.workingColorSpace){if(e=hl(e,1),t=Xe(t,0,1),n=Xe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ic(a,r,e+1/3),this.g=Ic(a,r,e),this.b=Ic(a,r,e-1/3)}return $e.colorSpaceToWorking(this,i),this}setStyle(e,t=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=td[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return $e.workingToColorSpace($t.copy(this),e),Math.round(Xe($t.r*255,0,255))*65536+Math.round(Xe($t.g*255,0,255))*256+Math.round(Xe($t.b*255,0,255))}getHexString(e=Ke){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace($t.copy(this),t);let n=$t.r,i=$t.g,r=$t.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=Ke){$e.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,i=$t.b;return e!==Ke?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(aa);let n=fr(yi.h,aa.h,t),i=fr(yi.s,aa.s,t),r=fr(yi.l,aa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new le;le.NAMES=td;var Tp=0,sn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Hi,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ea,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Ea&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gt=class extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new I,oa=new re,Ep=0,Se=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Aa,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Aa&&(e.usage=this.usage),e}};var yr=class extends Se{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Se{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Se{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ap=0,yn=new oe,Pc=new xt,Ms=new I,gn=new Pt,or=new Pt,zt=new I,Ue=class s extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dl(e)?_r:yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(gn.min,or.min),gn.expandByPoint(zt),zt.addVectors(gn.max,or.max),gn.expandByPoint(zt)):(gn.expandByPoint(or.min),gn.expandByPoint(or.max))}gn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(e,c),zt.add(Ms)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new I,l[E]=new I;let c=new I,h=new I,u=new I,d=new re,f=new re,m=new re,b=new I,g=new I;function p(E,_,M){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),o[E].add(b),o[_].add(b),o[M].add(b),l[E].add(g),l[_].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let E=0,_=v.length;E<_;++E){let M=v[E],C=M.start,L=M.count;for(let F=C,k=C+L;F<k;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new I,x=new I,w=new I,S=new I;function T(E){w.fromBufferAttribute(i,E),S.copy(w);let _=o[E];y.copy(_),y.sub(w.multiplyScalar(w.dot(_))).normalize(),x.crossVectors(S,_);let C=x.dot(l[E])<0?-1:1;a.setXYZW(E,y.x,y.y,y.z,C)}for(let E=0,_=v.length;E<_;++E){let M=v[E],C=M.start,L=M.count;for(let F=C,k=C+L;F<k;F+=3)T(e.getX(F+0)),T(e.getX(F+1)),T(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new Se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bu=new oe,Ni=new Xi,ca=new _t,ku=new I,la=new I,ua=new I,ha=new I,Dc=new I,da=new I,zu=new I,fa=new I,Ce=class extends xt{constructor(e=new Ue,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Dc.fromBufferAttribute(u,e),a?da.addScaledVector(Dc,h):da.addScaledVector(Dc.sub(t),h))}t.add(da)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(ca.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(ca,ku)===null||Ni.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Bu.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let S=o.getX(x),T=o.getX(x+1),E=o.getX(x+2);i=pa(this,p,e,n,c,h,u,S,T,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);i=pa(this,a,e,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let g=d[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,w=y;x<w;x+=3){let S=x,T=x+1,E=x+2;i=pa(this,p,e,n,c,h,u,S,T,E),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let m=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){let v=g,y=g+1,x=g+2;i=pa(this,a,e,n,c,h,u,v,y,x),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function Rp(s,e,t,n,i,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ln,o),l===null)return null;fa.copy(o),fa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:s}}function pa(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,la),s.getVertexPosition(l,ua),s.getVertexPosition(c,ha);let h=Rp(s,e,t,n,la,ua,ha,zu);if(h){let u=new I;Mi.getBarycoord(zu,la,ua,ha,u),i&&(h.uv=Mi.getInterpolatedAttribute(i,o,l,c,u,new re)),r&&(h.uv1=Mi.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Mi.getNormal(la,ua,ha,d.normal),h.face=d,h.barycoord=u}return h}var Lt=class s extends Ue{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function m(b,g,p,v,y,x,w,S,T,E,_){let M=x/T,C=w/E,L=x/2,F=w/2,k=S/2,X=T+1,V=E+1,z=0,G=0,J=new I;for(let $=0;$<V;$++){let ue=$*C-F;for(let Te=0;Te<X;Te++){let je=Te*M-L;J[b]=je*v,J[g]=ue*y,J[p]=k,c.push(J.x,J.y,J.z),J[b]=0,J[g]=0,J[p]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(Te/T),u.push(1-$/E),z+=1}}for(let $=0;$<E;$++)for(let ue=0;ue<T;ue++){let Te=d+ue+X*$,je=d+ue+X*($+1),at=d+(ue+1)+X*($+1),Ye=d+(ue+1)+X*$;l.push(Te,je,Ye),l.push(je,at,Ye),G+=6}o.addGroup(f,G,_),f+=G,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ss(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function en(s){let e={};for(let t=0;t<s.length;t++){let n=ss(s[t]);for(let i in n)e[i]=n[i]}return e}function Cp(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function fl(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var nd={clone:ss,merge:en},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Mr=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new I,Hu=new re,Gu=new re,mt=class extends Mr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Gu),t.subVectors(Gu,Hu)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ws=-90,Ss=1,Ia=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mt(ws,Ss,e,t);i.layers=this.layers,this.add(i);let r=new mt(ws,Ss,e,t);r.layers=this.layers,this.add(r);let a=new mt(ws,Ss,e,t);a.layers=this.layers,this.add(a);let o=new mt(ws,Ss,e,t);o.layers=this.layers,this.add(o);let l=new mt(ws,Ss,e,t);l.layers=this.layers,this.add(l);let c=new mt(ws,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},wr=class extends Ht{constructor(e=[],t=es,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends Et{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new wr(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Lt(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:di});r.uniforms.tEquirect.value=t;let a=new Ce(i,r),o=t.minFilter;return t.minFilter===Xt&&(t.minFilter=tt),new Ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},lt=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),p=this._getHandJoint(c,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Fn=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Aa,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new I,Un=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Se(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Vu=new I,Wu=new We,qu=new We,Lp=new I,Xu=new oe,ma=new I,Lc=new _t,ju=new oe,Fc=new Xi,Sr=class extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new oe,this.bindMatrixInverse=new oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ma),this.boundingBox.expandByPoint(ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _t),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ma),this.boundingSphere.expandByPoint(ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(i),e.ray.intersectsSphere(Lc)!==!1&&(ju.copy(i).invert(),Fc.copy(e.ray).applyMatrix4(ju),!(this.boundingBox!==null&&Fc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new We,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Wu.fromBufferAttribute(i.attributes.skinIndex,e),qu.fromBufferAttribute(i.attributes.skinWeight,e),Vu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=qu.getComponent(r);if(a!==0){let o=Wu.getComponent(r);Xu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Lp.copy(Vu).applyMatrix4(Xu),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Us=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vt=class extends Ht{constructor(e=null,t=1,n=1,i,r,a,o,l,c=jt,h=jt,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yu=new oe,Fp=new oe,Tr=class s{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Fp;Yu.multiplyMatrices(o,t[r]),Yu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vt(t,e,e,Nt,dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Us),this.bones.push(a),this.boneInverses.push(new oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},cn=class extends Se{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ts=new oe,Ku=new oe,ga=[],Ju=new Pt,Up=new oe,cr=new Ce,lr=new _t,Mt=class extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),Ju.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _t),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),lr.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ts),Ku.multiplyMatrices(n,Ts),cr.matrixWorld=Ku,cr.raycast(e,ga);for(let a=0,o=ga.length;a<o;a++){let l=ga[a];l.instanceId=r,l.object=this,t.push(l)}ga.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vt(new Float32Array(i*this.count),i,this.count,Ei,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uc=new I,Np=new I,Op=new ze,_n=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Uc.subVectors(n,t).cross(Np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Op.getNormalMatrix(e),i=this.coplanarPoint(Uc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new _t,Bp=new re(.5,.5),ba=new I,Wn=class{constructor(e=new _n,t=new _n,n=new _n,i=new _n,r=new _n,a=new _n){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],b=r[9],g=r[10],p=r[11],v=r[12],y=r[13],x=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,p-m,w-v).normalize(),i[1].setComponents(c+a,f+h,p+m,w+v).normalize(),i[2].setComponents(c+o,f+u,p+b,w+y).normalize(),i[3].setComponents(c-o,f-u,p-b,w-y).normalize(),n)i[4].setComponents(l,d,g,x).normalize(),i[5].setComponents(c-l,f-d,p-g,w-x).normalize();else if(i[4].setComponents(c-l,f-d,p-g,w-x).normalize(),t===Pn)i[5].setComponents(c+l,f+d,p+g,w+x).normalize();else if(t===xr)i[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=Bp.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ba.x=i.normal.x>0?e.max.x:e.min.x,ba.y=i.normal.y>0?e.max.y:e.min.y,ba.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Da=new I,La=new I,Zu=new oe,ur=new Xi,xa=new _t,Nc=new I,$u=new I,ji=class extends xt{constructor(e=new Ue,t=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Da.fromBufferAttribute(t,i-1),La.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Da.distanceTo(La);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(i),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;Zu.copy(i).invert(),ur.copy(e.ray).applyMatrix4(Zu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=c){let p=h.getX(b),v=h.getX(b+1),y=va(this,e,ur,l,p,v,b);y&&t.push(y)}if(this.isLineLoop){let b=h.getX(m-1),g=h.getX(f),p=va(this,e,ur,l,b,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=c){let p=va(this,e,ur,l,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){let b=va(this,e,ur,l,m-1,f,m-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function va(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Da.fromBufferAttribute(o,i),La.fromBufferAttribute(o,r),t.distanceSqToSegment(Da,La,Nc,$u)>n)return;Nc.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Nc);if(!(c<e.near||c>e.far))return{distance:c,point:$u.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Qu=new I,eh=new I,Yi=class extends ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Qu.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qu.distanceTo(eh);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Er=class extends ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Os=class extends sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},th=new oe,qc=new Xi,ya=new _t,_a=new I,Wt=class extends xt{constructor(e=new Ue,t=new Os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(i),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;th.copy(i).invert(),qc.copy(e.ray).applyMatrix4(th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,b=f;m<b;m++){let g=c.getX(m);_a.fromBufferAttribute(u,g),nh(_a,g,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,b=f;m<b;m++)_a.fromBufferAttribute(u,m),nh(_a,m,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function nh(s,e,t,n,i,r,a){let o=qc.distanceSqToPoint(s);if(o<t){let l=new I;qc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Nn=class extends Ht{constructor(e,t,n=hn,i,r,a,o=jt,l=jt,c,h=Cs,u=1){if(h!==Cs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ar=class extends Ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Kt=class s extends Ue{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,b=[],g=n/2,p=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function v(){let x=new I,w=new I,S=0,T=(t-e)/n;for(let E=0;E<=r;E++){let _=[],M=E/r,C=M*(t-e)+e;for(let L=0;L<=i;L++){let F=L/i,k=F*l+o,X=Math.sin(k),V=Math.cos(k);w.x=C*X,w.y=-M*n+g,w.z=C*V,u.push(w.x,w.y,w.z),x.set(X,T,V).normalize(),d.push(x.x,x.y,x.z),f.push(F,1-M),_.push(m++)}b.push(_)}for(let E=0;E<i;E++)for(let _=0;_<r;_++){let M=b[_][E],C=b[_+1][E],L=b[_+1][E+1],F=b[_][E+1];(e>0||_!==0)&&(h.push(M,C,F),S+=3),(t>0||_!==r-1)&&(h.push(C,L,F),S+=3)}c.addGroup(p,S,0),p+=S}function y(x){let w=m,S=new re,T=new I,E=0,_=x===!0?e:t,M=x===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),m++;let C=m;for(let L=0;L<=i;L++){let k=L/i*l+o,X=Math.cos(k),V=Math.sin(k);T.x=_*V,T.y=g*M,T.z=_*X,u.push(T.x,T.y,T.z),d.push(0,M,0),S.x=X*.5+.5,S.y=V*.5*M+.5,f.push(S.x,S.y),m++}for(let L=0;L<i;L++){let F=w+L,k=C+L;x===!0?h.push(k,k+1,F):h.push(k+1,k,F),E+=3}c.addGroup(p,E,x===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fa=class s extends Ue{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new I,x=new I,w=new I;for(let S=0;S<t.length;S+=3)f(t[S+0],y),f(t[S+1],x),f(t[S+2],w),l(y,x,w,v)}function l(v,y,x,w){let S=w+1,T=[];for(let E=0;E<=S;E++){T[E]=[];let _=v.clone().lerp(x,E/S),M=y.clone().lerp(x,E/S),C=S-E;for(let L=0;L<=C;L++)L===0&&E===S?T[E][L]=_:T[E][L]=_.clone().lerp(M,L/C)}for(let E=0;E<S;E++)for(let _=0;_<2*(S-E)-1;_++){let M=Math.floor(_/2);_%2===0?(d(T[E][M+1]),d(T[E+1][M]),d(T[E][M])):(d(T[E][M+1]),d(T[E+1][M+1]),d(T[E+1][M]))}}function c(v){let y=new I;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(v),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let v=new I;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let x=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;a.push(x,1-w)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],x=a[v+2],w=a[v+4],S=Math.max(y,x,w),T=Math.min(y,x,w);S>.9&&T<.1&&(y<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,y){let x=v*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let v=new I,y=new I,x=new I,w=new I,S=new re,T=new re,E=new re;for(let _=0,M=0;_<r.length;_+=9,M+=6){v.set(r[_+0],r[_+1],r[_+2]),y.set(r[_+3],r[_+4],r[_+5]),x.set(r[_+6],r[_+7],r[_+8]),S.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),E.set(a[M+4],a[M+5]),w.copy(v).add(y).add(x).divideScalar(3);let C=g(w);b(S,M+0,v,C),b(T,M+2,y,C),b(E,M+4,x,C)}}function b(v,y,x,w){w<0&&v.x===1&&(a[y]=v.x-1),x.x===0&&x.z===0&&(a[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new re:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],r=[],a=[],o=new I,l=new oe;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Xe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Xe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rr=class extends wn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ua=class extends Rr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pl(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Ma=new I,Oc=new pl,Bc=new pl,kc=new pl,Si=class extends wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Ma.subVectors(i[0],i[1]).add(i[0]),c=Ma);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ma.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),b=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);b<1e-4&&(b=1),m<1e-4&&(m=b),g<1e-4&&(g=b),Oc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,b,g),Bc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,b,g),kc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,b,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Bc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),kc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Oc.calc(l),Bc.calc(l),kc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ih(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function kp(s,e){let t=1-s;return t*t*e}function zp(s,e){return 2*(1-s)*s*e}function Hp(s,e){return s*s*e}function pr(s,e,t,n){return kp(s,e)+zp(s,t)+Hp(s,n)}function Gp(s,e){let t=1-s;return t*t*t*e}function Vp(s,e){let t=1-s;return 3*t*t*s*e}function Wp(s,e){return 3*(1-s)*s*s*e}function qp(s,e){return s*s*s*e}function mr(s,e,t,n,i){return Gp(s,e)+Vp(s,t)+Wp(s,n)+qp(s,i)}var Na=class extends wn{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(e,i.x,r.x,a.x,o.x),mr(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends wn{constructor(e=new I,t=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(e,i.x,r.x,a.x,o.x),mr(e,i.y,r.y,a.y,o.y),mr(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ba=class extends wn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends wn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends wn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(pr(e,i.x,r.x,a.x),pr(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends wn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(pr(e,i.x,r.x,a.x),pr(e,i.y,r.y,a.y),pr(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(ih(o,l.x,c.x,h.x,u.x),ih(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new re().fromArray(i))}return this}},Xp=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Si,CubicBezierCurve:Na,CubicBezierCurve3:Oa,EllipseCurve:Rr,LineCurve:Ba,LineCurve3:ka,QuadraticBezierCurve:za,QuadraticBezierCurve3:Cr,SplineCurve:Ha});var Ir=class s extends Fa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},At=class s extends Ue{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){let v=p*d-a;for(let y=0;y<c;y++){let x=y*u-r;m.push(x,-v,0),b.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,x=v+c*(p+1),w=v+1+c*(p+1),S=v+1+c*p;f.push(y,x,S),f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(b,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ki=class s extends Ue{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],b=[],g=[];for(let p=0;p<=n;p++){let v=[],y=p/n,x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let S=w/t;u.x=-e*Math.cos(i+S*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(i+S*r)*Math.sin(a+y*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),b.push(d.x,d.y,d.z),g.push(S+x,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],x=h[p][v],w=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&f.push(y,x,S),(p!==n-1||l<Math.PI)&&f.push(x,w,S)}this.setIndex(f),this.setAttribute("position",new et(m,3)),this.setAttribute("normal",new et(b,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pr=class s extends Ue{constructor(e=new Cr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new re,h=new I,u=[],d=[],f=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function b(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),v(),p()}function g(y){h=e.getPointAt(y/t,h);let x=a.normals[y],w=a.binormals[y];for(let S=0;S<=i;S++){let T=S/i*Math.PI*2,E=Math.sin(T),_=-Math.cos(T);l.x=_*x.x+E*w.x,l.y=_*x.y+E*w.y,l.z=_*x.z+E*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=i;x++){let w=(i+1)*(y-1)+(x-1),S=(i+1)*y+(x-1),T=(i+1)*y+x,E=(i+1)*(y-1)+x;m.push(w,S,E),m.push(S,T,E)}}function v(){for(let y=0;y<=t;y++)for(let x=0;x<=i;x++)c.x=y/t,c.y=x/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new Xp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ji=class extends sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ln=class extends Ji{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Dr=class extends sn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new le(16777215),this.specular=new le(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vo,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bs=class extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function jp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Yp(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function sh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function id(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var oi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends oi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ki,endingEnd:ki}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case zi:r=e,o=2*t-n;break;case gr:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zi:a=e,l=2*n-t;break;case gr:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),b=m*m,g=b*m,p=-d*g+2*d*b-d*m,v=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*b+.5*m,x=f*g-f*b;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+v*a[c+w]+y*a[l+w]+x*a[u+w];return r}},Lr=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Wa=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},un=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Vi:t=this.InterpolantFactoryMethodDiscrete;break;case Wi:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vi;case this.InterpolantFactoryMethodLinear:return Wi;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&jp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let b=t[u+m];if(b!==t[d+m]||b!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=Wi;var ci=class extends un{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Vi;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends un{constructor(e,t,n,i){super(e,t,n,i)}};Fr.prototype.ValueTypeName="color";var qn=class extends un{constructor(e,t,n,i){super(e,t,n,i)}};qn.prototype.ValueTypeName="number";var qa=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)It.slerpFlat(r,0,a,c-o,a,c,l);return r}},Xn=class extends un{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};Xn.prototype.ValueTypeName="quaternion";Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends un{constructor(e,t,n){super(e,t,n)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Vi;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends un{constructor(e,t,n,i){super(e,t,n,i)}};jn.prototype.ValueTypeName="vector";var Zi=class{constructor(e="",t=-1,n=[],i=Go){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Jp(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(un.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Yp(l);l=sh(l,1,h),c=sh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,m,b){if(f.length!==0){let g=[],p=[];id(f,g,p,m),g.length!==0&&b.push(new u(d,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let b=0;b<d[m].morphTargets.length;b++)f[d[m].morphTargets[b]]=-1;for(let b in f){let g=[],p=[];for(let v=0;v!==d[m].morphTargets.length;++v){let y=d[m];g.push(y.time),p.push(y.morphTarget===b?1:0)}i.push(new qn(".morphTargetInfluence["+b+"]",g,p))}l=f.length*a}else{let f=".bones["+t[u].name+"]";n(jn,f+".position",d,"pos",i),n(Xn,f+".quaternion",d,"rot",i),n(jn,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Kp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qn;case"vector":case"vector2":case"vector3":case"vector4":return jn;case"color":return Fr;case"quaternion":return Xn;case"bool":case"boolean":return ci;case"string":return li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Kp(s.type);if(s.times===void 0){let t=[],n=[];id(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Hn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Xa=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sd=new Xa,Yn=class{constructor(e){this.manager=e!==void 0?e:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var si={},Xc=class extends Error{constructor(e,t){super(e),this.response=t}},ks=class extends Yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(si[e]!==void 0){si[e].push({onLoad:t,onProgress:n,onError:i});return}si[e]=[],si[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=si[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,b=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{b+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let S=0,T=h.length;S<T;S++){let E=h[S];E.onProgress&&E.onProgress(w)}p.enqueue(x),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Xc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Hn.add(`file:${e}`,c);let h=si[e];delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=si[e];if(h===void 0)throw this.manager.itemError(e),c;delete si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Es=new WeakMap,ja=class extends Yn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Es.get(a);u===void 0&&(u=[],Es.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Is("img");function l(){h(),t&&t(this);let u=Es.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Es.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Hn.remove(`image:${e}`);let d=Es.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(u)}Es.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var qt=class extends Yn{constructor(e){super(e)}load(e,t,n,i){let r=new Ht,a=new ja(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},$i=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qi=class extends $i{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},zc=new oe,rh=new I,ah=new I,Ur=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jc=class extends Ur{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=qi*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Nr=class extends $i{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},oh=new oe,hr=new I,Hc=new I,Yc=class extends Ur{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(e.matrixWorld),n.position.copy(hr),Hc.copy(n.position),Hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hc),n.updateMatrixWorld(),i.makeTranslation(-hr.x,-hr.y,-hr.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh,n.coordinateSystem,n.reversedDepth)}},Or=class extends $i{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rn=class extends Mr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends Ur{constructor(){super(new rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ui=class extends $i{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Gc=new WeakMap,Br=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hn.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{if(Gc.has(a)===!0)i&&i(Gc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Gc.set(l,c),Hn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ya=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ka=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){It.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let a=this._workIndex*r;It.multiplyQuaternionsFlat(e,a,e,t,e,n),It.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){let a=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},ml="\\[\\]\\.:\\/",Zp=new RegExp("["+ml+"]","g"),gl="[^"+ml+"]",$p="[^"+ml.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",gl),em=/(WCOD+)?/.source.replace("WCOD",$p),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gl),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gl),im=new RegExp("^"+Qp+em+tm+nm+"$"),sm=["material","materials","bones","map"],Jc=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(e){let t=im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Jc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ja=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:ki,endingEnd:ki};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=zh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Gh:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Go:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,a=n===Hh;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===kh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=zi,i.endingEnd=zi):(e?i.endingStart=this.zeroSlopeAtStart?zi:ki:i.endingStart=gr,t?i.endingEnd=this.zeroSlopeAtEnd?zi:ki:i.endingEnd=gr)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},rm=new Float32Array(1),kr=class extends Gn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],f=d.name,m=h[f];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}let b=t&&t._propertyBindings[u].binding.parsedPath;m=new Ka(pt.create(n,f,b),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Lr(new Float32Array(2),new Float32Array(2),1,rm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,a=typeof e=="string"?Zi.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Go),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Ja(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Zi.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};function bl(s,e,t,n){let i=am(n);switch(t){case al:return s*e;case Ei:return s*e/i.components*i.byteLength;case uo:return s*e/i.components*i.byteLength;case is:return s*e*2/i.components*i.byteLength;case ho:return s*e*2/i.components*i.byteLength;case ol:return s*e*3/i.components*i.byteLength;case Nt:return s*e*4/i.components*i.byteLength;case fo:return s*e*4/i.components*i.byteLength;case Hr:case Gr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Vr:case Wr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case mo:case bo:return Math.max(s,16)*Math.max(e,8)/4;case po:case go:return Math.max(s,8)*Math.max(e,8)/2;case xo:case vo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Uo:case No:case Oo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Bo:case ko:return Math.ceil(s/4)*Math.ceil(e/4)*8;case zo:case Ho:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function am(s){switch(s){case bn:case nl:return{byteLength:1,components:1};case Gs:case il:case Ti:return{byteLength:2,components:1};case co:case lo:return{byteLength:2,components:4};case hn:case oo:case dn:return{byteLength:4,components:1};case sl:case rl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rd(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function cm(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],b=u[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++d,u[d]=b)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let b=u[f];s.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_m=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Lm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,o0=`struct PhysicalMaterial {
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
}`,c0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,J0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p1=`#include <common>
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
}`,m1=`#if DEPTH_PACKING == 3200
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
}`,g1=`#define DISTANCE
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
}`,b1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,w1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,E1=`#define MATCAP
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
}`,A1=`#define MATCAP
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
}`,R1=`#define NORMAL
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
}`,C1=`#define NORMAL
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
}`,I1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,F1=`#define TOON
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
}`,U1=`#define TOON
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
}`,N1=`uniform float size;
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
}`,O1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,k1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,H1=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:lm,alphahash_pars_fragment:um,alphamap_fragment:hm,alphamap_pars_fragment:dm,alphatest_fragment:fm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:bm,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:ym,bsdfs:_m,iridescence_fragment:Mm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Sm,clipping_planes_pars_fragment:Tm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Im,color_vertex:Pm,common:Dm,cube_uv_reflection_fragment:Lm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Um,displacementmap_vertex:Nm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:km,colorspace_pars_fragment:zm,envmap_fragment:Hm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Vm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:t0,envmap_vertex:qm,fog_vertex:Xm,fog_pars_vertex:jm,fog_fragment:Ym,fog_pars_fragment:Km,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Zm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Qm,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:c0,lights_fragment_maps:l0,lights_fragment_end:u0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:b0,map_particle_pars_fragment:x0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:y0,morphinstance_vertex:_0,morphcolor_vertex:M0,morphnormal_vertex:w0,morphtarget_pars_vertex:S0,morphtarget_vertex:T0,normal_fragment_begin:E0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:I0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:U0,opaque_fragment:N0,packing:O0,premultiplied_alpha_fragment:B0,project_vertex:k0,dithering_fragment:z0,dithering_pars_fragment:H0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:q0,shadowmap_vertex:X0,shadowmask_pars_fragment:j0,skinbase_vertex:Y0,skinning_pars_vertex:K0,skinning_vertex:J0,skinnormal_vertex:Z0,specularmap_fragment:$0,specularmap_pars_fragment:Q0,tonemapping_fragment:e1,tonemapping_pars_fragment:t1,transmission_fragment:n1,transmission_pars_fragment:i1,uv_pars_fragment:s1,uv_pars_vertex:r1,uv_vertex:a1,worldpos_vertex:o1,background_vert:c1,background_frag:l1,backgroundCube_vert:u1,backgroundCube_frag:h1,cube_vert:d1,cube_frag:f1,depth_vert:p1,depth_frag:m1,distanceRGBA_vert:g1,distanceRGBA_frag:b1,equirect_vert:x1,equirect_frag:v1,linedashed_vert:y1,linedashed_frag:_1,meshbasic_vert:M1,meshbasic_frag:w1,meshlambert_vert:S1,meshlambert_frag:T1,meshmatcap_vert:E1,meshmatcap_frag:A1,meshnormal_vert:R1,meshnormal_frag:C1,meshphong_vert:I1,meshphong_frag:P1,meshphysical_vert:D1,meshphysical_frag:L1,meshtoon_vert:F1,meshtoon_frag:U1,points_vert:N1,points_frag:O1,shadow_vert:B1,shadow_frag:k1,sprite_vert:z1,sprite_frag:H1},he={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Jn={basic:{uniforms:en([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:en([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new le(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:en([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:en([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:en([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new le(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:en([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:en([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:en([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:en([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:en([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:en([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:en([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:en([he.lights,he.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Jn.physical={uniforms:en([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Wo={r:0,b:0,g:0},rs=new on,G1=new oe;function V1(s,e,t,n,i,r,a){let o=new le(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function b(y){let x=!1,w=m(y);w===null?p(o,l):w&&w.isColor&&(p(w,1),x=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){let w=m(x);w&&(w.isCubeTexture||w.mapping===zr)?(h===void 0&&(h=new Ce(new Lt(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:ss(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),rs.copy(x.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(rs)),h.material.toneMapped=$e.getTransfer(w.colorSpace)!==ut,(u!==w||d!==w.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ce(new At(2,2),new be({name:"BackgroundMaterial",uniforms:ss(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=$e.getTransfer(w.colorSpace)!==ut,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Wo,fl(s)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,x,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:b,addToRenderList:g,dispose:v}}function W1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(M,C,L,F,k){let X=!1,V=u(F,L,C);r!==V&&(r=V,c(r.object)),X=f(M,F,L,k),X&&m(M,F,L,k),k!==null&&e.update(k,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,x(M,C,L,F),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,L){let F=L.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let X=k[C.id];X===void 0&&(X={},k[C.id]=X);let V=X[F];return V===void 0&&(V=d(l()),X[F]=V),V}function d(M){let C=[],L=[],F=[];for(let k=0;k<t;k++)C[k]=0,L[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,C,L,F){let k=r.attributes,X=C.attributes,V=0,z=L.getAttributes();for(let G in z)if(z[G].location>=0){let $=k[G],ue=X[G];if(ue===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),$===void 0||$.attribute!==ue||ue&&$.data!==ue.data)return!0;V++}return r.attributesNum!==V||r.index!==F}function m(M,C,L,F){let k={},X=C.attributes,V=0,z=L.getAttributes();for(let G in z)if(z[G].location>=0){let $=X[G];$===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let ue={};ue.attribute=$,$&&$.data&&(ue.data=$.data),k[G]=ue,V++}r.attributes=k,r.attributesNum=V,r.index=F}function b(){let M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let L=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;L[M]=1,F[M]===0&&(s.enableVertexAttribArray(M),F[M]=1),k[M]!==C&&(s.vertexAttribDivisor(M,C),k[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let L=0,F=C.length;L<F;L++)C[L]!==M[L]&&(s.disableVertexAttribArray(L),C[L]=0)}function y(M,C,L,F,k,X,V){V===!0?s.vertexAttribIPointer(M,C,L,k,X):s.vertexAttribPointer(M,C,L,F,k,X)}function x(M,C,L,F){b();let k=F.attributes,X=L.getAttributes(),V=C.defaultAttributeValues;for(let z in X){let G=X[z];if(G.location>=0){let J=k[z];if(J===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let $=J.normalized,ue=J.itemSize,Te=e.get(J);if(Te===void 0)continue;let je=Te.buffer,at=Te.type,Ye=Te.bytesPerElement,N=at===s.INT||at===s.UNSIGNED_INT||J.gpuType===oo;if(J.isInterleavedBufferAttribute){let j=J.data,se=j.stride,ve=J.offset;if(j.isInstancedInterleavedBuffer){for(let me=0;me<G.locationSize;me++)p(G.location+me,j.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<G.locationSize;me++)g(G.location+me);s.bindBuffer(s.ARRAY_BUFFER,je);for(let me=0;me<G.locationSize;me++)y(G.location+me,ue/G.locationSize,at,$,se*Ye,(ve+ue/G.locationSize*me)*Ye,N)}else{if(J.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)p(G.location+j,J.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let j=0;j<G.locationSize;j++)g(G.location+j);s.bindBuffer(s.ARRAY_BUFFER,je);for(let j=0;j<G.locationSize;j++)y(G.location+j,ue/G.locationSize,at,$,ue*Ye,ue/G.locationSize*j*Ye,N)}}else if(V!==void 0){let $=V[z];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(G.location,$);break;case 3:s.vertexAttrib3fv(G.location,$);break;case 4:s.vertexAttrib4fv(G.location,$);break;default:s.vertexAttrib1fv(G.location,$)}}}}v()}function w(){E();for(let M in n){let C=n[M];for(let L in C){let F=C[L];for(let k in F)h(F[k].object),delete F[k];delete C[L]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let L in C){let F=C[L];for(let k in F)h(F[k].object),delete F[k];delete C[L]}delete n[M.id]}function T(M){for(let C in n){let L=n[C];if(L[M.id]===void 0)continue;let F=L[M.id];for(let k in F)h(F[k].object),delete F[k];delete L[M.id]}}function E(){_(),a=!0,r!==i&&(r=i,c(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:E,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function q1(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let b=0;b<u;b++)m+=h[b]*d[b];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function X1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==Nt&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let E=T===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==bn&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==dn&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function j1(s){let e=this,t=null,n=0,i=!1,r=!1,a=new _n,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,b=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,x=p.clippingState||null;l.value=x,x=h(m,d,y,f);for(let w=0;w!==y;++w)x[w]=t[w];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){let b=u!==null?u.length:0,g=null;if(b!==0){if(g=l.value,m!==!0||g===null){let p=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=f;y!==b;++y,x+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function Y1(s){let e=new WeakMap;function t(a,o){return o===so?a.mapping=es:o===ro&&(a.mapping=ts),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===so||o===ro)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pa(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var js=4,rd=[.125,.215,.35,.446,.526,.582],cs=20,xl=new rn,ad=new le,vl=null,yl=0,_l=0,Ml=!1,os=(1+Math.sqrt(5))/2,Xs=1/os,od=[new I(-os,Xs,0),new I(os,Xs,0),new I(-Xs,0,os),new I(Xs,0,os),new I(0,os,-Xs),new I(0,os,Xs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],K1=new I,jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=K1}=r;vl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vl,yl,_l),this._renderer.xr.enabled=Ml,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),Ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tt,minFilter:tt,generateMipmaps:!1,type:Ti,format:Nt,colorSpace:Yt,depthBuffer:!1},i=cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(r)),this._blurMaterial=Z1(r,e,t)}return i}_compileMaterial(e){let t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,xl)}_sceneToCubeUV(e,t,n,i,r){let l=new mt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ad),u.toneMapping=fi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let b=new Gt({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new Ce(new Lt,b),p=!1,v=e.background;v?v.isColor&&(b.color.copy(v),e.background=null,p=!0):(b.color.copy(ad),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):x===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;qo(i,x*w,y>2?w:0,w,w),u.setRenderTarget(i),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===es||e.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ud()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;qo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,xl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=od[(i-r-1)%od.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):cs;g>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cs}`);let p=[],v=0;for(let T=0;T<cs;++T){let E=T/b,_=Math.exp(-E*E/2);p.push(_),T===0?v+=_:T<g&&(v+=2*_)}for(let T=0;T<p.length;T++)p[T]=p[T]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let x=this._sizeLods[i],w=3*x*(i>y-js?i-y+js:0),S=4*(this._cubeSize-x);qo(t,w,S,3*x,2*x),l.setRenderTarget(t),l.render(u,xl)}};function J1(s){let e=[],t=[],n=[],i=s,r=s-js+1+rd.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let l=1/o;a>s-js?l=rd[a-s+js-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,b=3,g=2,p=1,v=new Float32Array(b*m*f),y=new Float32Array(g*m*f),x=new Float32Array(p*m*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,E=S>2?0:-1,_=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];v.set(_,b*m*S),y.set(d,g*m*S);let M=[S,S,S,S,S,S];x.set(M,p*m*S)}let w=new Ue;w.setAttribute("position",new Se(v,b)),w.setAttribute("uv",new Se(y,g)),w.setAttribute("faceIndex",new Se(x,p)),e.push(w),i>js&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function cd(s,e,t){let n=new Et(s,e,t);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Z1(s,e,t){let n=new Float32Array(cs),i=new I(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ld(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dl(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ud(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Dl(){return`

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
	`}function $1(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===so||l===ro,h=l===es||l===ts;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new jo(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new jo(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Q1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ps("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function e2(s,e,t,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,m=u.attributes.position,b=0;if(f!==null){let v=f.array;b=f.version;for(let y=0,x=v.length;y<x;y+=3){let w=v[y+0],S=v[y+1],T=v[y+2];d.push(w,S,S,T,T,w)}}else if(m!==void 0){let v=m.array;b=m.version;for(let y=0,x=v.length/3-1;y<x;y+=3){let w=y+0,S=y+1,T=y+2;d.push(w,S,S,T,T,w)}}else return;let g=new(dl(d)?_r:yr)(d,1);g.version=b;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function t2(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,b){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,b,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*b[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n2(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function i2(s,e,t){let n=new WeakMap,i=new We;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let _=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),b===!0&&(y=3);let x=o.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*w*4*u),T=new ai(S,x,w,u);T.type=dn,T.needsUpdate=!0;let E=y*4;for(let M=0;M<u;M++){let C=g[M],L=p[M],F=v[M],k=x*w*4*M;for(let X=0;X<C.count;X++){let V=X*E;f===!0&&(i.fromBufferAttribute(C,X),S[k+V+0]=i.x,S[k+V+1]=i.y,S[k+V+2]=i.z,S[k+V+3]=0),m===!0&&(i.fromBufferAttribute(L,X),S[k+V+4]=i.x,S[k+V+5]=i.y,S[k+V+6]=i.z,S[k+V+7]=0),b===!0&&(i.fromBufferAttribute(F,X),S[k+V+8]=i.x,S[k+V+9]=i.y,S[k+V+10]=i.z,S[k+V+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:T,size:new re(x,w)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function s2(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Cd=new Ht,hd=new Nn(1,1),Id=new ai,Pd=new Ls,Dd=new wr,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Ks(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=dd[i];if(r===void 0&&(r=new Float32Array(i),dd[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ot(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Bt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ko(s,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function r2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2fv(this.addr,e),Bt(t,e)}}function o2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;s.uniform3fv(this.addr,e),Bt(t,e)}}function c2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4fv(this.addr,e),Bt(t,e)}}function l2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;gd.set(n),s.uniformMatrix2fv(this.addr,!1,gd),Bt(t,n)}}function u2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;md.set(n),s.uniformMatrix3fv(this.addr,!1,md),Bt(t,n)}}function h2(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ot(t,n))return;pd.set(n),s.uniformMatrix4fv(this.addr,!1,pd),Bt(t,n)}}function d2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function f2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2iv(this.addr,e),Bt(t,e)}}function p2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3iv(this.addr,e),Bt(t,e)}}function m2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4iv(this.addr,e),Bt(t,e)}}function g2(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function b2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;s.uniform2uiv(this.addr,e),Bt(t,e)}}function x2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;s.uniform3uiv(this.addr,e),Bt(t,e)}}function v2(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;s.uniform4uiv(this.addr,e),Bt(t,e)}}function y2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hd.compareFunction=Xr,r=hd):r=Cd,t.setTexture2D(e||r,i)}function _2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Pd,i)}function M2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Dd,i)}function w2(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Id,i)}function S2(s){switch(s){case 5126:return r2;case 35664:return a2;case 35665:return o2;case 35666:return c2;case 35674:return l2;case 35675:return u2;case 35676:return h2;case 5124:case 35670:return d2;case 35667:case 35671:return f2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return b2;case 36295:return x2;case 36296:return v2;case 35678:case 36198:case 36298:case 36306:case 35682:return y2;case 35679:case 36299:case 36307:return _2;case 35680:case 36300:case 36308:case 36293:return M2;case 36289:case 36303:case 36311:case 36292:return w2}}function T2(s,e){s.uniform1fv(this.addr,e)}function E2(s,e){let t=Ks(e,this.size,2);s.uniform2fv(this.addr,t)}function A2(s,e){let t=Ks(e,this.size,3);s.uniform3fv(this.addr,t)}function R2(s,e){let t=Ks(e,this.size,4);s.uniform4fv(this.addr,t)}function C2(s,e){let t=Ks(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I2(s,e){let t=Ks(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function P2(s,e){let t=Ks(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function D2(s,e){s.uniform1iv(this.addr,e)}function L2(s,e){s.uniform2iv(this.addr,e)}function F2(s,e){s.uniform3iv(this.addr,e)}function U2(s,e){s.uniform4iv(this.addr,e)}function N2(s,e){s.uniform1uiv(this.addr,e)}function O2(s,e){s.uniform2uiv(this.addr,e)}function B2(s,e){s.uniform3uiv(this.addr,e)}function k2(s,e){s.uniform4uiv(this.addr,e)}function z2(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||Cd,r[a])}function H2(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||Pd,r[a])}function G2(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||Dd,r[a])}function V2(s,e,t){let n=this.cache,i=e.length,r=Ko(t,i);Ot(n,r)||(s.uniform1iv(this.addr,r),Bt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Id,r[a])}function W2(s){switch(s){case 5126:return T2;case 35664:return E2;case 35665:return A2;case 35666:return R2;case 35674:return C2;case 35675:return I2;case 35676:return P2;case 5124:case 35670:return D2;case 35667:case 35671:return L2;case 35668:case 35672:return F2;case 35669:case 35673:return U2;case 5125:return N2;case 36294:return O2;case 36295:return B2;case 36296:return k2;case 35678:case 36198:case 36298:case 36306:case 35682:return z2;case 35679:case 36299:case 36307:return H2;case 35680:case 36300:case 36308:case 36293:return G2;case 36289:case 36303:case 36311:case 36292:return V2}}var Sl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=S2(t.type)}},Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=W2(t.type)}},El=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},wl=/(\w+)(\])?(\[|\.)?/g;function bd(s,e){s.seq.push(e),s.map[e.id]=e}function q2(s,e,t){let n=s.name,i=n.length;for(wl.lastIndex=0;;){let r=wl.exec(n),a=wl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){bd(t,c===void 0?new Sl(o,s,e):new Tl(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new El(o),bd(t,u)),t=u}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);q2(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function xd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var X2=37297,j2=0;function Y2(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var vd=new ze;function K2(s){$e._getMatrix(vd,$e.workingColorSpace,s);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case br:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function yd(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Y2(s.getShaderSource(e),o)}else return r}function J2(s,e){let t=K2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Z2(s,e){let t;switch(e){case Ph:t="Linear";break;case Dh:t="Reinhard";break;case Lh:t="Cineon";break;case Fh:t="ACESFilmic";break;case Nh:t="AgX";break;case Oh:t="Neutral";break;case Uh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xo=new I;function $2(){$e.getLuminanceCoefficients(Xo);let s=Xo.x.toFixed(4),e=Xo.y.toFixed(4),t=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function e3(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function t3(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function jr(s){return s!==""}function _d(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Md(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var n3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Al(s){return s.replace(n3,s3)}var i3=new Map;function s3(s,e){let t=qe[e];if(t===void 0){let n=i3.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Al(t)}var r3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(s){return s.replace(r3,a3)}function a3(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function o3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===$c?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function c3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case zr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l3(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ts&&(e="ENVMAP_MODE_REFRACTION"),e}function u3(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case io:e="ENVMAP_BLENDING_MULTIPLY";break;case Ch:e="ENVMAP_BLENDING_MIX";break;case Ih:e="ENVMAP_BLENDING_ADD";break}return e}function h3(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function d3(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=o3(t),c=c3(t),h=l3(t),u=u3(t),d=h3(t),f=Q2(t),m=e3(r),b=i.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(jr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(g=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fi?"#define TONE_MAPPING":"",t.toneMapping!==fi?qe.tonemapping_pars_fragment:"",t.toneMapping!==fi?Z2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,J2("linearToOutputTexel",t.outputColorSpace),$2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Al(a),a=_d(a,t),a=Md(a,t),o=Al(o),o=_d(o,t),o=Md(o,t),a=wd(a),o=wd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+a,x=v+p+o,w=xd(i,i.VERTEX_SHADER,y),S=xd(i,i.FRAGMENT_SHADER,x);i.attachShader(b,w),i.attachShader(b,S),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function T(C){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(b)||"",F=i.getShaderInfoLog(w)||"",k=i.getShaderInfoLog(S)||"",X=L.trim(),V=F.trim(),z=k.trim(),G=!0,J=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,w,S);else{let $=yd(i,w,"vertex"),ue=yd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+$+`
`+ue)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(V===""||z==="")&&(J=!1);J&&(C.diagnostics={runnable:G,programLog:X,vertexShader:{log:V,prefix:g},fragmentShader:{log:z,prefix:p}})}i.deleteShader(w),i.deleteShader(S),E=new Ys(i,b),_=t3(i,b)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let _;this.getAttributes=function(){return _===void 0&&T(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(b,X2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j2++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=w,this.fragmentShader=S,this}var f3=0,Rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cl(e),t.set(e,n)),n}},Cl=class{constructor(e){this.id=f3++,this.code=e,this.usedTimes=0}};function p3(s,e,t,n,i,r,a){let o=new vr,l=new Rl,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,M,C,L,F){let k=L.fog,X=F.geometry,V=_.isMeshStandardMaterial?L.environment:null,z=(_.isMeshStandardMaterial?t:e).get(_.envMap||V),G=z&&z.mapping===zr?z.image.height:null,J=m[_.type];_.precision!==null&&(f=i.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let $=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ue=$!==void 0?$.length:0,Te=0;X.morphAttributes.position!==void 0&&(Te=1),X.morphAttributes.normal!==void 0&&(Te=2),X.morphAttributes.color!==void 0&&(Te=3);let je,at,Ye,N;if(J){let ot=Jn[J];je=ot.vertexShader,at=ot.fragmentShader}else je=_.vertexShader,at=_.fragmentShader,l.update(_),Ye=l.getVertexShaderID(_),N=l.getFragmentShaderID(_);let j=s.getRenderTarget(),se=s.state.buffers.depth.getReversed(),ve=F.isInstancedMesh===!0,me=F.isBatchedMesh===!0,Ge=!!_.map,Rt=!!_.matcap,D=!!z,st=!!_.aoMap,Be=!!_.lightMap,Ne=!!_.bumpMap,Me=!!_.normalMap,yt=!!_.displacementMap,we=!!_.emissiveMap,Ve=!!_.metalnessMap,kt=!!_.roughnessMap,Dt=_.anisotropy>0,P=_.clearcoat>0,A=_.dispersion>0,H=_.iridescence>0,K=_.sheen>0,Q=_.transmission>0,Y=Dt&&!!_.anisotropyMap,Ie=P&&!!_.clearcoatMap,ae=P&&!!_.clearcoatNormalMap,Ee=P&&!!_.clearcoatRoughnessMap,Ae=H&&!!_.iridescenceMap,ne=H&&!!_.iridescenceThicknessMap,pe=K&&!!_.sheenColorMap,Fe=K&&!!_.sheenRoughnessMap,Re=!!_.specularMap,de=!!_.specularColorMap,He=!!_.specularIntensityMap,U=Q&&!!_.transmissionMap,ie=Q&&!!_.thicknessMap,ce=!!_.gradientMap,xe=!!_.alphaMap,ee=_.alphaTest>0,Z=!!_.alphaHash,_e=!!_.extensions,ke=fi;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ke=s.toneMapping);let bt={shaderID:J,shaderType:_.type,shaderName:_.name,vertexShader:je,fragmentShader:at,defines:_.defines,customVertexShaderID:Ye,customFragmentShaderID:N,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:me,batchingColor:me&&F._colorsTexture!==null,instancing:ve,instancingColor:ve&&F.instanceColor!==null,instancingMorph:ve&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Yt,alphaToCoverage:!!_.alphaToCoverage,map:Ge,matcap:Rt,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:G,aoMap:st,lightMap:Be,bumpMap:Ne,normalMap:Me,displacementMap:d&&yt,emissiveMap:we,normalMapObjectSpace:Me&&_.normalMapType===qh,normalMapTangentSpace:Me&&_.normalMapType===Vo,metalnessMap:Ve,roughnessMap:kt,anisotropy:Dt,anisotropyMap:Y,clearcoat:P,clearcoatMap:Ie,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ee,dispersion:A,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:ne,sheen:K,sheenColorMap:pe,sheenRoughnessMap:Fe,specularMap:Re,specularColorMap:de,specularIntensityMap:He,transmission:Q,transmissionMap:U,thicknessMap:ie,gradientMap:ce,opaque:_.transparent===!1&&_.blending===Hi&&_.alphaToCoverage===!1,alphaMap:xe,alphaTest:ee,alphaHash:Z,combine:_.combine,mapUv:Ge&&b(_.map.channel),aoMapUv:st&&b(_.aoMap.channel),lightMapUv:Be&&b(_.lightMap.channel),bumpMapUv:Ne&&b(_.bumpMap.channel),normalMapUv:Me&&b(_.normalMap.channel),displacementMapUv:yt&&b(_.displacementMap.channel),emissiveMapUv:we&&b(_.emissiveMap.channel),metalnessMapUv:Ve&&b(_.metalnessMap.channel),roughnessMapUv:kt&&b(_.roughnessMap.channel),anisotropyMapUv:Y&&b(_.anisotropyMap.channel),clearcoatMapUv:Ie&&b(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&b(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&b(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&b(_.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&b(_.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&b(_.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&b(_.sheenRoughnessMap.channel),specularMapUv:Re&&b(_.specularMap.channel),specularColorMapUv:de&&b(_.specularColorMap.channel),specularIntensityMapUv:He&&b(_.specularIntensityMap.channel),transmissionMapUv:U&&b(_.transmissionMap.channel),thicknessMapUv:ie&&b(_.thicknessMap.channel),alphaMapUv:xe&&b(_.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Me||Dt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!X.attributes.uv&&(Ge||xe),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:F.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Te,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ge&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&$e.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nt,flipSided:_.side===Ft,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_e&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&_.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return bt.vertexUv1s=c.has(1),bt.vertexUv2s=c.has(2),bt.vertexUv3s=c.has(3),c.clear(),bt}function p(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)M.push(C),M.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(v(M,_),y(M,_),M.push(s.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function y(_,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),_.push(o.mask)}function x(_){let M=m[_.type],C;if(M){let L=Jn[M];C=nd.clone(L.uniforms)}else C=_.uniforms;return C}function w(_,M){let C;for(let L=0,F=h.length;L<F;L++){let k=h[L];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new d3(s,M,_,r),h.push(C)),C}function S(_){if(--_.usedTimes===0){let M=h.indexOf(_);h[M]=h[h.length-1],h.pop(),_.destroy()}}function T(_){l.remove(_)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:E}}function m3(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function g3(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Td(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ed(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,m,b,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:b,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=b,p.group=g),e++,p}function o(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(u,d,f,m,b,g){let p=a(u,d,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||g3),n.length>1&&n.sort(d||Td),i.length>1&&i.sort(d||Td)}function h(){for(let u=e,d=s.length;u<d;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function b3(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Ed,s.set(n,[a])):i>=r.length?(a=new Ed,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function x3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new le};break;case"SpotLight":t={position:new I,direction:new I,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new I,halfWidth:new I,halfHeight:new I};break}return s[e.id]=t,t}}}function v3(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var y3=0;function _3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function M3(s){let e=new x3,t=v3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let i=new I,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,v=0,y=0,x=0,w=0,S=0,T=0;c.sort(_3);for(let _=0,M=c.length;_<M;_++){let C=c[_],L=C.color,F=C.intensity,k=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*F,u+=L.g*F,d+=L.b*F;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],F);T++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,G=t.get(C);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,v++}n.directional[f]=V,f++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(L).multiplyScalar(F),V.distance=k,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[b]=V;let z=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,z.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[b]=z.matrix,C.castShadow){let G=t.get(C);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,n.spotShadow[b]=G,n.spotShadowMap[b]=X,x++}b++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(L).multiplyScalar(F),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=V,g++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let z=C.shadow,G=t.get(C);G.shadowIntensity=z.intensity,G.shadowBias=z.bias,G.shadowNormalBias=z.normalBias,G.shadowRadius=z.radius,G.shadowMapSize=z.mapSize,G.shadowCameraNear=z.camera.near,G.shadowCameraFar=z.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=V,m++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(F),V.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=V,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==b||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==v||E.numPointShadows!==y||E.numSpotShadows!==x||E.numSpotMaps!==w||E.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,E.directionalLength=f,E.pointLength=m,E.spotLength=b,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=v,E.numPointShadows=y,E.numSpotShadows=x,E.numSpotMaps=w,E.numLightProbes=T,n.version=y3++)}function l(c,h){let u=0,d=0,f=0,m=0,b=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let x=n.hemi[b];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),b++}}}return{setup:o,setupView:l,state:n}}function Ad(s){let e=new M3(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function w3(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Ad(s),e.set(i,[o])):r>=a.length?(o=new Ad(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var S3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T3=`uniform sampler2D shadow_pass;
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
}`;function E3(s,e,t){let n=new Wn,i=new re,r=new re,a=new We,o=new Bs({depthPacking:Wh}),l=new Ga,c={},h=t.maxTextureSize,u={[Ln]:Ft,[Ft]:Ln,[nt]:nt},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:S3,fragmentShader:T3}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ue;m.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ce(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$c;let p=this.type;this.render=function(S,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let _=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(di),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==Kn&&this.type===Kn,k=p===Kn&&this.type!==Kn;for(let X=0,V=S.length;X<V;X++){let z=S[X],G=z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let J=G.getFrameExtents();if(i.multiply(J),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,G.mapSize.y=r.y)),G.map===null||F===!0||k===!0){let ue=this.type!==Kn?{minFilter:jt,magFilter:jt}:{};G.map!==null&&G.map.dispose(),G.map=new Et(i.x,i.y,ue),G.map.texture.name=z.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let $=G.getViewportCount();for(let ue=0;ue<$;ue++){let Te=G.getViewport(ue);a.set(r.x*Te.x,r.y*Te.y,r.x*Te.z,r.y*Te.w),L.viewport(a),G.updateMatrices(z,ue),n=G.getFrustum(),x(T,E,G.camera,z,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&v(G,E),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(_,M,C)};function v(S,T){let E=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Et(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(T,null,E,d,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(T,null,E,f,b,null)}function y(S,T,E,_){let M=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=E.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=M.uuid,F=T.uuid,k=c[L];k===void 0&&(k={},c[L]=k);let X=k[F];X===void 0&&(X=M.clone(),k[F]=X,T.addEventListener("dispose",w)),M=X}if(M.visible=T.visible,M.wireframe=T.wireframe,_===Kn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=s.properties.get(M);L.light=E}return M}function x(S,T,E,_,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Kn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let F=e.update(S),k=S.material;if(Array.isArray(k)){let X=F.groups;for(let V=0,z=X.length;V<z;V++){let G=X[V],J=k[G.materialIndex];if(J&&J.visible){let $=y(S,J,_,M);S.onBeforeShadow(s,S,T,E,F,$,G),s.renderBufferDirect(E,null,F,$,S,G),S.onAfterShadow(s,S,T,E,F,$,G)}}}else if(k.visible){let X=y(S,k,_,M);S.onBeforeShadow(s,S,T,E,F,X,null),s.renderBufferDirect(E,null,F,X,S,null),S.onAfterShadow(s,S,T,E,F,X,null)}}let L=S.children;for(let F=0,k=L.length;F<k;F++)x(L[F],T,E,_,M)}function w(S){S.target.removeEventListener("dispose",w);for(let E in c){let _=c[E],M=S.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var A3={[Za]:zs,[$a]:to,[Qa]:no,[Gi]:eo,[zs]:Za,[to]:$a,[no]:Qa,[eo]:Gi};function R3(s,e){function t(){let U=!1,ie=new We,ce=null,xe=new We(0,0,0,0);return{setMask:function(ee){ce!==ee&&!U&&(s.colorMask(ee,ee,ee,ee),ce=ee)},setLocked:function(ee){U=ee},setClear:function(ee,Z,_e,ke,bt){bt===!0&&(ee*=ke,Z*=ke,_e*=ke),ie.set(ee,Z,_e,ke),xe.equals(ie)===!1&&(s.clearColor(ee,Z,_e,ke),xe.copy(ie))},reset:function(){U=!1,ce=null,xe.set(-1,0,0,0)}}}function n(){let U=!1,ie=!1,ce=null,xe=null,ee=null;return{setReversed:function(Z){if(ie!==Z){let _e=e.get("EXT_clip_control");Z?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),ie=Z;let ke=ee;ee=null,this.setClear(ke)}},getReversed:function(){return ie},setTest:function(Z){Z?j(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(Z){ce!==Z&&!U&&(s.depthMask(Z),ce=Z)},setFunc:function(Z){if(ie&&(Z=A3[Z]),xe!==Z){switch(Z){case Za:s.depthFunc(s.NEVER);break;case zs:s.depthFunc(s.ALWAYS);break;case $a:s.depthFunc(s.LESS);break;case Gi:s.depthFunc(s.LEQUAL);break;case Qa:s.depthFunc(s.EQUAL);break;case eo:s.depthFunc(s.GEQUAL);break;case to:s.depthFunc(s.GREATER);break;case no:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=Z}},setLocked:function(Z){U=Z},setClear:function(Z){ee!==Z&&(ie&&(Z=1-Z),s.clearDepth(Z),ee=Z)},reset:function(){U=!1,ce=null,xe=null,ee=null,ie=!1}}}function i(){let U=!1,ie=null,ce=null,xe=null,ee=null,Z=null,_e=null,ke=null,bt=null;return{setTest:function(ot){U||(ot?j(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(ot){ie!==ot&&!U&&(s.stencilMask(ot),ie=ot)},setFunc:function(ot,$n,zn){(ce!==ot||xe!==$n||ee!==zn)&&(s.stencilFunc(ot,$n,zn),ce=ot,xe=$n,ee=zn)},setOp:function(ot,$n,zn){(Z!==ot||_e!==$n||ke!==zn)&&(s.stencilOp(ot,$n,zn),Z=ot,_e=$n,ke=zn)},setLocked:function(ot){U=ot},setClear:function(ot){bt!==ot&&(s.clearStencil(ot),bt=ot)},reset:function(){U=!1,ie=null,ce=null,xe=null,ee=null,Z=null,_e=null,ke=null,bt=null}}}let r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,y=null,x=null,w=null,S=null,T=new le(0,0,0),E=0,_=!1,M=null,C=null,L=null,F=null,k=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,z=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=z>=2);let J=null,$={},ue=s.getParameter(s.SCISSOR_BOX),Te=s.getParameter(s.VIEWPORT),je=new We().fromArray(ue),at=new We().fromArray(Te);function Ye(U,ie,ce,xe){let ee=new Uint8Array(4),Z=s.createTexture();s.bindTexture(U,Z),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let _e=0;_e<ce;_e++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,ee):s.texImage2D(ie+_e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ee);return Z}let N={};N[s.TEXTURE_2D]=Ye(s.TEXTURE_2D,s.TEXTURE_2D,1),N[s.TEXTURE_CUBE_MAP]=Ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[s.TEXTURE_2D_ARRAY]=Ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),N[s.TEXTURE_3D]=Ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(s.DEPTH_TEST),a.setFunc(Gi),Ne(!1),Me(Zc),j(s.CULL_FACE),st(di);function j(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function se(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ve(U,ie){return u[U]!==ie?(s.bindFramebuffer(U,ie),u[U]=ie,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ie),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function me(U,ie){let ce=f,xe=!1;if(U){ce=d.get(ie),ce===void 0&&(ce=[],d.set(ie,ce));let ee=U.textures;if(ce.length!==ee.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Z=0,_e=ee.length;Z<_e;Z++)ce[Z]=s.COLOR_ATTACHMENT0+Z;ce.length=ee.length,xe=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,xe=!0);xe&&s.drawBuffers(ce)}function Ge(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let Rt={[wi]:s.FUNC_ADD,[dh]:s.FUNC_SUBTRACT,[fh]:s.FUNC_REVERSE_SUBTRACT};Rt[ph]=s.MIN,Rt[mh]=s.MAX;let D={[gh]:s.ZERO,[bh]:s.ONE,[xh]:s.SRC_COLOR,[Ta]:s.SRC_ALPHA,[Sh]:s.SRC_ALPHA_SATURATE,[Mh]:s.DST_COLOR,[yh]:s.DST_ALPHA,[vh]:s.ONE_MINUS_SRC_COLOR,[Ea]:s.ONE_MINUS_SRC_ALPHA,[wh]:s.ONE_MINUS_DST_COLOR,[_h]:s.ONE_MINUS_DST_ALPHA,[Th]:s.CONSTANT_COLOR,[Eh]:s.ONE_MINUS_CONSTANT_COLOR,[Ah]:s.CONSTANT_ALPHA,[Rh]:s.ONE_MINUS_CONSTANT_ALPHA};function st(U,ie,ce,xe,ee,Z,_e,ke,bt,ot){if(U===di){b===!0&&(se(s.BLEND),b=!1);return}if(b===!1&&(j(s.BLEND),b=!0),U!==hh){if(U!==g||ot!==_){if((p!==wi||x!==wi)&&(s.blendEquation(s.FUNC_ADD),p=wi,x=wi),ot)switch(U){case Hi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case On:s.blendFunc(s.ONE,s.ONE);break;case Qc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case el:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Hi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case On:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,w=null,S=null,T.set(0,0,0),E=0,g=U,_=ot}return}ee=ee||ie,Z=Z||ce,_e=_e||xe,(ie!==p||ee!==x)&&(s.blendEquationSeparate(Rt[ie],Rt[ee]),p=ie,x=ee),(ce!==v||xe!==y||Z!==w||_e!==S)&&(s.blendFuncSeparate(D[ce],D[xe],D[Z],D[_e]),v=ce,y=xe,w=Z,S=_e),(ke.equals(T)===!1||bt!==E)&&(s.blendColor(ke.r,ke.g,ke.b,bt),T.copy(ke),E=bt),g=U,_=!1}function Be(U,ie){U.side===nt?se(s.CULL_FACE):j(s.CULL_FACE);let ce=U.side===Ft;ie&&(ce=!ce),Ne(ce),U.blending===Hi&&U.transparent===!1?st(di):st(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let xe=U.stencilWrite;o.setTest(xe),xe&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),we(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(U){M!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),M=U)}function Me(U){U!==ch?(j(s.CULL_FACE),U!==C&&(U===Zc?s.cullFace(s.BACK):U===lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),C=U}function yt(U){U!==L&&(V&&s.lineWidth(U),L=U)}function we(U,ie,ce){U?(j(s.POLYGON_OFFSET_FILL),(F!==ie||k!==ce)&&(s.polygonOffset(ie,ce),F=ie,k=ce)):se(s.POLYGON_OFFSET_FILL)}function Ve(U){U?j(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function kt(U){U===void 0&&(U=s.TEXTURE0+X-1),J!==U&&(s.activeTexture(U),J=U)}function Dt(U,ie,ce){ce===void 0&&(J===null?ce=s.TEXTURE0+X-1:ce=J);let xe=$[ce];xe===void 0&&(xe={type:void 0,texture:void 0},$[ce]=xe),(xe.type!==U||xe.texture!==ie)&&(J!==ce&&(s.activeTexture(ce),J=ce),s.bindTexture(U,ie||N[U]),xe.type=U,xe.texture=ie)}function P(){let U=$[J];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function A(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(U){je.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),je.copy(U))}function Fe(U){at.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),at.copy(U))}function Re(U,ie){let ce=c.get(ie);ce===void 0&&(ce=new WeakMap,c.set(ie,ce));let xe=ce.get(U);xe===void 0&&(xe=s.getUniformBlockIndex(ie,U.name),ce.set(U,xe))}function de(U,ie){let xe=c.get(ie).get(U);l.get(ie)!==xe&&(s.uniformBlockBinding(ie,xe,U.__bindingPointIndex),l.set(ie,xe))}function He(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},J=null,$={},u={},d=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,y=null,x=null,w=null,S=null,T=new le(0,0,0),E=0,_=!1,M=null,C=null,L=null,F=null,k=null,je.set(0,0,s.canvas.width,s.canvas.height),at.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:se,bindFramebuffer:ve,drawBuffers:me,useProgram:Ge,setBlending:st,setMaterial:Be,setFlipSided:Ne,setCullFace:Me,setLineWidth:yt,setPolygonOffset:we,setScissorTest:Ve,activeTexture:kt,bindTexture:Dt,unbindTexture:P,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Ae,texImage3D:ne,updateUBOMapping:Re,uniformBlockBinding:de,texStorage2D:ae,texStorage3D:Ee,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ie,scissor:pe,viewport:Fe,reset:He}}function C3(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,A){return f?new OffscreenCanvas(P,A):Is("canvas")}function b(P,A,H){let K=1,Q=Dt(P);if((Q.width>H||Q.height>H)&&(K=H/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor(K*Q.width),Ie=Math.floor(K*Q.height);u===void 0&&(u=m(Y,Ie));let ae=A?m(Y,Ie):u;return ae.width=Y,ae.height=Ie,ae.getContext("2d").drawImage(P,0,0,Y,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Ie+")."),ae}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,A,H,K,Q=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=A;if(A===s.RED&&(H===s.FLOAT&&(Y=s.R32F),H===s.HALF_FLOAT&&(Y=s.R16F),H===s.UNSIGNED_BYTE&&(Y=s.R8)),A===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.R8UI),H===s.UNSIGNED_SHORT&&(Y=s.R16UI),H===s.UNSIGNED_INT&&(Y=s.R32UI),H===s.BYTE&&(Y=s.R8I),H===s.SHORT&&(Y=s.R16I),H===s.INT&&(Y=s.R32I)),A===s.RG&&(H===s.FLOAT&&(Y=s.RG32F),H===s.HALF_FLOAT&&(Y=s.RG16F),H===s.UNSIGNED_BYTE&&(Y=s.RG8)),A===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RG8UI),H===s.UNSIGNED_SHORT&&(Y=s.RG16UI),H===s.UNSIGNED_INT&&(Y=s.RG32UI),H===s.BYTE&&(Y=s.RG8I),H===s.SHORT&&(Y=s.RG16I),H===s.INT&&(Y=s.RG32I)),A===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),H===s.UNSIGNED_INT&&(Y=s.RGB32UI),H===s.BYTE&&(Y=s.RGB8I),H===s.SHORT&&(Y=s.RGB16I),H===s.INT&&(Y=s.RGB32I)),A===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),H===s.UNSIGNED_INT&&(Y=s.RGBA32UI),H===s.BYTE&&(Y=s.RGBA8I),H===s.SHORT&&(Y=s.RGBA16I),H===s.INT&&(Y=s.RGBA32I)),A===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),A===s.RGBA){let Ie=Q?br:$e.getTransfer(K);H===s.FLOAT&&(Y=s.RGBA32F),H===s.HALF_FLOAT&&(Y=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Y=Ie===ut?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(P,A){let H;return P?A===null||A===hn||A===Vs?H=s.DEPTH24_STENCIL8:A===dn?H=s.DEPTH32F_STENCIL8:A===Gs&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===hn||A===Vs?H=s.DEPTH_COMPONENT24:A===dn?H=s.DEPTH_COMPONENT32F:A===Gs&&(H=s.DEPTH_COMPONENT16),H}function w(P,A){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==tt?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function S(P){let A=P.target;A.removeEventListener("dispose",S),E(A),A.isVideoTexture&&h.delete(A)}function T(P){let A=P.target;A.removeEventListener("dispose",T),M(A)}function E(P){let A=n.get(P);if(A.__webglInit===void 0)return;let H=P.source,K=d.get(H);if(K){let Q=K[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&_(P),Object.keys(K).length===0&&d.delete(H)}n.remove(P)}function _(P){let A=n.get(P);s.deleteTexture(A.__webglTexture);let H=P.source,K=d.get(H);delete K[A.__cacheKey],a.memory.textures--}function M(P){let A=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let Q=0;Q<A.__webglFramebuffer[K].length;Q++)s.deleteFramebuffer(A.__webglFramebuffer[K][Q]);else s.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)s.deleteFramebuffer(A.__webglFramebuffer[K]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=P.textures;for(let K=0,Q=H.length;K<Q;K++){let Y=n.get(H[K]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(H[K])}n.remove(P)}let C=0;function L(){C=0}function F(){let P=C;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),C+=1,P}function k(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function X(P,A){let H=n.get(P);if(P.isVideoTexture&&Ve(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&H.__version!==P.version){let K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(H,P,A);return}}else P.isExternalTexture&&(H.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+A)}function V(P,A){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){N(H,P,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+A)}function z(P,A){let H=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){N(H,P,A);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+A)}function G(P,A){let H=n.get(P);if(P.version>0&&H.__version!==P.version){j(H,P,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+A)}let J={[Qt]:s.REPEAT,[Mn]:s.CLAMP_TO_EDGE,[Rs]:s.MIRRORED_REPEAT},$={[jt]:s.NEAREST,[ao]:s.NEAREST_MIPMAP_NEAREST,[ns]:s.NEAREST_MIPMAP_LINEAR,[tt]:s.LINEAR,[Hs]:s.LINEAR_MIPMAP_NEAREST,[Xt]:s.LINEAR_MIPMAP_LINEAR},ue={[Xh]:s.NEVER,[$h]:s.ALWAYS,[jh]:s.LESS,[Xr]:s.LEQUAL,[Yh]:s.EQUAL,[Zh]:s.GEQUAL,[Kh]:s.GREATER,[Jh]:s.NOTEQUAL};function Te(P,A){if(A.type===dn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===tt||A.magFilter===Hs||A.magFilter===ns||A.magFilter===Xt||A.minFilter===tt||A.minFilter===Hs||A.minFilter===ns||A.minFilter===Xt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,J[A.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,J[A.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,J[A.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,$[A.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,$[A.minFilter]),A.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ue[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===jt||A.minFilter!==ns&&A.minFilter!==Xt||A.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function je(P,A){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",S));let K=A.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let Y=k(A);if(Y!==P.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[Y].usedTimes++;let Ie=Q[P.__cacheKey];Ie!==void 0&&(Q[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&_(A)),P.__cacheKey=Y,P.__webglTexture=Q[Y].texture}return H}function at(P,A,H){return Math.floor(Math.floor(P/H)/A)}function Ye(P,A,H,K){let Y=P.updateRanges;if(Y.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,H,K,A.data);else{Y.sort((ne,pe)=>ne.start-pe.start);let Ie=0;for(let ne=1;ne<Y.length;ne++){let pe=Y[Ie],Fe=Y[ne],Re=pe.start+pe.count,de=at(Fe.start,A.width,4),He=at(pe.start,A.width,4);Fe.start<=Re+1&&de===He&&at(Fe.start+Fe.count-1,A.width,4)===de?pe.count=Math.max(pe.count,Fe.start+Fe.count-pe.start):(++Ie,Y[Ie]=Fe)}Y.length=Ie+1;let ae=s.getParameter(s.UNPACK_ROW_LENGTH),Ee=s.getParameter(s.UNPACK_SKIP_PIXELS),Ae=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let ne=0,pe=Y.length;ne<pe;ne++){let Fe=Y[ne],Re=Math.floor(Fe.start/4),de=Math.ceil(Fe.count/4),He=Re%A.width,U=Math.floor(Re/A.width),ie=de,ce=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,He),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,He,U,ie,ce,H,K,A.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ae),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function N(P,A,H){let K=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(K=s.TEXTURE_3D);let Q=je(P,A),Y=A.source;t.bindTexture(K,P.__webglTexture,s.TEXTURE0+H);let Ie=n.get(Y);if(Y.version!==Ie.__version||Q===!0){t.activeTexture(s.TEXTURE0+H);let ae=$e.getPrimaries($e.workingColorSpace),Ee=A.colorSpace===pi?null:$e.getPrimaries(A.colorSpace),Ae=A.colorSpace===pi||ae===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ne=b(A.image,!1,i.maxTextureSize);ne=kt(A,ne);let pe=r.convert(A.format,A.colorSpace),Fe=r.convert(A.type),Re=y(A.internalFormat,pe,Fe,A.colorSpace,A.isVideoTexture);Te(K,A);let de,He=A.mipmaps,U=A.isVideoTexture!==!0,ie=Ie.__version===void 0||Q===!0,ce=Y.dataReady,xe=w(A,ne);if(A.isDepthTexture)Re=x(A.format===Ws,A.type),ie&&(U?t.texStorage2D(s.TEXTURE_2D,1,Re,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Re,ne.width,ne.height,0,pe,Fe,null));else if(A.isDataTexture)if(He.length>0){U&&ie&&t.texStorage2D(s.TEXTURE_2D,xe,Re,He[0].width,He[0].height);for(let ee=0,Z=He.length;ee<Z;ee++)de=He[ee],U?ce&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,de.width,de.height,pe,Fe,de.data):t.texImage2D(s.TEXTURE_2D,ee,Re,de.width,de.height,0,pe,Fe,de.data);A.generateMipmaps=!1}else U?(ie&&t.texStorage2D(s.TEXTURE_2D,xe,Re,ne.width,ne.height),ce&&Ye(A,ne,pe,Fe)):t.texImage2D(s.TEXTURE_2D,0,Re,ne.width,ne.height,0,pe,Fe,ne.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){U&&ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Re,He[0].width,He[0].height,ne.depth);for(let ee=0,Z=He.length;ee<Z;ee++)if(de=He[ee],A.format!==Nt)if(pe!==null)if(U){if(ce)if(A.layerUpdates.size>0){let _e=bl(de.width,de.height,A.format,A.type);for(let ke of A.layerUpdates){let bt=de.data.subarray(ke*_e/de.data.BYTES_PER_ELEMENT,(ke+1)*_e/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,ke,de.width,de.height,1,pe,bt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,ne.depth,pe,de.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,Re,de.width,de.height,ne.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ce&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,de.width,de.height,ne.depth,pe,Fe,de.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,Re,de.width,de.height,ne.depth,0,pe,Fe,de.data)}else{U&&ie&&t.texStorage2D(s.TEXTURE_2D,xe,Re,He[0].width,He[0].height);for(let ee=0,Z=He.length;ee<Z;ee++)de=He[ee],A.format!==Nt?pe!==null?U?ce&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,de.width,de.height,pe,de.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,Re,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ce&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,de.width,de.height,pe,Fe,de.data):t.texImage2D(s.TEXTURE_2D,ee,Re,de.width,de.height,0,pe,Fe,de.data)}else if(A.isDataArrayTexture)if(U){if(ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,Re,ne.width,ne.height,ne.depth),ce)if(A.layerUpdates.size>0){let ee=bl(ne.width,ne.height,A.format,A.type);for(let Z of A.layerUpdates){let _e=ne.data.subarray(Z*ee/ne.data.BYTES_PER_ELEMENT,(Z+1)*ee/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,pe,Fe,_e)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,Fe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Re,ne.width,ne.height,ne.depth,0,pe,Fe,ne.data);else if(A.isData3DTexture)U?(ie&&t.texStorage3D(s.TEXTURE_3D,xe,Re,ne.width,ne.height,ne.depth),ce&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,Fe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Re,ne.width,ne.height,ne.depth,0,pe,Fe,ne.data);else if(A.isFramebufferTexture){if(ie)if(U)t.texStorage2D(s.TEXTURE_2D,xe,Re,ne.width,ne.height);else{let ee=ne.width,Z=ne.height;for(let _e=0;_e<xe;_e++)t.texImage2D(s.TEXTURE_2D,_e,Re,ee,Z,0,pe,Fe,null),ee>>=1,Z>>=1}}else if(He.length>0){if(U&&ie){let ee=Dt(He[0]);t.texStorage2D(s.TEXTURE_2D,xe,Re,ee.width,ee.height)}for(let ee=0,Z=He.length;ee<Z;ee++)de=He[ee],U?ce&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,pe,Fe,de):t.texImage2D(s.TEXTURE_2D,ee,Re,pe,Fe,de);A.generateMipmaps=!1}else if(U){if(ie){let ee=Dt(ne);t.texStorage2D(s.TEXTURE_2D,xe,Re,ee.width,ee.height)}ce&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,pe,Fe,ne)}else t.texImage2D(s.TEXTURE_2D,0,Re,pe,Fe,ne);g(A)&&p(K),Ie.__version=Y.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function j(P,A,H){if(A.image.length!==6)return;let K=je(P,A),Q=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+H);let Y=n.get(Q);if(Q.version!==Y.__version||K===!0){t.activeTexture(s.TEXTURE0+H);let Ie=$e.getPrimaries($e.workingColorSpace),ae=A.colorSpace===pi?null:$e.getPrimaries(A.colorSpace),Ee=A.colorSpace===pi||Ie===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ae=A.isCompressedTexture||A.image[0].isCompressedTexture,ne=A.image[0]&&A.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!Ae&&!ne?pe[Z]=b(A.image[Z],!0,i.maxCubemapSize):pe[Z]=ne?A.image[Z].image:A.image[Z],pe[Z]=kt(A,pe[Z]);let Fe=pe[0],Re=r.convert(A.format,A.colorSpace),de=r.convert(A.type),He=y(A.internalFormat,Re,de,A.colorSpace),U=A.isVideoTexture!==!0,ie=Y.__version===void 0||K===!0,ce=Q.dataReady,xe=w(A,Fe);Te(s.TEXTURE_CUBE_MAP,A);let ee;if(Ae){U&&ie&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,He,Fe.width,Fe.height);for(let Z=0;Z<6;Z++){ee=pe[Z].mipmaps;for(let _e=0;_e<ee.length;_e++){let ke=ee[_e];A.format!==Nt?Re!==null?U?ce&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,0,0,ke.width,ke.height,Re,ke.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,He,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,0,0,ke.width,ke.height,Re,de,ke.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e,He,ke.width,ke.height,0,Re,de,ke.data)}}}else{if(ee=A.mipmaps,U&&ie){ee.length>0&&xe++;let Z=Dt(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,He,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){U?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,Re,de,pe[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,pe[Z].width,pe[Z].height,0,Re,de,pe[Z].data);for(let _e=0;_e<ee.length;_e++){let bt=ee[_e].image[Z].image;U?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,0,0,bt.width,bt.height,Re,de,bt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,He,bt.width,bt.height,0,Re,de,bt.data)}}else{U?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Re,de,pe[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,He,Re,de,pe[Z]);for(let _e=0;_e<ee.length;_e++){let ke=ee[_e];U?ce&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,0,0,Re,de,ke.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_e+1,He,Re,de,ke.image[Z])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),Y.__version=Q.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function se(P,A,H,K,Q,Y){let Ie=r.convert(H.format,H.colorSpace),ae=r.convert(H.type),Ee=y(H.internalFormat,Ie,ae,H.colorSpace),Ae=n.get(A),ne=n.get(H);if(ne.__renderTarget=A,!Ae.__hasExternalTextures){let pe=Math.max(1,A.width>>Y),Fe=Math.max(1,A.height>>Y);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,Ee,pe,Fe,A.depth,0,Ie,ae,null):t.texImage2D(Q,Y,Ee,pe,Fe,0,Ie,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),we(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Q,ne.__webglTexture,0,yt(A)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Q,ne.__webglTexture,Y),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(P,A,H){if(s.bindRenderbuffer(s.RENDERBUFFER,P),A.depthBuffer){let K=A.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=x(A.stencilBuffer,Q),Ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=yt(A);we(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ae,Y,A.width,A.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,Y,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Y,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,P)}else{let K=A.textures;for(let Q=0;Q<K.length;Q++){let Y=K[Q],Ie=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),Ee=y(Y.internalFormat,Ie,ae,Y.colorSpace),Ae=yt(A);H&&we(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,Ee,A.width,A.height):we(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,Ee,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(A.depthTexture);K.__renderTarget=A,(!K.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let Q=K.__webglTexture,Y=yt(A);if(A.depthTexture.format===Cs)we(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(A.depthTexture.format===Ws)we(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ge(P){let A=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let K=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),K){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=K}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let K=P.texture.mipmaps;K&&K.length>0?me(A.__webglFramebuffer[0],P):me(A.__webglFramebuffer,P)}else if(H){A.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[K]),A.__webglDepthbuffer[K]===void 0)A.__webglDepthbuffer[K]=s.createRenderbuffer(),ve(A.__webglDepthbuffer[K],P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Y)}}else{let K=P.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),ve(A.__webglDepthbuffer,P,!1);else{let Q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Y)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Rt(P,A,H){let K=n.get(P);A!==void 0&&se(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ge(P)}function D(P){let A=P.texture,H=n.get(P),K=n.get(A);P.addEventListener("dispose",T);let Q=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Ie=Q.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=A.version,a.memory.textures++),Y){H.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[ae]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)H.__webglFramebuffer[ae][Ee]=s.createFramebuffer()}else H.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let ae=0;ae<A.mipmaps.length;ae++)H.__webglFramebuffer[ae]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let ae=0,Ee=Q.length;ae<Ee;ae++){let Ae=n.get(Q[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&we(P)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ae=0;ae<Q.length;ae++){let Ee=Q[ae];H.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ae]);let Ae=r.convert(Ee.format,Ee.colorSpace),ne=r.convert(Ee.type),pe=y(Ee.internalFormat,Ae,ne,Ee.colorSpace,P.isXRRenderTarget===!0),Fe=yt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,pe,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,H.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ve(H.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Te(s.TEXTURE_CUBE_MAP,A);for(let ae=0;ae<6;ae++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)se(H.__webglFramebuffer[ae][Ee],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee);else se(H.__webglFramebuffer[ae],P,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ae=0,Ee=Q.length;ae<Ee;ae++){let Ae=Q[ae],ne=n.get(Ae),pe=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,ne.__webglTexture),Te(pe,Ae),se(H.__webglFramebuffer,P,Ae,s.COLOR_ATTACHMENT0+ae,pe,0),g(Ae)&&p(pe)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,K.__webglTexture),Te(ae,A),A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)se(H.__webglFramebuffer[Ee],P,A,s.COLOR_ATTACHMENT0,ae,Ee);else se(H.__webglFramebuffer,P,A,s.COLOR_ATTACHMENT0,ae,0);g(A)&&p(ae),t.unbindTexture()}P.depthBuffer&&Ge(P)}function st(P){let A=P.textures;for(let H=0,K=A.length;H<K;H++){let Q=A[H];if(g(Q)){let Y=v(P),Ie=n.get(Q).__webglTexture;t.bindTexture(Y,Ie),p(Y),t.unbindTexture()}}}let Be=[],Ne=[];function Me(P){if(P.samples>0){if(we(P)===!1){let A=P.textures,H=P.width,K=P.height,Q=s.COLOR_BUFFER_BIT,Y=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(P),ae=A.length>1;if(ae)for(let Ae=0;Ae<A.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ee=P.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ae=0;Ae<A.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ae]);let ne=n.get(A[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ne,0)}s.blitFramebuffer(0,0,H,K,0,0,H,K,Q,s.NEAREST),l===!0&&(Be.length=0,Ne.length=0,Be.push(s.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Be.push(Y),Ne.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ne)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<A.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ae]);let ne=n.get(A[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,ne,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let A=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function yt(P){return Math.min(i.maxSamples,P.samples)}function we(P){let A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ve(P){let A=a.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function kt(P,A){let H=P.colorSpace,K=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Yt&&H!==pi&&($e.getTransfer(H)===ut?(K!==Nt||Q!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function Dt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=z,this.setTextureCube=G,this.rebindTextures=Rt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=se,this.useMultisampledRTT=we}function I3(s,e){function t(n,i=pi){let r,a=$e.getTransfer(i);if(n===bn)return s.UNSIGNED_BYTE;if(n===co)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===rl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===nl)return s.BYTE;if(n===il)return s.SHORT;if(n===Gs)return s.UNSIGNED_SHORT;if(n===oo)return s.INT;if(n===hn)return s.UNSIGNED_INT;if(n===dn)return s.FLOAT;if(n===Ti)return s.HALF_FLOAT;if(n===al)return s.ALPHA;if(n===ol)return s.RGB;if(n===Nt)return s.RGBA;if(n===Cs)return s.DEPTH_COMPONENT;if(n===Ws)return s.DEPTH_STENCIL;if(n===Ei)return s.RED;if(n===uo)return s.RED_INTEGER;if(n===is)return s.RG;if(n===ho)return s.RG_INTEGER;if(n===fo)return s.RGBA_INTEGER;if(n===Hr||n===Gr||n===Vr||n===Wr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===vo||n===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===vo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_o||n===Mo||n===wo||n===So||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Do||n===Lo||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Do)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===No||n===Oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===ko||n===zo||n===Ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var P3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D3=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new be({vertexShader:P3,fragmentShader:D3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new At(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pl=class extends Gn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,b=typeof XRWebGLBinding<"u",g=new Il,p={},v=t.getContextAttributes(),y=null,x=null,w=[],S=[],T=new re,E=null,_=new mt;_.viewport=new We;let M=new mt;M.viewport=new We;let C=[_,M],L=new Ya,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let j=w[N];return j===void 0&&(j=new Fs,w[N]=j),j.getTargetRaySpace()},this.getControllerGrip=function(N){let j=w[N];return j===void 0&&(j=new Fs,w[N]=j),j.getGripSpace()},this.getHand=function(N){let j=w[N];return j===void 0&&(j=new Fs,w[N]=j),j.getHandSpace()};function X(N){let j=S.indexOf(N.inputSource);if(j===-1)return;let se=w[j];se!==void 0&&(se.update(N.inputSource,N.frame,c||a),se.dispatchEvent({type:N.type,data:N.inputSource}))}function V(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",z);for(let N=0;N<w.length;N++){let j=S[N];j!==null&&(S[N]=null,w[N].disconnect(j))}F=null,k=null,g.reset();for(let N in p)delete p[N];e.setRenderTarget(y),f=null,d=null,u=null,i=null,x=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",V),i.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ve=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?Ws:Cs,ve=v.stencil?Vs:hn);let Ge={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Et(d.textureWidth,d.textureHeight,{format:Nt,type:bn,depthTexture:new Nn(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Et(f.framebufferWidth,f.framebufferHeight,{format:Nt,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(N){for(let j=0;j<N.removed.length;j++){let se=N.removed[j],ve=S.indexOf(se);ve>=0&&(S[ve]=null,w[ve].disconnect(se))}for(let j=0;j<N.added.length;j++){let se=N.added[j],ve=S.indexOf(se);if(ve===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=S.length){S.push(se),ve=Ge;break}else if(S[Ge]===null){S[Ge]=se,ve=Ge;break}if(ve===-1)break}let me=w[ve];me&&me.connect(se)}}let G=new I,J=new I;function $(N,j,se){G.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(se.matrixWorld);let ve=G.distanceTo(J),me=j.projectionMatrix.elements,Ge=se.projectionMatrix.elements,Rt=me[14]/(me[10]-1),D=me[14]/(me[10]+1),st=(me[9]+1)/me[5],Be=(me[9]-1)/me[5],Ne=(me[8]-1)/me[0],Me=(Ge[8]+1)/Ge[0],yt=Rt*Ne,we=Rt*Me,Ve=ve/(-Ne+Me),kt=Ve*-Ne;if(j.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(kt),N.translateZ(Ve),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),me[10]===-1)N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Dt=Rt+Ve,P=D+Ve,A=yt-kt,H=we+(ve-kt),K=st*D/P*Dt,Q=Be*D/P*Dt;N.projectionMatrix.makePerspective(A,H,K,Q,Dt,P),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ue(N,j){j===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(j.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let j=N.near,se=N.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(se=g.depthFar)),L.near=M.near=_.near=j,L.far=M.far=_.far=se,(F!==L.near||k!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,k=L.far),L.layers.mask=N.layers.mask|6,_.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let ve=N.parent,me=L.cameras;ue(L,ve);for(let Ge=0;Ge<me.length;Ge++)ue(me[Ge],ve);me.length===2?$(L,_,M):L.projectionMatrix.copy(_.projectionMatrix),Te(N,L,ve)};function Te(N,j,se){se===null?N.matrix.copy(j.matrixWorld):(N.matrix.copy(se.matrixWorld),N.matrix.invert(),N.matrix.multiply(j.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=qi*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(N){return p[N]};let je=null;function at(N,j){if(h=j.getViewerPose(c||a),m=j,h!==null){let se=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ve=!1;se.length!==L.cameras.length&&(L.cameras.length=0,ve=!0);for(let D=0;D<se.length;D++){let st=se[D],Be=null;if(f!==null)Be=f.getViewport(st);else{let Me=u.getViewSubImage(d,st);Be=Me.viewport,D===0&&(e.setRenderTargetTextures(x,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(x))}let Ne=C[D];Ne===void 0&&(Ne=new mt,Ne.layers.enable(D),Ne.viewport=new We,C[D]=Ne),Ne.matrix.fromArray(st.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(st.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Be.x,Be.y,Be.width,Be.height),D===0&&(L.matrix.copy(Ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ve===!0&&L.cameras.push(Ne)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&b){u=n.getBinding();let D=u.getDepthInformation(se[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(me&&me.includes("camera-access")&&b){e.state.unbindTexture(),u=n.getBinding();for(let D=0;D<se.length;D++){let st=se[D].camera;if(st){let Be=p[st];Be||(Be=new Ar,p[st]=Be);let Ne=u.getCameraImage(st);Be.sourceTexture=Ne}}}}for(let se=0;se<w.length;se++){let ve=S[se],me=w[se];ve!==null&&me!==void 0&&me.update(ve,j,c||a)}je&&je(N,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let Ye=new Rd;Ye.setAnimationLoop(at),this.setAnimationLoop=function(N){je=N},this.dispose=function(){}}},as=new on,L3=new oe;function F3(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,fl(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ft&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ft&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,x=v.envMapRotation;y&&(g.envMap.value=y,as.copy(x),as.x*=-1,as.y*=-1,as.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(L3.makeRotationFromEuler(as)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function U3(s,e,t,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=i[v.id];x===void 0&&(m(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let y=u();v.__bindingPointIndex=y;let x=s.createBuffer(),w=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let y=i[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,T=x.length;S<T;S++){let E=Array.isArray(x[S])?x[S]:[x[S]];for(let _=0,M=E.length;_<M;_++){let C=E[_];if(f(C,S,_,w)===!0){let L=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],k=0;for(let X=0;X<F.length;X++){let V=F[X],z=b(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,L+k,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,k),k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,y,x,w){let S=v.value,T=y+"_"+x;if(w[T]===void 0)return typeof S=="number"||typeof S=="boolean"?w[T]=S:w[T]=S.clone(),!0;{let E=w[T];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return w[T]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(v){let y=v.uniforms,x=0,w=16;for(let T=0,E=y.length;T<E;T++){let _=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,C=_.length;M<C;M++){let L=_[M],F=Array.isArray(L.value)?L.value:[L.value];for(let k=0,X=F.length;k<X;k++){let V=F[k],z=b(V),G=x%w,J=G%z.boundary,$=G+J;x+=J,$!==0&&w-$<z.storage&&(x+=w-$),L.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=z.storage}}}let S=x%w;return S>0&&(x+=w-S),v.__size=x,v.__cache={},this}function b(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Yo=class{constructor(e={}){let{canvas:t=Qh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),b=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=Ke;let S=0,T=0,E=null,_=-1,M=null,C=new We,L=new We,F=null,k=new le(0),X=0,V=t.width,z=t.height,G=1,J=null,$=null,ue=new We(0,0,V,z),Te=new We(0,0,V,z),je=!1,at=new Wn,Ye=!1,N=!1,j=new oe,se=new I,ve=new We,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Rt(){return E===null?G:1}let D=n;function st(R,O){return t.getContext(R,O)}try{let R={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),D===null){let O="webgl2";if(D=st(O,R),D===null)throw st(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Be,Ne,Me,yt,we,Ve,kt,Dt,P,A,H,K,Q,Y,Ie,ae,Ee,Ae,ne,pe,Fe,Re,de,He;function U(){Be=new Q1(D),Be.init(),Re=new I3(D,Be),Ne=new X1(D,Be,e,Re),Me=new R3(D,Be),Ne.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),yt=new n2(D),we=new m3,Ve=new C3(D,Be,Me,we,Ne,Re,yt),kt=new Y1(x),Dt=new $1(x),P=new cm(D),de=new W1(D,P),A=new e2(D,P,yt,de),H=new s2(D,A,P,yt),ne=new i2(D,Ne,Ve),ae=new j1(we),K=new p3(x,kt,Dt,Be,Ne,de,ae),Q=new F3(x,we),Y=new b3,Ie=new w3(Be),Ae=new V1(x,kt,Dt,Me,H,f,l),Ee=new E3(x,H,Ne),He=new U3(D,yt,Ne,Me),pe=new q1(D,Be,yt),Fe=new t2(D,Be,yt),yt.programs=K.programs,x.capabilities=Ne,x.extensions=Be,x.properties=we,x.renderLists=Y,x.shadowMap=Ee,x.state=Me,x.info=yt}U();let ie=new Pl(x,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=Be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(V,z,!1))},this.getSize=function(R){return R.set(V,z)},this.setSize=function(R,O,W=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,z=O,t.width=Math.floor(R*G),t.height=Math.floor(O*G),W===!0&&(t.style.width=R+"px",t.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(V*G,z*G).floor()},this.setDrawingBufferSize=function(R,O,W){V=R,z=O,G=W,t.width=Math.floor(R*W),t.height=Math.floor(O*W),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(ue)},this.setViewport=function(R,O,W,q){R.isVector4?ue.set(R.x,R.y,R.z,R.w):ue.set(R,O,W,q),Me.viewport(C.copy(ue).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Te)},this.setScissor=function(R,O,W,q){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,O,W,q),Me.scissor(L.copy(Te).multiplyScalar(G).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(R){Me.setScissorTest(je=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,W=!0){let q=0;if(R){let B=!1;if(E!==null){let te=E.texture.format;B=te===fo||te===ho||te===uo}if(B){let te=E.texture.type,fe=te===bn||te===hn||te===Gs||te===Vs||te===co||te===lo,ye=Ae.getClearColor(),ge=Ae.getClearAlpha(),Le=ye.r,Oe=ye.g,Pe=ye.b;fe?(m[0]=Le,m[1]=Oe,m[2]=Pe,m[3]=ge,D.clearBufferuiv(D.COLOR,0,m)):(b[0]=Le,b[1]=Oe,b[2]=Pe,b[3]=ge,D.clearBufferiv(D.COLOR,0,b))}else q|=D.COLOR_BUFFER_BIT}O&&(q|=D.DEPTH_BUFFER_BIT),W&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Ae.dispose(),Y.dispose(),Ie.dispose(),we.dispose(),kt.dispose(),Dt.dispose(),H.dispose(),de.dispose(),He.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",zn),ie.removeEventListener("sessionend",bu),Di.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=yt.autoReset,O=Ee.enabled,W=Ee.autoUpdate,q=Ee.needsUpdate,B=Ee.type;U(),yt.autoReset=R,Ee.enabled=O,Ee.autoUpdate=W,Ee.needsUpdate=q,Ee.type=B}function ee(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Z(R){let O=R.target;O.removeEventListener("dispose",Z),_e(O)}function _e(R){ke(R),we.remove(R)}function ke(R){let O=we.get(R).programs;O!==void 0&&(O.forEach(function(W){K.releaseProgram(W)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,W,q,B,te){O===null&&(O=me);let fe=B.isMesh&&B.matrixWorld.determinant()<0,ye=Xf(R,O,W,q,B);Me.setMaterial(q,fe);let ge=W.index,Le=1;if(q.wireframe===!0){if(ge=A.getWireframeAttribute(W),ge===void 0)return;Le=2}let Oe=W.drawRange,Pe=W.attributes.position,Ze=Oe.start*Le,ft=(Oe.start+Oe.count)*Le;te!==null&&(Ze=Math.max(Ze,te.start*Le),ft=Math.min(ft,(te.start+te.count)*Le)),ge!==null?(Ze=Math.max(Ze,0),ft=Math.min(ft,ge.count)):Pe!=null&&(Ze=Math.max(Ze,0),ft=Math.min(ft,Pe.count));let Ct=ft-Ze;if(Ct<0||Ct===1/0)return;de.setup(B,q,ye,W,ge);let vt,gt=pe;if(ge!==null&&(vt=P.get(ge),gt=Fe,gt.setIndex(vt)),B.isMesh)q.wireframe===!0?(Me.setLineWidth(q.wireframeLinewidth*Rt()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(B.isLine){let De=q.linewidth;De===void 0&&(De=1),Me.setLineWidth(De*Rt()),B.isLineSegments?gt.setMode(D.LINES):B.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else B.isPoints?gt.setMode(D.POINTS):B.isSprite&&gt.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ps("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))gt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let De=B._multiDrawStarts,St=B._multiDrawCounts,rt=B._multiDrawCount,fn=ge?P.get(ge).bytesPerElement:1,ds=we.get(q).currentProgram.getUniforms();for(let pn=0;pn<rt;pn++)ds.setValue(D,"_gl_DrawID",pn),gt.render(De[pn]/fn,St[pn])}else if(B.isInstancedMesh)gt.renderInstances(Ze,Ct,B.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,St=Math.min(W.instanceCount,De);gt.renderInstances(Ze,Ct,St)}else gt.render(Ze,Ct)};function bt(R,O,W){R.transparent===!0&&R.side===nt&&R.forceSinglePass===!1?(R.side=Ft,R.needsUpdate=!0,$r(R,O,W),R.side=Ln,R.needsUpdate=!0,$r(R,O,W),R.side=nt):$r(R,O,W)}this.compile=function(R,O,W=null){W===null&&(W=R),p=Ie.get(W),p.init(O),y.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),R!==W&&R.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let q=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let fe=0;fe<te.length;fe++){let ye=te[fe];bt(ye,W,B),q.add(ye)}else bt(te,W,B),q.add(te)}),p=y.pop(),q},this.compileAsync=function(R,O,W=null){let q=this.compile(R,O,W);return new Promise(B=>{function te(){if(q.forEach(function(fe){we.get(fe).currentProgram.isReady()&&q.delete(fe)}),q.size===0){B(R);return}setTimeout(te,10)}Be.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ot=null;function $n(R){ot&&ot(R)}function zn(){Di.stop()}function bu(){Di.start()}let Di=new Rd;Di.setAnimationLoop($n),typeof self<"u"&&Di.setContext(self),this.setAnimationLoop=function(R){ot=R,ie.setAnimationLoop(R),R===null?Di.stop():Di.start()},ie.addEventListener("sessionstart",zn),ie.addEventListener("sessionend",bu),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(O),O=ie.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,O,E),p=Ie.get(R,y.length),p.init(O),y.push(p),j.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),at.setFromProjectionMatrix(j,Pn,O.reversedDepth),N=this.localClippingEnabled,Ye=ae.init(this.clippingPlanes,N),g=Y.get(R,v.length),g.init(),v.push(g),ie.enabled===!0&&ie.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&hc(te,O,-1/0,x.sortObjects)}hc(R,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(J,$),Ge=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Ge&&Ae.addToRenderList(g,R),this.info.render.frame++,Ye===!0&&ae.beginShadows();let W=p.state.shadowsArray;Ee.render(W,R,O),Ye===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let te=O.cameras;if(B.length>0)for(let fe=0,ye=te.length;fe<ye;fe++){let ge=te[fe];vu(q,B,R,ge)}Ge&&Ae.render(R);for(let fe=0,ye=te.length;fe<ye;fe++){let ge=te[fe];xu(g,R,ge,ge.viewport)}}else B.length>0&&vu(q,B,R,O),Ge&&Ae.render(R),xu(g,R,O);E!==null&&T===0&&(Ve.updateMultisampleRenderTarget(E),Ve.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(x,R,O),de.resetDefaultState(),_=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Ye===!0&&ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function hc(R,O,W,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||at.intersectsSprite(R)){q&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);let fe=H.update(R),ye=R.material;ye.visible&&g.push(R,fe,ye,W,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||at.intersectsObject(R))){let fe=H.update(R),ye=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ve.copy(fe.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(ye)){let ge=fe.groups;for(let Le=0,Oe=ge.length;Le<Oe;Le++){let Pe=ge[Le],Ze=ye[Pe.materialIndex];Ze&&Ze.visible&&g.push(R,fe,Ze,W,ve.z,Pe)}}else ye.visible&&g.push(R,fe,ye,W,ve.z,null)}}let te=R.children;for(let fe=0,ye=te.length;fe<ye;fe++)hc(te[fe],O,W,q)}function xu(R,O,W,q){let B=R.opaque,te=R.transmissive,fe=R.transparent;p.setupLightsView(W),Ye===!0&&ae.setGlobalState(x.clippingPlanes,W),q&&Me.viewport(C.copy(q)),B.length>0&&Zr(B,O,W),te.length>0&&Zr(te,O,W),fe.length>0&&Zr(fe,O,W),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function vu(R,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Et(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Ti:bn,minFilter:Xt,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let te=p.state.transmissionRenderTarget[q.id],fe=q.viewport||C;te.setSize(fe.z*x.transmissionResolutionScale,fe.w*x.transmissionResolutionScale);let ye=x.getRenderTarget(),ge=x.getActiveCubeFace(),Le=x.getActiveMipmapLevel();x.setRenderTarget(te),x.getClearColor(k),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),Ge&&Ae.render(W);let Oe=x.toneMapping;x.toneMapping=fi;let Pe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ye===!0&&ae.setGlobalState(x.clippingPlanes,q),Zr(R,W,q),Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ft=0,Ct=O.length;ft<Ct;ft++){let vt=O[ft],gt=vt.object,De=vt.geometry,St=vt.material,rt=vt.group;if(St.side===nt&&gt.layers.test(q.layers)){let fn=St.side;St.side=Ft,St.needsUpdate=!0,yu(gt,W,q,De,St,rt),St.side=fn,St.needsUpdate=!0,Ze=!0}}Ze===!0&&(Ve.updateMultisampleRenderTarget(te),Ve.updateRenderTargetMipmap(te))}x.setRenderTarget(ye,ge,Le),x.setClearColor(k,X),Pe!==void 0&&(q.viewport=Pe),x.toneMapping=Oe}function Zr(R,O,W){let q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,te=R.length;B<te;B++){let fe=R[B],ye=fe.object,ge=fe.geometry,Le=fe.group,Oe=fe.material;Oe.allowOverride===!0&&q!==null&&(Oe=q),ye.layers.test(W.layers)&&yu(ye,O,W,ge,Oe,Le)}}function yu(R,O,W,q,B,te){R.onBeforeRender(x,O,W,q,B,te),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(x,O,W,q,R,te),B.transparent===!0&&B.side===nt&&B.forceSinglePass===!1?(B.side=Ft,B.needsUpdate=!0,x.renderBufferDirect(W,O,q,B,R,te),B.side=Ln,B.needsUpdate=!0,x.renderBufferDirect(W,O,q,B,R,te),B.side=nt):x.renderBufferDirect(W,O,q,B,R,te),R.onAfterRender(x,O,W,q,B,te)}function $r(R,O,W){O.isScene!==!0&&(O=me);let q=we.get(R),B=p.state.lights,te=p.state.shadowsArray,fe=B.state.version,ye=K.getParameters(R,B.state,te,O,W),ge=K.getProgramCacheKey(ye),Le=q.programs;q.environment=R.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(R.isMeshStandardMaterial?Dt:kt).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Le===void 0&&(R.addEventListener("dispose",Z),Le=new Map,q.programs=Le);let Oe=Le.get(ge);if(Oe!==void 0){if(q.currentProgram===Oe&&q.lightsStateVersion===fe)return Mu(R,ye),Oe}else ye.uniforms=K.getUniforms(R),R.onBeforeCompile(ye,x),Oe=K.acquireProgram(ye,ge),Le.set(ge,Oe),q.uniforms=ye.uniforms;let Pe=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),Mu(R,ye),q.needsLights=Yf(R),q.lightsStateVersion=fe,q.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Oe,q.uniformsList=null,Oe}function _u(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=Ys.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Mu(R,O){let W=we.get(R);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Xf(R,O,W,q,B){O.isScene!==!0&&(O=me),Ve.resetTextureUnits();let te=O.fog,fe=q.isMeshStandardMaterial?O.environment:null,ye=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Yt,ge=(q.isMeshStandardMaterial?Dt:kt).get(q.envMap||fe),Le=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!W.morphAttributes.position,Ze=!!W.morphAttributes.normal,ft=!!W.morphAttributes.color,Ct=fi;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ct=x.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gt=vt!==void 0?vt.length:0,De=we.get(q),St=p.state.lights;if(Ye===!0&&(N===!0||R!==M)){let tn=R===M&&q.id===_;ae.setState(q,R,tn)}let rt=!1;q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==St.state.version||De.outputColorSpace!==ye||B.isBatchedMesh&&De.batching===!1||!B.isBatchedMesh&&De.batching===!0||B.isBatchedMesh&&De.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&De.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&De.instancing===!1||!B.isInstancedMesh&&De.instancing===!0||B.isSkinnedMesh&&De.skinning===!1||!B.isSkinnedMesh&&De.skinning===!0||B.isInstancedMesh&&De.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&De.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&De.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&De.instancingMorph===!1&&B.morphTexture!==null||De.envMap!==ge||q.fog===!0&&De.fog!==te||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ae.numPlanes||De.numIntersection!==ae.numIntersection)||De.vertexAlphas!==Le||De.vertexTangents!==Oe||De.morphTargets!==Pe||De.morphNormals!==Ze||De.morphColors!==ft||De.toneMapping!==Ct||De.morphTargetsCount!==gt)&&(rt=!0):(rt=!0,De.__version=q.version);let fn=De.currentProgram;rt===!0&&(fn=$r(q,O,B));let ds=!1,pn=!1,ir=!1,Tt=fn.getUniforms(),xn=De.uniforms;if(Me.useProgram(fn.program)&&(ds=!0,pn=!0,ir=!0),q.id!==_&&(_=q.id,pn=!0),ds||M!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Tt.setValue(D,"projectionMatrix",R.projectionMatrix),Tt.setValue(D,"viewMatrix",R.matrixWorldInverse);let an=Tt.map.cameraPosition;an!==void 0&&an.setValue(D,se.setFromMatrixPosition(R.matrixWorld)),Ne.logarithmicDepthBuffer&&Tt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Tt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,pn=!0,ir=!0)}if(B.isSkinnedMesh){Tt.setOptional(D,B,"bindMatrix"),Tt.setOptional(D,B,"bindMatrixInverse");let tn=B.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Tt.setValue(D,"boneTexture",tn.boneTexture,Ve))}B.isBatchedMesh&&(Tt.setOptional(D,B,"batchingTexture"),Tt.setValue(D,"batchingTexture",B._matricesTexture,Ve),Tt.setOptional(D,B,"batchingIdTexture"),Tt.setValue(D,"batchingIdTexture",B._indirectTexture,Ve),Tt.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&Tt.setValue(D,"batchingColorTexture",B._colorsTexture,Ve));let vn=W.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ne.update(B,W,fn),(pn||De.receiveShadow!==B.receiveShadow)&&(De.receiveShadow=B.receiveShadow,Tt.setValue(D,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(xn.envMap.value=ge,xn.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(xn.envMapIntensity.value=O.environmentIntensity),pn&&(Tt.setValue(D,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&jf(xn,ir),te&&q.fog===!0&&Q.refreshFogUniforms(xn,te),Q.refreshMaterialUniforms(xn,q,G,z,p.state.transmissionRenderTarget[R.id]),Ys.upload(D,_u(De),xn,Ve)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ys.upload(D,_u(De),xn,Ve),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Tt.setValue(D,"center",B.center),Tt.setValue(D,"modelViewMatrix",B.modelViewMatrix),Tt.setValue(D,"normalMatrix",B.normalMatrix),Tt.setValue(D,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let tn=q.uniformsGroups;for(let an=0,dc=tn.length;an<dc;an++){let Li=tn[an];He.update(Li,fn),He.bind(Li,fn)}}return fn}function jf(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function Yf(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,O,W){let q=we.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=O,we.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let W=we.get(R);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};let Kf=D.createFramebuffer();this.setRenderTarget=function(R,O=0,W=0){E=R,S=O,T=W;let q=!0,B=null,te=!1,fe=!1;if(R){let ge=we.get(R);if(ge.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(ge.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(ge.__hasExternalTextures)Ve.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Pe=R.depthTexture;if(ge.__boundDepthTexture!==Pe){if(Pe!==null&&we.has(Pe)&&(R.width!==Pe.image.width||R.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}let Le=R.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(fe=!0);let Oe=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?B=Oe[O][W]:B=Oe[O],te=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?B=we.get(R).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[W]:B=Oe,C.copy(R.viewport),L.copy(R.scissor),F=R.scissorTest}else C.copy(ue).multiplyScalar(G).floor(),L.copy(Te).multiplyScalar(G).floor(),F=je;if(W!==0&&(B=Kf),Me.bindFramebuffer(D.FRAMEBUFFER,B)&&q&&Me.drawBuffers(R,B),Me.viewport(C),Me.scissor(L),Me.setScissorTest(F),te){let ge=we.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,ge.__webglTexture,W)}else if(fe){let ge=O;for(let Le=0;Le<R.textures.length;Le++){let Oe=we.get(R.textures[Le]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Le,Oe.__webglTexture,W,ge)}}else if(R!==null&&W!==0){let ge=we.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ge.__webglTexture,W)}_=-1},this.readRenderTargetPixels=function(R,O,W,q,B,te,fe,ye=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge){Me.bindFramebuffer(D.FRAMEBUFFER,ge);try{let Le=R.textures[ye],Oe=Le.format,Pe=Le.type;if(!Ne.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&W>=0&&W<=R.height-B&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ye),D.readPixels(O,W,q,B,Re.convert(Oe),Re.convert(Pe),te))}finally{let Le=E!==null?we.get(E).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(R,O,W,q,B,te,fe,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&fe!==void 0&&(ge=ge[fe]),ge)if(O>=0&&O<=R.width-q&&W>=0&&W<=R.height-B){Me.bindFramebuffer(D.FRAMEBUFFER,ge);let Le=R.textures[ye],Oe=Le.format,Pe=Le.type;if(!Ne.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,te.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ye),D.readPixels(O,W,q,B,Re.convert(Oe),Re.convert(Pe),0);let ft=E!==null?we.get(E).__webglFramebuffer:null;Me.bindFramebuffer(D.FRAMEBUFFER,ft);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ed(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,te),D.deleteBuffer(Ze),D.deleteSync(Ct),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,W=0){let q=Math.pow(2,-W),B=Math.floor(R.image.width*q),te=Math.floor(R.image.height*q),fe=O!==null?O.x:0,ye=O!==null?O.y:0;Ve.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,fe,ye,B,te),Me.unbindTexture()};let Jf=D.createFramebuffer(),Zf=D.createFramebuffer();this.copyTextureToTexture=function(R,O,W=null,q=null,B=0,te=null){te===null&&(B!==0?(Ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let fe,ye,ge,Le,Oe,Pe,Ze,ft,Ct,vt=R.isCompressedTexture?R.mipmaps[te]:R.image;if(W!==null)fe=W.max.x-W.min.x,ye=W.max.y-W.min.y,ge=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,Oe=W.min.y,Pe=W.isBox3?W.min.z:0;else{let vn=Math.pow(2,-B);fe=Math.floor(vt.width*vn),ye=Math.floor(vt.height*vn),R.isDataArrayTexture?ge=vt.depth:R.isData3DTexture?ge=Math.floor(vt.depth*vn):ge=1,Le=0,Oe=0,Pe=0}q!==null?(Ze=q.x,ft=q.y,Ct=q.z):(Ze=0,ft=0,Ct=0);let gt=Re.convert(O.format),De=Re.convert(O.type),St;O.isData3DTexture?(Ve.setTexture3D(O,0),St=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ve.setTexture2DArray(O,0),St=D.TEXTURE_2D_ARRAY):(Ve.setTexture2D(O,0),St=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let rt=D.getParameter(D.UNPACK_ROW_LENGTH),fn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ds=D.getParameter(D.UNPACK_SKIP_PIXELS),pn=D.getParameter(D.UNPACK_SKIP_ROWS),ir=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Le),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Pe);let Tt=R.isDataArrayTexture||R.isData3DTexture,xn=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let vn=we.get(R),tn=we.get(O),an=we.get(vn.__renderTarget),dc=we.get(tn.__renderTarget);Me.bindFramebuffer(D.READ_FRAMEBUFFER,an.__webglFramebuffer),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,dc.__webglFramebuffer);for(let Li=0;Li<ge;Li++)Tt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(R).__webglTexture,B,Pe+Li),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(O).__webglTexture,te,Ct+Li)),D.blitFramebuffer(Le,Oe,fe,ye,Ze,ft,fe,ye,D.DEPTH_BUFFER_BIT,D.NEAREST);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||we.has(R)){let vn=we.get(R),tn=we.get(O);Me.bindFramebuffer(D.READ_FRAMEBUFFER,Jf),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zf);for(let an=0;an<ge;an++)Tt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vn.__webglTexture,B,Pe+an):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vn.__webglTexture,B),xn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,te,Ct+an):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,te),B!==0?D.blitFramebuffer(Le,Oe,fe,ye,Ze,ft,fe,ye,D.COLOR_BUFFER_BIT,D.NEAREST):xn?D.copyTexSubImage3D(St,te,Ze,ft,Ct+an,Le,Oe,fe,ye):D.copyTexSubImage2D(St,te,Ze,ft,Le,Oe,fe,ye);Me.bindFramebuffer(D.READ_FRAMEBUFFER,null),Me.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else xn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(St,te,Ze,ft,Ct,fe,ye,ge,gt,De,vt.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(St,te,Ze,ft,Ct,fe,ye,ge,gt,vt.data):D.texSubImage3D(St,te,Ze,ft,Ct,fe,ye,ge,gt,De,vt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,te,Ze,ft,fe,ye,gt,De,vt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,te,Ze,ft,vt.width,vt.height,gt,vt.data):D.texSubImage2D(D.TEXTURE_2D,te,Ze,ft,fe,ye,gt,De,vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ds),D.pixelStorei(D.UNPACK_SKIP_ROWS,pn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ir),te===0&&O.generateMipmaps&&D.generateMipmap(St),Me.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){S=0,T=0,E=null,Me.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Ai=[[-6,14,506,"gate"],[-14,27,438],[-50,41,371],[-61,16,302],[-34,41,244],[4,78,182,"arcade"],[10,59,120],[-8,25,57,"hall"],[-41,16,5],[-92,31,-15],[-149,58,12,"medicine"],[-185,52,88],[-228,33,158],[-254,22,214,"canteen"],[-257,23,263],[-276,37,308],[-329,58,330],[-384,68,291],[-417,61,223,"graduate"],[-387,39,127],[-354,27,44,"garden"],[-344,49,-46],[-388,57,-128],[-390,68,-210,"west"],[-326,58,-268],[-247,56,-251],[-199,25,-184,"lattice"],[-155,46,-118],[-97,58,-98,"beacon"],[-12,65,-112],[3,61,-194],[-16,30,-285],[-10,18,-351,"north"],[53,36,-396],[134,56,-387],[218,45,-339,"training"],[311,37,-305],[393,57,-302],[452,60,-249,"college"],[437,48,-181],[379,51,-133],[327,33,-88,"research"],[312,20,-16],[329,41,64,"stadium"],[386,47,126],[438,36,161],[458,14,222,"field"],[426,22,272],[337,49,271],[248,23,273,"eastWater"],[176,34,320],[126,64,390,"conference"],[121,50,466],[93,24,535],[38,13,555],[5,11,539]],Bn=new I(0,1,0),N3=[...Ai.slice(0,9),[-98,32,-6],[-152,49,-53],[-165,46,-115,"lattice"],[-116,57,-135],[-48,72,-119,"beacon"],[37,52,-146],[113,48,-117],[163,64,-53,"research"],[170,51,24],[155,42,115],[193,53,196],[198,28,270,"eastWater"],...Ai.slice(50)],O3=[Ai[0],[-41,25,441],[-108,42,392],[-181,32,350],[-255,26,325,"canteen"],...Ai.slice(16,29),[-35,61,-79],[-25,26,-10,"hall"],[6,17,58],[38,44,131,"arcade"],[49,63,213],[62,21,299],[86,41,368,"conference"],[108,42,446],...Ai.slice(53)],B3=[Ai[0],[16,31,441],[54,64,368],[66,21,302],[54,54,232],[4,89,178,"arcade"],[-35,58,114],[-29,25,40,"hall"],[-50,20,-18],[-48,51,-83,"beacon"],[5,75,-146],[9,52,-221],...Ai.slice(31)],k3=[["gate","南门 · 校前广场","SOUTH GATE",0,186,[-6,1,360],.17,[-6,9,476]],["arcade","学术环","ACADEMIC RING",94,72,[-83,20,95],.86],["hall","学术会堂","ACADEMIC HALL",65,83,[55,11,-23],.97],["medicine","基础医学楼","BASIC MEDICINE",52,86,[-152,23,124],.53],["canteen","C 区食堂","C17  /  C18  DINING",65,71,[-212,10,272],.9,[-229,10,253]],["graduate","C 区研究生宿舍","GRADUATE RESIDENCES",93,81,[-346,30,165],.77],["garden","讲席教授公寓","GARDEN RESIDENCES",72,63,[-403,9,27],.56],["west","F 区公寓","F DISTRICT",118,84,[-347,33,-241],.78],["lattice","西侧水环","WEST WATERWAY",76,35,[-185,0,-165],.17],["beacon","图书中心 · 标志塔","LIBRARY  /  BEACON",103,119,[-36,53,-201],.98],["north","北门","NORTH GATE",100,87,[-6,9,-497],.65],["training","实验实训楼","LABS  /  TRAINING",117,53,[239,22,-397],.53],["college","H 区本科生书院","RESIDENTIAL COLLEGES",111,96,[418,20,-206],.79],["research","科研中心","RESEARCH CENTER",86,45,[227,23,-75],.68],["stadium","综合体育馆","SPORTS CENTER",94,79,[425,16,54],.92],["field","操场","ATHLETICS FIELD",134,52,[446,0,246],.57,[456,0,217]],["eastWater","东侧水环","EAST WATERWAY",80,69,[210,1,278],.17],["conference","学术交流中心","CONFERENCE CENTER",95,77,[177,24,444],.91,[166,16,453]]],z3=new Set(["gate","garden","lattice","field","eastWater","west"]);function Jo(s,e,t,n){let i=new Si(t.map(([f,m,b])=>new I(f,m,b)),!0);i.arcLengthDivisions=t.length*256;let r=i.getLengths(),a=i.getLength(),o=f=>i.getPointAt(ht.euclideanModulo(f,a)/a),l=[];for(let[f,m]of t.entries()){if(!m[3])continue;let[b,g,p,v,y,x,w,S=x]=k3.find(([M])=>M===m[3]),T=r[f*256],E=T-v,_=l.at(-1);_&&_.end>E&&(_.end=(_.end+E)/2),l.push({id:b,name:g,subtitle:p,center:T,focus:w,area:z3.has(b),start:Math.max(E,_?.end??0),end:T+y,aim:new I(...x),pin:new I(...S)})}let c=f=>ht.smootherstep(f,0,1);function h(f){let m=l.find(p=>f>=p.start&&f<p.end);if(!m)return null;let b=(m.end-m.start)*.43,g=c((f-m.start)/b)*c((m.end-f)/b);return{stop:m,weight:g,progress:(f-m.start)/(m.end-m.start)}}function u(f){let m=o(f),b=o(f+1).sub(o(f-1)).normalize(),g=b.clone().cross(Bn).normalize(),p=o(f+15).add(o(f-15)).addScaledVector(m,-2).dot(g);g.applyAxisAngle(b,.58*Math.tanh(p*.24));let v=g.clone().cross(b);return{p:m,forward:b,right:g,normal:v,rot:new It().setFromRotationMatrix(new oe().makeBasis(g,v,b.clone().negate()))}}function d(f,m){let b=0,g=1/0;for(let p=0;p<a;p+=2){let v=o(p),y=(v.x-f)**2+(v.z-m)**2;y<g&&(g=y,b=p)}return b}return{id:s,name:e,length:a,stops:l,cruise:n,at:o,basis:u,section:h,nearestDistance:d}}var Zo=[Jo("campus","全校环线",Ai),Jo("academic","学术环线",N3,29),Jo("west","西区水岸",O3,34),Jo("east","东区飞驰",B3,43)];function H3({length:s,at:e,basis:t,section:n},i){let{p:r,normal:a,forward:o}=t(i),l=r.clone().addScaledVector(a,2.08),c=e(i+17).addScaledVector(a,1.26).sub(l).normalize();if(i>s-216){let w=ht.smootherstep(i,s-216,s-104)*(1-ht.smootherstep(i,s-56,s)),S=new I(-6,9,480).sub(l).normalize(),T=new It().setFromUnitVectors(c,S);c.applyQuaternion(new It().slerp(T,.83*w))}let h=n(i),u=a.clone().lerp(Bn,.43);if(!h||!h.stop.focus)return{direction:c,roll:u,zoom:0};let{stop:d,weight:f}=h,m=d.aim.clone().sub(l).normalize(),b=new It().setFromUnitVectors(c,m),g=2*Math.acos(ht.clamp(b.w,-1,1)),p=ht.smoothstep(m.dot(o),-.88,-.24),v=f*d.focus*p,y=v*Math.min(1,1.52/Math.max(g,.001));c.applyQuaternion(new It().slerp(b,y)),u.lerp(Bn,v);let x=d.id==="beacon"||d.id==="college"?.26:1;return{direction:c,roll:u,zoom:v*x}}function Ld(s){let{length:e}=s,t=Math.ceil(e/2),n=Array.from({length:t},(r,a)=>H3(s,e*a/t)),i=n.map((r,a)=>{let o=new I,l=new I,c=0,h=0;for(let u=-24;u<=24;u++){let d=n[(a+u+t)%t],f=Math.exp(-.5*(u/8.6)**2);o.addScaledVector(d.direction,f),l.addScaledVector(d.roll,f),c+=f*d.zoom,h+=f}return{direction:o.normalize(),roll:l.normalize(),zoom:c/h}});return(r,a,o)=>{let l=r*t/e,c=i[Math.floor(l)],h=i[(Math.floor(l)+1)%t],u=l%1,d=ht.lerp(c.zoom,h.zoom,u);return a.fov=ht.lerp(65+o*.25,55,d),a.up.lerpVectors(c.roll,h.roll,u),new I().lerpVectors(c.direction,h.direction,u).add(a.position)}}var Yr=new I;function Sn(s,e,t,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Yr.copy(e),Yr[n]=0,Yr.normalize();let c=.5*a/(a+o),h=1-Yr.angleTo(s)/l;return Math.sign(Yr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var $o=class s extends Lt{constructor(e=1,t=1,n=1,i=2,r=.1){let a=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,b=new I,g=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:b.set(1,0,0),f[v+0]=Sn(b,c,"z","y",r,n),f[v+1]=1-Sn(b,c,"y","z",r,t);break;case 1:b.set(-1,0,0),f[v+0]=1-Sn(b,c,"z","y",r,n),f[v+1]=1-Sn(b,c,"y","z",r,t);break;case 2:b.set(0,1,0),f[v+0]=1-Sn(b,c,"x","z",r,e),f[v+1]=Sn(b,c,"z","x",r,n);break;case 3:b.set(0,-1,0),f[v+0]=1-Sn(b,c,"x","z",r,e),f[v+1]=1-Sn(b,c,"z","x",r,n);break;case 4:b.set(0,0,1),f[v+0]=1-Sn(b,c,"x","y",r,e),f[v+1]=1-Sn(b,c,"y","x",r,t);break;case 5:b.set(0,0,-1),f[v+0]=Sn(b,c,"x","y",r,e),f[v+1]=1-Sn(b,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Qo=(...s)=>new I(...s);function Qs(s,e=5724247){let t=new Dr({color:s,shininess:52,specular:e});return t.userData.track=!0,t}var Zs=Qs(14237473),$s=Qs(1188920,3160386),ec=Qs(9610926,16777215),Fd=Qs(15656401),Ll=new Gt({color:16764267}),Fl=new Gt({color:14745599}),Js=Qs(1185825,2369071),G3=Qs(3560040),Ud=19;function Nd(s,{basis:e,length:t}){let n=new xt,i=new Kt(1,1,1,10),r=Math.ceil(t/1.28);function a(S,T){S.setMatrixAt(S.count++,T)}function o(S,T,E){let _=new Mt(S,T,E);return s.add(_),_.count=0,_}let l=o(i,ec,2*r),c=o(i,Zs,2*r),h=o(new Lt(2.06,.108,.173),$s,r),u=o(new Lt(1.96,.031,.083),Ll,Math.ceil(r/8)),d=o(i,Zs,r),f=o(new Kt(1,1,1,6),$s,2*r),m=Math.ceil(r/Ud),b=o(i,G3,m*4),g=o(i,ec,m),p=o(i,Fl,m);function v(S,T,E,_){let M=E.clone().sub(T);n.position.lerpVectors(T,E,.5),n.scale.set(_,M.length()+.006,_),n.quaternion.setFromUnitVectors(Bn,M.normalize()),n.updateMatrix(),a(S,n.matrix)}let y=(S,T,E)=>S.p.clone().addScaledVector(S.right,T).addScaledVector(S.normal,E),x=Qo(1,1,1),w=e(0);for(let S=0;S<r;S++){let T=e((S+1)*t/r);for(let E of[-1,1])v(l,y(w,E*.88,0),y(T,E*.88,0),.078),v(c,y(w,E*.88,-.13),y(T,E*.88,-.13),.105),v(f,y(w,E*.82,-.22),y(T,0,-.72),.054);if(v(d,y(w,0,-.72),y(T,0,-.72),.19),a(h,new oe().compose(y(w,0,-.215),w.rot,x)),S%8===0&&a(u,new oe().compose(y(w,0,-.149),w.rot,x)),S%Ud===0){let E=y(w,0,-.75).addScaledVector(Bn,-4.6),_=M=>E.clone().addScaledVector(Bn,M);if(Math.abs(E.x-455.24)<36&&Math.abs(E.z-195.53)<54)for(let M of[-1,1]){let C=Qo(455.24+44*M,0,E.z);v(b,E,C,.39)}else v(b,E,Qo(E.x,-4,E.z),.36);for(let M of[-1,1])v(b,_(-.18),y(e(S*t/r+M*3.8),0,-.72),.19);v(g,_(-.98),_(-.46),.41),v(p,_(-.9),_(-.77),.416)}w=T}}function Od(){let s=new lt;function e(i,r,a,o,l){let c=new Ce(i,r);return c.position.set(a,o,l),s.add(c),c}function t(i,r,a,o,l,c,h,u=.035){return e(new $o(o,l,c,2,u),h,i,r,a)}function n(i,r,a){let o=new Si(i.map(l=>Qo(...l)));return e(new Pr(o,32,r,12,!1),a,0,0,0)}t(0,.37,0,1.91,.33,2.7,$s,.13),t(0,.56,0,2,.38,2.71,Zs,.16),t(0,.74,-1.07,1.96,.54,.56,Zs,.19).rotation.x=-.21,t(0,.915,-1.08,1.85,.27,.46,$s,.13),t(0,.77,-1.356,1.55,.063,.038,Fl),t(0,.6,1.31,1.75,.21,.12,Js),t(0,.67,1.36,.86,.04,.04,Ll);for(let i of[-1,1]){let r=i*.925;t(r,.8,0,.17,.59,2.5,Zs,.076),t(r,1.05,0,.19,.12,2.25,Fd,.05),t(r*1.09,.64,0,.026,.064,2.29,Fd),t(r*.69,.55,1.37,.4,.073,.043,Fl);let a=i*.432;t(a,.794,.23,.74,.19,1.12,Js,.093),t(a,1.274,.77,.785,1.07,.259,$s,.126).rotation.x=.15,t(a,1.65,.85,.66,.467,.3,Zs,.13),t(a,1.66,.74,.52,.36,.16,Js,.08);for(let o of[-1,1]){let l=a+o*.266;n([[l,1.51,.77],[l,1.55,.49],[l,1.22,.23],[l,1.07,.12],[l,.84,.17]],.071,Js);let c=o*.93;e(new Kt(.16,.16,.23,20),Js,r*.95,.238,c).rotation.z=Math.PI/2,e(new Kt(.105,.105,.24,20),ec,r*.95,.238,c).rotation.z=Math.PI/2}}n([[-.78,.79,-.86],[-.71,1.086,-.91],[-.55,1.132,-.92],[0,1.14,-.92],[.55,1.132,-.92],[.71,1.086,-.91],[.78,.79,-.86]],.038,ec);for(let i of[-1,1]){let r=.389*i;e(new Kt(.054,.054,.32,20),Js,r,1.138,-.92).rotation.z=Math.PI/2;for(let a of[-.167,.167])e(new Kt(.056,.056,.019,20),Ll,r+a,1.138,-.92).rotation.z=Math.PI/2;for(let a=0;a<11;a++)e(new Kt(.056,.056,.008,18),$s,r+(a-5)*.026,1.138,-.92).rotation.z=Math.PI/2}return s}var V3="#0a1f2e",tc="#d4ff62";function W3(s,e,t,n,i,r=0){s.save(),s.translate(e,t),s.font='900 23px "Noto Sans CJK SC", sans-serif';let a=Math.max(138,s.measureText(n).width+37,i.length*6.9+26);return s.fillStyle=V3+"ec",s.beginPath(),s.moveTo(0,0),s.lineTo(a,0),s.lineTo(a,43),s.lineTo(a-12,55),s.lineTo(0,55),s.closePath(),s.fill(),s.fillStyle=tc,s.fillRect(0,0,3,55),s.fillStyle="#fff",s.textAlign="left",s.fillText(n,14,28),s.fillStyle=tc,s.font="bold 9.5px Arial,sans-serif",s.letterSpacing="1.2px",s.fillText(i,15,44,a-27),s.fillRect(0,53,(a-12)*r,2),s.restore(),a}function Bd(s,e,t,n,{stop:i,weight:r,progress:a},o,l){if(r<=0)return;if(s.save(),s.shadowBlur=0,s.globalAlpha=Math.min(1,r*3.5),i.area){let y=Math.max(25,e*.046),x=t*.55;s.translate(y,x+(1-r)*6),t>e&&s.scale(1.38,1.38),s.shadowColor="#081623",s.shadowBlur=7,s.shadowOffsetY=1,s.font='900 23px "Noto Sans CJK SC", sans-serif',s.fillStyle="#ffffff",s.textAlign="left";let w=s.measureText(i.name).width+34,S=s.createLinearGradient(0,0,w+43,0);S.addColorStop(0,"#0a1f2eef"),S.addColorStop(1,"#0a1f2e00"),s.fillStyle=S,s.fillRect(0,-5,w+43,43),s.fillStyle=tc,s.fillRect(0,-5,3,43),s.fillStyle="#fff",s.fillText(i.name,13,25),s.restore();return}let c=i.pin.clone().project(n),h=(c.x+1)*e/2,u=(1-c.y)*t/2,d=o&&i.focus>.4&&c.z<1&&c.z>0&&h>22&&h<e-22&&u>l+4&&u<t*.73,m=t>e?1.47:1,b=Math.max(25,e*.046),p=(o&&i.focus>.4?Math.max(l+4,t*.202):t*.54)+(1-r)*9;s.save(),s.translate(b,p),s.scale(m,m);let v=W3(s,0,0,i.name,i.subtitle,a)*m;if(s.restore(),d&&h>b+v+18&&r>.65){s.globalAlpha*=Math.min(1,(r-.65)/.22,(t*.73-u)/22,(h-b-v-18)/26);let y=b+v,x=p+20*m;s.lineWidth=1.25,s.lineJoin="round",s.strokeStyle="#ffffffec",s.shadowColor="#001328",s.shadowBlur=4,s.beginPath(),s.moveTo(y,x),s.lineTo(y+(h-y)*.5,x),s.lineTo(h,u),s.stroke();let w=a*3%1;s.strokeStyle=tc,s.lineWidth=1.8,s.beginPath(),s.arc(h,u,7,0,Math.PI*2),s.stroke(),s.fillStyle="#fff",s.beginPath(),s.arc(h,u,3,0,Math.PI*2),s.fill(),s.globalAlpha*=1-w,s.beginPath(),s.arc(h,u,10+12*w,0,Math.PI*2),s.stroke()}s.restore()}var Ul={fps:60,distance:[0,.00667,.02,.04,.06667,.1,.14,.18667,.24,.3,.36667,.44,.52,.60667,.7,.8,.90667,1.02,1.14,1.26667,1.4,1.54,1.68667,1.84,2,2.16667,2.34,2.52,2.70666,2.89999,3.09997,3.30661,3.5199,3.73983,3.9664,4.1996,4.43943,4.68586,4.9389,5.19852,5.46472,5.73748,6.01678,6.3026,6.59493,6.89374,7.19901,7.51071,7.82883,8.15332,8.48417,8.82134,9.1648,9.51451,9.87044,10.23255,10.60079,10.97514,11.35554,11.74195,12.13433,12.53262,12.93678,13.34676,13.7625,14.18396,14.61108,15.0438,15.48207,15.92584,16.37505,16.82963,17.28954,17.75471,18.22509,18.70062,19.18124,19.6669,20.15755,20.65312,21.15357,21.65885,22.1689,22.68368,23.20315,23.72726,24.25598,24.78926,25.32709,25.86942,26.41624,26.96753,27.52327,28.08346,28.64809,29.21717,29.79069,30.36866,30.95107,31.53793,32.12923,32.72497,33.32516,33.92979,34.53887,35.15239,35.77036,36.39277,37.01963,37.65093,38.28667,38.92686,39.5715,40.22057,40.8741,41.53206,42.19447,42.86133,43.53263,44.20837,44.88856,45.5732,46.26228,46.9558,47.65376,48.35618,49.06303,49.77433,50.49008,51.21027,51.9349,52.66398,53.3975,54.13547,54.87788,55.62473,56.37603,57.13178,57.89197,58.6566,59.42568,60.19908,60.97645,61.75745,62.54178,63.32917,64.11935,64.9121,65.7072,66.50446,67.30369,68.10473,68.90744,69.71167,70.51729,71.32419,72.13227,72.94142,73.75155,74.56259,75.37446,76.18708,77.0004,77.81436,78.6289,79.44398,80.25955,81.07557,81.892,82.70881,83.52597,84.34344,85.16121,85.97924,86.79752,87.61602,88.43473,89.25363,90.0727,90.89193,91.7113,92.53081,93.35044,94.17018,94.99002,95.80996,96.62998,97.45009,98.27026,99.0905,99.91081,100.73117,101.55158,102.37203,103.19253,104.01307,104.83364,105.65425,106.47489,107.29556,108.11625,108.93696,109.7577,110.57846,111.39923,112.22002,113.04083,113.86164,114.68248,115.50332,116.32418,117.14504,117.96591,118.78679,119.60768,120.42858,121.24948,122.07039,122.8913,123.71222,124.53314,125.35407,126.175,126.99594,127.81687,128.63781,129.45876,130.2797,131.10065,131.9216,132.74255,133.5635,134.38446,135.20541,136.02637,136.84733,137.66829,138.48925,139.31021,140.13117,140.95214,141.7731,142.59407,143.41505,144.23608,145.05718,145.87836,146.69965,147.52106,148.34263,149.16436,149.9863,150.80846,151.63088,152.45357,153.27654,154.0998,154.92338,155.74727,156.57148,157.39602,158.22088,159.04606,159.87158,160.69741,161.52357,162.35004,163.17682,164.00391,164.8313,165.65898,166.48694,167.31519,168.1437,168.97248,169.80151,170.63079,171.46031,172.29006,173.12002,173.95021,174.78059,175.61117,176.44194,177.27289,178.10401,178.93529,179.76673,180.59831,181.43003,182.26188,183.09385,183.92594,184.75813,185.59042,186.4228,187.25541,188.08851,188.92234,189.75712,190.59302,191.43022,192.26887,193.10909,193.951,194.79472,195.64033,196.48794,197.33762,198.18945,199.04349,199.89979,200.75842,201.61941,202.48282,203.34867,204.21701,205.08785,205.96122,206.83714,207.71563,208.59671,209.48038,210.36666,211.25543,212.14618,213.03841,213.93168,214.82556,215.71967,216.61365,217.50717,218.39992,219.29162,220.18199,221.0708,221.95781,222.8428,223.72559,224.60607,225.48413,226.35966,227.23258,228.10279,228.97022,229.83478,230.6964,231.55498,232.41045,233.26273,234.11174,234.95741,235.79975,236.63876,237.47444,238.30678,239.13578,239.96146,240.7838,241.60281,242.41848,243.23083,244.03983,244.84551,245.64785,246.44686,247.24253,248.03487,248.82388,249.60956,250.3919,251.17091,251.94658,252.71892,253.48793,254.25361,255.01595,255.77496,256.53063,257.28297,258.03198,258.77765,259.52,260.259,260.99468,261.72702,262.45603,263.1817,263.90404,264.62305,265.33873,266.05107,266.76008,267.46575,268.16809,268.8671,269.56278,270.25512,270.94413,271.6298,272.31214,272.99115,273.66683,274.33917,275.00817,275.67385,276.33619,276.9952,277.65087,278.30322,278.95222,279.5979,280.24024,280.87925,281.51492,282.14726,282.77627,283.40195,284.02429,284.6433,285.25897,285.87131,286.48032,287.086,287.68834,288.28735,288.88302,289.47536,290.06437,290.65004,291.23239,291.81139,292.38707,292.95941,293.52842,294.09409,294.65643,295.21554,295.77168,296.32509,296.87602,297.42466,297.9712,298.51583,299.05869,299.59994,300.13971,300.67813,301.2153,301.75133,302.28632,302.82035,303.3535,303.88585,304.41746,304.9484,305.47872,306.00846,306.53769,307.06644,307.59475,308.12266,308.65021,309.17742,309.70431,310.23093,310.75728,311.2834,311.8093,312.335,312.86051,313.38586,313.91106,314.43611,314.96103,315.48584,316.01053,316.53513,317.05964,317.58406,318.1084,318.63268,319.15688,319.68104,320.20513,320.72918,321.25318,321.77714,322.30106,322.82495,323.3488,323.87262,324.39642,324.92019,325.44394,325.96767,326.49138,327.01507,327.53875,328.06241,328.58606,329.1097,329.63332,330.15693,330.68054,331.20414,331.72772,332.2513,332.77488,333.29845,333.82201,334.34556,334.86912,335.39266,335.91621,336.43975,336.96329,337.48682,338.01035,338.53388,339.0574,339.58093,340.10445,340.62797,341.15149,341.67501,342.19852,342.72203,343.24555,343.76906,344.29257,344.81608,345.33959,345.8631,346.38661,346.91011,347.43362,347.95713,348.48063,349.00414,349.52764,350.05114,350.57465,351.09815,351.62166,352.14516,352.66866,353.19216,353.71567,354.23917,354.76267,355.28617,355.80967,356.33317,356.85668,357.38018,357.90368,358.42718,358.95068,359.47418,359.99768,360.52118,361.04468,361.56818,362.09168,362.61518,363.13869,363.66219,364.18569,364.70919,365.23269,365.75619,366.27969,366.80319,367.32669,367.85019,368.37369,368.89719,369.42069,369.94419,370.46769,370.99119,371.51469,372.03819,372.56169,373.08519,373.60869,374.13219,374.65569,375.17919,375.70269,376.22619,376.74969,377.27319,377.79669,378.32019,378.84369,379.36719,379.89069,380.41419,380.93769,381.46119,381.98469,382.50819,383.03169,383.55519,384.07869,384.60219,385.12569,385.64919,386.17269,386.69619,387.21969,387.74319,388.26669,388.79019,389.31369,389.83719,390.36069,390.88419,391.40769,391.93119,392.45469,392.97819,393.50169,394.02519,394.54869,395.07219,395.59569,396.11919,396.64269,397.16619,397.68969,398.21319,398.73669,399.26019,399.78369,400.30719,400.83069,401.35419,401.87769,402.40119,402.92469,403.44819,403.97169,404.49519,405.01869,405.54219,406.06569,406.58919,407.11269,407.63619,408.15969,408.68319,409.20669,409.73019,410.25369,410.77719,411.30069,411.82419,412.34769,412.87119,413.39469,413.91819,414.44169,414.96519,415.48869,416.01219,416.53569,417.05919,417.58269,418.10619,418.62969,419.15319,419.67669,420.20019,420.72369,421.24719,421.77069,422.29419,422.81769,423.34119,423.86469,424.38819,424.91169,425.43519,425.95869,426.48219,427.00569,427.52919,428.05269,428.57619,429.09969,429.62319,430.14669,430.67019,431.19369,431.71719,432.24069,432.76419,433.28769,433.81119,434.33469,434.85819,435.38169,435.90519,436.42869,436.95219,437.47569,437.99919,438.52269,439.04619,439.56969,440.09319,440.61669,441.14019,441.66369,442.18719,442.71069,443.23419,443.75769,444.28119,444.80469,445.32819,445.85169,446.37519,446.89869,447.42219,447.94236,448.45919,448.97269,449.48286,449.98969,450.49319,450.99336,451.49019,451.98369,452.47387,452.96102,453.44537,453.92717,454.40663,454.88395,455.35929,455.83283,456.30472,456.77509,457.24408,457.71179,458.17833,458.6438,459.10829,459.57188,460.03465,460.49666,460.95798,461.41867,461.87877,462.33834,462.79742,463.25605,463.71427,464.17211,464.62961,465.08679,465.54368,466.00031,466.45669,466.91285,467.3688,467.82457,468.28016,468.7356,469.19089,469.64605,470.10108,470.55601,471.01083,471.46556,471.92021,472.37477,472.82927,473.28369,473.73806,474.19237,474.64663,475.10084,475.55501,476.00915,476.46324,476.9173,477.37134,477.82534,478.27932,478.73328,479.18721,479.64112,480.09502,480.5489,481.00277,481.45662,481.91046,482.36429,482.8181,483.27191,483.72571,484.1795,484.63328,485.08706,485.54083,485.99459,486.44835,486.9021,487.35585,487.8096,488.26334,488.71708,489.17081,489.62454,490.07827,490.532,490.98572,491.43944,491.89316,492.34688,492.8006,493.25432,493.70803,494.16174,494.61546,495.06917,495.52288,495.97659,496.4303,496.884,497.33771,497.79142,498.24512,498.69883,499.15253,499.60624,500.05994,500.51365,500.96735,501.42105,501.87476,502.32846,502.78216,503.23586,503.68957,504.14327,504.59697,505.05067,505.50437,505.95808,506.41178,506.86548,507.31918,507.77288,508.22658,508.68028,509.13398,509.58768,510.04138,510.49508,510.94878,511.40249,511.85619,512.30989,512.76359,513.21729,513.67099,514.12469,514.57839,515.03209,515.48579,515.93949,516.39319,516.84689,517.30059,517.75429,518.20799,518.66169,519.11539,519.56909,520.02279,520.47649,520.93019,521.38389,521.83759,522.29129,522.74499,523.19869,523.65239,524.10609,524.55979,525.01349,525.46719,525.92089,526.37459,526.82829,527.28199,527.73569,528.18939,528.64309,529.09679,529.55049,530.00419,530.45789,530.91159,531.36529,531.81899,532.27269,532.72639,533.18009,533.63379,534.08749,534.54119,534.99489,535.44859,535.90229,536.35599,536.80969,537.26339,537.71709,538.17079,538.62449,539.07819,539.53189,539.98559,540.43929,540.89299,541.34669,541.80039,542.25409,542.70779,543.16149,543.61519,544.06889,544.52259,544.97629,545.42999,545.88369,546.33739,546.79109,547.24479,547.69849,548.15219,548.60589,549.05959,549.51329,549.96699,550.42069,550.87439,551.32809,551.78179,552.23549,552.68919,553.14289,553.59659,554.05029,554.50399,554.95769,555.41139,555.86509,556.31879,556.77249,557.22619,557.67989,558.13359,558.58729,559.04099,559.49469,559.94839,560.40209,560.85579,561.30949,561.76319,562.21689,562.67059,563.12429,563.57799,564.03169,564.48539,564.93909,565.39279,565.84649,566.30019,566.75389,567.20759,567.66129,568.11499,568.56869,569.02239,569.47609,569.92979,570.38349,570.83719,571.29089,571.74459,572.19829,572.65199,573.10569,573.55939,574.01309,574.46679,574.92049,575.37419,575.82789,576.28159,576.73529,577.18899,577.64269,578.09639,578.55009,579.00379,579.45749,579.91119,580.36489,580.81859,581.27229,581.72599,582.17969,582.63339,583.08709,583.54079,583.99449,584.44819,584.90189,585.35559,585.80929,586.26299,586.71669,587.17039,587.62409,588.07779,588.53149,588.98519,589.43889,589.89259,590.34629,590.79999,591.25369,591.70739,592.16109,592.61479,593.06849,593.52219,593.97589,594.42959,594.88329,595.33699,595.79069,596.24439,596.69809,597.15179,597.60549,598.05919,598.51289,598.96662,599.42058,599.87497,600.32998,600.78575,601.24244,601.70019,602.1591,602.6193,603.08089,603.54395,604.00858,604.47485,604.94284,605.41259,605.88419,606.35766,606.83308,607.31048,607.78989,608.27137,608.75494,609.24063,609.72848,610.2185,610.71073,611.20517,611.70186,612.20082,612.70205,613.20558,613.71142,614.21961,614.73016,615.24309,615.75842,616.27619,616.79641,617.3191,617.8443,618.37199,618.90218,619.43488,619.97007,620.50777,621.04796,621.59066,622.13585,622.68355,623.23374,623.78644,624.34163,624.89933,625.45952,626.02222,626.58741,627.15511,627.7253,628.298,628.87319,629.45089,630.03108,630.61378,631.19897,631.78666,632.37686,632.96955,633.56475,634.16244,634.76264,635.36533,635.97053,636.57822,637.18842,637.80111,638.41631,639.034,639.6542,640.27689,640.90209,641.52978,642.15998,642.79267,643.42787,644.06556,644.70576,645.34845,645.99365,646.64134,647.29153,647.94423,648.59942,649.25712,649.91731,650.58001,651.2452,651.9129,652.58309,653.25579,653.93098,654.60868,655.28887,655.97157,656.65676,657.34446,658.03465,658.72735,659.42254,660.12024,660.82043,661.52313,662.22832,662.93601,663.64621,664.3589,665.0741,665.79179,666.51199,667.23468,667.95988,668.68757,669.41777,670.15046,670.88566,671.62335,672.36355,673.10624,673.85144,674.59913,675.34933,676.10202,676.85722,677.61491,678.37511,679.1378,679.90299,680.67069,681.44088,682.21358,682.98877,683.76647,684.54666,685.32936,686.11455,686.90225,687.69244,688.48514,689.28033,690.07803,690.87822,691.68092,692.48611,693.29381,694.104,694.9167,695.73176,696.549,697.36823,698.18928,699.01201,699.83627,700.66193,701.48889,702.31703,703.14625,703.97646,704.80758,705.63954,706.47226,707.30569,708.13975,708.97441,709.8096,710.64529,711.48143,712.31799,713.15493,713.99222,714.82983,715.66773,716.50591,717.34433,718.18297,719.02182,719.86087,720.70008,721.53946,722.37898,723.21864,724.05842,724.89831,725.73831,726.57841,727.41862,728.25894,729.09937,729.93992,730.78058,731.62136,732.46226,733.30328,734.14442,734.98567,735.82704,736.66853,737.51013,738.35185,739.19368,740.03562,740.87767,741.71983,742.56209,743.40446,744.24693,745.0895,745.93217,746.77493,747.61779,748.46074,749.30378,750.1469,750.99011,751.83341,752.67678,753.52024,754.36377,755.20738,756.05107,756.89482,757.73864,758.58253,759.42649,760.27051,761.1146,761.95874,762.80294,763.6472,764.49151,765.33588,766.1803,767.02476,767.86928,768.71384,769.55845,770.4031,771.2478,772.09253,772.9373,773.78211,774.62695,775.47183,776.31674,777.16168,778.00665,778.85165,779.69668,780.54172,781.3868,782.23189,783.077,783.92213,784.76728,785.61245,786.45762,787.30281,788.14801,788.99321,789.83843,790.68364,791.52886,792.37408,793.21931,794.06472,794.91057,795.75708,796.60446,797.4529,798.30259,799.15368,800.00631,800.86062,801.71673,802.57475,803.43478,804.29691,805.16106,806.02677,806.89363,807.76127,808.62932,809.49747,810.36542,811.2329,812.09965,812.96544,813.83006,814.6933,815.555,816.41496,817.27303,818.12903,818.98283,819.83426,820.6832,821.5295,822.37303,823.21377,824.05172,824.88688,825.71926,826.54885,827.37567,828.1997,829.02096,829.83945,830.65516,831.46811,832.27828,833.08569,833.89033,834.6922,835.49075,836.28596,837.07783,837.86638,838.65159,839.43346,840.21201,840.98722,841.75909,842.52764,843.29285,844.05472,844.81327,845.56848,846.32035,847.0689,847.81411,848.55598,849.29453,850.02974,850.76161,851.49016,852.21537,852.93724,853.65579,854.371,855.08287,855.79142,856.49663,857.1985,857.89705,858.59226,859.28413,859.97268,860.65789,861.33976,862.01831,862.69352,863.36539,864.03394,864.69915,865.36102,866.01957,866.67478,867.32665,867.9752,868.62041,869.26228,869.90083,870.53604,871.16791,871.79646,872.42167,873.04354,873.66209,874.2773,874.88917,875.49772,876.10293,876.7048,877.30335,877.89856,878.49043,879.07898,879.66419,880.24606,880.82461,881.39982,881.97169,882.54023,883.10544,883.66732,884.22586,884.78107,885.33295,885.88149,886.4267,886.96858,887.50712,888.04233,888.57421,889.10275,889.62797,890.15013,890.6695,891.1863,891.70075,892.21305,892.72338,893.23189,893.73874,894.24407,894.74801,895.25067,895.75216,896.25257,896.752,897.25053,897.74823,898.24517,898.74142,899.23703,899.73205,900.22654,900.72054,901.21409,901.70723,902.19999,902.6924,903.18449,903.6763,904.16783,904.65912,905.15019,905.64105,906.13173,906.62223,907.11257,907.60277,908.09283,908.58277,909.0726,909.56233,910.05196,910.54151,911.03098,911.52037,912.0097,912.49897,912.98819,913.47735,913.96646,914.45554,914.94457,915.43356,915.92253,916.41146,916.90037,917.38925,917.87811,918.36694,918.85576,919.34455,919.83334,920.3221,920.81085,921.29959,921.78832,922.27704,922.76575,923.25445,923.74314,924.23182,924.72049,925.20916,925.69783,926.18649,926.67514,927.16379,927.65243,928.14108,928.62971,929.11835,929.60698,930.09561,930.58424,931.07286,931.56148,932.0501,932.53872,933.02734,933.51596,934.00457,934.49318,934.9818,935.47041,935.95902,936.44763,936.93624,937.42484,937.91345,938.40206,938.89066,939.37927,939.86787,940.35648,940.84508,941.33369,941.82229,942.31089,942.7995,943.2881,943.7767,944.2653,944.75391,945.24251,945.73111,946.21971,946.70831,947.19692,947.68552,948.17412,948.66272,949.15132,949.63992,950.12852,950.61712,951.10572,951.59432,952.08292,952.57152,953.06013,953.54873,954.03733,954.52593,955.01453,955.50313,955.99173,956.48033,956.96893,957.45753,957.94613,958.43473,958.92333,959.41193,959.90053,960.38913,960.87773,961.36633,961.85493,962.34353,962.83213,963.32073,963.80933,964.29793,964.78653,965.27513,965.76373,966.25233,966.74093,967.22953,967.71813,968.20673,968.69533,969.18393,969.67253,970.16113,970.64973,971.13833,971.62693,972.11553,972.60413,973.09273,973.58133,974.06993,974.55853,975.04713,975.53573,976.02433,976.51293,977.00153,977.49013,977.97873,978.46733,978.95593,979.44453,979.93313,980.42173,980.91033,981.39893,981.88753,982.37613,982.86473,983.35333,983.84193,984.33053,984.81913,985.30773,985.79633,986.28493,986.77353,987.26213,987.75073,988.23933,988.72793,989.21653,989.70513,990.19373,990.68233,991.17093,991.65953,992.14813,992.63673,993.12533,993.61393,994.10253,994.59113,995.07973,995.56833,996.05693,996.54553,997.03413,997.52273,998.01133,998.49993,998.98853,999.47713,999.96573,1000.45433,1000.94293,1001.43153,1001.92013,1002.40873,1002.89733,1003.38593,1003.87453,1004.36313,1004.85173,1005.34033,1005.82893,1006.31753,1006.80613,1007.29473,1007.78333,1008.27193,1008.76053,1009.24913,1009.73773,1010.22633,1010.715,1011.20395,1011.69337,1012.18343,1012.67429,1013.1661,1013.65899,1014.15307,1014.64846,1015.14526,1015.64356,1016.14345,1016.64499,1017.14826,1017.65332,1018.16023,1018.66906,1019.17985,1019.69265,1020.20753,1020.72452,1021.24368,1021.76505,1022.28868,1022.8146,1023.34286,1023.8735,1024.40656,1024.94208,1025.48009,1026.0206,1026.56362,1027.10913,1027.65714,1028.20765,1028.76067,1029.31618,1029.87419,1030.4347,1030.99772,1031.56323,1032.13124,1032.70175,1033.27477,1033.85028,1034.42829,1035.0088,1035.59182,1036.17733,1036.76534,1037.35585,1037.94887,1038.54438,1039.14239,1039.7429,1040.34592,1040.95143,1041.55944,1042.16995,1042.78297,1043.39848,1044.01649,1044.637,1045.26002,1045.88553,1046.51354,1047.14405,1047.77707,1048.41258,1049.05059,1049.6911,1050.33412,1050.97963,1051.62764,1052.27815,1052.93117,1053.58668,1054.24469,1054.9052,1055.56822,1056.23373,1056.90174,1057.57225,1058.24527,1058.92078,1059.59879,1060.2793,1060.96232,1061.64783,1062.33584,1063.02635,1063.71937,1064.41488,1065.11289,1065.8134,1066.51642,1067.22193,1067.92994,1068.64045,1069.35346,1070.06898,1070.78699,1071.5075,1072.23051,1072.95603,1073.68404,1074.41455,1075.14756,1075.88308,1076.62109,1077.3616,1078.10461,1078.85013,1079.59814,1080.34865,1081.10166,1081.85718,1082.61519,1083.3757,1084.13871,1084.90423,1085.67224,1086.44275,1087.21576,1087.99128,1088.76929,1089.5498,1090.33281,1091.11833,1091.90634,1092.69685,1093.48986,1094.28538,1095.08339,1095.8839,1096.68691,1097.49243,1098.30044,1099.11095,1099.92396,1100.73948,1101.55749,1102.378,1103.20101,1104.02653,1104.85454,1105.68505,1106.51806,1107.35358,1108.19159,1109.0321,1109.87511,1110.72063,1111.56864,1112.41915,1113.27216,1114.1275,1114.98468,1115.84327,1116.70285,1117.56307,1118.42357,1119.28404,1120.14418,1121.00374,1121.86247,1122.72013,1123.57652,1124.43145,1125.28473,1126.13619,1126.98566,1127.83298,1128.678,1129.52056,1130.36054,1131.1978,1132.03221,1132.86366,1133.69202,1134.51718,1135.33905,1136.15759,1136.97279,1137.78466,1138.5932,1139.3984,1140.20027,1140.9988,1141.794,1142.58587,1143.37441,1144.15961,1144.94148,1145.72002,1146.49522,1147.26709,1148.03562,1148.80083,1149.56269,1150.32123,1151.07643,1151.8283,1152.57684,1153.32204,1154.06391,1154.80244,1155.53765,1156.26951,1156.99805,1157.72325,1158.44512,1159.16366,1159.87886,1160.59073,1161.29926,1162.00447,1162.70633,1163.40487,1164.10007,1164.79194,1165.48048,1166.16595,1166.84862,1167.52872,1168.20646,1168.88205,1169.55565,1170.22743,1170.89755,1171.56615,1172.23335,1172.89926,1173.564,1174.22767,1174.89034,1175.55211,1176.21306,1176.87324,1177.53272,1178.19157,1178.84982,1179.50755,1180.16478,1180.82155,1181.47792,1182.13391,1182.78954,1183.44486,1184.09989,1184.75465,1185.40916,1186.06345,1186.71754,1187.37143,1188.02515,1188.67872,1189.33213,1189.98541,1190.63858,1191.29162,1191.94457,1192.59742,1193.25019,1193.90287,1194.55549,1195.20803,1195.86052,1196.51295,1197.16533,1197.81766,1198.46995,1199.1222,1199.77441,1200.42659,1201.07874,1201.73086,1202.38296,1203.03503,1203.68708,1204.33912,1204.99113,1205.64313,1206.29511,1206.94708,1207.59903,1208.25097,1208.90291,1209.55483,1210.20674,1210.85865,1211.51055,1212.16244,1212.81433,1213.4662,1214.11808,1214.76995,1215.42181,1216.07367,1216.72553,1217.37738,1218.02923,1218.68108,1219.33292,1219.98477,1220.63661,1221.28844,1221.94028,1222.59211,1223.24395,1223.89578,1224.54761,1225.19943,1225.85126,1226.50309,1227.15491,1227.80674,1228.45856,1229.11039,1229.76221,1230.41403,1231.06585,1231.71767,1232.36949,1233.02131,1233.67313,1234.32495,1234.97677,1235.62859,1236.28041,1236.93222,1237.58404,1238.23586,1238.88768,1239.53949,1240.19131,1240.84313,1241.49494,1242.14676,1242.79858,1243.45039,1244.10221,1244.75403,1245.40584,1246.05766,1246.70947,1247.36129,1248.01311,1248.66492,1249.31674,1249.96855,1250.62037,1251.27218,1251.924,1252.57581,1253.22763,1253.87945,1254.53126,1255.18308,1255.83489,1256.48671,1257.13852,1257.79034,1258.44215,1259.09397,1259.74578,1260.3976,1261.04941,1261.70123,1262.35304,1263.00486,1263.65668,1264.30849,1264.96031,1265.61212,1266.26394,1266.91575,1267.56757,1268.21938,1268.8712,1269.52301,1270.17483,1270.82664,1271.47846,1272.13027,1272.78209,1273.4339,1274.08572,1274.73753,1275.38935,1276.04116,1276.69298,1277.34479,1277.99661,1278.64842,1279.30024,1279.95206,1280.60387,1281.25569,1281.9075,1282.55932,1283.21113,1283.86295,1284.51476,1285.16658,1285.81839,1286.47021,1287.12202,1287.77384,1288.42565,1289.07747,1289.72928,1290.3811,1291.03291,1291.68473,1292.33654,1292.98836,1293.64017,1294.29199,1294.9438,1295.59562,1296.24743,1296.89925,1297.55106,1298.20288,1298.85469,1299.50651,1300.15833,1300.81014,1301.46196,1302.11377,1302.76559,1303.4174,1304.06922,1304.72103,1305.37285,1306.02466,1306.67648,1307.32829,1307.98011,1308.63192,1309.28374,1309.93555,1310.58737,1311.23918,1311.891,1312.54281,1313.19463,1313.84644,1314.49826,1315.15007,1315.80189,1316.4537,1317.10552,1317.75733,1318.40915,1319.06096,1319.71278,1320.3646,1321.01641,1321.66823,1322.32004,1322.97186,1323.62367,1324.27549,1324.9273,1325.57912,1326.23093,1326.88275,1327.53456,1328.18638,1328.83819,1329.49001,1330.14182,1330.79364,1331.44566,1332.09818,1332.75148,1333.4058,1334.06137,1334.7184,1335.37708,1336.03758,1336.70007,1337.3647,1338.0316,1338.7009,1339.3727,1340.047,1340.7238,1341.40309,1342.08489,1342.76919,1343.45599,1344.14529,1344.83708,1345.53138,1346.22861,1346.92878,1347.63187,1348.33789,1349.04682,1349.75868,1350.47345,1351.19113,1351.91173,1352.63522,1353.36162,1354.09091,1354.82311,1355.55821,1356.29622,1357.03714,1357.78098,1358.52773,1359.2774,1360.03,1360.78552,1361.54396,1362.30533,1363.06964,1363.83687,1364.60705,1365.38015,1366.1562,1366.93519,1367.71711,1368.50198,1369.28979,1370.08055,1370.87425,1371.67089,1372.47049,1373.27302,1374.07851,1374.88694,1375.69833,1376.51265,1377.32993,1378.15015,1378.97332,1379.79943,1380.62849,1381.46049,1382.29529,1383.13265,1383.97236,1384.81422,1385.65805,1386.50368,1387.35096,1388.19975,1389.04993,1389.90137,1390.75397,1391.60762,1392.46224,1393.31775,1394.17405,1395.0311,1395.88881,1396.74714,1397.60602,1398.4654,1399.32524,1400.1855,1401.04613,1401.9071,1402.76838,1403.62994,1404.49174,1405.35376,1406.21597,1407.07836,1407.94091,1408.80358,1409.66638,1410.52927,1411.39224,1412.25529,1413.11839,1413.98153,1414.84471,1415.7079,1416.57111,1417.43432,1418.29753,1419.16071,1420.02388,1420.88701,1421.75011,1422.61316,1423.47616,1424.33911,1425.20199,1426.0648,1426.92754,1427.79021,1428.65279,1429.51528,1430.37768,1431.23999,1432.10219,1432.9643,1433.82629,1434.68817,1435.54994,1436.41159,1437.27313,1438.13455,1438.99588,1439.85712,1440.71828,1441.57936,1442.44037,1443.30132,1444.16221,1445.02304,1445.88383,1446.74458,1447.60528,1448.46594,1449.32657,1450.18717,1451.04774,1451.90828,1452.7688,1453.62929,1454.48977,1455.35023,1456.21067,1457.07109,1457.9315,1458.79189,1459.65228,1460.51265,1461.37301,1462.23337,1463.09371,1463.95405,1464.81438,1465.6747,1466.53502,1467.39533,1468.25563,1469.11593,1469.97623,1470.83652,1471.69681,1472.5571,1473.41738,1474.27766,1475.13794,1475.99822,1476.85849,1477.71876,1478.57903,1479.4393,1480.29957,1481.15983,1482.0201,1482.88036,1483.74062,1484.60088,1485.46114,1486.3214,1487.18166,1488.04191,1488.90217,1489.76243,1490.62268,1491.48294,1492.34319,1493.20345,1494.0637,1494.92396,1495.78421,1496.64446,1497.50472,1498.36497,1499.22522,1500.08547,1500.94573,1501.80598,1502.66623,1503.52648,1504.38673,1505.24698,1506.10723,1506.96749,1507.82785,1508.68859,1509.54992,1510.41205,1511.27516,1512.13944,1513.00504,1513.8721,1514.74076,1515.61113,1516.48333,1517.35745,1518.2336,1519.11184,1519.99227,1520.87494,1521.75992,1522.64728,1523.53706,1524.42931,1525.32406,1526.22132,1527.12107,1528.02333,1528.92808,1529.83533,1530.74509,1531.65734,1532.57209,1533.48935,1534.4091,1535.33135,1536.25611,1537.18336,1538.11311,1539.04537,1539.98012,1540.91737,1541.85679,1542.7979,1543.74027,1544.68352,1545.62727,1546.57121,1547.51501,1548.45839,1549.40111,1550.34291,1551.28358,1552.22291,1553.16072,1554.09684,1555.03111,1555.96338,1556.89353,1557.82142,1558.74694,1559.67,1560.59048,1561.50832,1562.42342,1563.3357,1564.24511,1565.15157,1566.05504,1566.95544,1567.85274,1568.74689,1569.63785,1570.52557,1571.41003,1572.29118,1573.169,1574.04349,1574.91465,1575.78247,1576.64696,1577.50812,1578.36594,1579.22043,1580.07158,1580.91941,1581.7639,1582.60505,1583.44287,1584.27736,1585.10852,1585.93634,1586.76083,1587.58199,1588.39981,1589.2143,1590.02545,1590.83328,1591.63776,1592.43892,1593.23674,1594.03123,1594.82239,1595.61021,1596.3947,1597.17585,1597.95368,1598.72817,1599.49932,1600.26714,1601.03163,1601.79279,1602.55061,1603.3051,1604.05626,1604.80408,1605.54857,1606.28972,1607.02758,1607.7624,1608.49444,1609.22395,1609.95111,1610.67614,1611.39921,1612.12049,1612.84011,1613.55823,1614.27496,1614.99042,1615.70472,1616.41796,1617.13021,1617.84157,1618.55211,1619.2619,1619.97099,1620.67946,1621.38734,1622.09469,1622.80156,1623.50798,1624.21399,1624.91962,1625.62491,1626.32989,1627.03457,1627.73899,1628.44317,1629.14713,1629.85088,1630.55444,1631.25784,1631.96107,1632.66416,1633.36712,1634.06996,1634.77269,1635.47531,1636.17784,1636.88029,1637.58266,1638.28496,1638.98719,1639.68936,1640.39147,1641.09354,1641.79555,1642.49753,1643.19946,1643.90136,1644.60323,1645.30507,1646.00688,1646.70866,1647.41042,1648.11216,1648.81389,1649.51559,1650.21727,1650.91895,1651.6206,1652.32225,1653.02388,1653.7255,1654.42712,1655.12872,1655.83032,1656.53191,1657.23349,1657.93506,1658.63663,1659.3382,1660.03976,1660.74131,1661.44286,1662.14441,1662.84595,1663.54749,1664.24903,1664.95057,1665.6521,1666.35363,1667.05516,1667.75668,1668.45821,1669.15973,1669.86126,1670.56278,1671.2643,1671.96581,1672.66733,1673.36885,1674.07036,1674.77188,1675.47339,1676.17491,1676.87642,1677.57793,1678.27944,1678.98095,1679.68246,1680.38397,1681.08548,1681.78699,1682.4885,1683.19001,1683.89152,1684.59303,1685.29454,1685.99605,1686.69756,1687.39906,1688.10057,1688.80208,1689.50359,1690.20509,1690.9066,1691.60811,1692.30962,1693.01112,1693.71263,1694.41414,1695.11564,1695.81715,1696.51866,1697.22017,1697.92167,1698.62318,1699.32469,1700.02619,1700.7277,1701.4292,1702.13071,1702.83222,1703.53372,1704.23523,1704.93674,1705.63824,1706.33975,1707.04126,1707.74276,1708.44427,1709.14578,1709.84728,1710.54879,1711.25029,1711.9518,1712.65331,1713.35481,1714.05632,1714.75783,1715.45933,1716.16084,1716.86234,1717.56385,1718.26536,1718.96686,1719.66837,1720.36988,1721.07138,1721.77289,1722.47439,1723.1759,1723.87741,1724.57891,1725.28042,1725.98193,1726.68343,1727.38494,1728.08644,1728.78795,1729.48946,1730.19096,1730.89247,1731.59398,1732.29548,1732.99699,1733.69849,1734.4,1735.10151,1735.80301,1736.50452,1737.20603,1737.90753,1738.60904,1739.31054,1740.01205,1740.71356,1741.41506,1742.11657,1742.81808,1743.51958,1744.22109,1744.92259,1745.6241,1746.32561,1747.02711,1747.72862,1748.43013,1749.13163,1749.83314,1750.53464,1751.23615,1751.93766,1752.63916,1753.34067,1754.04217,1754.74368,1755.44519,1756.14669,1756.8482,1757.54971,1758.25121,1758.95272,1759.65422,1760.35573,1761.05724,1761.75874,1762.46025,1763.16176,1763.86326,1764.56477,1765.26627,1765.96778,1766.66929,1767.37079,1768.0723,1768.77381,1769.47531,1770.17682,1770.87832,1771.57983,1772.28134,1772.98284,1773.68435,1774.38586,1775.08736,1775.78887,1776.49037,1777.19188,1777.89339,1778.59489,1779.2964,1779.9979,1780.69941,1781.40092,1782.10242,1782.80393,1783.50544,1784.20694,1784.90845,1785.60995,1786.31146,1787.01297,1787.71447,1788.41598,1789.11749,1789.81899,1790.5205,1791.222,1791.92351,1792.62502,1793.32652,1794.02803,1794.72954,1795.43104,1796.13255,1796.83405,1797.53556,1798.23707,1798.93857,1799.64008,1800.34159,1801.04329,1801.74549,1802.44849,1803.15253,1803.85786,1804.56469,1805.27321,1805.98361,1806.69622,1807.41116,1808.12854,1808.84845,1809.57099,1810.29613,1811.02386,1811.75418,1812.48707,1813.22253,1813.96054,1814.7011,1815.4442,1816.18982,1816.93797,1817.68863,1818.44181,1819.19748,1819.95565,1820.71632,1821.47949,1822.24516,1823.01333,1823.784,1824.55717,1825.33285,1826.11102,1826.89169,1827.67486,1828.46053,1829.2487,1830.03937,1830.83254,1831.62822,1832.42639,1833.22706,1834.03023,1834.8359,1835.64407,1836.45474,1837.26791,1838.08359,1838.90176,1839.72243,1840.5456,1841.37127,1842.19944,1843.03011,1843.86328,1844.69896,1845.53713,1846.3778,1847.22097,1848.06664,1848.91481,1849.76548,1850.61865,1851.47432,1852.3325,1853.19317,1854.05634,1854.92201,1855.79018,1856.66085,1857.53402,1858.40969,1859.28787,1860.16855,1861.05175,1861.93747,1862.82572,1863.71651,1864.60984,1865.50574,1866.40419,1867.30522,1868.20884,1869.11505,1870.02386,1870.9353,1871.84936,1872.76606,1873.68542,1874.60744,1875.53215,1876.45955,1877.38967,1878.32251,1879.2581,1880.19645,1881.13758,1882.08151,1883.02799,1883.97656,1884.92676,1885.8782,1886.83051,1887.78334,1888.7364,1889.68939,1890.64207,1891.59419,1892.54555,1893.49593,1894.44515,1895.39303,1896.33941,1897.28415,1898.22709,1899.16811,1900.10709,1901.0439,1901.97845,1902.91085,1903.84129,1904.76994,1905.69697,1906.62254,1907.54676,1908.46977,1909.39167,1910.31257,1911.23256,1912.15172,1913.07013,1913.98786,1914.90497,1915.82151,1916.73755,1917.65312,1918.56827,1919.48303,1920.39745,1921.31155,1922.22536,1923.1389,1924.05221,1924.96529,1925.87817,1926.79087,1927.70339,1928.61575,1929.52797,1930.44005,1931.352,1932.26384,1933.17556,1934.08717,1934.99868,1935.91009,1936.82141,1937.73263,1938.64376,1939.55481,1940.46577,1941.37663,1942.28742,1943.19811,1944.10872,1945.01923,1945.92965,1946.83999,1947.75022,1948.66036,1949.57039,1950.48032,1951.39015,1952.29986,1953.20945,1954.11893,1955.02828,1955.9375,1956.84659,1957.75554,1958.66434,1959.573,1960.48149,1961.38982,1962.29798,1963.20596,1964.11376,1965.02136,1965.92876,1966.83595,1967.74293,1968.64967,1969.55618,1970.46244,1971.36845,1972.27418,1973.17964,1974.08481,1974.98968,1975.89423,1976.79845,1977.70234,1978.60588,1979.50906,1980.41189,1981.31435,1982.21649,1983.11831,1984.01986,1984.92116,1985.82222,1986.72306,1987.62371,1988.52418,1989.42448,1990.32463,1991.22464,1992.12453,1993.02429,1993.92396,1994.82352,1995.72299,1996.62238,1997.5217,1998.42094,1999.32012,2000.21925,2001.11832,2002.01734,2002.91631,2003.81525,2004.71415,2005.61301,2006.51184,2007.41064,2008.30942,2009.20817,2010.1069,2011.00561,2011.9043,2012.80297,2013.69831,2014.59032,2015.47899,2016.36433,2017.24634,2018.12501,2019.00035,2019.87235,2020.74103,2021.60637,2022.46837,2023.32705,2024.18238,2025.03439,2025.88306,2026.7284,2027.57041,2028.40908,2029.24442,2030.07643,2030.9051,2031.73044,2032.55245,2033.37112,2034.18646,2034.99846,2035.80714,2036.61248,2037.41448,2038.21315,2039.00849,2039.8005,2040.58917,2041.37451,2042.15652,2042.93519,2043.71053,2044.48254,2045.25121,2046.01655,2046.77855,2047.53723,2048.29257,2049.04457,2049.79324,2050.53858,2051.28059,2052.01926,2052.7546,2053.48661,2054.21528,2054.94062,2055.66263,2056.3813,2057.09664,2057.80864,2058.51732,2059.22266,2059.92466,2060.62334,2061.31868,2062.01068,2062.69935,2063.38469,2064.0667,2064.74537,2065.42071,2066.09272,2066.76139,2067.42673,2068.08874,2068.74741,2069.40275,2070.05475,2070.70343,2071.34877,2071.99077,2072.62944,2073.26478,2073.89679,2074.52546,2075.1508,2075.77281,2076.39148,2077.00682,2077.61883,2078.2275,2078.83284,2079.43484,2080.03352,2080.62886,2081.22086,2081.80954,2082.39487,2082.97688,2083.55555,2084.13089,2084.7029,2085.27157,2085.83691,2086.39892,2086.95771,2087.51357,2088.06673,2088.61742,2089.16584,2089.71218,2090.25663,2090.79932,2091.34042,2091.88005,2092.41834,2092.95539,2093.49131,2094.0262,2094.56014,2095.09321,2095.62549,2096.15703,2096.6879,2097.21816,2097.74785,2098.27703,2098.80573,2099.334,2099.86188,2100.38939,2100.91656,2101.44343,2101.97002,2102.49635,2103.02244,2103.54832,2104.074,2104.5995,2105.12483,2105.65001,2106.17505,2106.69996,2107.22475,2107.74944,2108.27403,2108.79852,2109.32294,2109.84727,2110.37154,2110.89575,2111.41989,2111.94398,2112.46802,2112.99202,2113.51598,2114.03989,2114.56378,2115.08763,2115.61145,2116.13524,2116.65901,2117.18276,2117.70649,2118.23019,2118.75389,2119.27756,2119.80122,2120.32487,2120.8485,2121.37213,2121.89574,2122.41934,2122.94294,2123.46652,2123.9901,2124.51368,2125.03725,2125.56081,2126.08436,2126.60791,2127.13146,2127.65501,2128.17855,2128.70208,2129.22562,2129.74915,2130.27267,2130.7962,2131.31972,2131.84325,2132.36677,2132.89028,2133.4138,2133.93732,2134.46083,2134.98434,2135.50785,2136.03136,2136.55487,2137.07838,2137.60189,2138.1254,2138.64891,2139.17241,2139.69592,2140.21942,2140.74293,2141.26643,2141.78994,2142.31344,2142.83695,2143.36045,2143.88395,2144.40745,2144.93096,2145.45446,2145.97796,2146.50146,2147.02496,2147.54847,2148.07197,2148.59547,2149.11897,2149.64247,2150.16597,2150.68947,2151.21297,2151.73647,2152.25998,2152.78348,2153.30698,2153.83048,2154.35398,2154.87748,2155.40098,2155.92448,2156.44798,2156.97148,2157.49498,2158.01848,2158.54198,2159.06548,2159.58898,2160.11248,2160.63598,2161.15948,2161.68298,2162.20648,2162.72998,2163.25348,2163.77698,2164.30048,2164.82398,2165.34748,2165.87098,2166.39448,2166.91798,2167.44148,2167.96498,2168.48848,2169.01198,2169.53548,2170.05898,2170.58248,2171.10598,2171.62948,2172.15298,2172.67648,2173.19998,2173.72348,2174.24698,2174.77048,2175.29398,2175.81748,2176.34098,2176.86448,2177.38798,2177.91148,2178.43498,2178.95848,2179.48198,2180.00548,2180.52898,2181.05248,2181.57598,2182.09948,2182.62298,2183.14648,2183.66998,2184.19348,2184.71698,2185.24048,2185.76398,2186.28748,2186.81098,2187.33448,2187.85798,2188.38148,2188.90498,2189.42848,2189.95198,2190.47548,2190.99898,2191.52248,2192.04598,2192.56948,2193.09298,2193.61648,2194.13998,2194.66348,2195.18698,2195.71048,2196.23398,2196.75748,2197.28098,2197.80448,2198.32798,2198.85148,2199.37498,2199.89848,2200.42198,2200.94548,2201.46898,2201.99248,2202.51598,2203.03948,2203.56298,2204.08648,2204.60998,2205.13348,2205.65698,2206.18048,2206.70398,2207.22748,2207.75098,2208.27448,2208.79798,2209.32148,2209.84498,2210.36848,2210.89198,2211.41548,2211.93898,2212.46248,2212.98598,2213.50948,2214.03298,2214.55648,2215.07998,2215.60348,2216.12698,2216.65048,2217.17398,2217.69748,2218.22098,2218.74448,2219.26798,2219.79148,2220.31498,2220.83848,2221.36198,2221.88548,2222.40898,2222.93248,2223.45598,2223.97948,2224.50298,2225.02648,2225.54998,2226.07348,2226.59698,2227.12048,2227.64398,2228.16748,2228.69098,2229.21448,2229.73798,2230.26148,2230.78498,2231.30848,2231.83198,2232.35548,2232.87898,2233.40248,2233.92598,2234.44948,2234.97298,2235.49648,2236.01998,2236.54348,2237.06698,2237.59048,2238.11398,2238.63748,2239.16098,2239.68448,2240.20798,2240.73148,2241.25498,2241.77848,2242.30198,2242.82548,2243.34904,2243.87286,2244.39715,2244.92209,2245.44784,2245.97457,2246.50241,2247.0315,2247.56197,2248.09394,2248.62752,2249.1628,2249.69989,2250.23887,2250.77983,2251.32285,2251.86801,2252.41537,2252.965,2253.51697,2254.07134,2254.62816,2255.18748,2255.7493,2256.31362,2256.88044,2257.44976,2258.02158,2258.5959,2259.17272,2259.75204,2260.33387,2260.91819,2261.50501,2262.09433,2262.68615,2263.28047,2263.87729,2264.47661,2265.07843,2265.68275,2266.28957,2266.89889,2267.51071,2268.12504,2268.74186,2269.36118,2269.983,2270.60732,2271.23414,2271.86346,2272.49528,2273.1296,2273.76642,2274.40574,2275.04756,2275.69188,2276.33871,2276.98803,2277.63985,2278.29417,2278.95099,2279.61031,2280.27213,2280.93645,2281.60351,2282.27332,2282.94587,2283.62119,2284.29926,2284.98011,2285.66373,2286.35014,2287.03934,2287.73133,2288.42613,2289.12373,2289.82416,2290.52741,2291.2335,2291.94243,2292.65422,2293.36886,2294.08637,2294.80676,2295.53004,2296.25621,2296.9853,2297.7173,2298.45224,2299.19011,2299.93094,2300.67475,2301.42153,2302.1713,2302.92409,2303.67988,2304.43871,2305.20058,2305.96549,2306.73347,2307.50452,2308.27864,2309.05586,2309.83618,2310.6196,2311.40615,2312.19582,2312.98862,2313.78457,2314.58367,2315.38592,2316.19135,2316.99994,2317.81172,2318.62668,2319.44483,2320.26619,2321.09075,2321.91852,2322.74951,2323.58372,2324.42117,2325.26184,2326.10576,2326.95292,2327.80332,2328.65698,2329.5139,2330.37408,2331.23752,2332.10424,2332.97423,2333.84749,2334.72403,2335.60386,2336.48697,2337.37338,2338.26307,2339.15606,2340.05235,2340.95193,2341.85482,2342.76101,2343.67051,2344.58331,2345.49943,2346.41885,2347.34153,2348.26691,2349.19448,2350.12377,2351.05435,2351.98582,2352.91782,2353.84999,2354.78205,2355.71369,2356.64465,2357.5747,2358.50361,2359.43116,2360.35719,2361.2815,2362.20394,2363.12436,2364.04262,2364.9586,2365.87233,2366.784,2367.69377,2368.60181,2369.50826,2370.41324,2371.31687,2372.21927,2373.12052,2374.02074,2374.91998,2375.81834,2376.71589,2377.61268,2378.50877,2379.40422,2380.29907,2381.19337,2382.08716,2382.98048,2383.87335,2384.76581,2385.65788,2386.54959,2387.44096,2388.33201,2389.22276,2390.11322,2391.00341,2391.89334,2392.78302,2393.67246,2394.56167,2395.45065,2396.33941,2397.22797,2398.11633,2399.00451,2399.89254,2400.78042,2401.66816,2402.55577,2403.44327,2404.33066,2405.21795,2406.10515,2406.99227,2407.8793,2408.76626,2409.65315,2410.53998,2411.42674,2412.31344,2413.20009,2414.08668,2414.97322,2415.85971,2416.74615,2417.63254,2418.51888,2419.40518,2420.29143,2421.17763,2422.06379,2422.9499,2423.83596,2424.72198,2425.60794,2426.49386,2427.37973,2428.26555,2429.15131,2430.03702,2430.92268,2431.80827,2432.69381,2433.57929,2434.4647,2435.35005,2436.23533,2437.12054,2438.00568,2438.89074,2439.77572,2440.66063,2441.54544,2442.43017,2443.31481,2444.19936,2445.0838,2445.96815,2446.85238,2447.73651,2448.62053,2449.50442,2450.38819,2451.27184,2452.15535,2453.03873,2453.92196,2454.80505,2455.68798,2456.57076,2457.45337,2458.33582,2459.21809,2460.10018,2460.98209,2461.86382,2462.74534,2463.62669,2464.50787,2465.3889,2466.2698,2467.15056,2468.03121,2468.91175,2469.79219,2470.67255,2471.55282,2472.43302,2473.31314,2474.19321,2475.07321,2475.95317,2476.83307,2477.71293,2478.59275,2479.47253,2480.35227,2481.23199,2482.11167,2482.99133,2483.87096,2484.75058,2485.63017,2486.50974,2487.3893,2488.26884,2489.14836,2490.02787,2490.90737,2491.78686,2492.66634,2493.54581,2494.42527,2495.30473,2496.18417,2497.06361,2497.94304,2498.82247,2499.70189,2500.58131,2501.46073,2502.34014,2503.21954,2504.09894,2504.97834,2505.85774,2506.73714,2507.61653,2508.49592,2509.37531,2510.25469,2511.13408,2512.01346,2512.89284,2513.77222,2514.6516,2515.53098,2516.41036,2517.28974,2518.16911,2519.04849,2519.92786,2520.80723,2521.68661,2522.56598,2523.44535,2524.32472,2525.20409,2526.08346,2526.96283,2527.8422,2528.72157,2529.60094,2530.48031,2531.35968,2532.23905,2533.11842,2533.99779,2534.87716,2535.75653,2536.63589,2537.51526,2538.39463,2539.274,2540.15337,2541.03273,2541.9121,2542.79147,2543.67084,2544.5502,2545.42957,2546.30894,2547.1883,2548.06767,2548.94704,2549.82641,2550.70577,2551.58514,2552.46453,2553.3442,2554.22439,2555.10531,2555.98715,2556.8701,2557.75431,2558.63993,2559.52711,2560.41596,2561.3066,2562.19914,2563.09366,2563.99025,2564.889,2565.78997,2566.69324,2567.59885,2568.50688,2569.41736,2570.33034,2571.24582,2572.16381,2573.08429,2574.00727,2574.93275,2575.86073,2576.79122,2577.7242,2578.65968,2579.59766,2580.53796,2581.48009,2582.42361,2583.36812,2584.31325,2585.25866,2586.20403,2587.14906,2588.09351,2589.03711,2589.97964,2590.9209,2591.8607,2592.79885,2593.7352,2594.6696,2595.60191,2596.532,2597.45977,2598.38509,2599.30787,2600.22803,2601.14548,2602.06013,2602.97193,2603.88081,2604.7867,2605.68955,2606.58931,2607.48593,2608.37937,2609.26959,2610.15656,2611.04023,2611.92058,2612.79767,2613.67175,2614.54309,2615.41192,2616.27843,2617.14283,2618.0053,2618.86598,2619.72503,2620.5826,2621.43879,2622.29373,2623.14751,2624.00025,2624.85201,2625.70289,2626.55296,2627.40228,2628.25093,2629.09894,2629.94638,2630.7933,2631.63973,2632.48573,2633.33131,2634.17653,2635.0214,2635.86597,2636.71025,2637.55426,2638.39804,2639.2416,2640.08495,2640.92814,2641.77119,2642.61412,2643.45695,2644.29971,2645.14242,2645.98509,2646.82773,2647.67036,2648.513,2649.35564,2650.1983,2651.041,2651.88373,2652.7265,2653.56932,2654.41219,2655.25512,2656.09812,2656.94117,2657.78429,2658.62749,2659.47075,2660.31408,2661.15749,2662.00097,2662.84452,2663.68815,2664.53185,2665.37562,2666.21947,2667.06339,2667.90738,2668.75144,2669.59557,2670.43977,2671.28404,2672.12837,2672.97277,2673.81723,2674.66175,2675.50633,2676.35096,2677.19566,2678.04041,2678.88521,2679.73006,2680.57496,2681.41991,2682.26491,2683.10995,2683.95503,2684.80015,2685.64531,2686.4905,2687.33574,2688.181,2689.02629,2689.87162,2690.71697,2691.56235,2692.40775,2693.25317,2694.09861,2694.94407,2695.78955,2696.63504,2697.48054,2698.32605,2699.17157,2700.0171,2700.86264,2701.70817,2702.55371,2703.39925,2704.24478,2705.09031,2705.93584,2706.78135,2707.62686,2708.47235,2709.31783,2710.16329,2711.00874,2711.85416,2712.69957,2713.54495,2714.3903,2715.23562,2716.08092,2716.92618,2717.77141,2718.6166,2719.46176,2720.30687,2721.15194,2721.99697,2722.84195,2723.68687,2724.53175,2725.37657,2726.22134,2727.06605,2727.9107,2728.75528,2729.5998,2730.44427,2731.28869,2732.13307,2732.97742,2733.82174,2734.66605,2735.51034,2736.35462,2737.1989,2738.04317,2738.88745,2739.73172,2740.57601,2741.4203,2742.2646,2743.10892,2743.95324,2744.79758,2745.64194,2746.48631,2747.33069,2748.17509,2749.0195,2749.86394,2750.70838,2751.55284,2752.39732,2753.24181,2754.08631,2754.93083,2755.77536,2756.6199,2757.46445,2758.30902,2759.15359,2759.99817,2760.84276,2761.68736,2762.53196,2763.37656,2764.22117,2765.06579,2765.9104,2766.75501,2767.59962,2768.44423,2769.28884,2770.13344,2770.97804,2771.82263,2772.66721,2773.51178,2774.35634,2775.20089,2776.04542,2776.88994,2777.73445,2778.57893,2779.4234,2780.26785,2781.11228,2781.95668,2782.80114,2783.64592,2784.49123,2785.33729,2786.18429,2787.03241,2787.88179,2788.73259,2789.58494,2790.43896,2791.29476,2792.15244,2793.01209,2793.87379,2794.73762,2795.60365,2796.47194,2797.34255,2798.21554,2799.09094,2799.96881,2800.84917,2801.73208,2802.61756,2803.50563,2804.39632,2805.28962,2806.18552,2807.08401,2807.98509,2808.88874,2809.79496,2810.70374,2811.61506,2812.52892,2813.44531,2814.36422,2815.28564,2816.20956,2817.13598,2818.0649,2818.99592,2819.92859,2820.86249,2821.79721,2822.7324,2823.66774,2824.60291,2825.53764,2826.47166,2827.40475,2828.33669,2829.26727,2830.1963,2831.12363,2832.04909,2832.97253,2833.89384,2834.81287,2835.72953,2836.64371,2837.55531,2838.46425,2839.37044,2840.27381,2841.17429,2842.07182,2842.96635,2843.85781,2844.74616,2845.63135,2846.51335,2847.3921,2848.26758,2849.13975,2850.00859,2850.87409,2851.73626,2852.5951,2853.4506,2854.30277,2855.15161,2855.99711,2856.83928,2857.67811,2858.51362,2859.34579,2860.17462,2861.00012,2861.82229,2862.64113,2863.45663,2864.2688,2865.07764,2865.88314,2866.68531,2867.48415,2868.27965,2869.07182,2869.86065,2870.64616,2871.42833,2872.20716,2872.98266,2873.75483,2874.52367,2875.28917,2876.05134,2876.81018,2877.56568,2878.31785,2879.06669,2879.81219,2880.55436,2881.29319,2882.0287,2882.76087,2883.4897,2884.2152,2884.93737,2885.65621,2886.37171,2887.08388,2887.79272,2888.49822,2889.20039,2889.89923,2890.59473,2891.2869,2891.97573,2892.66124,2893.3434,2894.02224,2894.69774,2895.36991,2896.03875,2896.70425,2897.36661,2898.02608,2898.68291,2899.33732,2899.98951,2900.63966,2901.28794,2901.93452,2902.57952,2903.22309,2903.86534,2904.50639,2905.14632,2905.78524,2906.42324,2907.06037,2907.69673,2908.33237,2908.96735,2909.60173,2910.23556,2910.86888,2911.50174,2912.13418,2912.76622,2913.39791,2914.02926,2914.66032,2915.29111,2915.92164,2916.55194,2917.18203,2917.81192,2918.44164,2919.07119,2919.70059,2920.32986,2920.959,2921.58802,2922.21694,2922.84576,2923.4745,2924.10315,2924.73173,2925.36024,2925.98868,2926.61707,2927.24541,2927.8737,2928.50194,2929.13014,2929.75831,2930.38644,2931.01454,2931.64261,2932.27066,2932.89868,2933.52668,2934.15466,2934.78262,2935.41056,2936.03849,2936.66641,2937.29431,2937.9222,2938.55007,2939.17794,2939.8058,2940.43365,2941.06149,2941.68933,2942.31716,2942.94498,2943.5728,2944.20061,2944.82842,2945.45622,2946.08402,2946.71181,2947.33961,2947.9674,2948.59518,2949.22297,2949.85075,2950.47853,2951.10631,2951.73408,2952.36186,2952.98963,2953.6174,2954.24517,2954.87294,2955.50071,2956.12848,2956.75625,2957.38401,2958.01178,2958.63954,2959.2673,2959.89507,2960.52283,2961.15059,2961.77835,2962.40611,2963.03388,2963.66164,2964.2894,2964.91716,2965.54492,2966.17268,2966.80043,2967.42819,2968.05595,2968.68371,2969.31147,2969.93923,2970.56699,2971.19474,2971.8225,2972.45026,2973.07802,2973.70578,2974.33353,2974.96129,2975.58905,2976.21681,2976.84456,2977.47232,2978.10008,2978.72784,2979.35559,2979.98335,2980.61111,2981.23886,2981.86662,2982.49438,2983.12214,2983.74989,2984.37765,2985.00541,2985.63316,2986.26092,2986.88868,2987.51643,2988.14419,2988.77195,2989.3997,2990.02746,2990.65522,2991.28298,2991.91073,2992.53849,2993.16625,2993.794,2994.42176,2995.04952,2995.67727,2996.30503,2996.93279,2997.56054,2998.1883,2998.81606,2999.44381,3000.07157,3000.69933,3001.32709,3001.95484,3002.5826,3003.21036,3003.83811,3004.46587,3005.09363,3005.72138,3006.34914,3006.9769,3007.60465,3008.23241,3008.86017,3009.48792,3010.11568,3010.74344,3011.37119,3011.99895,3012.62671,3013.25446,3013.88222,3014.50998,3015.13773,3015.76549,3016.39325,3017.02101,3017.64876,3018.27652,3018.90428,3019.53203,3020.15979,3020.78755,3021.4153,3022.04306,3022.67082,3023.29857,3023.92633,3024.55409,3025.18184,3025.8096,3026.43736,3027.06511,3027.69287,3028.32063,3028.94838,3029.57614,3030.2039,3030.83166,3031.45941,3032.08717,3032.71493,3033.34268,3033.97044,3034.5982,3035.22595,3035.85371,3036.48147,3037.10922,3037.73698,3038.36474,3038.99249,3039.62025,3040.24801,3040.87576,3041.50352,3042.13128,3042.75903,3043.38679,3044.01455,3044.6423,3045.27006,3045.89782,3046.52558,3047.15333,3047.78109,3048.40885,3049.0366,3049.66436,3050.29212,3050.91987,3051.54763,3052.17539,3052.80314,3053.4309,3054.05866,3054.68641,3055.31417,3055.94193,3056.56968,3057.19744,3057.8252,3058.45295,3059.08071,3059.70847,3060.33622,3060.96398,3061.59174,3062.2195,3062.84725,3063.47501,3064.10277,3064.73052,3065.35828,3065.98604,3066.61379,3067.24155,3067.86931,3068.49706,3069.12482,3069.75258,3070.38033,3071.00809,3071.63585,3072.2636,3072.89136,3073.51912,3074.14687,3074.77463,3075.40239,3076.03014,3076.6579,3077.28566,3077.91342,3078.54117,3079.16893,3079.79669,3080.42444,3081.0522,3081.67996,3082.30771,3082.93547,3083.56323,3084.19098,3084.81874,3085.4465,3086.07425,3086.70201,3087.32977,3087.95752,3088.58528,3089.21304,3089.84079,3090.46855,3091.09631,3091.7241,3092.35222,3092.98095,3093.61053,3094.2412,3094.87317,3095.50664,3096.14178,3096.77876,3097.41773,3098.05883,3098.7022,3099.34795,3099.99618,3100.64692,3101.30016,3101.95589,3102.61413,3103.27487,3103.9381,3104.60384,3105.27208,3105.94281,3106.61605,3107.29178,3107.97002,3108.65076,3109.33399,3110.01973,3110.70797,3111.3987,3112.09194,3112.78768,3113.48591,3114.18665,3114.88989,3115.59562,3116.30386,3117.01459,3117.72783,3118.44357,3119.1618,3119.88254,3120.60578,3121.33151,3122.05975,3122.79049,3123.52372,3124.25946,3124.9977,3125.73843,3126.48167,3127.2274,3127.97564,3128.72638,3129.47961,3130.23535,3130.99359,3131.75432,3132.51756,3133.28331,3134.05159,3134.82241,3135.59563,3136.37107,3137.14856,3137.92794,3138.70908,3139.49184,3140.2761,3141.06176,3141.84873,3142.6369,3143.4262,3144.21656,3145.0079,3145.80015,3146.59327,3147.38718,3148.18184,3148.9772,3149.77322,3150.56985,3151.36706,3152.1648,3152.96306,3153.7618,3154.56099,3155.3606,3156.16061,3156.961,3157.76175,3158.56283,3159.36424,3160.16595,3160.96795,3161.77022,3162.57274,3163.37552,3164.17853,3164.98176,3165.7852,3166.58884,3167.39268,3168.1967,3169.0009,3169.80526,3170.60978,3171.41446,3172.21928,3173.02424,3173.82933,3174.63455,3175.4399,3176.24536,3177.05093,3177.8566,3178.66238,3179.46826,3180.27422,3181.08028,3181.88642,3182.69264,3183.49893,3184.3053,3185.11174,3185.91823,3186.72479,3187.53141,3188.33808,3189.1448,3189.95157,3190.75838,3191.56522,3192.37211,3193.17902,3193.98597,3194.79294,3195.59993,3196.40694,3197.21396,3198.021,3198.82804,3199.63508,3200.44213,3201.24916,3202.05619,3202.86321,3203.67021,3204.47719,3205.28415,3206.09108,3206.89797,3207.70482,3208.51163,3209.3184,3210.12511,3210.93176,3211.73835,3212.54488,3213.35133,3214.1577,3214.96399,3215.7702,3216.57633,3217.38239,3218.1884,3218.99435,3219.80027,3220.60616,3221.41202,3222.21786,3223.02369,3223.8295,3224.6353,3225.4411,3226.24689,3227.05269,3227.85848,3228.66427,3229.47006,3230.27585,3231.08164,3231.88743,3232.69322,3233.49901,3234.3048,3235.11059,3235.91637,3236.72215,3237.52792,3238.33368,3239.13943,3239.94517,3240.7509,3241.55661,3242.3623,3243.16798,3243.97363,3244.77927,3245.58487,3246.39046,3247.19601,3248.00153,3248.80702,3249.61247,3250.41788,3251.22326,3252.02859,3252.83388,3253.63913,3254.44432,3255.24947,3256.05456,3256.85959,3257.66457,3258.46949,3259.27435,3260.07914,3260.88386,3261.68525,3262.48331,3263.27803,3264.06942,3264.85748,3265.64221,3266.4236,3267.20165,3267.97638,3268.74777,3269.51583,3270.28055,3271.04194,3271.8,3272.55472,3273.30611,3274.05417,3274.79889,3275.54029,3276.27834,3277.01307,3277.74446,3278.47252,3279.19724,3279.91863,3280.63669,3281.35141,3282.0628,3282.77086,3283.47558,3284.17697,3284.87503,3285.56976,3286.26115,3286.9492,3287.63393,3288.31532,3288.99338,3289.6681,3290.33949,3291.00755,3291.67227,3292.33366,3292.99172,3293.64645,3294.29784,3294.94589,3295.59062,3296.23201,3296.87007,3297.50479,3298.13618,3298.76424,3299.38896,3300.01035,3300.62841,3301.24314,3301.85453,3302.46258,3303.06731,3303.6687,3304.26676,3304.86148,3305.45287,3306.04093,3306.62565,3307.20704,3307.7851,3308.35982,3308.93122,3309.49927,3310.064,3310.62539,3311.18344,3311.73817,3312.28956,3312.83762,3313.38234,3313.92384,3314.46239,3314.99823,3315.53159,3316.06267,3316.59166,3317.11874,3317.64407,3318.1678,3318.69005,3319.21095,3319.73061,3320.24914,3320.76663,3321.28317,3321.79883,3322.31369,3322.82781,3323.34127,3323.8541,3324.36638,3324.87813,3325.38941,3325.90025,3326.41069,3326.92077,3327.43051,3327.93994,3328.44909,3328.95798,3329.46664,3329.97508,3330.48332,3330.99138,3331.49927,3332.007,3332.5146,3333.02207,3333.52942,3334.03666,3334.5438,3335.05085,3335.55782,3336.06471,3336.57153,3337.07828,3337.58498,3338.09163,3338.59822,3339.10477,3339.61128,3340.11775,3340.62418,3341.13058,3341.63695,3342.1433,3342.64962,3343.15592,3343.6622,3344.16846,3344.6747,3345.18093,3345.68714,3346.19333,3346.69952,3347.20569,3347.71186,3348.21801,3348.72416,3349.23029,3349.73642,3350.24255,3350.74866,3351.25478,3351.76088,3352.26699,3352.77308,3353.27918,3353.78527,3354.29135,3354.79744,3355.30352,3355.8096,3356.31567,3356.82175,3357.32782,3357.83389,3358.33996,3358.84602,3359.35209,3359.85815,3360.36421,3360.87028,3361.37634,3361.8824,3362.38846,3362.89451,3363.40057,3363.90663,3364.41269,3364.91874,3365.4248,3365.93085,3366.43691,3366.94296,3367.44901,3367.95507,3368.46112,3368.96717,3369.47323,3369.97928,3370.48533,3370.99138,3371.49744,3372.00349,3372.50954,3373.01559,3373.52164,3374.02769,3374.53374,3375.0398,3375.54585,3376.0519,3376.55795,3377.064,3377.57005,3378.0761,3378.58215,3379.0882,3379.59425,3380.1003,3380.60635,3381.1124,3381.61845,3382.1245,3382.63055,3383.1366,3383.64265,3384.1487,3384.65475,3385.1608,3385.66685,3386.1729,3386.67896,3387.18501,3387.69106,3388.19711,3388.70316,3389.20921,3389.71526,3390.22131,3390.72736,3391.23341,3391.73946,3392.24551,3392.75156,3393.25761,3393.76366,3394.26971,3394.77576,3395.28181,3395.78786,3396.29391,3396.79996,3397.30601,3397.81206,3398.31811,3398.82416,3399.33021,3399.83626,3400.34231,3400.84836,3401.35441,3401.86046,3402.36651,3402.87256,3403.37861,3403.88466,3404.39071,3404.89676,3405.40281,3405.90886,3406.41491,3406.92096,3407.42701,3407.93306,3408.43911,3408.94516,3409.45121,3409.95726,3410.46331,3410.96936,3411.47541,3411.98146,3412.48751,3412.99356,3413.49961,3414.00566,3414.51171,3415.01776,3415.52381,3416.02986,3416.53591,3417.04196,3417.54801,3418.05406,3418.56011,3419.06616,3419.57221,3420.07826,3420.58431,3421.09036,3421.59641,3422.10246,3422.60851,3423.11456,3423.62061,3424.12666,3424.63271,3425.13876,3425.64481,3426.15086,3426.65691,3427.16296,3427.66901,3428.17506,3428.68111,3429.18716,3429.69321,3430.19926,3430.70531,3431.21136,3431.71741,3432.22346,3432.72951,3433.23556,3433.74161,3434.24766,3434.75371,3435.25976,3435.76581,3436.27186,3436.77791,3437.28396,3437.79001,3438.29606,3438.80211,3439.30816,3439.81421,3440.32026,3440.82631,3441.33236,3441.83841,3442.34446,3442.85051,3443.35656,3443.86261,3444.36866,3444.87471,3445.38076,3445.88681,3446.39286,3446.89891,3447.40496,3447.91101,3448.41706,3448.92311,3449.42916,3449.93521,3450.44126,3450.94731,3451.45336,3451.95941,3452.46546,3452.97151,3453.47756,3453.98361,3454.48966,3454.99571,3455.50176,3456.00792,3456.51441,3457.02141,3457.52908,3458.03759,3458.54708,3459.05767,3459.56948,3460.08264,3460.59722,3461.11335,3461.63197,3462.1531,3462.67672,3463.20285,3463.73147,3464.2626,3464.79623,3465.33235,3465.87098,3466.4121,3466.95573,3467.50185,3468.05048,3468.6016,3469.15523,3469.71135,3470.26998,3470.8311,3471.39473,3471.96085,3472.52948,3473.1006,3473.67423,3474.25035,3474.82884,3475.40951,3475.99216,3476.57663,3477.16278,3477.75046,3478.33955,3478.92992,3479.52147,3480.1141,3480.70773,3481.30226,3481.89763,3482.49376,3483.09059,3483.68807,3484.28613,3484.88473,3485.48383,3486.08337,3486.68334,3487.28368,3487.88438,3488.48539,3489.0867,3489.68828,3490.2901,3490.89215,3491.4944,3492.09685,3492.69947,3493.30225,3493.90518,3494.50823,3495.11142,3495.71471,3496.31811,3496.9216,3497.52518,3498.12884,3498.73258,3499.33637,3499.94024,3500.54415,3501.14812,3501.75214,3502.35619,3502.96029,3503.56443,3504.16859,3504.77279,3505.37702,3505.98127,3506.58555,3507.18984,3507.79416,3508.39849,3509.00285,3509.60721,3510.21159,3510.81599,3511.42039,3512.02481,3512.62923,3513.23367,3513.83811,3514.44256,3515.04702,3515.65148,3516.25595,3516.86043,3517.46491,3518.06939,3518.67388,3519.27838,3519.88287,3520.48737,3521.09187,3521.69638,3522.30089,3522.90539,3523.50991,3524.11442,3524.71894,3525.32345,3525.92797,3526.53249,3527.13701,3527.74153,3528.34606,3528.95058,3529.5551,3530.15963,3530.76416,3531.36868,3531.97321,3532.57774,3533.18227,3533.7868,3534.39133,3534.99585,3535.60039,3536.20492,3536.80945,3537.41398,3538.01851,3538.62304,3539.22757,3539.8321,3540.43664,3541.04117,3541.6457,3542.25023,3542.85477,3543.4593,3544.06383,3544.66837,3545.2729,3545.87743,3546.48197,3547.0865,3547.69103,3548.29557,3548.9001,3549.50463,3550.10917,3550.7137,3551.31824,3551.92277,3552.5273,3553.13184,3553.73637,3554.3409,3554.94544,3555.54997,3556.15451,3556.75904,3557.36357,3557.96811,3558.57264,3559.17718,3559.78171,3560.38625,3560.99078,3561.59531,3562.19985,3562.80438,3563.40892,3564.01345,3564.61798,3565.22252,3565.82705,3566.43159,3567.03612,3567.64065,3568.24519,3568.84972,3569.45426,3570.05879,3570.66333,3571.26786,3571.87239,3572.47693,3573.08146,3573.686,3574.29053,3574.89507,3575.4996,3576.10413,3576.70867,3577.3132,3577.91774,3578.52227,3579.1268,3579.73134,3580.33587,3580.94041,3581.54494,3582.14948,3582.75401,3583.35854,3583.96308,3584.56761,3585.17215,3585.77668,3586.38122,3586.98575,3587.59028,3588.19482,3588.79935,3589.40389,3590.00842,3590.61295,3591.21749,3591.82202,3592.42656,3593.03109,3593.63563,3594.24016,3594.84469,3595.44923,3596.05376,3596.6583,3597.26283,3597.86736,3598.4719,3599.07643,3599.68097,3600.2855,3600.89004,3601.49457,3602.0991,3602.70364,3603.30817,3603.91271,3604.51724,3605.12178,3605.72631,3606.33084,3606.93538,3607.53991,3608.14445,3608.74898,3609.35351,3609.95805,3610.56258,3611.16712,3611.77165,3612.37619,3612.98072,3613.58525,3614.18979,3614.79432,3615.39886,3616.00339,3616.60793,3617.21246,3617.81699,3618.42153,3619.02606,3619.6306,3620.23513,3620.83966,3621.4442,3622.04873,3622.65327,3623.2578,3623.86234,3624.46687,3625.0714,3625.67594,3626.28047,3626.88501,3627.48954,3628.09408,3628.69861,3629.30314,3629.90768,3630.51221,3631.11675,3631.72128,3632.32581,3632.93035,3633.53488,3634.13942,3634.74395,3635.34849,3635.95302,3636.55755,3637.16209,3637.76662,3638.37116,3638.97569,3639.58023,3640.18476,3640.78929,3641.39383,3641.99836,3642.6029,3643.20743,3643.81196,3644.4165,3645.02103,3645.62557,3646.2301,3646.83464,3647.43919,3648.04405,3648.64948,3649.25571,3649.86298,3650.47148,3651.0814,3651.69292,3652.3062,3652.92138,3653.5386,3654.15799,3654.77967,3655.40374,3656.0303,3656.65936,3657.29092,3657.92498,3658.56154,3659.2006,3659.84216,3660.48622,3661.13278,3661.78184,3662.4334,3663.08746,3663.74402,3664.40308,3665.06464,3665.72871,3666.39527,3667.06433,3667.73589,3668.40995,3669.08651,3669.76557,3670.44713,3671.13119,3671.81775,3672.50681,3673.19837,3673.89243,3674.58899,3675.28805,3675.98962,3676.69368,3677.40024,3678.1093,3678.82086,3679.53492,3680.25148,3680.97054,3681.6921,3682.41616,3683.14272,3683.87178,3684.60334,3685.3374,3686.07396,3686.81303,3687.55459,3688.29865,3689.04521,3689.79427,3690.54583,3691.29989,3692.05645,3692.81551,3693.57707,3694.34113,3695.10769,3695.87675,3696.64831,3697.42237,3698.19893,3698.978,3699.75956,3700.54362,3701.33018,3702.11924,3702.9108,3703.70486,3704.50142,3705.30048,3706.10204,3706.9061,3707.71266,3708.52172,3709.33328,3710.14734,3710.96391,3711.78297,3712.60453,3713.42859,3714.25515,3715.08421,3715.91577,3716.74983,3717.58639,3718.42545,3719.26701,3720.11107,3720.95763,3721.80669,3722.65825,3723.51232,3724.36888,3725.22794,3726.0895,3726.95356,3727.82012,3728.68918,3729.56074,3730.4348,3731.31136,3732.19042,3733.07198,3733.95604,3734.8426,3735.73166,3736.62322,3737.51729,3738.41385,3739.31291,3740.21447,3741.11853,3742.02509,3742.93415,3743.84571,3744.75977,3745.67633,3746.59539,3747.51695,3748.44057,3749.36579,3750.29218,3751.21937,3752.147,3753.07476,3754.00238,3754.92963,3755.85627,3756.78209,3757.70691,3758.63052,3759.55278,3760.47351,3761.39259,3762.30987,3763.22524,3764.13856,3765.04975,3765.95873,3766.86573,3767.77091,3768.67447,3769.57655,3770.47729,3771.37683,3772.27529,3773.17276,3774.06936,3774.96516,3775.86026,3776.75472,3777.64861,3778.54199,3779.43492,3780.32745,3781.21962,3782.11147,3783.00304,3783.89436,3784.78547,3785.67639,3786.56714,3787.45774,3788.34823,3789.2386,3790.12889,3791.0191,3791.90924,3792.79933,3793.68937,3794.57938,3795.46936,3796.35931,3797.24925,3798.13917,3799.02908,3799.91898,3800.80888,3801.69877,3802.58866,3803.47855,3804.36843,3805.25831,3806.14819,3807.03807,3807.92794,3808.8178,3809.70765,3810.59748,3811.48731,3812.37711,3813.2669,3814.15665,3815.04639,3815.93608,3816.82575,3817.71537,3818.60495,3819.49447,3820.38395,3821.27336,3822.16271,3823.05198,3823.94118,3824.8303,3825.71933,3826.60827,3827.4971,3828.38582,3829.27443,3830.16291,3831.05127,3831.93948,3832.82755,3833.71546,3834.60321,3835.49079,3836.37818,3837.26538,3838.15239,3839.03917,3839.92574,3840.81208,3841.69817,3842.58402,3843.46959,3844.3549,3845.23991,3846.12464,3847.00909,3847.89327,3848.77717,3849.66082,3850.54422,3851.42737,3852.31029,3853.19296,3854.07542,3854.95764,3855.83966,3856.72145,3857.60305,3858.48446,3859.3657,3860.24679,3861.12773,3862.00854,3862.88923,3863.76981,3864.65028,3865.53067,3866.41097,3867.29119,3868.17135,3869.05143,3869.93146,3870.81143,3871.69135,3872.57123,3873.45106,3874.33085,3875.21061,3876.09033,3876.97003,3877.8497,3878.72934,3879.60896,3880.48856,3881.36814,3882.2477,3883.12725,3884.00678,3884.88629,3885.7658,3886.64529,3887.52477,3888.40425,3889.28371,3890.16317,3891.04261,3891.92206,3892.80149,3893.68092,3894.56035,3895.43976,3896.31918,3897.19859,3898.078,3898.9574,3899.8368,3900.7162,3901.5956,3902.47499,3903.35438,3904.23377,3905.11316,3905.99254,3906.87193,3907.75131,3908.63069,3909.51007,3910.38945,3911.26883,3912.1482,3913.02758,3913.90695,3914.78633,3915.66237,3916.53508,3917.40445,3918.27049,3919.1332,3919.99257,3920.84862,3921.70132,3922.5507,3923.39674,3924.23945,3925.07882,3925.91486,3926.74757,3927.57694,3928.40299,3929.22569,3930.04507,3930.86111,3931.67382,3932.48319,3933.28923,3934.09194,3934.89131,3935.68736,3936.48006,3937.26944,3938.05548,3938.83819,3939.61756,3940.3936,3941.16631,3941.93569,3942.70173,3943.46443,3944.22381,3944.97985,3945.73256,3946.48193,3947.22797,3947.97068,3948.71006,3949.4461,3950.1788,3950.90818,3951.63422,3952.35693,3953.0763,3953.79234,3954.50505,3955.21443,3955.92047,3956.62317,3957.32255,3958.01859,3958.7113,3959.40067,3960.08671,3960.76942,3961.4488,3962.12484,3962.79754,3963.46692,3964.13296,3964.79567,3965.45504,3966.11108,3966.76379,3967.41317,3968.05921,3968.70191,3969.34144,3969.97805,3970.61199,3971.24348,3971.87272,3972.4999,3973.1252,3973.74876,3974.37074,3974.99126,3975.61046,3976.22843,3976.84528,3977.4611,3978.07599,3978.69001,3979.30324,3979.91575,3980.52759,3981.13882,3981.7495,3982.35966,3982.96935,3983.57862,3984.18749,3984.796,3985.40417,3986.01205,3986.61964,3987.22698,3987.83409,3988.44098,3989.04768,3989.65419,3990.26054,3990.86674,3991.4728,3992.07874,3992.68455,3993.29026,3993.89587,3994.5014,3995.10684,3995.7122,3996.31749,3996.92273,3997.5279,3998.13302,3998.73809,3999.34312,3999.9481,4000.55305,4001.15797,4001.76285,4002.3677,4002.97253,4003.57733,4004.18211,4004.78687,4005.39161,4005.99633,4006.60104,4007.20573,4007.81041,4008.41508,4009.01974,4009.62438,4010.22902,4010.83365,4011.43827,4012.04288,4012.64749,4013.25209,4013.85668,4014.46127,4015.06586,4015.67044,4016.27502,4016.87959,4017.48416,4018.08873,4018.69329,4019.29786,4019.90242,4020.50697,4021.11153,4021.71608,4022.32064,4022.92519,4023.52974,4024.13428,4024.73883,4025.34338,4025.94792,4026.55247,4027.15701,4027.76155,4028.36609,4028.97063,4029.57518,4030.17972,4030.78425,4031.38879,4031.99333,4032.59787,4033.20241,4033.80695,4034.41148,4035.01602,4035.62056,4036.22509,4036.82963,4037.43417,4038.0387,4038.64324,4039.24777,4039.85231,4040.45685,4041.06138,4041.66592,4042.27045,4042.87499,4043.47952,4044.08406,4044.68859,4045.29313,4045.89766,4046.5022,4047.10673,4047.71127,4048.3158,4048.92034,4049.52487,4050.1294,4050.73394,4051.33847,4051.94301,4052.54754,4053.15208,4053.75661,4054.36115,4054.96568,4055.57021,4056.17475,4056.77928,4057.38382,4057.98835,4058.59289,4059.19742,4059.80195,4060.40649,4061.01102,4061.61556,4062.22009,4062.82463,4063.42916,4064.03369,4064.63823,4065.24276,4065.8473,4066.45183,4067.05637,4067.6609,4068.26543,4068.86997,4069.4745,4070.07904,4070.68357,4071.28811,4071.89264,4072.49717,4073.10171,4073.70624,4074.31078,4074.91531,4075.51984,4076.12438,4076.72891,4077.33345,4077.93798,4078.54252,4079.14705,4079.75158,4080.35612,4080.96065,4081.56519,4082.16972,4082.77426,4083.37879,4083.98332,4084.58786,4085.19239,4085.79693,4086.40146,4087.00599,4087.61053,4088.21506,4088.8196,4089.42413,4090.02867,4090.6332,4091.23773,4091.84227,4092.4468,4093.05134,4093.65587,4094.26041,4094.86494,4095.46947,4096.07401,4096.67854,4097.28308,4097.88761,4098.49214,4099.09668,4099.70121,4100.30575,4100.91028,4101.51482,4102.11935,4102.72404,4103.32917,4103.93499,4104.54172,4105.14959,4105.75878,4106.36948,4106.98185,4107.59606,4108.21223,4108.83051,4109.45102,4110.07386,4110.69915,4111.32693,4111.95722,4112.59001,4113.22529,4113.86308,4114.50336,4115.14615,4115.79143,4116.43922,4117.08951,4117.74229,4118.39758,4119.05536,4119.71565,4120.37843,4121.04372,4121.71151,4122.38179,4123.05458,4123.72986,4124.40765,4125.08793,4125.77146,4126.45824,4127.14826,4127.84153,4128.53806,4129.23785,4129.94089,4130.6472,4131.35677,4132.06961,4132.78571,4133.50509,4134.22774,4134.95367,4135.68287,4136.41536,4137.15112,4137.89017,4138.63251,4139.37813,4140.12704,4140.87925,4141.63474,4142.39353,4143.15561,4143.92099,4144.68967,4145.46164,4146.23692,4147.01549,4147.79737,4148.58255,4149.37103,4150.16281,4150.9579,4151.75629,4152.55799,4153.36299,4154.1713,4154.98291,4155.79783,4156.61605,4157.43757,4158.2624,4159.09053,4159.92196,4160.75669,4161.59471,4162.43604,4163.28066,4164.12857,4164.97977,4165.83426,4166.69203,4167.55309,4168.41742,4169.28503,4170.15591,4171.03006,4171.90746,4172.78812,4173.67204,4174.55919,4175.44958,4176.3432,4177.24005,4178.1401,4179.04336,4179.94981,4180.85944,4181.77224,4182.6882,4183.6073,4184.52954,4185.45489,4186.38336,4187.31492,4188.24957,4189.18729,4190.12808,4191.07192,4192.01881,4192.96874,4193.9217,4194.87767,4195.83666,4196.79864,4197.76362,4198.73159,4199.70254,4200.67645,4201.65333,4202.63317,4203.61595,4204.60168,4205.59035,4206.58194,4207.57647,4208.57391,4209.57426,4210.57752,4211.58368,4212.59274,4213.60469,4214.61952,4215.63724,4216.65784,4217.6813,4218.70764,4219.73684,4220.76889,4221.80223,4222.83556,4223.86889,4224.90223,4225.93556,4226.96889,4228.00223,4229.03556,4230.06889,4231.10223,4232.13556,4233.16889,4234.20223,4235.23556,4236.26889,4237.30223,4238.33556,4239.36889,4240.40223,4241.43556,4242.46889,4243.50223,4244.53556,4245.56889,4246.60223,4247.63556,4248.66889,4249.70223,4250.73556,4251.76889,4252.80223,4253.83556,4254.86889,4255.90223,4256.93556,4257.96889,4259.00223,4260.03556,4261.06889,4262.10223,4263.13531,4264.16785,4265.1996,4266.23031,4267.25978,4268.28779,4269.31416,4270.33873,4271.36133,4272.38183,4273.40009,4274.41598,4275.4294,4276.44025,4277.44842,4278.45383,4279.45642,4280.45611,4281.45285,4282.44657,4283.43722,4284.42477,4285.40915,4286.39034,4287.3683,4288.34298,4289.31437,4290.28242,4291.24714,4292.20853,4293.16658,4294.12131,4295.07269,4296.02075,4296.96547,4297.90686,4298.84491,4299.77963,4300.71102,4301.63907,4302.56379,4303.48518,4304.40324,4305.31796,4306.22935,4307.1374,4308.04212,4308.94351,4309.84156,4310.73628,4311.62767,4312.51573,4313.40045,4314.28183,4315.15989,4316.03461]};var{fps:nc}=Ul;function X3(s){if(s.id==="campus")return Ul.distance;let e=[0],t=0;for(;t<s.length;){let n=s.at(t),i=s.at(t-24).add(s.at(t+24)).addScaledVector(n,-2).length(),r=Math.max(16,s.cruise+(45-n.y)*.28-i*.46);t+=r/nc,t<s.length&&e.push(t)}return e}function j3(s,e){let t=0,n=e.length-1;for(;n-t>1;){let i=Math.floor((t+n)/2);e[i]<=s?t=i:n=i}return t+(s-e[t])/(e[n]-e[t])}function Nl(s,e){let t=new lt;s.add(t);let n=Od(),i=[n,n.clone(),n.clone()];s.add(...i);let r,a,o,l,c,h=new re,u=new re,d=0,f=0,m=0,b=0,g=1;function p(_){if(_.id===r?.id)return;let M=new Set;for(let C of t.children)C.dispose(),M.add(C.geometry);for(let C of M)C.dispose();t.clear(),Nd(t,_),r={..._,distance:()=>f,jump:x},a=Ld(r),o=X3(r),l=o.length-1,c=l+(r.length-o[l])/(o[l]-o[l-1]),x(0)}p(Zo[0]);function v(_,M){u.x-=_*.004,u.y=ht.clamp(u.y-M*.003,-1.2,1.2)}function y(){u.set(0,0),h.set(0,0)}function x(_){y(),f=ht.euclideanModulo(_,r.length),d=j3(f,o),m=0,g=1,b=0}function w(_,M){if(h.lerp(u,1-Math.exp(-_*17)),M===0)return;g+=ht.clamp(M-g,-5*_,5*_),d+=g*_*nc,d>=c&&(d-=c),d<0&&(d+=c);let C=Math.min(l-1,Math.floor(d)),L=o[C+1]-o[C];f=Math.min(r.length-1e-6,o[C]+(d-C)*L),m=L*nc*Math.abs(g)}function S(){let{at:_,basis:M}=r,{p:C,normal:L,right:F,forward:k}=M(f);i.forEach((V,z)=>{let G=M(f-2.92*z);V.position.copy(G.p),V.quaternion.copy(G.rot)}),e.up.copy(L).lerp(Bn,.24),e.fov=65+m*.25,e.position.copy(C).addScaledVector(L,2.08).addScaledVector(k,.005);let X=_(f+10).addScaledVector(L,1.46);b===1?(e.position.copy(_(f-14)).addScaledVector(L,5.4),X=C.clone().addScaledVector(L,1.6),e.fov=61):b===2?(e.up.copy(Bn),e.position.addScaledVector(L,8).addScaledVector(F,17).addScaledVector(k,12),X=_(f-2),e.fov=49):b===0&&(X=a(f,e,m)),e.lookAt(X),e.rotateY(h.x),e.rotateX(h.y)}function T(_,M,C,L){let{at:F,length:k}=r;_.font="italic 900 36px Arial",_.fillText(L?0:Math.round(m*3.6),24,C),_.font="bold 11px Arial",_.fillText("KM/H",92,C),_.textAlign="right",_.font="bold 14px sans-serif",_.fillText("轨道高度  "+Math.round(F(f).y)+" m",M-24,C-16),_.fillStyle="#ffffff88",_.fillRect(M-192,C-5,168,3),_.fillStyle="#cafa52",_.fillRect(M-192,C-5,168*f/k,3),_.font="bold 12px sans-serif",_.fillText((f/1e3).toFixed(2)+" / "+(k/1e3).toFixed(2)+" km",M-24,C-36)}function E(_,M,C,L,F){let k=r.section(f);k&&Bd(_,M,C,L,k,b===0,F)}return{drag:v,centre:y,step:w,frame:S,hud:T,mark:E,speed:()=>m,time:()=>d/nc,selectRoute:p,get route(){return r},changeCamera(){y(),b=(b+1)%4}}}var ic=new Map;function wt(s){let e=globalThis.walkArchive;if(!e){let o=s.startsWith("horizon/")?"2.1.0":"2.0.0-c3b0672";return new URL("assets/"+s+"?v="+o,document.baseURI).href}if(ic.has(s))return ic.get(s);if(!Object.hasOwn(e,s))throw new Error("缺少漫游资源 "+s);let[t,n]=e[s],i=atob(n),r=new Uint8Array(i.length);for(let o=0;o<r.length;o++)r[o]=i.charCodeAt(o);let a=URL.createObjectURL(new Blob([r],{type:t}));return ic.set(s,a),delete e[s],a}async function kd(s){if(!s.ok)throw new Error("读取地形失败 "+s.status);let e=await s.arrayBuffer(),t=new Uint8Array(e);if(t[0]!==31||t[1]!==139)return t;let n=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(n).arrayBuffer())}async function kn(s){return kd(await fetch(wt(s+".gz")))}async function sc(s,e,t){if(!globalThis.walkArchive)return s.loadAsync(wt(e),t);let n=e+".gz",i=wt(n),r=await kd(await fetch(i));return URL.revokeObjectURL(i),ic.delete(n),t?.({loaded:r.length,total:r.length}),s.parseAsync(r.buffer,"")}function zd(s){let e=new Audio(globalThis.walkArchive?wt("coaster/score.mp3"):"coaster/score.mp3");return e.preload="none",e.volume=.88,e.loop=!0,{seek(t){e.readyState&&(e.currentTime=t)},play(t){e.paused&&(e.readyState||(e.currentTime=t),e.play().catch(n=>{n.name!=="AbortError"&&s()}))},pause(){e.pause()}}}function Gd({renderer:s,scene:e,kit:t},n,i,r){function a(){let d=new Nn(r,r,hn);return d.compareFunction=Xr,d.minFilter=d.magFilter=tt,new Et(r,r,{depthTexture:d})}let o=a(),l=a(),c={dawnDepth:{value:o.depthTexture},duskDepth:{value:l.depthTexture},dawnVP:{value:new oe},duskVP:{value:new oe}};function h(d,f,m,b,g){let p=new rn(-755,755,490,-490,10,2250);p.position.copy(d).multiplyScalar(1100),p.lookAt(0,0,0),s.setRenderTarget(f),s.render(e,p);let v=s.autoClear;e.overrideMaterial=null,s.autoClear=!1,p.layers.set(29);for(let y of m)y.visible=!0,y.layers.enable(29);try{s.render(e,p)}finally{e.overrideMaterial=b,s.autoClear=v;for(let y of m)y.layers.disable(29),y.visible=!1}g.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)}function u(){let d=[],f=[],m=s.getRenderTarget(),b=new Bs({side:nt});b.colorWrite=!1;let g=e.overrideMaterial;e.traverseVisible(p=>{!p.isMesh&&!p.isPoints&&!p.isLine||(p.material.uniforms?.forest&&f.push(p),(p===t.sky||p.isPoints||p.isLine||p.isSkinnedMesh||p.material.uniforms?.forest||p.name==="远景地形"||p.name==="周边城市 · 估算"||!p.isInstancedMesh&&!p.material.uniforms?.lightAtlas)&&d.push(p))});for(let p of d)p.visible=!1;e.overrideMaterial=b;try{h(n,o,f,b,c.dawnVP.value),h(i,l,f,b,c.duskVP.value)}finally{s.setRenderTarget(m),e.overrideMaterial=g;for(let p of d)p.visible=!0;b.dispose()}}return u(),{uniforms:c,refresh:u}}var Y3=`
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
}`,K3=`
uniform highp sampler2DShadow dawnDepth, duskDepth;
uniform mat4 dawnVP,duskVP;
float shadeAt(highp sampler2DShadow atlas,mat4 matrix,vec3 p,vec3 normal){
  vec4 projected=matrix*vec4(p+normal*.29,1.);
  vec3 uv=projected.xyz*.5+.5;
  uv.z-=.00013;
  vec2 r=.7/vec2(textureSize(atlas,0));
  return .25*(texture(atlas,uv+vec3(r,0.))+texture(atlas,uv-vec3(r,0.))+
    texture(atlas,uv+vec3(-r.x,r.y,0.))+texture(atlas,uv+vec3(r.x,-r.y,0.)));
}`,J3=`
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
`,Z3=`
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
`,$3=`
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
`,Hd="uniform float blossoms,amberLeaves;";function Q3(s,e){if(!s.isShaderMaterial)return;let t=s.fragmentShader;if(t.includes("vec3 clouds(vec3 direction)")){let n=e.dawnDepth&&t.includes("result*=occlusion"),i=n?`
      if (touring && sunrise>.001)
        sunlight=mix(sunlight,shadeAt(dawnDepth,dawnVP,p,normal),sunrise);
      if (touring && goldenHour>.001)
        sunlight=mix(sunlight,shadeAt(duskDepth,duskVP,p,normal),goldenHour);
    `:"",r=t.replace("vec3 clouds(vec3 direction)",Hd+Y3+(n?K3:"")+`
vec3 clouds(vec3 direction)`).replace("float horizon=1.",`if(touring) color=seasonalSky(d,uv,dx,dy,color);
  float horizon=1.`).replace("if (enhanced) {",i+J3+`
  if (enhanced) {`).replace("float amount=1.-exp(",Z3+`
  float amount=1.-exp(`);if(r===t)throw Error("Unexpected campus shader");s.fragmentShader=r}else if(t.includes("vec3 paint = mix("))s.fragmentShader=t.replace("step(.72, light)*windows","step(.77, light)*windows*(1.-smoothstep(.05,.7,n.y))").replace("1. - .81 * exp","1. - (.81-.14*sunset) * exp");else if(s.uniforms.cover)s.fragmentShader=t.replace("winter*.69*max(0.,n.y)","winter*.69*max(0.,n.y)*(1.-.94*sunset)").replace("float haze=1.",`
        rgb=mix(rgb,rgb*vec3(.48,.67,.96),sunset*.87);
        float edge=max(max(-547.-p.x,p.x-563.),max(-575.-p.z,p.z-566.));
        float verge=1.-smoothstep(2.,46.,edge);
        float lightPools=.5+.5*cos((p.x+p.z)*.2014);
        rgb=mix(rgb,mix(vec3(.048,.082,.043),vec3(.082,.137,.243),winter),.76*verge);
        rgb+=sunset*verge*vec3(.25,.14,.074)*lightPools;
        float haze=1.`).replace("asphalt*vec3(.95,.405,.12)","pow(asphalt,1.45)*vec3(.49,.215,.062)");else if(s.uniforms.forest)s.fragmentShader="uniform bool touring; uniform float sunrise,goldenHour;"+Hd+t.replace("color=mix(color,vec3(dot(color",$3+"color=mix(color,vec3(dot(color");else return;Object.assign(s.uniforms,e),s.needsUpdate=!0}function eg(s,e,t){s.onBeforeCompile=n=>{let{mist:i,sightRange:r,sunset:a}=t;Object.assign(n.uniforms,{mist:i,sightRange:r,sunset:a,...e}),n.fragmentShader=`uniform vec3 mist,solar;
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
    `)},s.needsUpdate=!0}function Vd({scene:s,reflections:e,flakes:t,points:n},i){let r=new Set(e.materials);s.traverse(o=>{o.isMesh&&r.add(o.material)});for(let o of r)o.isMeshPhongMaterial&&o.userData.track&&eg(o,i,n.material.uniforms),Q3(o,i);let a=t.material;Object.assign(a.uniforms,i),a.vertexShader=a.vertexShader.replace("(.014+.012*position.x)","(.018+.021*position.x)"),a.fragmentShader="uniform bool touring; uniform float snowfall;"+a.fragmentShader.replace("*exposure);","*exposure*(touring?snowfall:1.));"),n.material.fragmentShader="uniform float sunset;"+n.material.fragmentShader.replace("glow*strength","glow*strength*sunset"),n.material.needsUpdate=a.needsUpdate=!0}function Wd(s,e){let t=new lt,n={...e,time:{value:0},travel:{value:new I}},i=71073;function r(d,f){let m=new Float32Array(d*(f?6:3)),b=()=>(i=i*16807%2147483647)/2147483647;for(let p=0;p<m.length;p+=f?6:3){for(let v=0;v<3;v++)m[p+v]=b();f&&m.copyWithin(p+3,p,p+3)}let g=new Ue;return g.setAttribute("position",new Se(m,3)),g}let a=new Yi(r(9100,!0),new be({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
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
    }`})),o=[];for(let d of[-1,1])for(let f of[134.31,195.53,256.75])for(let m=-1;m<=1;m++)o.push(455.24+d*42.8,24.58,f+m*1.37);let l=new Ue;l.setAttribute("position",new et(o,3));let c=new Wt(l,new be({uniforms:n,transparent:!0,depthWrite:!1,blending:On,vertexShader:`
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
    }`})),h=new Wt(r(310,!1),new be({uniforms:n,depthWrite:!1,transparent:!0,vertexShader:`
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
      }`}));for(let d of[a,h,c])d.frustumCulled=!1,d.renderOrder=49,t.add(d);let u=new I;return t.update=(d,f,m)=>{let b=n.travel.value;b.subVectors(d.position,u).divideScalar(Math.max(m,.001)),b.length()>78&&b.set(0,0,0),u.copy(d.position),n.time.value=f,a.visible=e.rain.value>.001,h.visible=e.blossoms.value+e.amberLeaves.value>.001},s.add(t),t}function qd(s){let e=s.getObjectByName("周边城市 · 估算"),t=s.getObjectByName("远景地形");if(!e||!t)return;let n=t.parent,i=new Map;n.traverse(T=>{let E=T.material?.uniforms;!E?.forest||!E.species||i.set(E.species.value,T)});let r=[0,1,2,3,4,10].filter(T=>i.has(T));if(!r.length)return;let a=new oe,o=[];for(let T=0;T<e.count;T++){e.getMatrixAt(T,a);let E=a.elements;Math.abs(E[12])>1040||Math.abs(E[14])>1040||o.push({x:E[12],z:E[14],halfX:Math.abs(E[0])*.5+Math.abs(E[8])*.5+2,halfZ:Math.abs(E[2])*.5+Math.abs(E[10])*.5+2})}let l=t.geometry,c=l.attributes.position,{width:h,widthSegments:u}=l.parameters,d=h/u;function f(T,E){let _=(T+h/2)/d,M=(E+h/2)/d,C=Math.floor(_)+Math.floor(M)*(u+1),L=_%1,F=M%1;return ht.lerp(ht.lerp(c.getY(C),c.getY(C+1),L),ht.lerp(c.getY(C+u+1),c.getY(C+u+2),L),F)}let m=1222,b=()=>(m=m*16807%2147483647)/2147483647,g=new Map,p=[];function v(T,E,_,M=!1){if(!M&&o.some(F=>Math.abs(F.x-T)<F.halfX&&Math.abs(F.z-E)<F.halfZ))return;let C=r[Math.floor(b()*r.length)],L=C+"/"+Math.floor(T/390)+"/"+Math.floor(E/390);g.has(L)||g.set(L,{id:C,locations:[]}),g.get(L).locations.push([T,M?-.45:f(T,E)-.15,E,_])}for(let T=-550;T<566;T+=7.8){let E=()=>b()*1.6-.8,_=()=>.75+.36*b();Math.abs(T)>14&&(v(T,566.4+E(),_(),!0),v(T,-575.4+E(),_(),!0)),v(-548+E(),T,_(),!0),v(564+E(),T,_(),!0),Math.round((T+550)/7.8)%4===0&&p.push(T,4.8,565,T,4.8,-574,563,4.8,T,-547,4.8,T)}for(let T=0;T<4700;T++){let E=(b()-.5)*1700,_=580+b()**1.5*270,[M,C]=[[E,_],[E,-_],[_,E],[-_,E]][T%4];Math.abs(Math.abs(E)%135-68)<10||Math.abs(_%106-55)<7||v(M,C,.6+b()*.76)}for(let{id:T,locations:E}of g.values()){let _=i.get(T),M=new Mt(_.geometry,_.material,E.length);M.name="周边绿化 · 估算",M.renderOrder=_.renderOrder,E.forEach(([C,L,F,k],X)=>{M.setMatrixAt(X,a.makeScale(k,k,k).setPosition(C,L,F))}),M.computeBoundingSphere(),M.boundingSphere.radius+=14,n.add(M)}let y=s.getObjectByName("云谷与周边街灯");if(!y)return;let x=new Ue;x.setAttribute("position",new et(p,3)),x.setAttribute("power",new Se(new Float32Array(p.length/3).fill(1.04),1));let w=new Wt(x,y.material);w.renderOrder=3,n.add(w);let S=new Mt(new Kt(.062,.112,6,6),new Gt({color:4409680}),p.length/3);for(let T=0;T<p.length;T+=3)S.setMatrixAt(T/3,a.makeTranslation(p[T],1.75,p[T+2]));n.add(S)}var er=(s,e,t)=>ht.smootherstep(s,e,t),mi=(s,e,t,n,i)=>er(s,e,t)*(1-er(s,n,i));function tg(s){let e=1-er(s,0,.056),t=.94*(e+er(s,.761,.953)),n=mi(s,0,.052,.095,.23),i=mi(s,.005,.065,.166,.241),r=mi(s,.285,.327,.369,.423),a=mi(s,.28,.347,.415,.546),o=mi(s,.415,.508,.683,.806),l=mi(s,.432,.526,.666,.785),h=mi(s,.246,.32,.379,.46)+mi(s,.698,.779,.816,.942),u=mi(s,.728,.785,.905,.996)+.28*(e+er(s,.905,.996)),d=.67*(e+er(s,.726,.876));return{night:t,morning:n,spring:i,shower:r,wet:a,autumn:o,evening:l,overcast:h,snow:u,frost:d}}function Xd(s,e,t){let{kit:n,scene:i,renderer:r,points:a,flakes:o}=s,l=n.shared,c=n.atmosphereAt,h=e.position.clone(),u={touring:{value:!1},blossoms:{value:0},amberLeaves:{value:0},sunrise:{value:0},goldenHour:{value:0},rain:{value:0},damp:{value:0},overcast:{value:0},snowfall:{value:0},solar:{value:h.clone().normalize()}},d=new le(12113901),f=new le(16766892),m=new le(16499865),b=new le(12044505),g=new le(3493239),p=new I(1,.43,-.29).normalize(),v=new I(.922,1,.627).normalize(),y=new I(-1,.39,.36).normalize(),x=new le(16774364),w=new le(16760183),S=new le(11192314),T=new le(11388671),E,_,M;function C(){s.setWeather("dusk"),u.twilightSky={value:l.panorama.value},s.setWeather("snow"),u.stormSky={value:l.panorama.value},s.setWeather("day"),qd(i),!matchMedia("(pointer:coarse)").matches&&r.capabilities.maxTextures>=17&&(M=Gd(s,p,y,2048),Object.assign(u,M.uniforms)),Vd(s,u),_=Wd(i,u)}function L(V){V&&!_&&C(),n.seasons=V?u:null,u.touring.value=V,n.atmosphereAt=V?F:c,V||(e.position.copy(h),e.color.set(16772561),t.color.set(16777215),t.groundColor.set(9213871),_&&(_.visible=!1))}function F(){let{morning:V,evening:z,overcast:G,night:J,frost:$,snow:ue}=E;l.sunset.value=J,l.winter.value=$,l.mist.value.copy(d).lerp(f,V*.88).lerp(m,z*.87).lerp(b,G).lerp(g,J),l.sightRange.value=1500-475*V-345*z-845*G+180*J,l.sunTint.value.set(1,1,1).multiplyScalar(1-.17*G).lerp(k,J),l.skyRotation.value=2.32+l.time.value*8e-4,a.visible=J>.001,o.visible=ue>.001}let k=new I(.17,.25,.47);function X(V,z,G,J){E=tg(V);let{morning:$,spring:ue,shower:Te,wet:je,autumn:at,evening:Ye,overcast:N,snow:j,night:se}=E;return u.blossoms.value=ue,u.amberLeaves.value=at,u.sunrise.value=$,u.goldenHour.value=Ye,u.rain.value=Te,u.damp.value=je,u.overcast.value=N,u.snowfall.value=j,u.solar.value.copy(v).lerp(p,$).lerp(y,Ye).normalize(),e.position.copy(u.solar.value).multiplyScalar(340),e.intensity=(2.17-1.67*N)*(1-.84*se),e.color.copy(x).lerp(w,$+Ye).lerp(S,se),t.color.set(14478335).lerp(T,se),t.intensity=(1.31+N*.43)*(1-.65*se),_.visible=!0,_.update(G,z,J),Te}return{enable:L,update:X,refreshShadows:()=>M?.refresh()}}var jd=[{id:"gate",name:"南门广场",x:-5.65,z:525.6,bearing:0,pitch:4.8,fov:53,image:"02-south-gate"},{id:"water",name:"水环",x:-28.3,z:316,bearing:80,pitch:3,fov:54,image:"03-waterside"},{id:"arcade",name:"学术环",x:-114,z:-18,pin:[-143,-15],bearing:177,pitch:8,fov:61,image:"04-academic-loop"},{id:"hall",name:"学术会堂",x:-20,z:39.5,bearing:46.5,pin:[57,-17],pitch:4.1,fov:46,image:"09-court"},{id:"beacon",name:"图书中心",x:-48,z:8,bearing:3,pitch:12.8,fov:46,pin:[-74,-183],image:"07-beacon"},{id:"field",name:"田径场",x:455,z:246,pin:[433,197],bearing:-11,pitch:3,fov:62,image:"05-athletics"},{id:"overview",name:"校园全景",x:395,z:275,y:237,bearing:-55,pitch:-26.5,fov:43,image:"01-first-light"}],ng=[...jd.slice(0,-1),{id:"skyline",name:"西站远眺",x:260,z:-210,y:121,bearing:230.7,pitch:-9,fov:41},{id:"north",name:"北门",x:-5.65,z:-542,pin:[-5.65,-464],bearing:180,pitch:6,fov:53},{id:"bridge",name:"西桥",x:-70.25,z:323,bearing:2,pitch:3,fov:54},{id:"east-bridge",name:"东桥",x:39.5,z:303.2,y:-1.25,pin:[60.7,303.2],bearing:91,pitch:3.5,fov:54},{id:"reading",name:"北岸坐阶",x:-96,z:-273.3,bearing:318,pitch:-17,fov:60},{id:"lattice",name:"格构桥",x:-250,z:-153.1,bearing:90.25,pitch:3.5,fov:58},{id:"stadium",name:"体育馆",x:382,z:93.14,pin:[422,61],bearing:90,pitch:13,fov:63},{id:"library-west",name:"图书中心西梯",x:-123,z:-154.12,bearing:90,pitch:12,fov:60},{id:"library-north",name:"图书中心北廊",x:-52.7,z:-251,bearing:180,pitch:10,fov:58},{id:"library-terrace",name:"图书中心露台",x:-77.91,z:-163.2,bearing:0,pitch:4,fov:64},{id:"college-lawn",name:"书院前坪",x:390,z:-158.4,bearing:66,pitch:5,fov:61},{id:"north-bridge",name:"北中轴桥",x:-12,z:-295,pin:[-5,-358],bearing:9,pitch:3,fov:61},{id:"south",name:"中轴镜池",x:-5.65,z:467,bearing:0,pitch:3,fov:52},{id:"college",name:"书院区",x:360,z:-199,bearing:91,pin:[440,-242],pitch:7,fov:60},{id:"lawn",name:"中心草坪",x:28,z:87,bearing:4,pitch:8,fov:53},{id:"library",name:"图书中心南侧",x:-50,z:-131,bearing:0,pitch:20,fov:65}];var ig=["#e1e3d9","#d0dfbf","#f9f6ec","#e7e5de","#fffdfa","#93bccc","#dda08a","#fefbf3","#8cb49b","#c5cbc4","#adbf9f","#d1d2c9","#bec3bb","#989e99","#7ea4b5","#bd8b79","#e4e3db","#7aa28b"];function Yd(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength),t=document.createElement("canvas");if(t.width=e.getInt32(0,!0),t.height=e.getInt32(4,!0),t.width*t.height+8!==s.length)throw new Error("导览图加载不完整");let n=t.getContext("2d"),i=n.createImageData(t.width,t.height),r=ig.map(a=>[1,3,5].map(o=>parseInt(a.slice(o,o+2),16)));for(let a=0;a<s.length-8;a++){let o=r[s[a+8]];i.data[4*a]=o[0],i.data[4*a+1]=o[1],i.data[4*a+2]=o[2],i.data[4*a+3]=255}return n.putImageData(i,0,0),t}function Kd(s,e){let t=s.currentTarget.getBoundingClientRect();return{x:e.left+(s.clientX-t.left)/t.width*(e.right-e.left),z:e.top+(s.clientY-t.top)/t.height*(e.bottom-e.top)}}var Jd=s=>(s/1e3).toFixed(2)+" km";function Zd(s,e,t,{pause:n,isPaused:i,depart:r}){let a=document.querySelector("#itinerary"),o=a.querySelector("canvas"),l=o.getContext("2d"),c=document.querySelector("#route canvas"),h=a.querySelector(".stop-list"),u=a.querySelector(".lines"),d=a.querySelector("#depart"),f,m,b;function g(w,S,T){let{width:E,height:_}=w.canvas;w.drawImage(t,0,0,E,_),w.save(),w.scale(E/o.width,_/o.height),w.beginPath();for(let M=0;M<S.length;M+=2){let C=S.at(M);w.lineTo(C.x-e.left,C.z-e.top)}w.closePath(),w.lineJoin="round",w.strokeStyle="white",w.lineWidth=T?102:15,w.stroke(),w.strokeStyle="#096273",w.lineWidth=T?62:8,w.stroke(),w.restore()}function p(){g(c.getContext("2d"),s.route,!0),document.querySelector("#line-name").textContent=s.route.name}function v(w){g(l,f,!1),l.font="bold 26px sans-serif",l.textAlign="center",l.textBaseline="middle";for(let S of m){let{x:T,y:E,name:_}=S,M=w===S;l.fillStyle=M?"#cafa52":"#0b2634";let C=l.measureText(_).width+25,L=Math.max(C/2+5,Math.min(T,o.width-C/2-5)),k=E<60||["medicine","lattice","conference"].includes(S.id)?E+39:E-39;l.beginPath(),l.roundRect(L-C/2,k-20,C,40,9),l.fill(),l.beginPath(),l.arc(T,E,10,0,Math.PI*2),l.fill(),l.strokeStyle="white",l.lineWidth=3,l.stroke(),l.fillStyle=M?"#0b2634":"white",l.fillText(_,L,k),S.rect={cx:L,cy:k,w:C}}if(f.id===s.route.id){let S=f.at(s.route.distance());l.beginPath(),l.arc(S.x-e.left,S.z-e.top,15,0,2*Math.PI),l.fillStyle="#f75324",l.fill(),l.stroke()}}function y(w){a.close("depart"),r(f,w),p()}function x(w){f=w;for(let T of u.children)T.setAttribute("aria-pressed",String(T.dataset.line===w.id));let S=w.id===s.route.id?w.section(s.route.distance())?.stop:null;h.replaceChildren(),m=w.stops.map(T=>({...T,x:T.pin.x-e.left,y:T.pin.z-e.top}));for(let T of m){let E=document.createElement("button");E.textContent=T.name;let _=document.createElement("small");_.textContent=Jd(T.center),E.append(_),E.onclick=()=>y(T.center),E.onpointerenter=E.onfocus=()=>v(T),S?.id===T.id&&E.setAttribute("aria-current","location"),h.append(E)}h.scrollTop=0,h.querySelector("[aria-current]")?.scrollIntoView({block:"nearest"}),v(m.find(T=>T.id===S?.id))}for(let w of Zo){let S=document.createElement("button");S.dataset.line=w.id,S.textContent=w.name;let T=document.createElement("small");T.textContent=Jd(w.length),S.append(T),S.onclick=()=>x(w),u.append(S)}return o.onclick=w=>{let{x:S,z:T}=Kd(w,e),E=S-e.left,_=T-e.top,M=m.find(({rect:C,x:L,y:F})=>Math.hypot(L-E,F-_)<25||Math.abs(E-C.cx)<C.w/2&&Math.abs(_-C.cy)<22);y(M?M.center:f.nearestDistance(S,T))},d.onclick=()=>y(0),a.querySelector("#close-route").onclick=()=>a.close(),a.onclose=()=>{a.returnValue!=="depart"&&n(b)},p(),()=>{if(a.open)return a.close();b=i(),n(!0),a.returnValue="",a.showModal(),x(s.route)}}function Qd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ue,c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=$d(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][d]);let m=$d(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function $d(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Se(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){let b=h.getComponent(d,m);o.setComponent(d+u,m,b)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Ol(s,e){if(e===cl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===qs||e===qr){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===qs)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var nr=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Wl(t)}),this.register(function(t){return new ql(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Vl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new Xl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new Hl(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=hi.extractUrlBase(e);a=hi.resolveURL(c,this.path)}else a=hi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ks(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===rf){try{a[Je.KHR_BINARY_GLTF]=new ru(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new du(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:a[u]=new Gl;break;case Je.KHR_DRACO_MESH_COMPRESSION:a[u]=new au(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:a[u]=new ou;break;case Je.KHR_MESH_QUANTIZATION:a[u]=new cu;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function sg(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hl=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Yt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ui(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Or(h),c.distance=u;break;case"spot":c=new Nr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Gl=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Gt}extendParams(e,t,n){let i=[];e.color=new le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Yt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ke))}return Promise.all(i)}},Vl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Wl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(r)}},ql=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Xl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},jl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new le(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],Yt)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Ke)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Yl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Kl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new le().setRGB(o[0],o[1],o[2],Yt),Promise.all(r)}},Jl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zl=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new le().setRGB(o[0],o[1],o[2],Yt),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Ke)),Promise.all(r)}},$l=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Ql=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},tu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},nu=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},iu=class{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},su=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Tn.TRIANGLES&&c.mode!==Tn.TRIANGLE_STRIP&&c.mode!==Tn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let m of u){let b=new oe,g=new I,p=new It,v=new I(1,1,1),y=new Mt(m.geometry,m.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,b.compose(g,p,v));for(let x in l)if(x==="_COLOR_0"){let w=l[x];y.instanceColor=new cn(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,l[x]);xt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},rf="glTF",Kr=12,ef={JSON:1313821514,BIN:5130562},ru=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Kr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==rf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Kr,r=new DataView(e,Kr),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===ef.JSON){let c=new Uint8Array(e,Kr+a,o);this.content=n.decode(c)}else if(l===ef.BIN){let c=Kr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},au=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=uu[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=uu[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=tr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let m in f.attributes){let b=f.attributes[m],g=l[m];g!==void 0&&(b.normalized=g)}u(f)},o,c,Yt,d)})})}},ou=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},cu=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},rc=class extends oi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*c,b=m-c,g=-2*f+3*d,p=f-d,v=1-g,y=p-d+u;for(let x=0;x!==o;x++){let w=a[b+x+o],S=a[b+x+l]*h,T=a[m+x+o],E=a[m+x]*h;r[x]=v*w+y*S+g*T+p*E}return r}},rg=new It,lu=class extends rc{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return rg.fromArray(r).normalize().toArray(r),r}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tf={9728:jt,9729:tt,9984:ao,9985:Hs,9986:ns,9987:Xt},nf={33071:Mn,33648:Rs,10497:Qt},Bl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},uu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ag={CUBICSPLINE:void 0,LINEAR:Wi,STEP:Vi},kl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function og(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ji({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ln})),s.DefaultMaterial}function ls(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cg(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function lg(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ug(s){let e,t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+zl(t.attributes):e=s.indices+":"+zl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+zl(s.targets[n]);return e}function zl(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function hu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hg(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dg=new oe,du=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new qt(this.options.manager):this.textureLoader=new Br(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ks(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ls(r,o,i),Zn(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(hi.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Bl[i.type],o=tr[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Se(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Bl[i.type],c=tr[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0,b,g;if(f&&f!==u){let p=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(v);y||(b=new c(o,p*f,i.count*f/h),y=new Vn(b,f/h),t.cache.add(v,y)),g=new Un(y,l,d%f/h,m)}else o===null?b=new c(i.count*l):b=new c(o,d,i.count*l),g=new Se(b,l,m);if(i.sparse!==void 0){let p=Bl.SCALAR,v=tr[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,w=new v(a[1],y,i.sparse.count*p),S=new c(a[2],x,i.sparse.count*l);o!==null&&(g=new Se(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,E=w.length;T<E;T++){let _=w[T];if(g.setX(_,S[T*l]),l>=2&&g.setY(_,S[T*l+1]),l>=3&&g.setZ(_,S[T*l+2]),l>=4&&g.setW(_,S[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=tf[d.magFilter]||tt,h.minFilter=tf[d.minFilter]||Xt,h.wrapS=nf[d.wrapS]||Qt,h.wrapT=nf[d.wrapT]||Qt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==jt&&h.minFilter!==tt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(b){let g=new Ht(b);g.needsUpdate=!0,d(g)}),t.load(hi.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),Zn(u,a),u.userData.mimeType=a.mimeType||hg(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Os,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Ns,sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ji}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Je.KHR_MATERIALS_UNLIT]){let u=i[Je.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new le(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Yt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Ke)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=nt);let h=r.alphaMode||kl.OPAQUE;if(h===kl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===kl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Gt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Gt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Gt){let u=r.emissiveFactor;o.emissive=new le().setRGB(u[0],u[1],u[2],Yt)}return r.emissiveTexture!==void 0&&a!==Gt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ke)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Zn(u,r),t.associations.set(u,{materials:e}),r.extensions&&ls(i,u,r),u})}createUniqueName(e){let t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return sf(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=ug(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=sf(new Ue,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?og(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,m=h.length;f<m;f++){let b=h[f],g=a[f],p,v=c[f];if(g.mode===Tn.TRIANGLES||g.mode===Tn.TRIANGLE_STRIP||g.mode===Tn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Sr(b,v):new Ce(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Tn.TRIANGLE_STRIP?p.geometry=Ol(p.geometry,qr):g.mode===Tn.TRIANGLE_FAN&&(p.geometry=Ol(p.geometry,qs));else if(g.mode===Tn.LINES)p=new Yi(b,v);else if(g.mode===Tn.LINE_STRIP)p=new ji(b,v);else if(g.mode===Tn.LINE_LOOP)p=new Er(b,v);else if(g.mode===Tn.POINTS)p=new Wt(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&lg(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Zn(p,r),g.extensions&&ls(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ls(i,u[0],r),u[0];let d=new lt;r.extensions&&ls(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(ht.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new rn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new oe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Tr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],m=i.samplers[f.sampler],b=f.target,g=b.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],m=u[2],b=u[3],g=u[4],p=[];for(let y=0,x=d.length;y<x;y++){let w=d[y],S=f[y],T=m[y],E=b[y],_=g[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let M=n._createAnimationTracks(w,S,T,E,_);if(M)for(let C=0;C<M.length;C++)p.push(M[C])}let v=new Zi(r,void 0,p);return Zn(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,dg)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Us:c.length>1?h=new lt:c.length===1?h=c[0]:h=new xt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Zn(h,r),r.extensions&&ls(n,h,r),r.matrix!==void 0){let u=new oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new lt;n.name&&(r.name=i.createUniqueName(n.name)),Zn(r,n),n.extensions&&ls(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof sn||d instanceof Ht)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];Ri[r.path]===Ri.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ri[r.path]){case Ri.weights:c=qn;break;case Ri.rotation:c=Xn;break;case Ri.translation:case Ri.scale:c=jn;break;default:n.itemSize===1?c=qn:c=jn;break}let h=i.interpolation!==void 0?ag[i.interpolation]:Wi,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+Ri[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=hu(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Xn?lu:rc;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fg(s,e,t){let n=e.attributes,i=new Pt;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),o.normalized){let h=hu(tr[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let b=hu(tr[d.componentType]);l.multiplyScalar(b)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new _t;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function sf(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=uu[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return $e.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Zn(s,e),fg(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?cg(s,e.targets,t):s})}var pg=[[404.41546630859375,22.600000381469727,115.09709930419922],[403.2348937988281,22.600000381469727,272.4708251953125],[497.6163024902344,22.600000381469727,118.35215759277344],[497.6948547363281,22.600000381469727,266.4235534667969]],af=`
  uniform float lampGain;
  float pitchLight(vec3 p){
    if(lampGain<.001||distance(p.xz,vec2(451.74,194.34))>156.)return 0.;
    const vec3 fixtures[4]=vec3[4](${pg.map(s=>"vec3("+s.map(e=>e.toFixed(4)).join(",")+")").join(",")});
    vec3 goal=vec3(451.74,0.,194.34);
    float intensity=0.;
    for(int i=0;i<4;i++){
      vec3 delta=p-fixtures[i];
      float lengthToLight=max(length(delta),1.);
      vec3 axis=normalize(goal-fixtures[i]);
      float cosine=dot(axis,delta/lengthToLight);
      float spread=smoothstep(.5878,.98,cosine);
      float reach=1.-smoothstep(89.,134.,lengthToLight);
      intensity+=spread*reach*1030./(lengthToLight*lengthToLight+95.);
    }
    return lampGain*min(1.6,intensity);
  }`;async function Ci(s,e){let t=await s.binary(e),n=0;function i(o,l){let c=new o(t,n,l);return n+=c.byteLength,c}function r(){let[o,l]=i(Uint32Array,2),c=new Ue;return c.setAttribute("position",new Se(i(Float32Array,o*3),3)),c.setIndex(new Se(i(Uint32Array,l),1)),c}function a(){if(n!==t.byteLength)throw Error("图层长度不一致 "+e)}return{read:i,geometry:r,check:a}}function of(){return{sunGround:{value:new re},cloudLight:{value:null},cloudSky:{value:null},cloudMode:{value:0},cloudSize:{value:new re},cloudTime:{value:0},windNoise:{value:null}}}var En=`
  uniform sampler2D cloudLight;
  uniform vec2 sunGround;
  uniform float cloudMode;
  float lightThroughCloud(vec3 receiver){
    if(cloudMode<.001)return 1.;
    vec2 st=(receiver.xz-sunGround*receiver.y)/5120.;
    float edge=max(abs(st.x),abs(st.y));
    float through=texture2D(cloudLight,.5+st).r;
    return mix(1.,through,cloudMode*(1.-smoothstep(.41,.5,edge)));
  }
`,ac=`
  vec3 valleyDust(float gold,float blue,float nightfall){
    vec3 dust=mix(vec3(.643,.755,.84),vec3(.806,.628,.562),gold);
    dust=mix(dust,vec3(.423,.526,.68),blue);
    return mix(dust,vec3(.124,.158,.261),nightfall);
  }

  vec3 valleyMist(vec3 skyline,vec3 dust,float d,float height,float cover){
    float scatter=smoothstep(1020.,3640.,d)*(1.-cover);
    float base=.80+.12*smoothstep(-2.,118.,height);
    vec3 mist=mix(skyline,dust*base,scatter);
    return mix(mist,skyline,smoothstep(5900.,23300.,d)*.74);
  }
`;var Ii=`
  float hashAir(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1047,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float airNoise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hashAir(i),hashAir(i+vec2(1.,0.)),f.x),
               mix(hashAir(i+vec2(0.,1.)),hashAir(i+1.),f.x),f.y);
  }
  float cloudNoise(vec2 p){
    mat2 R=mat2(1.76,1.03,-1.03,1.76);
    float f=.52*airNoise(p);
    p=R*p+1.74;
    f+=.26*airNoise(p);
    p=R*p+5.68;
    f+=.13*airNoise(p);
    return f+.09*airNoise(R*p);
  }`;async function cf(s,e,t,n){let{read:i,check:r}=await Ci(e,"courts"),[a,o]=i(Uint32Array,2);if(a!==1129468978||o!==2048)throw Error("街区图层版本不匹配");let l=new Vt(i(Uint8Array,o*o*2),o,o,is);l.minFilter=l.magFilter=tt,l.needsUpdate=!0;let c=new be({uniforms:{...t,beneath:n,contact:{value:l}},side:nt,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 swatch;
      uniform float printOffset;
      varying vec4 pigment;
      varying vec3 point;
      void main(){
        point=position;
        float role=floor(swatch.a*255.+.5);
        if(role>=12.&&role<=14.)point.y+=printOffset;
        pigment=swatch;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${En}
      ${af}
      ${Ii}
      varying vec3 point;
      varying vec4 pigment;
      uniform sampler2D beneath,contact;
      uniform vec3 sunDir,cityKey,citySky,horizon;
      uniform vec4 season,air;
      uniform float night,coating;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 n=normalize(cross(dFdx(point),dFdy(point)));
        float range=length(point-cameraPosition);
        float role=floor(pigment.a*255.+.5);
        float up=smoothstep(.47,.94,n.y);
        vec3 colour=pow(pigment.rgb,vec3(2.2));
        vec2 local=texture2D(contact,.5+point.xz/2304.).rg;
        float wet=season.w;
        if(role==1.||role==15.||role==16.){
          float grass=airNoise(.15*point.xz)+.35*airNoise(.85*point.xz);
          colour*=.67+.39*grass;
          colour=mix(colour,vec3(.225,.14,.048),season.y*.49);
        }
        if(role==2.){
          colour*=.98-.31*wet;
          colour+=wet*vec3(.024,.033,.046)*up;
        }
        if(role==3.)colour+=.045*citySky;
        if(role>=10.){
          if(role<=11.&&coating<.001)discard;
          if(role>=12.&&role<=14.&&coating<.15)discard;
          vec2 wind=point.xz*vec2(1.464,.764);
          float scale=role<12.?.164:role==12.?2.28:role<=14.?1.53:role==15.?.173:role==16.?.201:role==17.?.328:.469;
          float drift=cloudNoise(wind*scale);
          float fleck=airNoise(point.xz*3.91)-.5;
          vec3 low=vec3(.502,.576,.681),high=vec3(.866,.914,.982);
          if(role==11.){low=vec3(.533,.603,.701);high=vec3(.893,.941,.999);}
          if(role==12.){low=vec3(.629,.694,.833);high=vec3(.895,.942,.994);}
          if(role==13.){low=vec3(.272,.344,.434);high=vec3(.517,.586,.674);}
          if(role==14.){low=vec3(.342,.414,.524);high=vec3(.614,.691,.827);}
          if(role==15.){low=vec3(.441,.511,.602);high=vec3(.868,.917,.982);}
          if(role==16.){low=vec3(.316,.388,.461);high=vec3(.723,.815,.866);}
          if(role==17.){low=vec3(.363,.412,.486);high=vec3(.661,.721,.818);}
          if(role==18.){low=vec3(.172,.213,.259);high=vec3(.437,.505,.579);}
          vec3 snow=mix(low,high,smoothstep(.196,.746,drift))+.044*fleck;
          colour=mix(colour,snow,coating*max(up,role<15.?.96:.0));
        }else{
          colour=mix(colour,vec3(.65,.77,.901),season.z*up*(role==2.?.44:.84));
        }
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(point);
        float ground=1.-smoothstep(.2,2.6,point.y);
        vec3 occlusion=texture2D(beneath,.5+point.xz*vec2(1.,-1.)/3160.).rgb;
        float shadow=mix(occlusion.r,occlusion.g,step(0.,-sunDir.x));
        float canopy=local.r*.47;
        direct*=1.-ground*min(.93,shadow+canopy);
        float contactShade=1.-ground*(.23*occlusion.b+.27*canopy);
        vec3 lit=colour*(citySky*(.823+.177*n.y)+cityKey*direct)*contactShade;
        float lamps=lampGain;
        vec3 warm=vec3(1.,.596,.282);
        float wash=local.g*(1.-smoothstep(0.,12.,point.y));
        lit+=warm*lamps*((.075+.86*colour)*wash+(role==4.?1.4:0.));
        if(role>=5.&&role<=8.){
          float tint=hashAir(floor(point.xz*.34)+floor(point.y*.31));
          lit+=lamps*mix(warm,vec3(.56,.74,1.),step(.67,tint))*(.047+.20*tint);
        }
        lit+=vec3(.79,.913,1.)*pitchLight(point)*(.042+colour*.58)*up;
        gl_FragColor=vec4(lit,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-(.00046+.0017*air.y+.00045*air.w)*range);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon,haze*(.34+.66*smoothstep(80.,1690.,range)));
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`}),h=new lt;h.name="街巷与庭院";let u=0;for(;;){let[d,f,m]=i(Uint32Array,3);if(!d)break;let b=new Ue;b.setAttribute("position",new Se(i(Float32Array,d*3),3)),b.setAttribute("swatch",new Se(i(Uint8Array,d*4),4,!0)),b.setIndex(new Se(i(Uint32Array,f),1)),b.computeBoundingSphere();let g=new Ce(b,c);g.name="街区 "+m+" · "+h.children.length,h.add(g),u+=f/3}return r(),s.add(h),{tiles:h.children.length,triangles:u}}var fu=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(s),r,a=WebAssembly.instantiate(i,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),y=0;y<p.length;++y){var x=p.charCodeAt(y);v[y]=x>96?x-97:x>64?x-39:x+4}for(var w=0,y=0;y<p.length;++y)v[w++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,w)}function l(p,v,y,x,w,S,T){var E=p.exports.sbrk,_=x+3&-4,M=E(_*w),C=E(S.length),L=new Uint8Array(p.exports.memory.buffer);L.set(S,C);var F=v(M,x,w,C,S.length);if(F==0&&T&&T(M,_,w),y.set(L.subarray(M,M+x*w)),E(M-E(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(y){var x=y.data;v.pending-=x.count,v.requests[x.id][x.action](x.value),delete v.requests[x.id]},v}function m(p){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),y=new Blob([v],{type:"text/javascript"}),x=URL.createObjectURL(y),w=u.length;w<p;++w)u[w]=f(x);for(var w=p;w<u.length;++w)u[w].object.postMessage({});u.length=p,URL.revokeObjectURL(x)}function b(p,v,y,x,w){for(var S=u[0],T=1;T<u.length;++T)u[T].pending<S.pending&&(S=u[T]);return new Promise(function(E,_){var M=new Uint8Array(y),C=++d;S.pending+=p,S.requests[C]={resolve:E,reject:_},S.object.postMessage({id:C,count:p,size:v,source:M,mode:x,filter:w},[M.buffer])})}function g(p){var v=p.data;if(!v.id)return self.close();self.ready.then(function(y){try{var x=new Uint8Array(v.count*v.size);l(y,y.exports[v.mode],x,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:x},[x.buffer])}catch(w){self.postMessage({id:v.id,count:v.count,action:"reject",value:w})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,y,x,w){l(r,r.exports.meshopt_decodeVertexBuffer,p,v,y,x,r.exports[c[w]])},decodeIndexBuffer:function(p,v,y,x){l(r,r.exports.meshopt_decodeIndexBuffer,p,v,y,x)},decodeIndexSequence:function(p,v,y,x){l(r,r.exports.meshopt_decodeIndexSequence,p,v,y,x)},decodeGltfBuffer:function(p,v,y,x,w,S){l(r,r.exports[h[w]],p,v,y,x,r.exports[c[S]])},decodeGltfBufferAsync:function(p,v,y,x,w){return u.length>0?b(p,v,y,h[x],c[w]):a.then(function(){var S=new Uint8Array(p*v);return l(r,r.exports[h[x]],S,p,v,y,r.exports[c[w]]),S})}}})();function lf(s){let e=[],t=new oe,n=new Wn,i={terrain:0,city:0,visible:0,levels:[0,0,0],changes:0},r=new URLSearchParams(globalThis.location?.search).get("lod")==="full",a=new I;function o(c,h,u,d){c.frustumCulled=!1;let f=d==="terrain"?.92:.42;e.push({mesh:c,box:h,levels:u,kind:d,allowance:f,index:-1}),s.add(c)}function l(c,h,u,d){t.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),n.setFromProjectionMatrix(t);let f=h*.5*c.projectionMatrix.elements[5];i.visible=i.terrain=i.city=i.changes=0,i.terrainFull=i.cityFull=0,i.levels.fill(0);for(let m of e){let{mesh:b,box:g,levels:p,kind:v,allowance:y}=m;if(b.visible=n.intersectsBox(g),!b.visible){m.index=-1;continue}g.clampPoint(c.position,a);let x=Math.max(1,a.distanceTo(c.position)),w=f/x,S=y/w,T=0;if(!r)for(let E=1;E<p.length;E++){let _=u||m.index<0?1:E>m.index?.87:1.1;p[E].error<=S*_&&(T=E)}T!==m.index&&(m.index>=0&&!u&&i.changes++,d&&d(m,T),m.index=T,b.geometry.setDrawRange(p[T].start,p[T].count)),v==="terrain"?(i.levels[T]++,i.terrainFull+=p[0].count/3):i.cityFull+=p[0].count/3,i[v]+=p[T].count/3,i.visible++}}return{register:o,update:l,view:n,stats:i,full:r}}async function uf(s,e,t,n){await fu.ready;let[i]=s(Uint32Array,1),r=new I,a=0;for(let o=0;o<i;o++){let l=[],c=[],h=0;for(let b=0;b<3;b++){let[g,p]=s(Uint32Array,2),[v]=s(Float32Array,1),y=s(Uint8Array,p+3&-4).subarray(0,p),x=new Uint32Array(g);fu.decodeIndexBuffer(new Uint8Array(x.buffer),g,4,y),l.push({count:g,error:v,start:h}),c.push(x),h+=g}let u=new Ue,d=new Uint32Array(h);l.forEach((b,g)=>d.set(c[g],b.start)),u.setIndex(new Se(d,1)),u.setAttribute("position",e.attributes.position),u.setAttribute("normal",e.attributes.normal);let f=new Pt;for(let b of c[0])f.expandByPoint(r.fromBufferAttribute(e.attributes.position,b));u.boundingBox=f,u.boundingSphere=f.getBoundingSphere(new _t);let m=new Ce(u,t);m.name="杭州远山 · 分区地形",m.renderOrder=3,n.register(m,f,l,"terrain"),a+=l[0].count/3}return a}function mg(s,e,t){return new be({uniforms:{...s,palette:{value:e},facades:{value:t}},side:nt,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float ink;
      varying vec3 point;
      varying vec2 panels;
      flat varying int slot;
      void main(){
        point=position;
        #ifdef USE_INSTANCING
          point=(instanceMatrix*vec4(position,1.)).xyz;
        #endif
        panels=uv/4096.;
        slot=int(ink+.5);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${En}
      varying vec3 point;
      varying vec2 panels;
      flat varying int slot;
      uniform highp sampler2DArray facades;
      uniform sampler2D palette;
      uniform vec3 cityKey,citySky,horizon,sunDir;
      uniform vec4 season,air;
      uniform float night;
      void main(){
        #include <logdepthbuf_fragment>
        vec4 base=texelFetch(palette,ivec2(slot,0),0);
        vec4 emission=texelFetch(palette,ivec2(slot,1),0);
        vec3 n=normalize(cross(dFdx(point),dFdy(point)));
        float distanceToEye=length(point-cameraPosition);
        bool vehicle=slot>=28&&slot<=36;
        vec3 paint=base.rgb;
        vec3 lights=emission.rgb;
        // The original maps store surface modulation, warm and cool panes.
        // Derivatives keep subpixel rooms integrated as the train recedes.
        vec3 pattern=texture(facades,vec3(panels,max(0.,base.a))).rgb;
        if(base.a>=0.){
          paint*=mix(1.,pattern.r,.818);
          lights=lights*pattern.g+vec3(.332,.643,1.)*pattern.b;
        }
        if(!vehicle)paint=mix(paint,vec3(.739,.812,.921),season.z*smoothstep(.71,.981,n.y)*.78);
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(point);
        vec3 colour=paint*(citySky*(.81+.19*n.y)+cityKey*direct);
        colour+=lights*emission.a*(night*(vehicle?.97:1.31)+(vehicle?.044:.009));
        gl_FragColor=vec4(colour,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-distanceToEye*(.000117+.00044*air.y+.000115*air.w));
        gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon,haze);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`})}async function hf(s,e,t,n){let{read:i,check:r}=await Ci(e,"horizon"),a=new Vt(i(Float32Array,512),64,2,Nt,dn);a.needsUpdate=!0;let o=new ai(i(Uint8Array,512*384*4*6),512,384,6);o.wrapS=o.wrapT=Qt,o.magFilter=tt,o.minFilter=Xt,o.generateMipmaps=!0,o.needsUpdate=!0;let l=T=>{let E=new Vt(i(Uint8Array,T*T*4),T,T);return E.magFilter=tt,E.minFilter=Xt,E.generateMipmaps=E.needsUpdate=!0,{value:E}},c=l(1152),h=l(896),u=mg(t,a,o);function d(T){let E=new Ue;return E.setAttribute("position",new Se(i(Float32Array,T*3),3)),E.setAttribute("uv",new Se(i(Int16Array,T*2),2)),E.setAttribute("ink",new Se(i(Uint8Array,T+3&-4).subarray(0,T),1)),E.computeBoundingBox(),E.computeBoundingSphere(),E}let[f]=i(Uint32Array,1),m=0;for(let T=0;T<f;T++){let E=i(Uint32Array,5),_=d(E[0]),M=new Ce(_,u);M.name="杭州西站 · 规划街区和高架";let C=[0,.4,1,2,4].map((L,F)=>({error:L,start:0,count:E[F]}));n.register(M,_.boundingBox,C,"city"),m+=E[0]/3}let b=[];for(let T=0;T<6;T++){let E=new Mt(d(i(Uint32Array,1)[0]),u,40);E.instanceMatrix.setUsage(ll),E.name="合杭高铁 · CR400BF-Z",E.frustumCulled=!1,E.count=0,b.push(E),s.add(E)}let g=i(Uint8Array,i(Uint32Array,1)[0]),p=605,v=i(Float32Array,g.length*p*5);r();let y=new oe,x=new on(0,0,0,"YXZ"),w=new _t(new I,18);function S(T){for(let F of b)F.count=0;let E=T*5%(p-1),_=Math.min(p-2,Math.floor(E)),M=E-_,C=0,L=F=>ht.lerp(v[C+F],v[C+5+F],M);for(let F=0;F<g.length;F++){if(C=(F*p+_)*5,w.center.set(L(0),L(2),-L(1)),!n.view.intersectsSphere(w))continue;let k=b[g[F]];x.set(0,L(3),-L(4),"YXZ"),y.makeRotationFromEuler(x).setPosition(w.center),k.setMatrixAt(k.count++,y)}n.stats.cars=0;for(let F of b)F.visible=F.count>0,F.visible&&(n.stats.cars+=F.count,F.instanceMatrix.needsUpdate=!0)}return{fabric:c,precinct:h,update:S,triangles:m}}function gg(s,e,t,n,i){let r=e.attributes.position.array,a=e.index.array,o=Array.from({length:36},()=>({count:0,cursor:0,box:new Pt})),l=new Uint8Array(a.length/3);for(let h=0;h<a.length;h+=3){let u=3*a[h],d=r[u],f=r[u+2],m=d*d+f*f,b=m<4300**2?0:m<10300**2?1:2,g=Math.min(11,Math.floor(6+Math.atan2(f,d)*6/Math.PI)),p=b*12+g;l[h/3]=p,o[p].count+=3}for(let h of o)h.indices=new Uint32Array(h.count);let c=new I;for(let h=0;h<a.length;h+=3){let u=o[l[h/3]];for(let d=0;d<3;d++){let f=a[h+d];u.indices[u.cursor++]=f,u.box.expandByPoint(c.fromArray(r,3*f))}}for(let h of o){if(!h.count)continue;let u=new Ue;for(let[f,m]of Object.entries(e.attributes))u.setAttribute(f,m);u.setIndex(new Se(h.indices,1)),u.boundingBox=h.box,u.boundingSphere=h.box.getBoundingSphere(new _t);let d=new Ce(u,t);d.name=n,d.renderOrder=i,s.register(d,h.box,[{error:0,count:h.count,start:0}],"city")}}async function df(s,e,t,n){let{read:i,geometry:r,check:a}=await Ci(e,"foothills"),o=lf(s),l=await hf(s,e,t,o),c=new Ue;c.setAttribute("position",new Se(i(Float32Array,i(Uint32Array,1)[0]*3),3));let h=r(),u=new Vt(i(Uint8Array,1024*1024*4),1024,1024);u.generateMipmaps=!0,u.minFilter=Xt,u.magFilter=tt,u.needsUpdate=!0,i(Uint8Array,512*512);let d=i(Int16Array,c.attributes.position.count*3);d.length%2&&i(Uint16Array,1),c.setAttribute("normal",new Se(d,3,!0));let f=h.attributes.position;h.computeVertexNormals();let m=new Float32Array(f.count*4);for(let p=0;p<f.count;p++)m.set([.395,.398,.391,21],4*p);h.setAttribute("zone",new Se(m,4)),gg(o,h,n,"远城区 · 估算块面",2);let b=new be({uniforms:{...t,fabric:l.fabric,precinct:l.precinct,cover:{value:u},outside:n.uniforms.outside,beneath:n.uniforms.beneath},side:nt,toneMapped:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 site,slope;
      void main(){
        site=position;
        slope=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(site,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${Ii}
      ${En}
      ${ac}
      varying vec3 site,slope;
      uniform vec3 sunDir,horizon;
      uniform float night;
      uniform vec2 sunPhase;
      uniform vec4 season,air;
      uniform sampler2D cover,outside,beneath,fabric,precinct;
      uniform vec3 citySky,cityKey;
      uniform float cloudTime;
      void main(){
        #include <logdepthbuf_fragment>
        vec3 ray=site-cameraPosition;
        float d=length(ray);
        if(length(site.xz)<1490.)discard;
        vec3 dir=ray/d;
        vec3 n=normalize(slope);
        float sun=max(0.,dot(dir,sunDir));
        float gold=sunPhase.x;
        float blue=smoothstep(.45,.91,night);
        float range=max(abs(site.x),abs(site.z));
        vec3 tile=texture2D(cover,.5+site.xz/10240.).rgb;
        float density=mix(smoothstep(-.012,.081,tile.g-tile.r),.68,smoothstep(4260.,5080.,range));
        float fine=cloudNoise(site.xz*.011);
        float woods=cloudNoise(site.xz*.0027);
        float leaf=density*(.41+.59*woods);
        float key=clamp(.45+dot(n,sunDir)*.67-.28*sunDir.y,0.,1.);
        vec3 forest=mix(vec3(.236,.352,.344),vec3(.093,.268,.224),leaf);
        forest=mix(forest,vec3(.438,.295,.128),season.y*woods*.585);
        float cap=smoothstep(64.,313.,site.y+61.*fine)*smoothstep(.78,.97,n.y);
        forest=mix(forest,vec3(.731,.799,.857),season.z*(.119+.73*cap));
        forest*=.61+.55*key*lightThroughCloud(site)+.22*fine;
        forest+=vec3(.143,.071,.018)*key*gold;
        forest*=mix(vec3(1.),vec3(.48,.56,.81),blue);
        forest*=1.-.59*air.z;
        float bank=cloudNoise(site.xz*.0013-vec2(.0023,.00076)*cloudTime);
        float floorMist=1.-smoothstep(12.,132.,site.y+77.*(bank-.51));
        float valley=floorMist*(.246+.416*bank);
        vec3 dust=valleyDust(gold,blue,air.z);
        float transmittance=exp(-d*.000089)*(.955-valley);
        vec3 atmosphere=mix(dust,horizon,smoothstep(5900.,23300.,d)*.74);
        vec3 colour=mix(atmosphere,forest,transmittance);
        colour+=vec3(.16,.075,.026)*gold*pow(sun,14.)*(1.-colour);

        // Carry the same satellite albedo, occlusion and sunlight across
        // the mesh boundary before the increasing mountain haze takes over.
        float radius=length(site.xz);
        vec2 mapPoint=site.xz*vec2(1.,-1.);
        vec3 earth=texture2D(outside,mapPoint/10240.+.5).rgb;
        vec3 streets=texture2D(fabric,.5+mapPoint/18432.).rgb;
        vec2 stationUV=(mapPoint+vec2(4795.827,3924.476))/2329.6;
        vec3 west=texture2D(precinct,.5+stationUV).rgb;
        vec3 suburban=mix(vec3(.32,.37,.365),vec3(.18,.31,.38),streets.g);
        float imprint=clamp(dot(streets,vec3(.94,.9,.64)),0.,1.);
        colour=mix(colour,suburban*(1.-.74*night)+streets.r*vec3(.25,.153,.066)*night,imprint*.38);
        float locality=(1.-smoothstep(.29,.48,length(stationUV)))*(.85-.46*night);
        colour=mix(colour,mix(sqrt(west),atmosphere,.46)*(1.-.68*night),locality);
        vec3 soil=earth*vec3(.732,.837,.789)+vec3(.031,.028,.029);
        soil=mix(soil,vec3(.657,.781,.94),season.z*smoothstep(.56,.944,n.y)*.607);
        vec3 mask=texture2D(beneath,mapPoint/3160.+.5).rgb;
        float localMap=1.-smoothstep(1480.,1570.,range);
        float shadow=mix(mask.r,mask.g,step(0.,-sunDir.x));
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(site);
        vec3 base=soil*(citySky*(.833+.167*n.y)+cityKey*direct);
        base*=1.-min(.88,shadow*.92*(1.-night)*localMap+mask.b*.33*localMap);
        gl_FragColor=vec4(base,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-(.00046+.0017*air.y+.00045*air.w)*d);
        vec3 mist=valleyMist(horizon,dust,d,site.y,air.y);
        float cityEdge=smoothstep(1500.,2100.,radius);
        vec3 suburb=gl_FragColor.rgb;
        // The road atlas covers the valley beyond the street-light geometry.
        float roads=streets.r*cityEdge;
        suburb=mix(suburb,vec3(.35,.36,.39),roads*.6*(1.-night));
        suburb+=vec3(.93,.53,.24)*roads*night;
        vec3 lowland=mix(suburb,mix(horizon,mist,cityEdge),
                         haze*(.34+.66*smoothstep(80.,1690.,d))*(1.-.19*cityEdge*(1.-air.y)));
        float restore=mix(smoothstep(1680.,5020.,radius),smoothstep(1530.,2410.,radius),smoothstep(1.,44.,site.y));
        float rain=air.y*(.69+.31*smoothstep(1000.,3500.,d));
        gl_FragColor=vec4(mix(lowland,mix(colour,horizon,rain),restore),1.);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`}),g=await uf(i,c,b,o);return a(),s.userData.far=o,s.userData.landscape=(p,v,y,x)=>{o.update(p,v,x),l.update(y)},{terrain:g,skyline:h.index.count/3,planned:l.triangles}}async function ff(s,e,t){let n=await e.binary("street"),[i,r,a]=new Uint32Array(n,0,3);if(i!==20261223)throw new Error("路灯数据损坏");let o=new Float32Array(n,12,r*7),l=new Float32Array(n,12+o.byteLength,a*7);function c(g){let p=new Vn(g,7),v=new Ue;return v.setAttribute("position",new Un(p,3,0)),v.setAttribute("spec",new Un(p,4,3)),v}let h=c(l);h.computeVertexNormals();let u=new Ce(h,new be({uniforms:{...t},side:nt,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 spec;
      varying vec3 p;
      varying vec3 shade;
      varying float marker;
      uniform vec3 sunDir,cityKey,citySky;
      void main() {
        p=position;
        shade=spec.rgb*(citySky*.67+cityKey*max(0.,dot(sunDir,normal)));
        marker=spec.a;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 p,shade;
      varying float marker;
      uniform vec3 horizon;
      uniform float night,haze;
      void main() {
        #include <logdepthbuf_fragment>
        vec3 radiance=shade+vec3(1.,.545,.174)*marker*night*5.3;
        gl_FragColor=vec4(radiance,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon,1.-exp(-pow(length(p-cameraPosition)*haze,1.82)));
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`}));u.name="周围道路 · 路灯";let d={value:900},f=new be({uniforms:{...t,diameter:d},transparent:!0,blending:On,depthWrite:!1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 spec;
      uniform float diameter,haze,night;
      varying vec3 lightTint;
      varying float power;
      void main() {
        lightTint=spec.yzw;
        vec4 p=viewMatrix*vec4(position,1.);
        float meters=length(p.xyz);
        float px=diameter*projectionMatrix[1][1]*spec.x/max(1.,-p.z);
        gl_PointSize=clamp(px,3.,173.);
        float fade=exp(-pow(meters*haze,1.81));
        power=.74*night*fade*(1.-smoothstep(136.,343.,meters))*min(1.,.18+px*.296)*smoothstep(.6,3.8,meters);
        p.z+=.092;
        gl_Position=projectionMatrix*p;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 lightTint;
      varying float power;
      void main() {
        #include <logdepthbuf_fragment>
        float r=length(gl_PointCoord-.5)*2.;
        if(r>1.)discard;
        float glow=.197*exp(-r*r*4.77)+.634*exp(-r*r*74.);
        gl_FragColor=vec4(pow(lightTint,vec3(.682)),glow*power);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`}),m=new Wt(c(o),f);m.renderOrder=8,m.name="路灯与栏板灯晕";let b=new re;return m.onBeforeRender=g=>{d.value=g.getDrawingBufferSize(b).y},s.add(u,m),{count:r,vertices:a}}async function pf(s,e,t,n){let[i,r,a,o]=await Promise.all([t.binary("district"),t.texture("district.webp"),t.texture("belt.webp",!1),t.texture("streets.webp",!1),ff(s,t,n)]),[l,c,h,u]=new Uint32Array(i,0,4);if(l!==20261223)throw new Error("远景地形版本不一致");let d=new Float32Array(i,16,8*h),f=16+d.byteLength,m=new Float32Array(i,f,4*u),b=new Uint8Array(i,f,m.byteLength),g=new Float32Array(i,f+m.byteLength,c),p=new Int16Array(i,g.byteOffset+g.byteLength,c*c),v=new be({uniforms:{...n,outside:{value:r},beneath:{value:a},streets:{value:o}},side:nt,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 zone;
      varying vec3 point;
      varying vec3 slope;
      varying vec4 surface;
      void main() {
        point=position;
        slope=normal;
        surface=zone;
        #ifdef USE_INSTANCING
          point=(instanceMatrix*vec4(position,1.)).xyz;
          slope=normalize(mat3(instanceMatrix)*slope);
        #endif
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      ${En}
      ${ac}
      varying vec3 slope,point;
      varying vec4 surface;
      uniform sampler2D outside,beneath,streets;
      uniform vec3 sunDir,cityKey,citySky,horizon;
      uniform float night,filmTime;
      uniform vec2 sunPhase;
      uniform vec4 season,air;
      float noise2(vec2 seed) {
        vec3 a=fract(seed.xyx*.1031);
        a+=dot(a,a.yzx+31.33);
        return fract((a.x+a.y)*a.z);
      }
      void main() {
        #include <logdepthbuf_fragment>
        if(surface.a>.5&&surface.a<1.5&&length(point.xz)>=1520.)discard;
        // The instancing define only exists in the vertex shader. Route
        // façade fragments by a per-mesh tag so nearby walls keep their roofs.
        if(surface.a>19.&&length(point.xz)<1500.)discard;
        if(surface.a>8.&&surface.a<19.&&length(point.xz)>=1500.)discard;
        vec3 n=normalize(slope);
        if(surface.a>19.)n=normalize(cross(dFdx(point),dFdy(point)));
        float distanceToEye=length(point-cameraPosition);
        float paneLight=0.;
        vec3 lampColor=vec3(.99,.501,.182);
        vec3 albedo=vec3(0.);
        if (surface.a>8.) {
          vec3 wall=surface.rgb;
          albedo=mix(wall,vec3(.263,.263,.255),max(0.,n.y));
          if (abs(n.y)<.41) {
            vec2 meters=vec2(dot(point.xz,vec2(-n.z,n.x)),point.y);
            vec2 grid=meters*vec2(.311,.316);
            vec2 uv=abs(fract(grid)-.5);
            float distanceFade=(1.-smoothstep(1180.,3280.,distanceToEye));
            vec2 edge=vec2(.284);
            vec2 spread=max(fwidth(grid)*.59,vec2(.039));
            vec2 mask=1.-smoothstep(edge-spread,edge+spread,uv);
            float pane=mask.x*mask.y;
            float strokes=1.-smoothstep(.008,.076,abs(uv.y-.452));
            albedo*=vec3(.958,.957,.948)*(.875+.181*noise2(floor(point.xz/215.)))+
               vec3(.127)*strokes*distanceFade;

            float setback=floor(dot(point.xz,n.xz)*.163);
            vec2 id=floor(grid)+setback*vec2(37.,-11.);
            float resident=noise2(id);
            float tint=noise2(id+vec2(12.67,-4.03));
            float dimmer=noise2(id+vec2(-2.89,7.3));
            vec2 story=vec2(floor(grid.y),setback);
            float occupation=.537+.19*noise2(story+.71)+.122*noise2(story-3.56);
            float score=resident+.0049*sin(filmTime*.48+18.*tint)-occupation;
            float edgeX=fract(grid.x)-(.129+.47*dimmer);
            float width=max(.028,.5*spread.x);
            float curtain=mix(.19,1.,smoothstep(-width,width,edgeX));
            float warm=mix(.001,1.,smoothstep(-.009,.009,score))*mix(.323,1.24,dimmer)*curtain;
            lampColor=mix(vec3(1.,.536,.218),vec3(.884,.899,1.),smoothstep(.53,.77,tint));
            lampColor=mix(lampColor,vec3(.242,.539,1.),smoothstep(.89,.985,tint));

            albedo=mix(albedo,vec3(.069,.115,.145),.94*mix(.39,pane,distanceFade));
            float distantWindow=.026+.145*noise2(floor(point.xz*.024));
            paneLight=mix(distantWindow,warm*pane,distanceFade);
          }
        } else {
          albedo=surface.rgb*surface.rgb;
          if (surface.a>.5 && surface.a<1.5) {
            vec2 uv=point.xz*vec2(1.,-1.)/10240.+.5;
            vec3 earth=texture2D(outside,uv).rgb;
            float fade=1.-smoothstep(4880.,5120.,max(abs(point.x),abs(point.z)));
            float turf=noise2(floor(point.xz*.65));
            float spread=1.-smoothstep(220.,1120.,distanceToEye);
            albedo=mix(vec3(.109,.151,.127),earth*vec3(.732,.837,.789)+vec3(.031,.028,.029),fade);
            albedo*=1.+(turf-.5)*.135*spread;
          } else if (surface.a>1.5 && surface.a<2.5) {
            albedo=vec3(.055,.197,.177);
          } else if (surface.a>2.5 && surface.a<3.5) {
            albedo=vec3(.262,.287,.304);
          } else if (surface.a>3.5) {
            vec2 xy=point.xz*vec2(1.,-1.)/2880.+.5;
            paneLight=texture2D(streets,xy).r*.439;
          }
        }
        float snowCover=season.z*smoothstep(.56,.944,n.y);
        if(surface.a>8.||surface.a<1.5)albedo=mix(albedo,vec3(.657,.781,.94),snowCover*.607);
        float direct=max(0.,dot(n,sunDir))*lightThroughCloud(point);
        vec3 radiance=albedo*(citySky*(.833+.167*n.y)+cityKey*direct);
        if(surface.a<10. && point.y<.14) {
          vec3 mask=texture2D(beneath,point.xz*vec2(1.,-1.)/3160.+.5).rgb;
          float shadow=mix(mask.r,mask.g,step(0.,-sunDir.x));
          float localMap=1.-smoothstep(1480.,1570.,max(abs(point.x),abs(point.z)));
          radiance*=1.-min(.88,shadow*.92*(1.-night)*localMap+mask.b*.33*localMap);
        }
        radiance+=lampColor*night*paneLight*(.94+.55*air.z);
        gl_FragColor=vec4(radiance,1.);
        #include <tonemapping_fragment>
        gl_FragColor=sRGBTransferOETF(gl_FragColor);
        float haze=1.-exp(-(.00046+.0017*air.y+.00045*air.w)*distanceToEye);
        float atmosphere=.34+.66*smoothstep(80.,1690.,distanceToEye);
        float heightFade=1.-.11*smoothstep(95.,441.,point.y);
        float last=1.-smoothstep(10600.,20500.,distanceToEye);
        vec3 mist=horizon;
        if(surface.a>8.){
          float blue=smoothstep(.45,.91,night);
          vec3 dust=valleyDust(sunPhase.x,blue,air.z);
          mist=valleyMist(horizon,dust,distanceToEye,point.y,air.y);
          haze*=1.-.105*smoothstep(1050.,3700.,distanceToEye)*(1.-air.y);
        }
        gl_FragColor.rgb=mix(gl_FragColor.rgb,mist,mix(1.,haze*atmosphere*heightFade,last));
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(gl_FragColor));
      }`}),y=new Mt(new Lt,v,h),x=[11711148,13816266,10789277,9673373].map(J=>new le(J)),w=new Float32Array(h*4),S=new oe,T=new I,E=0;for(let J=0;J<h;J++){let $=J*8,ue=d[$+7],Te=Math.hypot(d[$+3],d[$+5])*.5;Math.hypot(d[$],d[$+2])-Te>1500||(S.makeRotationY(d[$+6]),S.scale(T.fromArray(d,$+3)),S.setPosition(d[$],d[$+1],d[$+2]),y.setMatrixAt(E,S),x[ue].toArray(w,E*4),w[E*4+3]=12+ue,E++)}y.count=E,y.geometry.setAttribute("zone",new cn(w,4)),y.name="城市轮廓与街区 · 估算",y.computeBoundingSphere(),y.renderOrder=2;let _=new Ue,M=new Float32Array(u*4),C=new Float32Array(u*3);for(let J=0;J<u;J++){let $=J*4;C.set(m.subarray($,$+3),J*3),M[$]=b[$*4+12]/255,M[$+1]=b[$*4+13]/255,M[$+2]=b[$*4+14]/255,M[$+3]=b[$*4+15]}_.setAttribute("position",new Se(C,3)),_.setAttribute("zone",new Se(M,4)),_.computeVertexNormals();let L=new Ce(_,v);L.name="城市道路、桥梁与近邻";let F=new At(1,1,c-1,c-1),k=F.attributes.position,X=new Float32Array(k.count*4);for(let J=0;J<k.count;J++)k.setXYZ(J,g[J%c],p[J]/20,g[Math.floor(J/c)]),X[J*4+3]=1;let V=[];for(let J=0;J<c-1;J++){let $=Math.max(0,g[J],-g[J+1]);for(let ue=0;ue<c-1;ue++){let Te=Math.max(0,g[ue],-g[ue+1]);if(Te*Te+$*$>=1520*1520)continue;let je=ue+c*J;V.push(je,je+c,je+1,je+c,je+c+1,je+1)}}F.setAttribute("zone",new Se(X,4)),F.computeVertexNormals(),F.setIndex(V),F.boundingSphere=new _t(new I,1700);let z=new Ce(F,v);z.name="起伏地形与远山",z.renderOrder=3,s.add(L,y,z);let G=await df(e,t,n,v);return G.courts=await cf(s,t,n,v.uniforms.beneath),{city:y,streets:L,hills:z,detail:G}}async function mf(s,e,t){let{read:n,check:i}=await Ci(e,"gate"),r=new be({vertexColors:!0,uniforms:t,vertexShader:`
      attribute vec2 finish;
      varying vec2 gloss;
      varying vec3 tint, point, facing;
      void main() {
        point=(modelMatrix*vec4(position,1.)).xyz;
        facing=normalize(mat3(modelMatrix)*normal);
        tint=color;
        gloss=finish;
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      varying vec2 gloss;
      varying vec3 tint,point,facing;
      uniform vec3 sunDir,citySky,cityKey;
      void main() {
        vec3 n=normalize(facing);
        vec3 v=normalize(cameraPosition-point);
        vec3 r=reflect(-v,n);
        float fresnel=pow(1.-clamp(dot(n,v),0.,1.),4.);
        float sun=max(0.,dot(n,sunDir));
        float shine=pow(max(0.,dot(r,sunDir)),mix(155.,14.,gloss.x));
        vec3 sky=citySky*smoothstep(-.17,.13,r.y);
        vec3 rgb=tint*(citySky*(.67+.29*n.y)+cityKey*sun);
        rgb+=(.16+.38*gloss.y+.34*fresnel)*(sky*.62+cityKey*shine)*(1.-gloss.x);
        gl_FragColor=vec4(rgb,1.);
        #include <colorspace_fragment>
      }`}),a=new lt;a.name="南门 · 米金色考斯特",a.rotation.x=-Math.PI/2,s.add(a);let o=new lt,l=Math.PI*10/9;o.rotation.z=l,a.add(o);for(let h=0;h<5;h++){let u=n(Float32Array,3),[d,f]=n(Uint32Array,2),m=n(Int16Array,d*10),b=new Float32Array(d*11);for(let y=0;y<d;y++){for(let x=0;x<9;x++)b[11*y+x]=m[10*y+x]/(x<3?6e3:x<6?32767:14e3);b[11*y+9]=(m[10*y+9]>>7)*.01,b[11*y+10]=(m[10*y+9]&127)*.01}let g=new Vn(b,11),p=new Ue;for(let[y,x,w]of[["position",3,0],["normal",3,3],["color",3,6],["finish",2,9]])p.setAttribute(y,new Un(g,x,w));p.setIndex(new Se(n(Uint16Array,f+(f&1)).subarray(0,f),1));let v=new Ce(p,r);v.position.fromArray(u),o.add(v)}i();let c=new Ce(new At(10,5.6),new be({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 local;
      void main(){
        local=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec2 local;
      float shade(vec2 d){return exp(-dot(d,d));}
      void main(){
        #include <logdepthbuf_fragment>
        float body=shade(max(vec2(0.),abs(local)-vec2(2.99,.649))/vec2(.549,.439));
        float broad=shade(max(vec2(0.),abs(local-vec2(.224,-.234))-vec2(2.792,.56))/vec2(.904,.734));
        vec2 tyre=vec2(min(abs(local.x-2.079),abs(local.x+1.856)),abs(local.y)-1.016);
        float occlusion=(1.-.678*body)*(1.-.396*broad)*(1.-.79*shade(tyre/vec2(.415,.245)))*(1.-.91*shade(tyre/vec2(.154,.101)));
        gl_FragColor=vec4(.027,.023,.021,1.-occlusion);
      }`}));return c.position.z=.006,o.add(c),o.position.set(5.23,-476.89,.096),a}var gf=`
  uniform highp sampler3D windNoise;
  uniform vec3 sunDir;
  uniform vec4 air;
  uniform vec2 sunPhase;
  uniform float cloudTime,night;
  uniform vec3 origin;
  vec3 wind(float height){
    float speed=mix(9.2,15.9,smoothstep(2450.,3340.,height));
    return vec3(speed,0.,.34*speed);
  }
  float ambientDeck(vec3 p,bool fine){
    float h=(p.y-800.)/1520.;
    if(h<=0.||h>=1.)return 0.;
    vec3 q=(p-wind(p.y)*cloudTime)*vec3(.000179,.000174,.000217)+vec3(.782,.137,.572);
    vec2 broad=textureLod(windNoise,q,0.).rg;
    float cover=broad.x;
    float bank=smoothstep(.28,.74,cover);
    float low=.13-.09*air.y+.042*broad.y;
    float high=.37+.52*bank+.11*air.y;
    float profile=smoothstep(low-.084,low+.102,h)*(1.-smoothstep(high-.22,high,h));
    float threshold=.533-.192*air.y-.068*air.w+.075*air.z;
    float base=cover+.084*(broad.y-.42)+.16*(profile-.83);
    if(profile<=0.||base<threshold-.137)return 0.;
    vec2 detail=textureLod(windNoise,q*3.87+.286,0.).rg;
    base+=.287*(detail.x-.463)+.15*(detail.y-.428);
    if(fine)base+=.094*(textureLod(windNoise,q*12.61+.465,0.).g-.44);
    float body=profile*smoothstep(threshold-.053,threshold+.143,base);
    float alignment=dot(normalize(p),sunDir);
    float opening=smoothstep(.985,.99991,alignment+.015*(detail.x-.46));
    float clear=sunPhase.x*(1.-air.y);
    return body*(1.-.997*clear*opening);
  }
  float ice(vec3 p){
    vec3 q=(p-wind(p.y)*cloudTime)*vec3(.000073,.00016,.00036)+.271;
    vec2 cell=textureLod(windNoise,q,0.).rg;
    float plume=textureLod(windNoise,q*3.36+vec3(.28,.07,.5*cell.x),0.).r;
    return smoothstep(.464,.75,.78*cell.x+.22*plume);
  }
  float extinction(){return .0037+.0016*air.y-.0025*air.z;}
`,bg=gf+`
  varying vec2 uvScreen;
  uniform vec2 sunGround;
  void main(){
    vec2 ground=(uvScreen-.5)*5120.;
    float optical=0.;
    for(int i=0;i<SHADOW_STEPS;i++){
      float floorY=800.;
      float h=floorY+(float(i)+.5)*(2320.-floorY)/float(SHADOW_STEPS);
      vec2 xz=ground+sunGround*h;
      optical+=ambientDeck(vec3(xz.x,h,xz.y),false);
    }
    optical*=extinction()*(1520.)/float(SHADOW_STEPS)/max(.14,sunDir.y);
    vec2 xz=ground+sunGround*3690.;
    float cirrus=ice(vec3(xz.x,3690.,xz.y));
    optical+=cirrus*(.12+.16*air.y);
    float through=.144+.856*exp(-optical);
    gl_FragColor=vec4(through,0.,0.,1.);
  }`,xg=gf+`
  varying vec2 uvScreen;
  uniform mat4 rays,priorProjection;
  uniform sampler2D prior;
  uniform float phase,retention,elapsed;
  float rnd(vec2 seed){
    return fract(52.982*fract(dot(seed,vec2(.06711056,.00583715))));
  }
  // Approximate higher orders with broader, less attenuated lobes.
  // Evaluate the forward and back-scattering lobes once per view ray.
  float hg(float mu,float g){
    float denom=1.+g*g-2.*mu*g;
    return (1.-g*g)*inversesqrt(denom)/denom;
  }
  float scatter(vec3 p,float forward,float rho){
    float optical=.0;
    optical+=ambientDeck(p+sunDir*66.,false)*113.;
    optical+=ambientDeck(p+sunDir*212.,false)*217.;
    optical+=ambientDeck(p+sunDir*523.,false)*384.;
    optical+=ambientDeck(p+sunDir*1032.,false)*503.;
    optical*=extinction();
    float first=exp(-optical);
    float multiple=.32*exp(-optical*.39)+.14*exp(-optical*.147);
    float rim=forward*(.41+.59*(1.-rho));
    return (first*(.87+.96*rim)+multiple*(.72+.34*rim));
  }
  void main(){
    vec3 ray=normalize((rays*vec4(uvScreen*2.-1.,0.,1.)).xyz);
    if(ray.y<.028||air.z>.998){gl_FragColor=vec4(0.);return;}
    float clearSky=smoothstep(.043,.221,ray.y)*(1.-air.z);
    float cosine=max(0.,dot(ray,sunDir));
    float mu=dot(ray,sunDir);
    float scatterPhase=.77*hg(mu,.714)+.23*hg(mu,-.31);
    float forwardLobe=pow(cosine,24.);
    float solarCore=pow(cosine,46.);
    float edgeLight=.124*scatterPhase/(1.+.159*scatterPhase)*(1.-air.y*.82);
    float gold=sunPhase.x;
    float storm=max(air.y,.62*air.w);
    float twilight=smoothstep(.41,.92,night);
    vec3 ash=mix(vec3(.392,.51,.674),vec3(.418,.376,.481),gold);
    vec3 warm=mix(vec3(.565,.503,.416),mix(vec3(.762,.421,.183),vec3(.797,.346,.145),sunPhase.y),gold);
    ash=mix(ash,vec3(.294,.356,.398),storm);
    warm=mix(warm,vec3(.383,.407,.431),storm);
    float start=max(0.,(817.-origin.y)/ray.y);
    float finish=min(23900.,(2320.-origin.y)/ray.y);
    if(start>=finish){gl_FragColor=vec4(0.);return;}
    int steps=int(mix(float(VIEW_STEPS),24.,smoothstep(2200.,14600.,start))+.5);
    float ds=(finish-start)/float(steps);
    float jitter=fract(rnd(gl_FragCoord.xy)+(retention>0.?phase:0.));
    float distanceSample=start+jitter*ds;
    float remain=1.;
    vec3 rgb=vec3(0.);
    float depthSum=0.;
    for(int i=0;i<VIEW_STEPS;i++){
      if(i>=steps||remain<.022)break;
      vec3 p=origin+ray*distanceSample;
      float rho=ambientDeck(p,true);
      if(rho>.001){
        float h=clamp((p.y-800.)/1520.,0.,1.);
        float lit=scatter(p,forwardLobe,rho);
        float alpha=1.-exp(-rho*extinction()*ds*.86);
        float powder=.76+.24*(1.-exp(-3.7*rho));
        // Darken the thick underside and preserve transmitted sunlight at
        // thin edges. The existing four sun taps supply self-shadowing.
        float core=mix(.69,1.,smoothstep(.05,.56,h))+.083*h;
        float edge=1.-smoothstep(.08,.85,rho);
        vec3 outward=ash*core+warm*lit*powder;
        outward+=warm*(.205*solarCore+edgeLight*(.32+.82*edge))*lit*lit;
        outward+=vec3(.049,.041,.035)*gold*edge*lit;
        outward*=1.-.086*rho*(1.-min(1.,lit))*(1.-storm);
        outward=mix(outward,vec3(.612,.675,.78),.27*smoothstep(3200.,10400.,distanceSample)*(1.-gold));
        outward*=mix(vec3(1.),vec3(.49,.59,.78),twilight);
        float mass=remain*alpha;
        rgb+=mass*outward;
        depthSum+=mass*distanceSample;
        remain*=1.-alpha;
      }
      distanceSample+=ds;
    }
    float d=(3690.-origin.y)/ray.y;
    vec3 highPos=origin+ray*d;
    float feather=ice(highPos)*(.25+.15*air.y);
    vec3 high=mix(vec3(.895,.936,.997),vec3(.963,.663,.451),gold);
    high*=1.-.45*twilight;
    rgb+=remain*feather*high;
    depthSum+=remain*feather*d;
    remain*=1.-feather;
    float alpha=1.-remain;
    float distanceToCloud=depthSum/max(alpha,.00001);
    vec4 outCloud=vec4(rgb,alpha)*clearSky;
    if(retention>.0&&alpha>.006){
      vec3 center=origin+ray*distanceToCloud;
      vec3 drift=wind(center.y);
      vec4 clip=priorProjection*vec4(center-drift*elapsed,1.);
      vec2 old=.5+.5*clip.xy/max(.01,clip.w);
      float edge=max(abs(old.x-.5),abs(old.y-.5));
      if(clip.w>0.&&edge<.498){
        vec4 ref=texture2D(prior,old);
        float agreement=1.-smoothstep(.041,.226,abs(ref.a-outCloud.a));
        float shift=1.-smoothstep(.018,.17,distance(uvScreen,old));
        vec4 bounded=clamp(ref,outCloud-.094,outCloud+.094);
        outCloud=mix(outCloud,bounded,retention*agreement*shift);
      }
    }
    gl_FragColor=outCloud;
  }`;async function bf(s,e,t,n){let i=new Uint8Array(await t.binary("volume"));if(i.length!==128**3*2)throw Error("体积云密度场大小不符");let r=new Ls(i,128,128,128);r.format=is,r.wrapS=r.wrapT=r.wrapR=Qt,r.minFilter=r.magFilter=tt,r.needsUpdate=!0,e.windNoise.value=r;let a=[0,1].map(()=>new Et(1,1,{depthBuffer:!1,type:s.extensions.has("EXT_color_buffer_float")?Ti:bn})),o=n?192:384,l=new Et(o,o,{depthBuffer:!1,format:Ei});e.cloudLight.value=l.texture;let c=new rn(-1,1,1,-1,0,1),h={...e,prior:{value:null},rays:{value:new oe},priorProjection:{value:new oe},origin:{value:new I},phase:{value:0},retention:{value:0},elapsed:{value:0}},u=w=>{let S=new Fn;return S.add(new Ce(new At(2,2),new be({uniforms:h,depthTest:!1,depthWrite:!1,toneMapped:!1,defines:{VIEW_STEPS:n?24:36,SHADOW_STEPS:n?10:16},vertexShader:"varying vec2 uvScreen;void main(){uvScreen=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:w}))),S},d=u(xg),f=u(bg),m=0,b=-1,g=0,p=-1,v=new I,y=new I,x=new We;return(w,S)=>{let{width:T,height:E}=s.domElement,_=T!==e.cloudSize.value.x||E!==e.cloudSize.value.y;if(_){e.cloudSize.value.set(T,E);let k=Math.min(.5,Math.sqrt((n?72e3:3e5)/(T*E)));for(let X of a)X.setSize(Math.max(1,Math.round(T*k)),Math.max(1,Math.round(E*k)))}h.origin.value.copy(w.position);let M=e.sunDir.value;if(e.cloudMode.value=1-e.air.value.z,e.sunGround.value.set(M.x,M.z).divideScalar(Math.max(.14,M.y)),e.cloudTime.value=S,e.cloudMode.value<1e-4){b=-1;return}let C=S-b,L=_||C<0||C>.32||b<0||v.dot(M)<.999||y.distanceToSquared(w.position)>144||Math.abs(x.y-e.air.value.y)>.12;y.copy(w.position),x.copy(e.air.value),h.elapsed.value=L?0:C,h.retention.value=L?0:.74,h.phase.value=g++*.618033989%1,h.rays.value.extractRotation(w.matrixWorld).multiply(w.projectionMatrixInverse),h.prior.value=a[m].texture,m=1-m;let F=s.getRenderTarget();(L||S-p>=.06||!v.equals(M))&&(p=S,s.setRenderTarget(l),s.render(f,c)),s.setRenderTarget(a[m]),s.render(d,c),s.setRenderTarget(F),e.cloudSky.value=a[m].texture,h.priorProjection.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),v.copy(M),b=S}}function xf(s,e,t,n,i){let r=[2,4,8,16].map(()=>new Et(1,1,{depthBuffer:!1})),a={inputFrame:{value:null},depthMap:e.depthMap,night:e.night,planes:e.planes,texel:{value:new re}};function o(h){let u=new Fn;return u.add(new Ce(i,new be({uniforms:a,vertexShader:t,depthTest:!1,depthWrite:!1,toneMapped:!1,fragmentShader:`
        uniform sampler2D inputFrame,depthMap;
        uniform vec2 texel;
        uniform vec2 planes; uniform float night;
        varying vec2 loc;
      `+h}))),u}let l=o(`
    vec3 lightAt(vec2 p){
      vec3 c=texture2D(inputFrame,p).rgb;
      float peak=sqrt(max(c.r,max(c.g,c.b)));
      float gate=smoothstep(mix(.86,.53,night),mix(.994,.91,night),peak);
      float z=texture2D(depthMap,p).r;
      // Stars stay pin sharp. Let actual emissive geometry drive the halo.
      float depth=planes.x*planes.y/mix(planes.y,planes.x,z);
      gate*=(1.-smoothstep(1150.,1800.,depth))*smoothstep(3.,12.,depth);
      return c*gate;
    }
    void main(){
      vec2 a=texel*.5;
      vec2 b=vec2(a.x,-a.y);
      vec3 flux=lightAt(loc-a)+lightAt(loc+a)+lightAt(loc-b)+lightAt(loc+b);
      gl_FragColor=vec4(.25*flux,1.);
    }`),c=o(`
    void main(){
      vec2 a=.95*texel;
      vec2 b=vec2(a.x,-a.y);
      vec3 flux=4.*texture2D(inputFrame,loc).rgb;
      flux+=texture2D(inputFrame,loc-a).rgb+texture2D(inputFrame,loc+a).rgb;
      flux+=texture2D(inputFrame,loc-b).rgb+texture2D(inputFrame,loc+b).rgb;
      gl_FragColor=vec4(.125*flux,1.);
    }`);return e.nearGlow={value:r[1].texture},e.midGlow={value:r[2].texture},e.wideGlow={value:r[3].texture},(h,u)=>{if(!(e.night.value<.035&&e.sunPhase.value.x<.08))for(let d=0;d<r.length;d++){let f=2**(d+1);r[d].setSize(Math.ceil(h/f),Math.ceil(u/f));let m=d?r[d-1]:null;a.inputFrame.value=m?m.texture:e.original.value,a.texel.value.set(1/(m?.width||h),1/(m?.height||u)),s.setRenderTarget(r[d]),s.render(d?c:l,n)}}}var vf=`
  uniform sampler2D nearGlow,midGlow,wideGlow;
  vec3 halation(vec2 p){
    float weight=.365*smoothstep(.035,.93,night)+.107*smoothstep(.08,.72,sunPhase.x);
    if(weight<.001)return vec3(0.);
    vec3 core=texture2D(nearGlow,p).rgb;
    vec3 middle=texture2D(midGlow,p).rgb;
    vec3 broad=texture2D(wideGlow,p).rgb;
    // The wide, faint lobe is slightly warmer than the compact highlight.
    vec3 flux=.55*core+.36*middle+vec3(.52,.42,.325)*broad;
    return weight*flux/(.35+flux);
  }`;var yf=`
  varying vec2 loc;
  void main(){
    loc=uv;
    gl_Position=vec4(position.xy,0.,1.);
  }`,vg=`
  varying vec2 loc;
  uniform sampler2D original,depthMap;
  uniform float night;
  uniform vec4 air;
  uniform vec2 planes,sunPhase;
  uniform mat4 rays;
  uniform vec3 eye,sunDir;
  ${En}
  ${vf}

  float beams(vec3 ray, float distanceToSurface) {
    float facing=max(0.,dot(ray,sunDir));
    float strength=(1.-night)*(1.-air.y)*smoothstep(.22,.97,facing);
    if (strength<.001 || distanceToSurface<24.) return 0.;
    float reach=min(1300.,distanceToSurface);
    float through=0.;
    for(int i=0;i<10;i++) {
      float d=reach*(float(i)+.5)/10.;
      vec3 p=eye+d*ray;
      float density=1.-smoothstep(400.,1030.,p.y);
      through+=density*(lightThroughCloud(p)-.32);
    }
    return strength*max(0.,through)*reach*.000012;
  }

  void main() {
    float z=texture2D(depthMap,loc).r;
    gl_FragDepth=z;
    float depth=planes.x*planes.y/mix(planes.y,planes.x,z);
    vec3 dir=(rays*vec4(loc*2.-1.,0.,1.)).xyz;
    vec3 c=sRGBTransferOETF(texture2D(original,loc)).rgb;
    float glow=beams(normalize(dir),length(dir)*depth);
    c+=(1.-c)*vec3(1.,.86,.64)*glow;
    c+=(1.-c)*halation(loc)*smoothstep(3.,12.,depth);
    float l=dot(c,vec3(.23,.66,.11));
    float mid=smoothstep(.055,.4,l)*(1.-smoothstep(.6,.92,l));
    c+=.101*(c-.465)*mid;
    c+=vec3(.023,.006,-.008)*sunPhase.x*mid;
    c+=vec3(.008,.013,.023)*night*(1.-smoothstep(.03,.31,l));
    c+=vec3(.001,.009,.017)*mid*(1.-smoothstep(.17,.54,l));
    gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(clamp(c,0.,1.),1.)));
  }`;function _f(s,e){let t=new At(2,2),n=new rn(-1,1,1,-1,0,1),i=new Et(1,1,{colorSpace:Ke,samples:Math.min(4,s.capabilities.maxSamples),depthTexture:new Nn(1,1,hn)}),r={...e,original:{value:i.texture},depthMap:{value:i.depthTexture},planes:{value:new re},rays:{value:new oe},eye:{value:new I}},a=xf(s,r,yf,n,t),o=new Ce(t,new be({uniforms:r,vertexShader:yf,fragmentShader:vg,depthFunc:zs,depthWrite:!0,toneMapped:!1}));return o.frustumCulled=!1,(l,c,h)=>{let u=s.getRenderTarget(),{width:d,height:f}=u??s.domElement;i.setSize(d,f),r.planes.value.set(c.near,c.far),r.eye.value.copy(c.position),c.updateMatrixWorld(),r.rays.value.extractRotation(c.matrixWorld).multiply(c.projectionMatrixInverse);try{s.setRenderTarget(i),h(l,c),a(d,f)}finally{s.setRenderTarget(u)}s.render(o,n)}}var oc=`
  float veilAt(vec3 dir,float time) {
    vec2 wind=vec2(.0043,.0018)*time;
    vec2 plane=dir.xz/(.36+max(0.,dir.y));
    vec2 q=plane*vec2(1.13,2.27)+wind;
    float wisps=cloudNoise(q+cloudNoise(q*1.71)*.28);
    float tone=smoothstep(.438,.771,wisps+.096*(cloudNoise(q*4.7)-.5));
    return tone*(.47+.53*smoothstep(.04,.31,dir.y));
  }`;var Mf=`
  vec3 paintHorizon(vec3 source,vec3 dir,vec3 sun,vec2 sunPhase,vec3 hdr) {
    float d=length(dir-sun);
    float elevation=max(dir.y,0.);
    float evening=sunPhase.y;
    float hot=exp(-d*2.3);
    float upper=smoothstep(.03,.94,elevation);
    float altitude=exp(-abs(elevation-.13)*4.35);
    vec2 plane=dir.xz/(elevation+.235);
    float billows=cloudNoise(plane*vec2(2.,4.7)+3.741);
    float wisps=cloudNoise(plane*vec2(4.6,11.1)+billows*.66);
    float bright=dot(hdr,vec3(.21,.66,.13));
    float body=smoothstep(.326,.753,billows*.69+.31*wisps+.047*min(1.,bright));
    float thin=smoothstep(.35,.71,wisps);
    float cover=mix(.29,.96,smoothstep(.03,.26,dir.y))*body;
    vec3 horizonColor=mix(vec3(1.,.724,.506),vec3(1.,.548,.298),evening);
    vec3 middle=mix(vec3(.475,.625,.8),vec3(.515,.388,.547),evening);
    vec3 high=mix(vec3(.208,.41,.697),vec3(.133,.209,.402),evening);
    vec3 base=mix(middle,high,upper);
    base=mix(base,horizonColor,exp(-elevation*4.6));
    float silver=pow(max(0.,1.-abs(body-.5)*2.),2.)*(.33+.67*thin);
    vec3 lower=mix(vec3(.998,.774,.607),vec3(1.,.502,.327),evening);
    vec3 top=mix(vec3(.467,.523,.648),vec3(.318,.271,.413),evening);
    vec3 bank=mix(top,lower,min(1.,altitude*.85+hot*.54+thin*.18));
    bank+=silver*vec3(.28,.195,.143)*(.28+altitude+hot);
    base=mix(base,bank,cover*.86);
    vec3 sky=base+vec3(.047,.023,.016)*(wisps-.5);
    sky=mix(sky,source,.22+.12*upper);
    sky+=vec3(.21,.146,.058)*hot*(.65+.63*thin);
    sky+=vec3(1.,.78,.49)*(.4*exp(-12.*d)+.37*exp(-42.*d));
    return mix(source,sky,sunPhase.x*smoothstep(-.022,.065,dir.y));
  }`;function wf(s,e){let t=39773,n=()=>(t=t*16807%2147483647)/2147483647,i=[],r=[],a=new I(.57,.72,-.4).normalize(),o=new I().crossVectors(a,new I(0,1,0)).normalize(),l=new I().crossVectors(a,o);for(let f=0;f<6900;f++){let m=n()*6.2831853,b=n(),g=Math.sqrt(1-b*b),p=new I(Math.sin(m)*g,b,Math.cos(m)*g),v=f>=4e3;v&&(p.copy(o).multiplyScalar(Math.cos(m)).addScaledVector(l,Math.sin(m)),p.addScaledVector(a,(n()+n()+n()-1.5)*.3).normalize(),p.y<0&&p.negate()),!(p.y<.045)&&(i.push(...p.toArray()),r.push(Math.pow(n(),v?13:6)*(v?.39:1),n(),n()))}let c=new Ue;c.setAttribute("position",new et(i,3)),c.setAttribute("traits",new et(r,3));let h={...e,displayHeight:{value:1080}},u=new be({uniforms:h,transparent:!1,blending:On,depthTest:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      ${Ii}
      ${oc}
      uniform float displayHeight,seconds;
      uniform vec4 air;
      attribute vec3 traits;
      varying vec4 light;
      varying float hero;
      void main(){
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
        float clear=smoothstep(.12,.84,air.z)*(1.-air.w*.91);
        float bright=traits.x;
        hero=smoothstep(.68,.99,bright);
        gl_PointSize=max(2.85,displayHeight/1080.*(3.9+3.2*bright+hero*7.5));
        float above=smoothstep(.025,.52,position.y);
        above*=1.-.726*veilAt(position,seconds)*air.z;
        float glow=(.163+1.041*bright)*clear*above*(.93+.07*sin(traits.z*137.+seconds*(1.+traits.y*1.9)));
        light=vec4(mix(vec3(.596,.785,1.),vec3(1.,.843,.643),smoothstep(.38,1.,traits.y)),glow);
      }`,fragmentShader:`
      varying vec4 light;
      varying float hero;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float d=dot(p,p);
        float value=exp(-d*(5.7+11.*hero))+.14*hero*exp(-d*3.);
        value+=hero*.1*exp(-21.*min(abs(p.x),abs(p.y))-d*2.);
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(light.rgb,light.a*value)));
      }`}),d=new Wt(c,u);d.frustumCulled=!1,d.renderOrder=211,d.onBeforeRender=f=>{h.displayHeight.value=f.domElement.height},s.add(d)}function Sf(s,e){let t=new Ce(new Lt(2,2,2),new be({uniforms:e,side:Ft,depthWrite:!1,vertexShader:`
      varying vec3 direction;
      void main() {
        direction=position;
        vec4 clip=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=clip.xyww;
      }`,fragmentShader:`
      ${Ii}
      ${oc}
      ${Mf}
      varying vec3 direction;
      uniform vec3 sunDir,horizon;
      uniform vec2 cloudSize,sunPhase;
      uniform vec4 air;
      uniform float cloudMode,seconds,night;
      uniform sampler2D cloudSky;
      void main(){
        vec3 dir=normalize(direction);
        float altitude=max(0.,dir.y);
        float facing=max(0.,dot(dir,sunDir));
        float weather=max(air.y,air.w*.74);
        vec3 blue=mix(vec3(.27,.58,.9),vec3(.086,.311,.681),smoothstep(.25,1.,altitude));
        vec3 zenith=mix(blue,vec3(.56,.65,.76),weather);
        zenith=mix(zenith,vec3(.046,.098,.225),night);
        vec3 sky=mix(horizon,zenith,1.-exp(-altitude*4.45));
        if(sunPhase.x>.001) sky=paintHorizon(sky,dir,sunDir,sunPhase,sky);
        sky+=vec3(.43,.314,.17)*pow(facing,12.)*(1.-night)*(1.-weather);
        float transmission=1.;
        if(cloudMode>.001) {
          vec2 uv=gl_FragCoord.xy/cloudSize;
          vec2 d=1.38/cloudSize;
          vec4 layer=texture2D(cloudSky,uv)*.44;
          layer+=.14*(texture2D(cloudSky,uv+d)+texture2D(cloudSky,uv-d)
                     +texture2D(cloudSky,uv+d*vec2(1.,-1.))+texture2D(cloudSky,uv+d*vec2(-1.,1.)));
          transmission=clamp(1.-cloudMode*layer.a,0.,1.);
          sky=sky*transmission+cloudMode*layer.rgb;
        }
        float disc=smoothstep(.99991,.999965,facing);
        float glare=.46*pow(facing,134.)+.34*pow(facing,1240.)+disc;
        sky=mix(sky,vec3(1.,.96,.84),clamp(glare*transmission*(1.-night)*(1.-weather),0.,1.));
        if(air.z>.01) {
          float veil=veilAt(dir,seconds);
          float clear=air.z*(1.-air.w*.9)*smoothstep(.02,.48,dir.y);
          float lat=dot(dir,normalize(vec3(.57,.72,-.4)));
          vec2 p=vec2(dot(dir,vec3(-.6,.8,-.3)),dot(dir,vec3(.1,.4,.8)));
          float dust=cloudNoise(p*9.)*cloudNoise(p*31.);
          float lane=exp(-abs(lat+.08*dust-.03)*9.);
          vec3 galaxy=vec3(.145,.153,.234)*lane*(.15+1.36*dust);
          sky=mix(sky,vec3(.025,.052,.146)+galaxy*(1.-veil)+.078*veil,clear);
        }
        gl_FragColor=linearToOutputTexel(sRGBTransferEOTF(vec4(sky,1.)));
      }`}));t.frustumCulled=!1,t.renderOrder=210,s.add(t),wf(s,e)}var Jr=new Map;function Tf(s,e){if(!Jr.has(s)){let t=e().catch(n=>{throw Jr.delete(s),n});Jr.set(s,t)}return Jr.get(s)}var cc={binary(s){return Tf(s,async()=>(await kn("horizon/"+s)).buffer)},texture(s,e=!0){return Tf(s,async()=>{let t=await new qt().loadAsync(wt("horizon/"+s));return e&&(t.colorSpace=Ke),t})}};async function yg(){let s=new Uint8Array(await cc.binary("central-garden"));if(s.length!==512*512*4)throw Error("草坪边界数据长度异常");let e=new Vt(s,512,512);return e.magFilter=tt,e.minFilter=Xt,e.generateMipmaps=e.needsUpdate=!0,e}async function Ef(s,e,t,n){let i=new Fn,r=new mt(50,1,12,36e3),a=new lt;a.name="云谷街区";let o=t.shared,l={...o,night:o.sunset,coating:o.winter,lampGain:o.sunset,filmTime:o.time,seconds:o.time,horizon:{value:new le},air:{value:new We},season:{value:new We},sunPhase:{value:new re},sunDir:{value:new I},cityKey:{value:new le},citySky:{value:new le},printOffset:{value:0},haze:{value:0}},[c,h,u]=await Promise.all([bf(s,l,cc,n),yg(),mf(a,cc,l),pf(a,i,cc,l)]);Jr.clear(),Sf(i,l);let d=n?null:_f(s,l),f=["远景地形","周边城市 · 估算"].map(S=>e.getObjectByName(S));a.visible=!1,e.add(a);let m=new I(.922,1,.627).normalize(),b=new le(1.54,.76,.32),g=new le(.076,.123,.245),p=new I(5.23,.096,476.89);function v(S){a.visible=S;for(let T of f)T.visible=!S;o.centralGarden.value=h,o.enhanced.value=S,S||(o.cloudMode.value=0)}function y(S,T){let E=t.seasons,_=o.sunset.value,M=o.winter.value,C=E?.sunrise.value??0,L=E?.goldenHour.value??0,F=E?.overcast.value??M*.79,k=E?.snowfall.value??M;l.sunPhase.value.set(C+L,L),l.sunDir.value.copy(E?.solar.value??m),l.air.value.set(C,F,_*.88,k),l.season.value.set(E?.blossoms.value??0,E?.amberLeaves.value??0,M,E?.damp.value??0),l.horizon.value.copy(o.mist.value).convertLinearToSRGB(),l.cityKey.value.setRGB(.96,.87,.74).lerp(b,C+L).multiplyScalar((1-.92*_)*(1-.86*F)),l.citySky.value.setRGB(.444,.51,.622).multiplyScalar(1+.2*F).lerp(g,_),l.haze.value=1/o.sightRange.value,u.visible=S.position.distanceToSquared(p)<450**2,r.position.copy(S.position),r.quaternion.copy(S.quaternion),r.fov=S.fov,r.aspect=S.aspect,r.updateProjectionMatrix(),r.updateMatrixWorld(),i.userData.landscape(r,s.domElement.height,T,!1),c(r,T)}function x(S,T){let E=s.autoClearColor;t.sky.visible=!1;try{s.render(i,r),s.autoClearColor=!1,s.render(S,T)}finally{s.autoClearColor=E,t.sky.visible=!0}}function w(S,T){d?d(S,T,x):x(S,T)}return{enable:v,prepare:y,render:w}}async function Af(s){let[e,t]=await Promise.all([new qt().loadAsync(wt("trees.webp")),fetch(wt("trees.json")).then(l=>l.json())]);e.anisotropy=2,e.colorSpace=Ke;let n=new At(1,1),i=new Gt({color:6379085}),r=new Kt(.055,.119,1,7),a=t.species.map((l,c)=>new be({uniforms:{...s.shared,forest:{value:e},species:{value:c},extent:{value:l.scale},centerHeight:{value:l.center}},side:nt,vertexShader:`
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
    `}));function o(l){let c=[];l.traverse(u=>{u.isInstancedMesh&&u.name.includes("draft")&&c.push(u)});let h=new oe;for(let u of c){let d=t.species.findIndex(p=>u.name.startsWith(p.name.replaceAll(" ","_")));if(d<0)continue;let f=t.species[d],m=new Mt(r,i,u.count),b=f.center*.68,g=new oe().makeScale(1,b,1);g.setPosition(0,b*.5,0);for(let p=0;p<u.count;p++)u.getMatrixAt(p,h),m.setMatrixAt(p,h.multiply(g));m.computeBoundingSphere(),m.name="Trunks",u.parent.add(m),u.material=a[d],u.geometry=n,u.boundingSphere&&(u.boundingSphere.radius+=f.scale*.63),u.renderOrder=5}}return{substitute:o}}function Rf(s,e){let t=382477;function n(){return t=t*48271%2147483647,t/2147483647}let i=["#9375c3","#634586","#b896da","#8060ba","#d95331","#ae282e","#ec6742","#981438"],r=[],a=new le,o=new le,l=[],c=4.57,h=-5.65,u=501.61;for(let b=0;b<3;b++){let g=[3.664,2.723,2.009][b],p=[1.12,.94,.44][b],v=2*Math.PI*g+c*4,y=Math.round(v/.087);for(let x=0;x<y;x++){let w=x*v/y,S,T,E,_;if(w<2*c)S=-c+w,T=g,E=0,_=1;else if(w<2*c+Math.PI*g){let M=(w-2*c)/g;S=c+g*Math.sin(M),T=g*Math.cos(M),E=Math.sin(M),_=Math.cos(M)}else if(w<4*c+Math.PI*g)S=c-(w-2*c-Math.PI*g),T=-g,E=0,_=-1;else{let M=(w-4*c-Math.PI*g)/g;S=-c-g*Math.sin(M),T=-g*Math.cos(M),E=-Math.sin(M),_=-Math.cos(M)}for(let M=0;M<5;M++){let C=p*((M+n())/5-.5),L=h+S+E*C+.04*n(),F=u+T+_*C+.04*n(),k=.303+n()*.107+(b===1?.038:0);a.setRGB(.024+n()*.04,.068+n()*.087,.013+n()*.016),r.push([L,.23,F,.115,k-.165,.151]),l.push(...a.toArray()),o.set(i[(b===0?0:4)+Math.floor(n()*4)]),o.multiplyScalar(.52+n()*.6),r.push([L,k,F,.037+.029*n(),.054+n()*.077,.048+n()*.028]),l.push(...o.toArray())}}}let d=new be({uniforms:e.shared,vertexShader:`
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
    `}),f=new Mt(new Ir(1,0),d,r.length),m=new oe;for(let b=0;b<r.length;b++){let[g,p,v,y,x,w]=r[b];m.makeScale(y,x,w),m.setPosition(g,p,v),f.setMatrixAt(b,m)}return f.instanceColor=new cn(new Float32Array(l),3),f.computeBoundingSphere(),f.name="南门花坛",s.add(f),f}async function Cf(s,e){let[t,n,i]=await Promise.all([fetch(wt("district.bin")).then(v=>v.arrayBuffer()),new qt().loadAsync(wt("district.webp")),new qt().loadAsync(wt("roads.webp"))]);n.colorSpace=Ke;let[r,a,o,l]=new Int32Array(t,0,4),c=new Float32Array(t,16,7*o),h=new Int16Array(t,16+c.byteLength,r*r),u=new At(a*2,a*2,r-1,r-1);u.rotateX(-Math.PI*.5);let d=u.attributes.position;for(let v=0;v<h.length;v++)d.setY(v,h[v]/l);u.computeVertexNormals(),u.computeBoundingSphere();let f=new be({uniforms:{...e.shared,cover:{value:n},lights:{value:i}},side:nt,vertexShader:`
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
    `}),m=new Mt(new Lt,f,o),b=new oe,g=new I;for(let v=0;v<o;v++){let y=v*7;b.makeRotationY(-c[y+6]),b.scale(g.set(c[y+3],c[y+5],c[y+4])),b.setPosition(c[y],c[y+2],c[y+1]),m.setMatrixAt(v,b)}m.name="周边城市 · 估算",m.computeBoundingSphere();let p=new Ce(u,f);p.name="远景地形",m.renderOrder=2,p.renderOrder=3,s.add(p,m)}async function If(s,e){let t=await fetch(wt("streetlights.bin")).then(u=>u.arrayBuffer()),n=new Float32Array(t),i=[],r=[];for(let u=0;u<n.length;u+=4)i.push(n[u],n[u+1],n[u+2]),r.push(n[u+3]);let a=new oe,o=new I;s.updateMatrixWorld(!0),s.traverse(u=>{if(!u.isInstancedMesh||!/Street light|Flared lamp/.test(u.name))return;let d=u.name.includes("Flared lamp");for(let f=0;f<u.count;f++)u.getMatrixAt(f,a),o.set(d?0:1.97,d?3.44:7.13,0).applyMatrix4(a).applyMatrix4(u.matrixWorld),i.push(o.x,o.y,o.z),r.push(d?.86:1.12)});let l=new Ue;l.setAttribute("position",new et(i,3)),l.setAttribute("power",new et(r,1));let c=new be({uniforms:{...e.shared,pixels:{value:800}},transparent:!0,blending:On,depthWrite:!1,vertexShader:`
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
      }`}),h=new Wt(l,c);return h.name="云谷与周边街灯",h.frustumCulled=!1,h.visible=!1,h.renderOrder=3,s.add(h),h}async function Pf(){let s=await fetch(wt("panorama/views.json")).then(c=>c.json()),e=new qt,t={environment:{value:null}},n=new Ce(new Ki(2600,48,30),new be({uniforms:t,side:Ft,depthWrite:!1,depthTest:!1,vertexShader:`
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
      }`}));n.frustumCulled=!1,n.renderOrder=-101,n.visible=!1;let i=0,r="",a="";function o(){++i,a="",n.visible=!1}async function l(c,h){let u=s[c]?.[h];if(!u)return o(),!1;let d=++i,f=u.filename;if(a=f,r!==f){let m=await e.loadAsync(wt("panorama/"+f));if(i!==d||a!==f)return m.dispose(),!1;m.colorSpace=Ke,m.wrapS=Qt,t.environment.value?.dispose(),t.environment.value=m,r=f}return n.visible=!0,!0}return{dome:n,show:l,stop:o,available:s}}function Df(s){let e=new Map,t=new Map,n=s.clone();return Lf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Lf(s.children[n],e.children[n],t)}var _g=[{id:"woman-in-sweater",stride:1.35634,lane:115.4,side:-1,phase:3.1},{id:"man-in-t-shirt",stride:1.47683,lane:117.5,side:1,phase:2.95}];function Ff(s,e){let t=new lt;t.name="学术环 · 行人";let n=new Qi(16250362,9998722,1.83),i=new ui(16772571,1.9);i.position.set(.922,1,.627);let r=new At(1.6,1.4),a=new be({transparent:!0,depthWrite:!1,vertexShader:`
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
    `});s.add(t),t.add(n,i);let o=new nr,l=[],c=null,h=0;async function u(){for(let m of _g){let b=await sc(o,"people/"+m.id+".glb"),g=b.animations.find(p=>p.name==="walk");if(g)for(let p=0;p<5;p++){let v=Df(b.scene),y=new lt,x=new Ce(r,a);x.rotation.x=-Math.PI*.5,x.position.y=.024;let w=new kr(v);w.clipAction(g).play();let S=.91+p*.038,T=m.phase+p*Math.PI*.4;y.add(v,x),t.add(y),l.push({pivot:y,mixer:w,info:m,rate:S,offset:T,duration:g.duration})}}}function d(){return c||(c=u().catch(m=>console.warn("Skipping people",m))),c}function f(m,b,g){if(!s.visible)return!1;let p=Math.hypot(m.position.x,m.position.z);if(t.visible=Math.abs(p-116)<91&&m.position.y<65,!t.visible)return!1;c||d(),g&&(h+=Math.min(b,.14)),n.intensity=1.83-.75*e.shared.sunset.value,i.intensity=1.91-1.63*e.shared.sunset.value-1.18*e.shared.winter.value;let v=!1;for(let{pivot:y,mixer:x,info:w,rate:S,offset:T,duration:E}of l){let _=h*S+T*.38,M=T+w.side*_*w.stride/(E*w.lane),C=w.lane*Math.cos(M),L=w.lane*Math.sin(M);y.position.set(C,.079,L),y.visible=m.position.distanceToSquared(y.position)<6900&&!(e.shared.winter.value&&w.id==="man-in-t-shirt"),y.visible&&(v=!0,y.rotation.y=-M+(w.side<0?Math.PI:0),x.setTime(_))}return v}return f.preload=d,f.getTime=()=>h,f.setTime=m=>{h=m},f}var lc={day:{label:"晴天",haze:14542834,distance:1550,rotation:2.32,light:[1,1,1]},dusk:{label:"蓝调",haze:7374766,distance:1490,rotation:2.19,light:[.2,.26,.43]},snow:{label:"落雪",haze:14739181,distance:505,rotation:3.02,light:[.87,.91,.965]}},Uf=`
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
`,Mg=`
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
`,pu=`
  vec3 ambient=vec3(.405,.467,.583)*(.75+.25*up);
  vec3 direct=vec3(.83,.756,.652)*diffuse;
`,wg=Uf+En+`
uniform bool enhanced;
uniform sampler2D centralGarden;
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
${pu}
  if (enhanced) {
    float transmission=lightThroughCloud(p);
    direct*=.17+.83*transmission;
    ambient*=.87+.13*transmission;
    if (lawn && !canopy && up>.7 && p.y<.47 && length(p.xz)<111.) {
      vec2 ground=vec2(p.x,-p.z);
      vec3 garden=texture2D(centralGarden,.5+ground/256.).rgb;
      vec2 cut=garden.gb-vec2(128./255.);
      float stripe=dot(cut,vec2(eye.x,-eye.z));
      float wear=garden.r*(.17+.66*noise2(floor(ground*.61)));
      vec3 turfColor=texture2D(turf,ground*.143).rgb;
      float tufts=dot(turfColor,vec3(.27,.62,.11));
      base*=vec3(.87,.97,.84)*(.91+.24*tufts+.16*stripe);
      base=mix(base,vec3(.251,.188,.094),wear*.45*(1.-winter));
    }
  }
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
`;async function Nf(s){let e=new qt;async function t(x){let w=await e.loadAsync(wt(x));return w.wrapS=w.wrapT=Qt,w.anisotropy=Math.min(s.capabilities.getMaxAnisotropy(),4),w}let[n,i,r,a,o]=await Promise.all(["granite_tile","concrete_pavement_02","grass_ground","clean_asphalt","asphalt_snow"].map(x=>t("surface/"+x+".webp"))),l=await kn("lighting"),c=Math.sqrt(l.length/4);if(!Number.isInteger(c))throw new Error("无效的光照图");let h=new Vt(l,c,c,Nt);h.magFilter=h.minFilter=tt,h.needsUpdate=!0;let u=await Promise.all(Object.keys(lc).map(x=>t("sky/"+x+".webp"))),d={};Object.keys(lc).forEach((x,w)=>{u[w].colorSpace=Ke,u[w].wrapT=Mn,d[x]=u[w]});let f={...of(),enhanced:{value:!1},centralGarden:{value:null},panorama:{value:d.day},skyRotation:{value:0},sunset:{value:0},winter:{value:0},mist:{value:new le},sightRange:{value:1},sunTint:{value:new I},time:{value:0},lightAtlas:{value:h},paving:{value:i},granite:{value:n},turf:{value:r},frost:{value:o},road:{value:a},shadows:{value:null}};function m(x){let w=lc[x];f.panorama.value=d[x],f.skyRotation.value=w.rotation,f.sunset.value=+(x==="dusk"),f.winter.value=+(x==="snow"),f.mist.value.set(w.haze),f.sightRange.value=w.distance,f.sunTint.value.fromArray(w.light)}let b=new Ce(new Ki(2600,48,26),new be({side:Ft,depthTest:!1,depthWrite:!1,uniforms:f,vertexShader:`varying vec3 viewDir;
        void main(){
          viewDir=position;
          gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        }`,fragmentShader:Uf+`varying vec3 viewDir;
        void main(){
          gl_FragColor=vec4(clouds(viewDir),1.);
          #include <colorspace_fragment>
        }`}));b.renderOrder=-100,b.frustumCulled=!1;let g=new Map;function p(x){let w=x.name,S=parseInt(x.userData?.layer||"0",10),T=!!x.material.map;T&&(f.shadows.value=x.material.map);let E={surface:T?1:0,loop:S===3,canopy:x.isInstancedMesh===!0&&/draft/.test(w)&&!/lamp|light|Bollard|座椅|Bench/i.test(w),beacon:/titanium/.test(w),portal:/South_portal/.test(w),lettering:/南门铜字/.test(w),lamp:/lamp|light|Bollard/i.test(w),auditorium:S===2,stoneName:/South_name_wall/.test(w)},_=JSON.stringify(E);if(!g.has(_)){let M=Object.fromEntries(Object.entries(E).map(([L,F])=>[L,{value:F}])),C=new be({vertexShader:Mg,fragmentShader:wg,vertexColors:!0,side:nt,uniforms:{...f,...M}});C.name=_,g.set(_,C)}x.material=g.get(_)}m("day");function v(x,w){let S=lc[x],T=ht.smoothstep(w,70,440),E=x==="dusk";f.sightRange.value=S.distance*(1+T*(E?1.73:.66)),f.mist.value.set(S.haze),E&&f.mist.value.lerp(y,T*.98)}let y=new le(2110808);return{sky:b,apply:p,setWeather:m,shared:f,atmosphereAt:v}}function Sg(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength),t=e.getUint32(4,!0),n=e.getUint32(8,!0),i=e.getUint32(12,!0),r=e.getUint32(16,!0),a=20+8*i,o=t*t;if(e.getUint32(0)!==1497844785||i!==12||r!==1376||t!==4096||n!==1280||s.length!==a+4*o+i*n*n)throw new Error("光照数据不完整");let l=Array.from({length:i},(d,f)=>new re(e.getFloat32(20+f*8,!0),e.getFloat32(24+f*8,!0))),c=new Uint8Array(o*4);for(let d=0;d<o;d++)c[4*d]=s[a+d],c[4*d+1]=s[a+o+d],c[4*d+2]=s[a+2*o+d],c[4*d+3]=s[a+3*o+d];let h=new Vt(c,t,t,Nt);h.minFilter=h.magFilter=tt,h.needsUpdate=!0;let u=new ai(s.slice(a+4*o),n,n,i);return u.format=Ei,u.minFilter=u.magFilter=tt,u.needsUpdate=!0,{solarMap:{value:h},ambientLayers:{value:u},skySlopes:{value:l}}}var Tg=`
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
}`,Eg=`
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
`;async function Of(s,e){let t=Sg(await kn("sunlight")),n=new Set(e);s.traverse(r=>{r.isMesh&&r.material?.uniforms?.lightAtlas&&n.add(r.material)});let i=[];for(let r of n){let a=r.fragmentShader;if(!a.includes("result*=occlusion;"))continue;let o=a.replace("void main() {",Tg+`
void main() {`).replace(pu,Eg).replace("result*=occlusion;","result*=occlusion*mix(1.,contact,.78+sunset*.19);");if(!o.includes("float contact="))throw new Error("场景材质与光照版本不符");i.push({shader:r,plain:a,detailed:o})}return function(a){for(let{shader:o,plain:l,detailed:c}of i)o.fragmentShader=a?c:l,Object.assign(o.uniforms,t),o.needsUpdate=!0}}var Ag=new TextEncoder,Rg=(...s)=>new Uint8Array(s);function mu(s){let e=[];do e.unshift(s%256),s=Math.floor(s/256);while(s>0);return new Uint8Array(e)}function Cg(s){for(let e=1;e<=5;e++){let t=2**(7*e);if(s<t-1)return mu(s+t)}throw new Error("视频尺寸超出导出范围")}function Ig(s){let e=new Uint8Array(8);return new DataView(e.buffer).setFloat64(0,s,!1),e}function it(s,...e){let t=e.map(l=>typeof l=="number"?mu(l):typeof l=="string"?Ag.encode(l):l),n=t.reduce((l,c)=>l+c.length,0),i=mu(s),r=Cg(n),a=new Uint8Array(i.length+r.length+n),o=0;for(let l of[i,r,...t])a.set(l,o),o+=l.length;return a}function Pg(s,e,t,n){let i=it(440786851,it(17030,1),it(17143,1),it(17138,4),it(17139,8),it(17026,"webm"),it(17031,4),it(17029,2)),r="Yungu Walk",a=it(357149030,it(2807729,1e6),it(17545,Ig(n.length*1e3/t)),it(19840,r),it(22337,r)),o=it(174,it(215,1),it(29637,1),it(131,1),it(134,"V_VP8"),it(2352003,Math.round(1e9/t)),it(224,it(176,s),it(186,e))),l=[a,it(374648427,o)],c=l[0].length+l[1].length,h=[],u=0,d=[];function f(){if(!d.length)return;let m=it(524531317,it(231,u),...d);l.push(m),h.push(it(187,it(179,u),it(183,it(247,1),it(241,c)))),c+=m.length,d=[]}if(!n.length||!n[0].key)throw new Error("缺少视频起始帧");for(let m of n){let b=Math.round(m.timestamp/1e3);m.key&&(f(),u=b);let g=b-u;if(g<0||g>32767)throw new Error("视频时间戳错误");d.push(it(163,Rg(129,g>>8,g&255,m.key?128:0),m.data))}return f(),l.push(it(475249515,...h)),new Blob([i,it(408125543,...l)],{type:"video/webm"})}function Dg([s,e]){let t=1280/Math.max(s,e);return[s,e].map(n=>Math.max(2,Math.round(n*t/2)*2))}async function Bf(s,e,t,n){let[i,r]=Dg(s.size),a={codec:"vp8",width:i,height:r,bitrate:65e5,framerate:s.fps,latencyMode:"quality"},o=await VideoEncoder.isConfigSupported(a);if(!o.supported)throw new Error("当前浏览器无法编码 VP8");let l=[[],[]],c=[],h;try{let d=function(f,m,b){let g=Math.round(b*1e6/s.fps),p=Math.round((b+1)*1e6/s.fps)-g,v=new VideoFrame(f,{timestamp:g,duration:p,alpha:"discard"});try{c[m].encode(v,{keyFrame:b%s.fps===0})}finally{v.close()}};for(let f of l){let m=new VideoEncoder({output(b){let g=new Uint8Array(b.byteLength);b.copyTo(g),f.push({timestamp:b.timestamp,key:b.type==="key",data:g})},error(b){h=b}});c.push(m),m.configure(o.config)}async function u(){if(t.throwIfAborted(),h)throw h;for(let f of c)f.encodeQueueSize>4&&await f.flush()}await e(i,r,d,async f=>{f%2===0&&await new Promise(m=>setTimeout(m,0)),n(f,s.frames.length),await u()});for(let f of c)await f.flush();if(h)throw h;if(t.throwIfAborted(),l.some(f=>f.length!==s.frames.length))throw new Error("视频帧数与轨迹不符");return l.map(f=>Pg(i,r,s.fps,f))}finally{for(let u of c)u.state!=="closed"&&u.close()}}function Lg(s,e,t){let[n,i,r,a,o,l,c,h]=e;s.position.set(n,r,-i),s.quaternion.set(o-a,l+c,c-l,a+o).normalize(),s.fov=h,s.aspect=t,s.updateProjectionMatrix()}async function Fg(s,e){let t=s.fenceSync(s.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)throw new Error("图形设备不可用");s.flush();try{for(;;){e.throwIfAborted();let n=s.clientWaitSync(t,0,0);if(n===s.WAIT_FAILED||s.isContextLost())throw new Error("等待渲染失败");if(n!==s.TIMEOUT_EXPIRED)return;await new Promise(i=>setTimeout(i,12))}}finally{s.deleteSync(t)}}async function kf(s,e,t,n,i,r){let a=new mt(55,1,.092,4700),o=e.getRenderTarget(),l=e.getSize(new re),c=e.getPixelRatio();async function h(u,d,f,m){let b=new Et(u,d,{colorSpace:Ke,samples:Math.min(4,e.capabilities.maxSamples),depthTexture:new Nn(u,d,hn)}),g=new be({uniforms:{beauty:{value:b.texture},zBuffer:{value:b.depthTexture},depthOnly:{value:!1},planes:{value:new re(a.near,a.far)}},depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 texCoord;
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
        }`}),p=new Ce(new At(2,2),g),v=new rn(-1,1,1,-1,0,2);p.frustumCulled=!1,e.setPixelRatio(1),e.setSize(u,d,!1);try{for(let y=0;y<s.frames.length;y++){await m(y),i.throwIfAborted(),Lg(a,s.frames[y],s.size[0]/s.size[1]),n(a,y/s.fps,d),e.setRenderTarget(b),t(a),e.setRenderTarget(null);for(let x=1;x>=0;x--)g.uniforms.depthOnly.value=x===1,e.render(p,v),f(e.domElement,x,y);await Fg(e.getContext(),i)}await m(s.frames.length)}finally{e.setRenderTarget(o),e.setPixelRatio(c),e.setSize(l.x,l.y,!1),p.geometry.dispose(),g.dispose(),b.dispose()}}return Bf(s,h,i,r)}function Ug(s,e,t){let n=new oe().makeScale(1,-1,1),i=n.clone().setPosition(0,2*t,0);s.updateMatrixWorld(),e.matrix.copy(i).multiply(s.matrixWorld).multiply(n),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(s.projectionMatrix);let r=new _n(new I(0,1,0),-t-.014).applyMatrix4(e.matrixWorldInverse),a=new We(...r.normal.toArray(),r.constant),o=s.projectionMatrixInverse,l=new We(Math.sign(a.x),Math.sign(a.y),1,1).applyMatrix4(o),c=a.dot(l);if(c<=1e-4)return!1;a.multiplyScalar(2/c);let h=e.projectionMatrix.elements;return h[2]=a.x,h[6]=a.y,h[10]=a.z+1,h[14]=a.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}var Ng=`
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
`;function Og(s,e,t){let n=`uniform sampler2D waterReflection;
uniform mat4 mirrorProjection;
`+s.fragmentShader.replace("vec3 refl=clouds(r);",Ng).replace("vec3(.028,.126,.17)*sunTint,refl,.23+glancing*.45","vec3(.026,.119,.134)*sunTint,refl,.29+glancing*.52");return new be({uniforms:{...s.uniforms,waterReflection:{value:e},mirrorProjection:{value:t}},side:s.side,vertexColors:!0,vertexShader:s.vertexShader,fragmentShader:n})}function Bg(s,e){let t=s.geometry,n=t.getAttribute("position"),i=t.getIndex(),r=[],a=new I;s.updateWorldMatrix(!0,!1);for(let o=0;o<(i?.count??n.count);o+=3){let l=new Pt;for(let c=o;c<o+3&&(a.fromBufferAttribute(n,i?i.getX(c):c).applyMatrix4(s.matrixWorld),!(Math.abs(a.y-e)>.003));c++)l.expandByPoint(a),c===o+2&&r.push(l)}return r}function zf(s){let e=new Et(640,360,{stencilBuffer:!1}),t=new oe,n=[[140,-3.2],[149,-.053],[176,-3.196]].map(([u,d])=>{let f=s.get(u);return f?{mesh:f,level:d,normal:f.material,boxes:Bg(f,d),wet:Og(f.material,e.texture,t)}:null}).filter(Boolean),i=new mt,r=new Wn,a=new oe,o=null,l=-10,c=new oe;function h(u,d,f,m,b,g,p){for(let S of n)S.mesh.material=S.normal;if(!m||f.position.y>93)return;f.updateMatrixWorld(),a.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),r.setFromProjectionMatrix(a);let v=141,y=null;for(let S of n)if(!(f.position.y<S.level+.09))for(let T of S.boxes){let E=T.distanceToPoint(f.position);E<v&&r.intersectsBox(T)&&(v=E,y=S)}if(!y)return;let x=y.level+"/"+g;if(x!==o||!c.equals(a)||Math.abs(b-l)>.2){if(!Ug(f,i,y.level))return;t.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);let S=Math.max(1,Math.round(682*Math.min(1,f.aspect))),T=Math.max(1,Math.round(S/f.aspect));e.setSize(S,T);let E=u.getRenderTarget(),_=p.visible;try{p.visible=!1,u.setRenderTarget(e),u.render(d,i)}finally{u.setRenderTarget(E),p.visible=_}o=x,c.copy(a),l=b}for(let S of n)Math.abs(S.level-y.level)<.01&&(S.mesh.material=S.wet)}return h.materials=n.map(u=>u.wet),h}var kg=new TextDecoder;function Pi(s){if(!s)throw new Error("建筑数据不完整")}function zg(s){let e=new DataView(s.buffer,s.byteOffset,s.byteLength);Pi(e.getUint32(0)===1497842738);let t=8+e.getUint32(4,!0),n=JSON.parse(kg.decode(s.subarray(8,t))),i=t;for(let a of n.entries)Pi(t+a.start===i&&a.vertices>2&&a.triangles>0),Pi(a.length===13*a.vertices+12*a.triangles&&a.span.length===3&&a.offset.length===3),i+=a.length,Pi(i<=s.byteLength);Pi(i===s.byteLength);function r(a){let o=a.vertices,l=a.triangles*3,c=t+a.start,h=new Float32Array(o*3),u=new Int8Array(o*3),d=new Uint8Array(o*3);for(let v=0;v<3;v++){let y=a.span[v]/65535,x=a.offset[v],w=c+o*v*2,S=w+o,T=c+o*(6+v),E=c+o*(9+v);for(let _=0,M=v;_<o;_++,M+=3)h[M]=x+y*(s[w+_]|s[S+_]<<8),u[M]=s[T+_],d[M]=s[E+_]}let f=s.slice(c+o*12,c+o*13),m=o<=65535?new Uint16Array(l):new Uint32Array(l),b=c+o*13,g=0;for(let v=0;v<l;v++){let y=b+v,x=s[y]|s[y+l]<<8|s[y+2*l]<<16|s[y+3*l]<<24;g+=x>>>1^-(x&1),Pi(g>=0&&g<o),m[v]=g}let p=new Ue;return p.setAttribute("position",new Se(h,3)),p.setAttribute("normal",new Se(u,3,!0)),p.setAttribute("color",new Se(d,3,!0)),p.setAttribute("surfaceType",new Se(f,1)),p.setIndex(new Se(m,1)),p.boundingBox=new Pt(new I().fromArray(a.offset),new I().fromArray(a.offset).add(new I().fromArray(a.span))),p.boundingSphere=p.boundingBox.getBoundingSphere(new _t),p}return{doc:n,unpack:r}}function Hg(s){let e=`attribute float surfaceType;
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
  if (winter>.001`),new be({uniforms:s.uniforms,side:nt,vertexColors:!0,vertexShader:e,fragmentShader:t})}async function Gg(s,e){let[t,n]=await Promise.all([new qt().loadAsync(wt("understory.webp")),fetch(wt("understory.bin")).then(u=>{if(!u.ok)throw new Error("花园数据加载失败");return u.arrayBuffer()})]);t.colorSpace=Ke,t.anisotropy=2;let i;s.traverse(u=>{u.isInstancedMesh&&u.material?.uniforms?.forest&&!i&&(i=u.material)}),Pi(i&&n.byteLength%24===0);let r=i.vertexShader.replace("uniform float species;","attribute float plantKind; varying float species;").replace("vec3 origin=instanceMatrix","species=plantKind;vec3 origin=instanceMatrix"),a=new be({uniforms:{...e.shared,forest:{value:t},extent:{value:1},centerHeight:{value:0}},side:nt,vertexShader:r,fragmentShader:i.fragmentShader.replace("uniform float species;","varying float species;")}),o=new Float32Array(n),l=new Map;for(let u=0;u<o.length;u+=6){let d=Math.floor(o[u]/104)+":"+Math.floor(o[u+2]/104);l.has(d)||l.set(d,[]),l.get(d).push(u)}let c=[],h=new oe;for(let u of l.values()){let d=new At(1,1),f=new Uint8Array(u.length),m=new Mt(d,a,u.length);u.forEach((b,g)=>{h.makeScale(o[b+3],o[b+4],1),h.setPosition(o[b],o[b+1],o[b+2]),m.setMatrixAt(g,h),f[g]=o[b+5]}),d.setAttribute("plantKind",new cn(f,1)),m.computeBoundingSphere(),m.renderOrder=6,m.name="花境与低矮灌木",c.push(m)}return c}async function Hf(s,e,t){let[n,i]=await Promise.all([kn("architecture"),Gg(s,t)]),{doc:r,unpack:a}=zg(n),o=new Map,l=new Map,c=performance.now()+14;for(let h of r.entries){let u=h.replaces.join(",")||h.label;if(!o.has(u)){let m=h.replaces.map(b=>e.get(b));Pi(m.every(b=>b?.isMesh)),o.set(u,{standard:m,full:[],box:new Pt,nearby:!1})}let d=o.get(u),f=new Ce(a(h));f.visible=!1,f.name=h.label.replaceAll(" ","_"),f.userData.layer=h.group==="03F"?"00":h.group,f.material.dispose(),t.apply(f),l.has(f.material)||l.set(f.material,Hg(f.material)),f.material=l.get(f.material),f.matrixAutoUpdate=!1,d.full.push(f),d.box.union(f.geometry.boundingBox),performance.now()>c&&(await new Promise(m=>setTimeout(m,0)),c=performance.now()+14)}for(let h of o.values())s.add(...h.full);for(let h of i)h.visible=!1;return s.add(...i),function(u,d,f){for(let m of o.values()){let b=m.box.distanceToPoint(u.position),g=(f?108:254)+(m.nearby?32:0),p=d&&b<g;if(p!==m.nearby){m.nearby=p;for(let v of m.standard)v.visible=!p;for(let v of m.full)v.visible=p}}for(let m of i){let b=m.boundingSphere;m.visible=d&&u.position.distanceTo(b.center)<b.radius+(f?95:225)}}}var gu=(s,e,t)=>Math.min(t,Math.max(e,s));function Vg(s){let e=s?1050:2450,t=new Float32Array(3*e),n=4154371;for(let a=0;a<t.length;a++)n=n*16807%2147483647,t[a]=n/2147483647;let i=new Ue;i.setAttribute("position",new Se(t,3));let r=new Wt(i,new be({uniforms:{time:{value:0},pixels:{value:1}},vertexShader:`uniform float time;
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
      }`,transparent:!0,depthWrite:!1,depthTest:!0}));return r.frustumCulled=!1,r.visible=!1,r.renderOrder=50,r}function Wg(s){let e=[];s.traverse(n=>{n.isInstancedMesh&&e.push(n)});let t=new oe;for(let n of e){let i=new Map;for(let r=0;r<n.count;r++){n.getMatrixAt(r,t);let a=t.elements,o=Math.floor(a[12]/208)+":"+Math.floor(a[14]/208);i.has(o)||i.set(o,[]),i.get(o).push(r)}for(let r of i.values()){let a=new Mt(n.geometry,n.material,r.length);a.name=n.name,a.matrix.copy(n.matrix),a.matrixAutoUpdate=!1,r.forEach((o,l)=>{n.getMatrixAt(o,t),a.setMatrixAt(l,t)}),a.computeBoundingSphere(),n.parent.add(a)}n.removeFromParent(),n.dispose()}}async function Gf(s,e){let t=matchMedia("(max-width: 840px), (pointer: coarse)").matches,n=new Yo({canvas:s,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1,stencil:!1});n.outputColorSpace=Ke;let i=new Fn,r=new mt(50,1,.092,4700);r.rotation.order="YXZ";let a=new nr,[o,l]=await Promise.all([Nf(n),sc(a,"campus.glb",N=>e(.08+.7*gu(N.loaded/(N.total||3435e4),0,1)))]);e(.84);let c=l.scene,h=new Map;c.traverse(N=>{if(!N.isMesh)return;let j=l.parser.associations.get(N)?.nodes;j!==void 0&&h.set(j,N),o.apply(N),N.geometry.computeBoundingSphere(),N.updateMatrix(),N.matrixAutoUpdate=!1});let u=await If(c,o);Wg(c);let[d,f]=await Promise.all([Af(o),Pf(),Cf(c,o)]);d.substitute(c);let m=Rf(c,o),b=Ff(c,o),g=!1,p=0,v=Vg(t);i.add(o.sky,c,v,f.dome);let y=zf(h),x=null,w=null,S=!1;async function T(N){if(N&&!x&&(x=await Hf(c,h,o)),N&&!t&&!w&&n.capabilities.maxTextureSize>=4096)try{w=await Of(c,y.materials)}catch(j){console.warn("保留基础光照",j)}w&&w(N),S=N}let E=null;async function _(N){N&&!E&&(E=await Ef(n,c,o,t)),E?.enable(N)}function M(N){c.visible&&o.shared.enhanced.value?E.render(i,N):n.render(i,N)}let C="day",L=!1,F=0,k=0,X=new re,V=!1;function z(N=!1){if(V)return;let j=s.clientWidth,se=s.clientHeight;if(!j||!se)return;let ve=N?t?47e4:135e4:t?164e4:32e5,me=Math.min(window.devicePixelRatio,2,Math.sqrt(ve/(j*se))),Ge=Math.round(j*me),Rt=Math.round(se*me);(Ge!==F||Rt!==k)&&(n.setSize(Ge,Rt,!1),F=Ge,k=Rt,n.getDrawingBufferSize(X),v.material.uniforms.pixels.value=X.y,u.material.uniforms.pixels.value=X.y),L=N,r.aspect=j/se,r.updateProjectionMatrix()}function G(N){let j=N.position;r.position.set(j.x,N.y+N.headBob,j.z),N.opticalRotation?r.quaternion.copy(N.opticalRotation):r.rotation.set(N.pitch,-N.yaw,0,"YXZ");let se=r.aspect,ve=gu(N.targetFov+Math.max(0,1.33-se)*36,32,100);Math.abs(r.fov-ve)>.001&&(r.fov=ve,r.updateProjectionMatrix())}function J(N,j,se=!1,ve=!0){V||(se!==L&&z(se),G(N),o.shared.time.value=j,o.atmosphereAt(C,r.position.y),v.material.uniforms.time.value=j,o.sky.visible=c.visible=!f.dome.visible,m.visible=r.position.distanceToSquared(m.boundingSphere.center)<48400,g=c.visible&&b(r,Math.max(0,j-p),ve),p=j,c.visible&&x&&x(r,S,t),c.visible&&(o.shared.enhanced.value&&E.prepare(r,j),y(n,i,r,S&&!t,j,C,v)),M(r))}function $(N){C=N,o.setWeather(N),v.visible=N==="snow",u.visible=N==="dusk"}function ue(N){return G(N),{position:r.position.toArray(),rotation:r.quaternion.toArray(),aspect:r.aspect,fov:r.fov,weather:C}}function Te(){return{width:F,height:k,weather:C,triangles:n.info.render.triangles,calls:n.info.render.calls,fov:r.fov,selection:r.position.toArray()}}function je(N,j){z(!1),J(N,j,!1);let se=document.createElement("canvas");se.width=F,se.height=k;let ve=se.getContext("2d");ve.drawImage(s,0,0);let me=Math.max(12,Math.round(F*.0092));return ve.fillStyle="#172230a8",ve.fillRect(0,se.height-me*2.85,se.width,me*2.85),ve.fillStyle="#fff",ve.font=me+"px sans-serif",ve.fillText("西湖大学云谷校区  ·  三维模拟    © OpenStreetMap contributors    CC BY-SA 4.0",me,se.height-me,se.width-me*2),se}async function at(N,j,se){if(V)throw new Error("运镜导出中");let ve=C,me=f.dome.visible,Ge=b.getTime(),Rt=N.frames.some(([D,st,Be])=>Math.abs(Math.hypot(D,st)-116)<91&&Be<65);V=!0;try{return Rt&&await b.preload(),j.throwIfAborted(),$(N.weather),f.dome.visible=!1,o.sky.visible=c.visible=!0,await kf(N,n,M,(D,st,Be)=>{o.shared.time.value=st,o.atmosphereAt(N.weather,D.position.y),v.material.uniforms.time.value=st,v.material.uniforms.pixels.value=u.material.uniforms.pixels.value=Be,m.visible=D.position.distanceToSquared(m.boundingSphere.center)<48400,b.setTime(st),b(D,0,!1),x&&x(D,S,t),o.shared.enhanced.value&&E.prepare(D,st),y(n,i,D,S&&!t,st,N.weather,v)},j,se)}finally{$(ve),b.setTime(Ge),f.dome.visible=me,o.sky.visible=c.visible=!me,v.material.uniforms.pixels.value=u.material.uniforms.pixels.value=k,V=!1,z(!1)}}async function Ye(){if(!n.extensions.has("KHR_parallel_shader_compile"))return;let N=c.visible;c.visible=!0;let j;try{j=n.compileAsync(c,r,i)}finally{c.visible=N}await j}return z(),$("day"),e(.94),{scene:i,camera:r,renderer:n,kit:o,flakes:v,points:u,reflections:y,draw:J,detail:T,enhance:_,exportTake:at,setWeather:$,resize:z,view:Te,pose:ue,photograph:je,pano:f,prepareWalkingView:Ye,actors:()=>g}}var qg={8922383:13194776,6296329:9058575,5115655:6365192,9653534:12937253,659992:858659},Xg=[[/^C1[78]_/,qg],[/^H3_/,{11221799:16283147,9121824:13456391,6232335:11353348,461584:595744}],[/^H4_/,{13160631:14935759,14304264:15895065,7840639:9614938}],[/^J1_/,{6302738:8732694,7938824:10437140,857629:861490,659992:597287}],[/^J_.*Football/,{1454859:599300,2115341:2909702,7739407:10890251,3690306:3762002,601474:224477}],[/^Pitches_/,{1522028:1071797,742770:817563,277553:548932}]];function Vf(s){let e=Xg.find(([n])=>n.test(s.name))?.[1],t=s.geometry?.attributes.color;if(!(!e||!t)){for(let n=0;n<t.count;n++){let i=Math.round(t.getX(n)*255)<<16|Math.round(t.getY(n)*255)<<8|Math.round(t.getZ(n)*255),r=e[i];r!==void 0&&(t.setXYZ(n,(r>>16)/255,(r>>8&255)/255,(r&255)/255),i===11221799&&s.geometry.attributes.surfaceType?.setX(n,4))}t.needsUpdate=!0}}function Wf(s,e,t,n){let i=[];function r(l,c,h,u,d){let f=l.attributes.position.count,m=new le(c),b=new Se(new Float32Array(f*3),3);for(let g=0;g<f;g++)b.setXYZ(g,m.r,m.g,m.b);l.setAttribute("color",b),l.translate(h,u,d),i.push(l)}function a(l,c,h,u,d,f,m){r(new Lt(u,d,f),m,l,c,h)}n(a,r);let o=new Ce(Qd(i),e);o.name=t,s.add(o)}function jg(s,e){for(let t of[-1,1]){let n=455.24+t*43.12;for(let a of[134.31,195.53,256.75]){e(new Kt(.097,.25,24.8,12),11779010,n,12.4,a),s(n,.39,a,.86,.78,.86,10526874),s(n,24.58,a,.35,1.69,4.22,4412003);for(let o=0;o<6;o++)for(let l of[-1,1])s(n-t*.21,24.58+l*.39,a+(o-2.5)*.682,.12,.63,.56,14804185)}let i=195.53+t*50.2,r=Math.atan2(2.32,1.97)*t;for(let a=0;a<=34;a++){let o=new Lt(.014,.014,3.045).rotateX(r);e(o,15198424,455.24-3.66+a*7.32/34,1.395,i+t*.985)}for(let a=1;a<14;a++)s(455.24,2.555-2.32*a/14,i+t*1.97*a/14,7.32,.015,.015,16052958)}}function Yg(s,e){for(let t of[-1,1])for(let n=0;n<23;n++)s(-229.35+t*(6.7+n*.24),2.75,285.72,.113,5.01,.36,12347438);for(let t=0;t<33;t++){let n=(t+1)*.178;s(-247.13,.24+n/2,283.44-t*.309,2.62,n,.309,12106164)}s(-247.13,6.02,272.19,2.62,.21,2.51,14210507);for(let t of[-1,1]){let n=-247.13+t*1.26,i=new Lt(.065,.065,11.77).rotateX(Math.atan2(.178,.309));e(i,10922921,n,4.15,278.48);for(let r=0;r<=32;r+=4)s(n,.89+.178*(r+1),283.44-r*.309,.04,1.3,.04,8423821)}}function Kg(s){if(!s)return;let e=new be({uniforms:s.material.uniforms,vertexShader:`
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
      }`});s.material=e}async function qf(s,e){let t=await Gf(s,e),n;if(t.scene.traverse(o=>{o.isMesh&&/^C18_/.test(o.name)&&(n=o)}),!n)throw Error("Campus dining hall is missing");let i=n.parent;Kg(i.getObjectByName("周边城市 · 估算")),i.traverse(Vf),Wf(i,n.material,"操场 · 灯塔与球网",jg),Wf(i,n.material,"C18 · 木格栅与外梯",Yg);let r=t.detail,a=!1;return t.detail=async o=>{await r(o),!(!o||a)&&(i.traverse(l=>{l.geometry?.attributes.surfaceType&&Vf(l)}),a=!0)},t}var Jg=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[.707,-.707],[-.707,.707],[-.707,-.707]],uc=class{constructor(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(this.extended=t.getUint32(0)===1498302258,!this.extended&&t.getUint32(0)!==1498302257)throw new Error("无效的校园地形");if(this.width=t.getInt32(4,!0),this.height=t.getInt32(8,!0),this.left=t.getInt32(12,!0),this.top=t.getInt32(16,!0),this.cells=t.getInt32(20,!0),this.data=e.subarray(24),this.width*this.height!==this.data.length)throw new Error("地形文件不完整");this.right=this.left+this.width/this.cells,this.bottom=this.top+this.height/this.cells}sample(e,t){let n=Math.floor((e-this.left)*this.cells),i=Math.floor((t-this.top)*this.cells);if(n<1||i<1||n>=this.width-1||i>=this.height-1)return null;let r=this.data[n+i*this.width];return this.extended&&r>160?2.4+(r-160)/8:r===0?null:(r-100)/25}standingAt(e,t,n=null){let i=this.sample(e,t);if(i===null||n!==null&&Math.abs(n-i)>.36)return null;for(let[r,a]of Jg){let o=this.sample(e+r*.31,t+a*.31);if(o===null||Math.abs(o-i)>.5)return null}return i}closest(e,t,n=30){for(let i=0;i<n;i+=.4){let r=Math.max(1,Math.ceil(2*Math.PI*i/.44));for(let a=0;a<r;a++){let o=e+Math.cos(2*Math.PI*a/r)*i,l=t+Math.sin(2*Math.PI*a/r)*i,c=this.standingAt(o,l);if(c!==null)return{x:o,z:l,elevation:c}}}return null}move(e,t,n){let i=Math.max(1,Math.ceil(Math.hypot(t,n)/.105)),r=t/i,a=n/i,o=(l,c)=>{let h=this.standingAt(l,c,e.elevation);return h===null?!1:(e.x=l,e.z=c,e.elevation=h,!0)};for(let l=0;l<i;l++)o(e.x+r,e.z+a)||(r!==0&&o(e.x+r,e.z),a!==0&&o(e.x,e.z+a))}};var dt=s=>document.getElementById(s),hs=dt("hud"),Jt=hs.getContext("2d"),Zg=new URLSearchParams(location.search),us=new Set;function $g(){let s=new AudioContext,e=s.createGain(),t=s.createOscillator();t.type="triangle",t.connect(e).connect(s.destination),e.gain.value=0,t.start();let n=s.createBuffer(1,s.sampleRate*2,s.sampleRate),i=n.getChannelData(0);for(let h=0;h<i.length;h++)i[h]=Math.random()*2-1;let r=s.createBufferSource();r.buffer=n,r.loop=!0;let a=s.createBiquadFilter(),o=s.createGain();o.gain.value=0,r.connect(a).connect(o).connect(s.destination);let l=s.createBiquadFilter();l.type="bandpass",l.frequency.value=3400,l.Q.value=.77;let c=s.createGain();return c.gain.value=0,r.connect(l).connect(c).connect(s.destination),r.start(),(h,u=0)=>{let d=s.currentTime;c.gain.setTargetAtTime(u*.043,d,.1),t.frequency.setTargetAtTime(48+h*1.8,d,.06),e.gain.setTargetAtTime(Math.min(h*.004,.025),d,.04),a.frequency.setTargetAtTime(420+h*25,d,.1),o.gain.setTargetAtTime(h*.004,d,.08)}}async function Qg(){let s=await qf(dt("view"),z=>document.querySelector("progress").value=z*100),[e,t]=await Promise.all([kn("floor"),kn("map")]),n=new uc(e),i=Yd(t);await s.detail(!0);let r=new Qi(16777215,9213871,1.62),a=new ui(16772561,2.05);a.position.set(140,220,95),s.scene.add(r,a);let o=new mt,l=zd(()=>{y=!1,v?.(0),dt("sound").setAttribute("aria-pressed","false"),dt("sound").textContent="重试声音"}),c=Xd(s,a,r),h=new lt;s.scene.add(h);let u=Nl(h,o),d=Su(s),f=matchMedia("(pointer:coarse),(max-width:840px)").matches,m=1,b=!1,g=0,p="day",v,y=!1;function x(z){p=z,c.enable(z==="seasons"),s.setWeather(z==="seasons"?"day":z),r.intensity=z==="dusk"?1.02:1.62,a.intensity=z==="day"?2.05:.9,dt("light").textContent={seasons:"四季",day:"晴天",dusk:"蓝调",snow:"落雪"}[z]}function w(){y&&!b?l.play(u.time()):(v?.(0),l.pause())}function S(z){b=z,us.clear(),dt("pause").textContent=b?"继续":"暂停",dt("pause").setAttribute("aria-pressed",String(b)),dt("forward").setAttribute("aria-pressed",String(!b&&m===1)),dt("reverse").setAttribute("aria-pressed",String(!b&&m===-1)),w()}function T(z){m=z,S(!1)}function E(z,G){u.route.id!==z.id&&(u.selectRoute(z),c.refreshShadows()),u.route.jump(G),G===0&&(g=0),l.seek(u.time()),T(1)}function _(){E(u.route,0)}dt("route").onclick=Zd(u,n,i,{pause:S,isPaused:()=>b,depart:E}),dt("forward").onclick=()=>T(1),dt("reverse").onclick=()=>T(-1),_();let M=Zg.get("light");x(["seasons","day","snow","dusk"].includes(M)?M:"seasons");function C(){s.resize(f),hs.width=dt("view").width,hs.height=dt("view").height}C(),window.addEventListener("resize",C),dt("sound").onclick=()=>{v??=$g(),y=!y,w(),dt("sound").setAttribute("aria-pressed",String(y)),dt("sound").textContent=y?"静音":"开声音"},dt("light").onclick=()=>x({seasons:"day",day:"dusk",dusk:"snow",snow:"seasons"}[p]),dt("camera").onclick=()=>u.changeCamera(),dt("pause").onclick=()=>S(!b),dt("reset").onclick=_,window.onkeydown=z=>{if(!(z.metaKey||z.altKey||z.ctrlKey)&&!(document.querySelector("dialog[open]")&&z.code!=="KeyM")&&!(z.code==="Space"&&z.target.matches("button, a")&&z.target.matches(":focus-visible"))&&((z.code==="Space"||z.code.startsWith("Arrow"))&&z.preventDefault(),!z.repeat))switch(z.code){case"KeyW":case"ArrowUp":return T(1);case"KeyS":case"ArrowDown":return T(-1);case"KeyG":return d.click();case"KeyM":return dt("route").click();case"KeyR":return _();case"KeyC":return u.changeCamera();case"Space":case"KeyP":case"Escape":return S(!b);case"KeyA":case"KeyD":case"ArrowLeft":case"ArrowRight":us.add(z.code)}},window.onkeyup=z=>us.delete(z.code),window.onblur=()=>S(!0);let L=dt("view"),F=new re;L.onpointerdown=z=>{z.isPrimary&&(F.set(z.clientX,z.clientY),L.setPointerCapture(z.pointerId))},L.onpointermove=z=>{!z.isPrimary||!L.hasPointerCapture(z.pointerId)||(u.drag(z.clientX-F.x,z.clientY-F.y),F.set(z.clientX,z.clientY))},L.ondblclick=u.centre;function k(z){(us.has("ArrowLeft")||us.has("KeyA"))&&u.drag(-450*z,0),(us.has("ArrowRight")||us.has("KeyD"))&&u.drag(450*z,0),b||(g+=z),u.step(z,b?0:m),u.frame();let G=0;if(p==="seasons"){let j=u.route.distance()/u.route.length;G=c.update(j,g,o,z)}let J=o.position;s.draw({position:J,y:J.y,headBob:0,opticalRotation:o.quaternion,targetFov:o.fov},g,f,!b),y&&!b&&v(u.speed(),G);let $=Math.min(hs.width/780,hs.height/540),ue=hs.width/$,Te=hs.height/$;Jt.setTransform($,0,0,$,0,0),Jt.clearRect(0,0,ue,Te),Jt.save(),Jt.shadowColor="#041724aa",Jt.shadowBlur=5,Jt.fillStyle="white";let at=matchMedia("(pointer:coarse),(max-width:950px)").matches&&innerWidth<innerHeight?Te-100*Te/innerHeight:Te-40,Ye=(document.querySelector("header").getBoundingClientRect().bottom+24)*Te/innerHeight,N=Te>ue?1.55:1;Jt.save(),Jt.scale(N,N),u.hud(Jt,ue/N,at/N,b),Jt.restore(),u.mark(Jt,ue,Te,s.camera,Ye),Jt.restore(),Jt.fillStyle="#fff",Jt.shadowColor="#000",Jt.shadowBlur=4,Jt.font=Te>ue?"17px sans-serif":"10px sans-serif",Jt.fillText("Open Campus 3D · Yungu  /  © OpenStreetMap contributors  /  CC BY-SA 4.0",16,Te-(Te>ue?15:9))}document.querySelector("header").hidden=!1,dt("route").hidden=!1,dt("motion").hidden=!1,k(0),dt("load").hidden=!0,d.start();let X=performance.now();function V(z){k(ht.clamp((z-X)/1e3,0,.08)),X=z,requestAnimationFrame(V)}requestAnimationFrame(V)}Qg().catch(s=>{console.error(s),dt("status").textContent="校园载入失败，请检查网络或用支持 WebGL 2 的浏览器打开。",dt("retry").hidden=!1,dt("retry").onclick=()=>location.reload()});})();

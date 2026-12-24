var Jd=0,Kc=1,jd=2;var no=1,Qd=2,yr=3,ln=0,ui=1,oi=2,Os=0,_r=1,Jc=2,jc=3,Qc=4,Wn=5;var cn=100,tu=101,eu=102,iu=103,Xa=104,Bs=200,hn=201,nu=202,su=203,so=204,Cn=205,ru=206,ou=207,au=208,lu=209,cu=210,hu=211,du=212,uu=213,fu=214,ma=0,ga=1,xa=2,ls=3,va=4,ya=5,_a=6,ba=7,th=0,pu=1,mu=2,kn=0,eh=1,ih=2,nh=3,sh=4,rh=5,oh=6,ah=7;var lh=300,qn=301,gs=302,ro=303,oo=304,fr=1e3,wn=1001,wa=1002,Te=1003,Ya=1004;var ch=1005;var we=1006,gu=1007;var dn=1008;var Ai=1009,hh=1010,dh=1011,br=1012,$a=1013,Ni=1014,ki=1015,Fi=1016,Za=1017,Ka=1018,Hs=1020,uh=35902,fh=35899,ph=1021,mh=1022,Oi=1023,Mn=1026,Ln=1027,gh=1028,Ja=1029,xs=1030,ja=1031;var Qa=1033,ao=33776,lo=33777,co=33778,ho=33779,tl=35840,el=35841,il=35842,nl=35843,sl=36196,rl=37492,ol=37496,al=37488,ll=37489,uo=37490,cl=37491,hl=37808,dl=37809,ul=37810,fl=37811,pl=37812,ml=37813,gl=37814,xl=37815,vl=37816,yl=37817,_l=37818,bl=37819,wl=37820,Sl=37821,Ml=36492,Tl=36494,El=36495,Al=36283,Rl=36284,fo=36285,Cl=36286;var Gr=2300,Sa=2301,fa=2302,Wc=2303,qc=2400,Xc=2401,Yc=2402;var xu=3200;var xh=0,vu=1,Xn="",Di="srgb",Vr="srgb-linear",Wr="linear",ve="srgb";var pa=7680;var yu=519,_u=512,bu=513,wu=514,po=515,Su=516,Mu=517,vh=518,yh=519,kl=35044,Yn=35048;var mo="300 es",Ki=2e3,qr=2001;function Ep(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Ap={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ap.Float16Array=Float16Array);function Rp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tu(){let s=Xr("canvas");return s.style.display="block",s}var Ad={},pr=null;function _h(...s){let t="THREE."+s.shift();pr?pr("log",t,...s):console.log(t,...s)}function Eu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=Eu(s);let t="THREE."+s.shift();if(pr)pr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=Eu(s);let t="THREE."+s.shift();if(pr)pr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Sn(...s){let t=s.join(" ");t in Ad||(Ad[t]=!0,Yt(...s))}function Au(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ru={[ma]:ma,[xa]:_a,[va]:va,[ls]:ya,[ga]:ga,[_a]:xa,[ba]:ba,[ya]:ls},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bc=Math.PI/180,Ma=180/Math.PI;function go(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gi[s&255]+gi[s>>8&255]+gi[s>>16&255]+gi[s>>24&255]+"-"+gi[t&255]+gi[t>>8&255]+"-"+gi[t>>16&15|64]+gi[t>>24&255]+"-"+gi[e&63|128]+gi[e>>8&255]+"-"+gi[e>>16&255]+gi[e>>24&255]+gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]).toLowerCase()}function he(s,t,e){return Math.max(t,Math.min(e,s))}function Cp(s,t){return(s%t+t)%t}function wc(s,t,e){return(1-e)*s+e*t}function Ll(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Lp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Eh=class Eh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eh.prototype.isVector2=!0;var re=Eh,En=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-n)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(he(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var V=Ah,Sc=new V,Rd=new En,Rh=class Rh{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],y=n[1],w=n[4],S=n[7],E=n[2],M=n[5],v=n[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*w+l*M,r[6]=o*g+a*S+l*v,r[1]=c*x+h*y+u*E,r[4]=c*m+h*w+u*M,r[7]=c*g+h*S+u*v,r[2]=d*x+f*y+p*E,r[5]=d*m+f*w+p*M,r[8]=d*g+f*S+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rh.prototype.isMatrix3=!0;var $t=Rh,Mc=new $t,Cd=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let s={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ve&&(n.r=Hn(n.r),n.g=Hn(n.g),n.b=Hn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ve&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xn?Wr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Vr]:{primaries:t,whitePoint:i,transfer:Wr,toXYZ:Cd,fromXYZ:kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:Cd,fromXYZ:kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),s}var ce=Pp();function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ur(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qs,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qs===void 0&&(Qs=Xr("canvas")),Qs.width=t.width,Qs.height=t.height;let n=Qs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hn(e[i]/255)*255):e[i]=Hn(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=go(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Tc(n[o].image)):r.push(Tc(n[o]))}else r=Tc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Tc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ta.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var zp=0,Ec=new V,vi=class s extends Tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=wn,n=wn,r=we,o=dn,a=Oi,l=Ai,c=s.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=go(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vi.DEFAULT_IMAGE=null;vi.DEFAULT_MAPPING=lh;vi.DEFAULT_ANISOTROPY=1;var Ch=class Ch{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=he(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,E=(g+1)/2,M=(h+d)/4,v=(u+x)/4,T=(p+m)/4;return w>S&&w>E?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=M/i,r=v/i):S>E?S<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(S),i=M/n,r=T/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=v/r,n=T/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(he(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ch.prototype.isVector4=!0;var ee=Ch,Ea=class extends Tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:we,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new vi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:we,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Ea{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zs=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends vi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qa=class qa{constructor(t,e,i,n,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,x,m)}set(t,e,i,n,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/tr.setFromMatrixColumn(t,0).length(),r=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Dp,t,Up)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),ss.crossVectors(i,Ii),ss.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),ss.crossVectors(i,Ii)),ss.normalize(),Go.crossVectors(Ii,ss),n[0]=ss.x,n[4]=Go.x,n[8]=Ii.x,n[1]=ss.y,n[5]=Go.y,n[9]=Ii.y,n[2]=ss.z,n[6]=Go.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],w=i[7],S=i[11],E=i[15],M=n[0],v=n[4],T=n[8],L=n[12],R=n[1],U=n[5],N=n[9],P=n[13],F=n[2],W=n[6],j=n[10],H=n[14],it=n[3],Y=n[7],nt=n[11],St=n[15];return r[0]=o*M+a*R+l*F+c*it,r[4]=o*v+a*U+l*W+c*Y,r[8]=o*T+a*N+l*j+c*nt,r[12]=o*L+a*P+l*H+c*St,r[1]=h*M+u*R+d*F+f*it,r[5]=h*v+u*U+d*W+f*Y,r[9]=h*T+u*N+d*j+f*nt,r[13]=h*L+u*P+d*H+f*St,r[2]=p*M+x*R+m*F+g*it,r[6]=p*v+x*U+m*W+g*Y,r[10]=p*T+x*N+m*j+g*nt,r[14]=p*L+x*P+m*H+g*St,r[3]=y*M+w*R+S*F+E*it,r[7]=y*v+w*U+S*W+E*Y,r[11]=y*T+w*N+S*j+E*nt,r[15]=y*L+w*P+S*H+E*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],y=l*f-c*d,w=a*f-c*u,S=a*d-l*u,E=o*f-c*h,M=o*d-l*h,v=o*u-a*h;return e*(x*y-m*w+g*S)-i*(p*y-m*E+g*M)+n*(p*w-x*E+g*v)-r*(p*S-x*M+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=e*a-i*o,w=e*l-n*o,S=e*c-r*o,E=i*l-n*a,M=i*c-r*a,v=n*c-r*l,T=h*x-u*p,L=h*m-d*p,R=h*g-f*p,U=u*m-d*x,N=u*g-f*x,P=d*g-f*m,F=y*P-w*N+S*U+E*R-M*L+v*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return t[0]=(a*P-l*N+c*U)*W,t[1]=(n*N-i*P-r*U)*W,t[2]=(x*v-m*M+g*E)*W,t[3]=(d*M-u*v-f*E)*W,t[4]=(l*R-o*P-c*L)*W,t[5]=(e*P-n*R+r*L)*W,t[6]=(m*S-p*v-g*w)*W,t[7]=(h*v-d*S+f*w)*W,t[8]=(o*N-a*R+c*T)*W,t[9]=(i*R-e*N-r*T)*W,t[10]=(p*M-x*S+g*y)*W,t[11]=(u*S-h*M-f*y)*W,t[12]=(a*L-o*U-l*T)*W,t[13]=(e*U-i*L+n*T)*W,t[14]=(x*w-p*E-m*y)*W,t[15]=(h*E-u*w+d*y)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,w=l*h,S=l*u,E=i.x,M=i.y,v=i.z;return n[0]=(1-(x+g))*E,n[1]=(f+S)*E,n[2]=(p-w)*E,n[3]=0,n[4]=(f-S)*M,n[5]=(1-(d+g))*M,n[6]=(m+y)*M,n[7]=0,n[8]=(p+w)*v,n[9]=(m-y)*v,n[10]=(1-(d+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=tr.set(n[0],n[1],n[2]).length(),a=tr.set(n[4],n[5],n[6]).length(),l=tr.set(n[8],n[9],n[10]).length();r<0&&(o=-o),en.copy(this);let c=1/o,h=1/a,u=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,e.setFromRotationMatrix(en),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Ki)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===qr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Ki)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===qr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};qa.prototype.isMatrix4=!0;var De=qa,tr=new V,en=new De,Dp=new V(0,0,0),Up=new V(1,1,1),ss=new V,Go=new V,Ii=new V,Ld=new De,Pd=new En,cs=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-he(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(he(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ld.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ld,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,Id=new V,er=new En,Un=new De,Vo=new V,Fr=new V,Fp=new V,Op=new En,zd=new V(1,0,0),Dd=new V(0,1,0),Ud=new V(0,0,1),Nd={type:"added"},Bp={type:"removed"},ir={type:"childadded",child:null},Ac={type:"childremoved",child:null},Rc=!0,Cc=!0,An=class s extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new cs,i=new En,n=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new De},normalMatrix:{value:new $t}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(zd,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(Ud,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zd,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(Ud,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vo.copy(t):Vo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Fr,Vo,this.up):Un.lookAt(Vo,Fr,this.up),this.quaternion.setFromRotationMatrix(Un),n&&(Un.extractRotation(n.matrixWorld),er.setFromRotationMatrix(Un),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nd),ir.child=t,this.dispatchEvent(ir),ir.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bp),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nd),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=t}};An.DEFAULT_UP=new V(0,1,0);var Is=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hp={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hp)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Is;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function kc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=Cp(t,1),e=he(e,0,1),i=he(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=kc(o,r,t+1/3),this.g=kc(o,r,t),this.b=kc(o,r,t-1/3)}return ce.colorSpaceToWorking(this,n),this}setStyle(t,e=Di){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Di){let i=Cu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return ce.workingToColorSpace(xi.copy(this),t),Math.round(he(xi.r*255,0,255))*65536+Math.round(he(xi.g*255,0,255))*256+Math.round(he(xi.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(xi.copy(this),e);let i=xi.r,n=xi.g,r=xi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(xi.copy(this),e),t.r=xi.r,t.g=xi.g,t.b=xi.b,t}getStyle(t=Di){ce.workingToColorSpace(xi.copy(this),t);let e=xi.r,i=xi.g,n=xi.b;return t!==Di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(nn),this.setHSL(nn.h+t,nn.s+e,nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(nn),t.getHSL(Rs),nn.s===0&&(nn.h=Rs.h),Rs.s===0&&(Rs.h=nn.h);let i=wc(nn.h,Rs.h,e),n=wc(nn.s,Rs.s,e),r=wc(nn.l,Rs.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new me;me.NAMES=Cu;var Gn=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sn=new V,Nn=new V,Lc=new V,Fn=new V,nr=new V,sr=new V,Fd=new V,Pc=new V,Ic=new V,zc=new V,Dc=new ee,Uc=new ee,Nc=new ee,$r=class s{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),sn.subVectors(t,e),n.cross(sn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){sn.subVectors(n,e),Nn.subVectors(i,e),Lc.subVectors(t,e);let o=sn.dot(sn),a=sn.dot(Nn),l=sn.dot(Lc),c=Nn.dot(Nn),h=Nn.dot(Lc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(o,Fn.y),l.addScaledVector(a,Fn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Dc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Dc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,i),Nc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Nc,r.z),o}static isFrontFacing(t,e,i,n){return sn.subVectors(i,e),Nn.subVectors(t,e),sn.cross(Nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),sn.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;nr.subVectors(n,i),sr.subVectors(r,i),Pc.subVectors(t,i);let l=nr.dot(Pc),c=sr.dot(Pc);if(l<=0&&c<=0)return e.copy(i);Ic.subVectors(t,n);let h=nr.dot(Ic),u=sr.dot(Ic);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(nr,o);zc.subVectors(t,r);let f=nr.dot(zc),p=sr.dot(zc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(sr,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Fd.subVectors(r,n),a=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Fd,a);let g=1/(m+x+d);return o=x*g,a=d*g,e.copy(i).addScaledVector(nr,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hs=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wo.copy(i.boundingBox)),Wo.applyMatrix4(t.matrixWorld),this.union(Wo)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Or),qo.subVectors(this.max,Or),rr.subVectors(t.a,Or),or.subVectors(t.b,Or),ar.subVectors(t.c,Or),!Fc(Gp,rr,or,ar,qo)))return!1;rs.subVectors(or,rr),os.subVectors(ar,or),Cs.subVectors(rr,ar);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Cs.z,Cs.y,rs.z,0,-rs.x,os.z,0,-os.x,Cs.z,0,-Cs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Cs.y,Cs.x,0];return Fc(e,rr,or,ar,qo)?(Xo.crossVectors(rs,os),e=[Xo.x,Xo.y,Xo.z],Fc(e,rr,or,ar,qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},On=[new V,new V,new V,new V,new V,new V,new V,new V],rn=new V,Wo=new hs,rr=new V,or=new V,ar=new V,rs=new V,os=new V,Cs=new V,Or=new V,qo=new V,Xo=new V,ks=new V,Gp=[1,0,0,0,1,0,0,0,1];function Fc(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){ks.fromArray(s,r);let a=n.x*Math.abs(ks.x)+n.y*Math.abs(ks.y)+n.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=i.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Xe=new V,Yo=new re,Vp=0,de=class extends Tn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kl,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):kp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Lp(t,this.array)}};var Zr=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Kr=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ei=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},Wp=new hs,Br=new V,Oc=new V,di=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Wp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);let e=Br.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Br,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(Oc)),this.expandByPoint(Br.copy(t.center).sub(Oc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qp=0,Zi=new De,Bc=new An,lr=new V,zi=new hs,Hr=new hs,_n=new V,$o=new V,Zo=new V,Je=class s extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ep(t)?Kr:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,e,i){return Zi.makeTranslation(t,e,i),this.applyMatrix4(Zi),this}scale(t,e,i){return Zi.makeScale(t,e,i),this.applyMatrix4(Zi),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ei(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];zi.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,zi.min),Zo.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(Zo)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Hr.setFromBufferAttribute(a),this.morphTargetsRelative?($o.addVectors(zi.min,Hr.min),Zo.addVectors(zi.max,Hr.max),zi.expandByPoint($o),zi.expandByPoint(Zo)):(zi.expandByPoint(Hr.min),zi.expandByPoint(Hr.max))}zi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_n.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),_n.add(lr)),n=Math.max(n,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new de(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new V,l[L]=new V;let h=new V,u=new V,d=new V,f=new re,p=new re,x=new re,m=new V,g=new V;function y(L,R,U){c[L]=c[R]=c[U]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,U),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),a[L].add(m),a[R].add(m),a[U].add(m),l[L].add(g),l[R].add(g),l[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,R=w.length;L<R;++L){let U=w[L],N=U.start,P=U.count;for(let F=N,W=Math.min(t.count,N+P);F<W;F+=3)y(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new V,E=new V,M=new V,v=new V;function T(L){M.fromBufferAttribute(n,L),v.copy(M);let R=a[L];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),E.crossVectors(v,R);let N=E.dot(l[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,N)}for(let L=0,R=i.count;L<R;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new V,r=new V,o=new V,a=new V,l=new V,c=new V,h=new V,u=new V;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new de(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hc=new V,Xp=new V,Yp=new $t,on=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Hc.subVectors(i,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Hc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yp.getNormalMatrix(t),n=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$p=0,Ds=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=go(),this.name="",this.type="Material",this.blending=_r,this.side=ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=Cn,this.blendEquation=cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new on().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new V,Gc=new V,Ko=new V,Jo=new V,Ra=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Gc.copy(t).add(e).multiplyScalar(.5),Ko.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Gc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ko),a=Jo.dot(this.direction),l=-Jo.dot(Ko),c=Jo.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Gc).addScaledVector(Ko,d),f}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),n=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,w=i.z-o.z,S=Math.abs(l),E=Math.abs(c),M=Math.abs(h),v,T,L,R,U,N,P,F,W,j,H,it;if(S>=E&&S>=M?(L=l,N=u,W=p,it=g,l>=0?(v=c,T=h,R=d,U=f,P=x,F=m,j=y,H=w):(v=h,T=c,R=f,U=d,P=m,F=x,j=w,H=y)):E>=M?(L=c,N=d,W=x,it=y,c>=0?(v=h,T=l,R=f,U=u,P=m,F=p,j=w,H=g):(v=l,T=h,R=u,U=f,P=p,F=m,j=g,H=w)):(L=h,N=f,W=m,it=w,h>=0?(v=l,T=c,R=u,U=d,P=p,F=x,j=g,H=y):(v=c,T=l,R=d,U=u,P=x,F=p,j=y,H=g)),L===0)return null;let Y=v/L,nt=T/L,St=1/L,At=R-Y*N,se=U-nt*N,tt=P-Y*W,_t=F-nt*W,Ct=j-Y*it,Ft=H-nt*it,bt=Ct*_t-Ft*tt,Jt=At*Ft-se*Ct,We=tt*se-_t*At;if(n){if(bt<0||Jt<0||We<0)return null}else if((bt<0||Jt<0||We<0)&&(bt>0||Jt>0||We>0))return null;let Ht=bt+Jt+We;if(Ht===0)return null;let _e=St*(bt*N+Jt*W+We*it);return(Ht>0?_e<0:_e>0)?null:this.at(_e/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends Ds{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new De,Ls=new Ra,jo=new di,Bd=new V,Qo=new V,ta=new V,ea=new V,Hd=new V,Gd=new V,Vd=new V,ia=new re,na=new re,sa=new re,Vc=new ee,ra=new ee,Wd=new V,oa=new V,He=class extends An{constructor(t=new Je,e=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],o=n.morphAttributes[t],a=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ra.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Vc.fromBufferAttribute(o[c],e),a?ra.addScaledVector(Vc,u):ra.addScaledVector(Vc.sub(i),u))}i.add(ra)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),jo.copy(i.boundingSphere),jo.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(jo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(jo,Bd)===null||Ls.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(Od),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=w;S<E;S+=3){let M=a.getX(S),v=a.getX(S+1),T=a.getX(S+2);n=aa(this,g,t,i,c,h,u,M,v,T),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),S=a.getX(m+2);n=aa(this,o,t,i,c,h,u,y,w,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,E=w;S<E;S+=3){let M=S,v=S+1,T=S+2;n=aa(this,g,t,i,c,h,u,M,v,T),n&&(n.faceIndex=Math.floor(S/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,w=m+1,S=m+2;n=aa(this,o,t,i,c,h,u,y,w,S),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Zp(s,t,e,i,n,r,o,a){let l;if(t.side===ui?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ln,a),l===null)return null;oa.copy(a),oa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:s}}function aa(s,t,e,i,n,r,o,a,l,c){s.getVertexAttribute("position",a,Qo),s.getVertexAttribute("position",l,ta),s.getVertexAttribute("position",c,ea);let h=Zp(s,t,e,i,Qo,ta,ea,Wd);if(h){let u=new V;$r.getBarycoord(Wd,Qo,ta,ea,u),n&&(s.getVertexAttribute("uv",a,ia),s.getVertexAttribute("uv",l,na),s.getVertexAttribute("uv",c,sa),h.uv=new re().addScaledVector(ia,u.x).addScaledVector(na,u.y).addScaledVector(sa,u.z)),r&&(s.getVertexAttribute("uv1",a,ia),s.getVertexAttribute("uv1",l,na),s.getVertexAttribute("uv1",c,sa),h.uv1=new re().addScaledVector(ia,u.x).addScaledVector(na,u.y).addScaledVector(sa,u.z)),o&&(s.getVertexAttribute("normal",a,Hd),s.getVertexAttribute("normal",l,Gd),s.getVertexAttribute("normal",c,Vd),h.normal=new V().addScaledVector(Hd,u.x).addScaledVector(Gd,u.y).addScaledVector(Vd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};$r.getNormal(Qo,ta,ea,d.normal),h.face=d,h.barycoord=u}return h}var Us=class extends vi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=Te,h=Te,u,d){super(null,o,a,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class extends de{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ps=new di,Kp=new re(.5,.5),la=new V,Ns=class{constructor(t=new on,e=new on,i=new on,n=new on,r=new on,o=new on){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ki,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],w=r[13],S=r[14],E=r[15];if(n[0].setComponents(c-o,f-h,g-p,E-y).normalize(),n[1].setComponents(c+o,f+h,g+p,E+y).normalize(),n[2].setComponents(c+a,f+u,g+x,E+w).normalize(),n[3].setComponents(c-a,f-u,g-x,E-w).normalize(),i)n[4].setComponents(l,d,m,S).normalize(),n[5].setComponents(c-l,f-d,g-m,E-S).normalize();else if(n[4].setComponents(c-l,f-d,g-m,E-S).normalize(),e===Ki)n[5].setComponents(c+l,f+d,g+m,E+S).normalize();else if(e===qr)n[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=Kp.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(la.x=n.normal.x>0?t.max.x:t.min.x,la.y=n.normal.y>0?t.max.y:t.min.y,la.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qd=new De,ka=class s{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ns),i[n].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ns),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Jr=class extends vi{constructor(t=[],e=qn,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var an=class extends vi{constructor(t,e,i=Ni,n,r,o,a=Te,l=Te,c,h=Mn,u=1){if(h!==Mn&&h!==Ln)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},jr=class extends an{constructor(t,e=Ni,i=qn,n,r,o=Te,a=Te,l,c=Mn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qr=class extends vi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xr=class s extends Je{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ei(c,3)),this.setAttribute("normal",new Ei(h,3)),this.setAttribute("uv",new Ei(u,2));function p(x,m,g,y,w,S,E,M,v,T,L){let R=S/v,U=E/T,N=S/2,P=E/2,F=M/2,W=v+1,j=T+1,H=0,it=0,Y=new V;for(let nt=0;nt<j;nt++){let St=nt*U-P;for(let At=0;At<W;At++){let se=At*R-N;Y[x]=se*y,Y[m]=St*w,Y[g]=F,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(At/v),u.push(1-nt/T),H+=1}}for(let nt=0;nt<T;nt++)for(let St=0;St<v;St++){let At=d+St+W*nt,se=d+St+W*(nt+1),tt=d+(St+1)+W*(nt+1),_t=d+(St+1)+W*nt;l.push(At,se,_t),l.push(se,tt,_t),it+=6}a.addGroup(f,it,L),f+=it,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var to=class s extends Je{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let w=0;w<c;w++){let S=w*u-r;p.push(S,-y,0),x.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,S=y+c*(g+1),E=y+1+c*(g+1),M=y+1+c*g;f.push(w,S,M),f.push(S,E,M)}this.setIndex(f),this.setAttribute("position",new Ei(p,3)),this.setAttribute("normal",new Ei(x,3)),this.setAttribute("uv",new Ei(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var eo=class s extends Je{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new V,d=new V,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],w=g/i,S=o+w*a,E=t*Math.cos(S),M=Math.sqrt(t*t-E*E),v=0;g===0&&o===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let L=T/e,R=n+L*r;u.x=-M*Math.cos(R),u.y=E,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(L+v,1-w),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let w=h[g][y+1],S=h[g][y],E=h[g+1][y],M=h[g+1][y+1];(g!==0||o>0)&&f.push(w,S,M),(g!==i-1||l<Math.PI)&&f.push(S,E,M)}this.setIndex(f),this.setAttribute("position",new Ei(p,3)),this.setAttribute("normal",new Ei(x,3)),this.setAttribute("uv",new Ei(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Gs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Xd(n))n.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Xd(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function yi(s){let t={};for(let e=0;e<s.length;e++){let i=Gs(s[e]);for(let n in i)t[n]=i[n]}return t}function Xd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Jp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function wh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var ku={clone:Gs,merge:yi},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ds{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(n.value);break;case"v2":this.uniforms[i].value=new re().fromArray(n.value);break;case"v3":this.uniforms[i].value=new V().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ee().fromArray(n.value);break;case"m3":this.uniforms[i].value=new $t().fromArray(n.value);break;case"m4":this.uniforms[i].value=new De().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ds=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends Ds{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends Ds{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ca(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var us=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends us{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qc,endingEnd:qc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-i;break;case Yc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,l=2*i-e;break;case Yc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+y*o[c+E]+w*o[l+E]+S*o[u+E];return r}},za=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Da=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ua=class extends us{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=t-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],w=u[g+1],S=t*d+p*2,E=h[S],M=h[S+1],v=em(i,e,y,E,n);r[p]=Lu(v,x,w,M,m)}return r}};function Lu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function tm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function em(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Lu(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=tm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ui=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ca(t.settings)&&(i.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ca(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ca(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&Rp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===fa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ca(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Yd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function $d(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=Sa;var fs=class extends Ui{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Gr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Na.prototype.ValueTypeName="color";var Fa=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Fa.prototype.ValueTypeName="number";var Oa=class extends us{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(r,0,o,c-a,o,c,l);return r}},io=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Ui{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Gr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Ba.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pu=new Ha,Ga=class{constructor(t){this.manager=t!==void 0?t:Pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=new V,da=new En,bn=new V,Fs=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,da,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ha,da,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,bn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},as=new V,Zd=new re,Kd=new re,Ti=class extends Fs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Zd,Kd),e.subVectors(Kd,Zd)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Va=class extends Fs{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ms=class extends Je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var hr=-90,dr=1,vr=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ti(hr,dr,t,e);n.layers=this.layers,this.add(n);let r=new Ti(hr,dr,t,e);r.layers=this.layers,this.add(r);let o=new Ti(hr,dr,t,e);o.layers=this.layers,this.add(o);let a=new Ti(hr,dr,t,e);a.layers=this.layers,this.add(a);let l=new Ti(hr,dr,t,e);l.layers=this.layers,this.add(l);let c=new Ti(hr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Wa=class extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",im=new RegExp("["+Sh+"]","g"),Mh="[^"+Sh+"]",nm="[^"+Sh.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",Mh),rm=/(WCOD+)?/.source.replace("WCOD",nm),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),lm=new RegExp("^"+sm+rm+om+am+"$"),cm=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],$c=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(im,"")}static parseTrackName(t){let e=lm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);cm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(i)||ua.includes(e.objectIndex)||ua.includes(n)||ua.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=$c;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);var kh=class kh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};kh.prototype.isMatrix2=!0;var Zc=kh;function Th(s,t,e,i){let n=hm(i);switch(e){case ph:return s*t;case gh:return s*t/n.components*n.byteLength;case Ja:return s*t/n.components*n.byteLength;case xs:return s*t*2/n.components*n.byteLength;case ja:return s*t*2/n.components*n.byteLength;case mh:return s*t*3/n.components*n.byteLength;case Oi:return s*t*4/n.components*n.byteLength;case Qa:return s*t*4/n.components*n.byteLength;case ao:case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:case nl:return Math.max(s,16)*Math.max(t,8)/4;case tl:case il:return Math.max(s,8)*Math.max(t,8)/2;case sl:case rl:case al:case ll:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ol:case uo:case cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case bl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Tl:case El:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Al:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case fo:case Cl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hm(s){switch(s){case Ai:case hh:return{byteLength:1,components:1};case br:case dh:case Fi:return{byteLength:2,components:1};case Za:case Ka:return{byteLength:2,components:4};case Ni:case $a:case ki:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tf(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function um(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(s.bindBuffer(h,l),d.length===0)s.bufferSubData(h,0,u);else{d.sort(n);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var fm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_m=`#ifdef USE_AOMAP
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,d0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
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
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,kg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:fm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:_m,batching_pars_vertex:bm,batching_vertex:wm,begin_vertex:Sm,beginnormal_vertex:Mm,bsdfs:Tm,iridescence_fragment:Em,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Lm,color_fragment:Pm,color_pars_fragment:Im,color_pars_vertex:zm,color_vertex:Dm,common:Um,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:Hm,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:$m,fog_vertex:Zm,fog_pars_vertex:Km,fog_fragment:Jm,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:i0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:d0,lights_fragment_maps:u0,lights_fragment_end:f0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:_0,map_particle_fragment:b0,map_particle_pars_fragment:w0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:M0,morphinstance_vertex:T0,morphcolor_vertex:E0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:k0,normal_fragment_maps:L0,normal_pars_fragment:P0,normal_pars_vertex:I0,normal_vertex:z0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:O0,opaque_fragment:B0,packing:H0,premultiplied_alpha_fragment:G0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:q0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:$0,shadowmap_pars_vertex:Z0,shadowmap_vertex:K0,shadowmask_pars_fragment:J0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ig,specularmap_pars_fragment:ng,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:dg,background_vert:ug,background_frag:fg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:yg,distance_vert:_g,distance_frag:bg,equirect_vert:wg,equirect_frag:Sg,linedashed_vert:Mg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:kg,meshmatcap_frag:Lg,meshnormal_vert:Pg,meshnormal_frag:Ig,meshphong_vert:zg,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:Hg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Wg,sprite_frag:qg},yo=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Jr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new xr(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:Gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Os});r.uniforms.tEquirect.value=e;let o=new He(n,r),a=e.minFilter;return e.minFilter===dn&&(e.minFilter=we),new vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new He(new xr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===qn||t.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(s,t,e){return new yo(s,{minFilter:dn,generateMipmaps:t,type:Fi,colorSpace:Vr,depthBuffer:e})}function Sr(s,t,e){return new Rn({name:s,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:ui,blending:Os,depthTest:!1,depthWrite:!1})}function Iu(s){return Sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zu(s){return Sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Du=256,Yg=512,Ih=class{constructor(t){this._cubeMapGenerator=new zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,o=Math.min(Math.max(Ll(6/r),16),Xg),a=Math.min(2*o,Du),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Dl(o,!1,!1),i.texture.minFilter=we);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$g());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===qn||t.mapping===gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ll(n),Du),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $g(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var yt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},In={basic:{uniforms:yi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:yi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:yi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:yi([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:yi([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new me(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:yi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:yi([yt.points,yt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:yi([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:yi([yt.common,yt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:yi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:yi([yt.sprite,yt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:yi([yt.common,yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:yi([yt.lights,yt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};In.physical={uniforms:yi([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Pl={r:0,b:0,g:0},Zg=new De,ef=new $t;ef.set(-1,0,0,0,1,0,0,0,1);function Kg(s,t,e,i,n,r){let o=new me(0),a=n===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let v=M.mapping;(v===qn||v===gs||v===ro||v===oo)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=t.get(M)}return M}function m(E){let M=E.background,v=f.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(E,v));let T=E.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==T){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new Ih(s)),v.renderTarget=p.fromTexture(M,T,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function g(E){let M=!1,v=x(E);v===null?w(o,a):v&&v.isColor&&(w(v,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(E,M){let v=x(M);v&&v.isCubeTexture?(c===void 0&&(c=new He(new xr(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Gs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ef),c.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,(h!==v||u!==v.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new He(new to(2,2),new Rn({name:"BackgroundMaterial",uniforms:Gs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ce.getTransfer(v.colorSpace)!==ve,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,M){E.getRGB(Pl,wh(s)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:g,addToRenderList:y,dispose:S}}function Jg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,o=!1;function a(U,N,P,F,W){let j=!1,H=u(U,F,P,N);r!==H&&(r=H,c(r.object)),j=f(U,F,P,W),j&&p(U,F,P,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,S(U,N,P,F),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,N,P,F){let W=F.wireframe===!0,j=i[N.id];j===void 0&&(j={},i[N.id]=j);let H=U.isInstancedMesh===!0?U.id:0,it=j[H];it===void 0&&(it={},j[H]=it);let Y=it[P.id];Y===void 0&&(Y={},it[P.id]=Y);let nt=Y[W];return nt===void 0&&(nt=d(l()),Y[W]=nt),nt}function d(U){let N=[],P=[],F=[];for(let W=0;W<e;W++)N[W]=0,P[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:F,object:U,attributes:{},index:null}}function f(U,N,P,F){let W=r.attributes,j=N.attributes,H=0,it=P.getAttributes();for(let Y in it)if(it[Y].location>=0){let St=W[Y],At=j[Y];if(At===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(At=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(At=U.instanceColor)),St===void 0||St.attribute!==At||At&&St.data!==At.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function p(U,N,P,F){let W={},j=N.attributes,H=0,it=P.getAttributes();for(let Y in it)if(it[Y].location>=0){let St=j[Y];St===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(St=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(St=U.instanceColor));let At={};At.attribute=St,St&&St.data&&(At.data=St.data),W[Y]=At,H++}r.attributes=W,r.attributesNum=H,r.index=F}function x(){let U=r.newAttributes;for(let N=0,P=U.length;N<P;N++)U[N]=0}function m(U){g(U,0)}function g(U,N){let P=r.newAttributes,F=r.enabledAttributes,W=r.attributeDivisors;P[U]=1,F[U]===0&&(s.enableVertexAttribArray(U),F[U]=1),W[U]!==N&&(s.vertexAttribDivisor(U,N),W[U]=N)}function y(){let U=r.newAttributes,N=r.enabledAttributes;for(let P=0,F=N.length;P<F;P++)N[P]!==U[P]&&(s.disableVertexAttribArray(P),N[P]=0)}function w(U,N,P,F,W,j,H){H===!0?s.vertexAttribIPointer(U,N,P,W,j):s.vertexAttribPointer(U,N,P,F,W,j)}function S(U,N,P,F){x();let W=F.attributes,j=P.getAttributes(),H=N.defaultAttributeValues;for(let it in j){let Y=j[it];if(Y.location>=0){let nt=W[it];if(nt===void 0&&(it==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),it==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let St=nt.normalized,At=nt.itemSize,se=t.get(nt);if(se===void 0)continue;let tt=se.buffer,_t=se.type,Ct=se.bytesPerElement,Ft=_t===s.INT||_t===s.UNSIGNED_INT||nt.gpuType===$a;if(nt.isInterleavedBufferAttribute){let bt=nt.data,Jt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,We=nt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Ht=0;Ht<Y.locationSize;Ht++)g(Y.location+Ht,bt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Ht=0;Ht<Y.locationSize;Ht++)m(Y.location+Ht);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Ht=0;Ht<Y.locationSize;Ht++)w(Y.location+Ht,At/Y.locationSize,_t,St,Jt*Ct,(We+At/Y.locationSize*Ht)*Ct,Ft)}else{if(nt.isInstancedBufferAttribute){for(let bt=0;bt<Y.locationSize;bt++)g(Y.location+bt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let bt=0;bt<Y.locationSize;bt++)m(Y.location+bt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let bt=0;bt<Y.locationSize;bt++)w(Y.location+bt,At/Y.locationSize,_t,St,At*Ct,At/Y.locationSize*bt*Ct,Ft)}}else if(H!==void 0){let St=H[it];if(St!==void 0)switch(St.length){case 2:s.vertexAttrib2fv(Y.location,St);break;case 3:s.vertexAttrib3fv(Y.location,St);break;case 4:s.vertexAttrib4fv(Y.location,St);break;default:s.vertexAttrib1fv(Y.location,St)}}}}y()}function E(){L();for(let U in i){let N=i[U];for(let P in N){let F=N[P];for(let W in F){let j=F[W];for(let H in j)h(j[H].object),delete j[H];delete F[W]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;let N=i[U.id];for(let P in N){let F=N[P];for(let W in F){let j=F[W];for(let H in j)h(j[H].object),delete j[H];delete F[W]}}delete i[U.id]}function v(U){for(let N in i){let P=i[N];for(let F in P){let W=P[F];if(W[U.id]===void 0)continue;let j=W[U.id];for(let H in j)h(j[H].object),delete j[H];delete W[U.id]}}}function T(U){for(let N in i){let P=i[N],F=U.isInstancedMesh===!0?U.id:0,W=P[F];if(W!==void 0){for(let j in W){let H=W[j];for(let it in H)h(H[it].object),delete H[it];delete W[j]}delete P[F],Object.keys(P).length===0&&delete i[N]}}}function L(){R(),o=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function jg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==Oi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===Fi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ai&&v!==ki&&!T&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:E,samples:M}}function t1(s){let t=this,e=null,i=0,n=!1,r=!1,o=new on,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,w=y*4,S=g.clippingState||null;l.value=S,S=h(p,d,w,f);for(let E=0;E!==w;++E)S[E]=e[E];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,S=f;w!==x;++w,S+=4)o.copy(u[w]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Uu=256,e1=3,i1=20,nf=256,sf=16,n1=3,s1=new V,r1=new me,Ul=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=s1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(r1));let m=new vr(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uu,Ll(t))}_fromTexture(t,e){t.mapping===qn||t.mapping===gs?this._setSize(t.image.length===0?Uu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),i=Math.log2(t)-e1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=a1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/sf);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-n1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(nf*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=l1());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function o1(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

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
	`)}function a1(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function l1(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i1}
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
	`)}function c1(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ro||f===oo)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new yo(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===ro||f===oo,x=f===qn||f===gs;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Ul(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Ul(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===ro?d.mapping=qn:f===oo&&(d.mapping=gs),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function h1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Sn("WebGLRenderer: "+i+" extension not supported."),n}}}function d1(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",a),n[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,w=m.count>=65535?Kr:Zr,S=new w(Math.ceil(y/3)*6,1),E=S.array;if(x!==null){let v=x.array;g=x.version;for(let T=0,L=0;T<y;T+=3){let R=v[T+0],U=v[T+1],N=v[T+2];E[L++]=R,E[L++]=U,E[L++]=U,E[L++]=N,E[L++]=N,E[L++]=R}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let L=v+0,R=v+1,U=v+2;E[T++]=L,E[T++]=R,E[T++]=R,E[T++]=U,E[T++]=U,E[T++]=L}}S.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function u1(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*o,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function f1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function p1(s,t,e){let i=new WeakMap,n=new ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let L=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),x===!0&&(w=3);let S=a.attributes.position.count*w,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let M=new Float32Array(S*E*4*u),v=new zs(M,S,E,u);v.type=ki,v.needsUpdate=!0;let T=w*4;for(let R=0;R<u;R++){let U=m[R],N=g[R],P=y[R],F=S*E*4*R;for(let W=0;W<U.count;W++){let j=W*T;f===!0&&(n.fromBufferAttribute(U,W),M[F+j+0]=n.x,M[F+j+1]=n.y,M[F+j+2]=n.z,M[F+j+3]=0),p===!0&&(n.fromBufferAttribute(N,W),M[F+j+4]=n.x,M[F+j+5]=n.y,M[F+j+6]=n.z,M[F+j+7]=0),x===!0&&(n.fromBufferAttribute(P,W),M[F+j+8]=n.x,M[F+j+9]=n.y,M[F+j+10]=n.z,M[F+j+11]=P.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new re(S,E)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function m1(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var g1={[eh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function x1(s,t,e,i,n,r){let o=new ri(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Je;h.setAttribute("position",new Ei([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ei([0,2,0,0,2,0],2));let u=new ds({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new He(h,u),f=new Va(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,w=[],S=!1,E=performance.now();this.setSize=function(M,v){o.setSize(M,v),a!==null&&a.setSize(M,v),l!==null&&l.setSize(M,v);for(let T=0;T<w.length;T++){let L=w[T];L.setSize&&L.setSize(M,v)}},this.setEffects=function(M){w=M,S=w.length>0&&w[0].isRenderPass===!0;let v=o.width,T=o.height;w.length>0&&a===null&&(a=new ri(v,T,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),l=new ri(v,T,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));let L=n===!0&&w.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new an(v,T),r===!0&&(c.format=Ln,c.type=Hs)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(v,T),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,v){if(m||M.toneMapping===kn&&w.length===0)return!1;if(y=v,v!==null){let T=v.width,L=v.height;(o.width!==T||o.height!==L)&&this.setSize(T,L)}return S===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=kn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=g,m=!0;let v=performance.now(),T=(v-E)/1e3;E=v;let L=o,R=a;for(let U=0;U<w.length;U++){let N=w[U];N.enabled!==!1&&(N.render(M,R,L,T),N.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},ce.getTransfer(p)===ve&&(u.defines.SRGB_TRANSFER="");let U=g1[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(y),M.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var rf=new vi,of=new an(1,1),af=new jr(1),lf=new zs,cf=new Aa,hf=new Jr,Nu=[],Fu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),Hu=new Float32Array(4);function Mr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Nu[n];if(r===void 0&&(r=new Float32Array(n),Nu[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function je(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Qe(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Fl(s,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function v1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function y1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2fv(this.addr,t),Qe(e,t)}}function _1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;s.uniform3fv(this.addr,t),Qe(e,t)}}function b1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4fv(this.addr,t),Qe(e,t)}}function w1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Hu.set(i),s.uniformMatrix2fv(this.addr,!1,Hu),Qe(e,i)}}function S1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Bu.set(i),s.uniformMatrix3fv(this.addr,!1,Bu),Qe(e,i)}}function M1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Ou.set(i),s.uniformMatrix4fv(this.addr,!1,Ou),Qe(e,i)}}function T1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function E1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2iv(this.addr,t),Qe(e,t)}}function A1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3iv(this.addr,t),Qe(e,t)}}function R1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4iv(this.addr,t),Qe(e,t)}}function C1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function k1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;s.uniform2uiv(this.addr,t),Qe(e,t)}}function L1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;s.uniform3uiv(this.addr,t),Qe(e,t)}}function P1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;s.uniform4uiv(this.addr,t),Qe(e,t)}}function Ol(s){return s.version===0&&(s.compareFunction=yh,s.needsUpdate=!0),s}function I1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ol(of):r=rf,e.setTexture2D(t||r,n)}function z1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||cf,n)}function D1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ol(af):r=hf,e.setTextureCube(t||r,n)}function U1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||lf,n)}function N1(s){switch(s){case 5126:return v1;case 35664:return y1;case 35665:return _1;case 35666:return b1;case 35674:return w1;case 35675:return S1;case 35676:return M1;case 5124:case 35670:return T1;case 35667:case 35671:return E1;case 35668:case 35672:return A1;case 35669:case 35673:return R1;case 5125:return C1;case 36294:return k1;case 36295:return L1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return U1}}function F1(s,t){s.uniform1fv(this.addr,t)}function O1(s,t){let e=Mr(t,this.size,2);s.uniform2fv(this.addr,e)}function B1(s,t){let e=Mr(t,this.size,3);s.uniform3fv(this.addr,e)}function H1(s,t){let e=Mr(t,this.size,4);s.uniform4fv(this.addr,e)}function G1(s,t){let e=Mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function V1(s,t){let e=Mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function W1(s,t){let e=Mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function q1(s,t){s.uniform1iv(this.addr,t)}function X1(s,t){s.uniform2iv(this.addr,t)}function Y1(s,t){s.uniform3iv(this.addr,t)}function $1(s,t){s.uniform4iv(this.addr,t)}function Z1(s,t){s.uniform1uiv(this.addr,t)}function K1(s,t){s.uniform2uiv(this.addr,t)}function J1(s,t){s.uniform3uiv(this.addr,t)}function j1(s,t){s.uniform4uiv(this.addr,t)}function Q1(s,t,e){let i=this.cache,n=t.length,r=Fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ol(of):o=rf;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function tx(s,t,e){let i=this.cache,n=t.length,r=Fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||cf,r[o])}function ex(s,t,e){let i=this.cache,n=t.length,r=Fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ol(af):o=hf;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function ix(s,t,e){let i=this.cache,n=t.length,r=Fl(e,n);je(i,r)||(s.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||lf,r[o])}function nx(s){switch(s){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return W1;case 5124:case 35670:return q1;case 35667:case 35671:return X1;case 35668:case 35672:return Y1;case 35669:case 35673:return $1;case 5125:return Z1;case 36294:return K1;case 36295:return J1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return ix}}var zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=N1(e.type)}},Dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Lh=/(\w+)(\])?(\[|\.)?/g;function Gu(s,t){s.seq.push(t),s.map[t.id]=t}function sx(s,t,e){let i=s.name,n=i.length;for(Lh.lastIndex=0;;){let r=Lh.exec(i),o=Lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Gu(e,c===void 0?new zh(a,s,t):new Dh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Uh(a),Gu(e,u)),e=u}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);sx(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Vu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var rx=37297,ox=0;function ax(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Wu=new $t;function lx(s){ce._getMatrix(Wu,ce.workingColorSpace,s);let t=`mat3( ${Wu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Wr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function qu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ax(s.getShaderSource(t),a)}else return r}function cx(s,t){let e=lx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hx={[eh]:"Linear",[ih]:"Reinhard",[nh]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function dx(s,t){let e=hx[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new V;function ux(){ce.getLuminanceCoefficients(Il);let s=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function px(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function vo(s){return s!==""}function Xu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(s){return s.replace(gx,xx)}function xx(s,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nh(e)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(s){return s.replace(vx,yx)}function yx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Zu(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _x={[no]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function bx(s){return _x[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wx={[gs]:"ENVMAP_MODE_REFRACTION"};function Sx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":wx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[th]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};function Tx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[s.combine]||"ENVMAP_BLENDING_NONE"}function Ex(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sx(e),u=Tx(e),d=fx(e),f=px(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(vo).join(`
`),m.length>0&&(m+=`
`)):(x=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),m=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?te.tonemapping_pars_fragment:"",e.toneMapping!==kn?dx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,cx("linearToOutputTexel",e.outputColorSpace),ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vo).join(`
`)),o=Nh(o),o=Xu(o,e),o=Yu(o,e),a=Nh(a),a=Xu(a,e),a=Yu(a,e),o=$u(o),a=$u(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,w=g+m+a,S=Vu(n,n.VERTEX_SHADER,y),E=Vu(n,n.FRAGMENT_SHADER,w);n.attachShader(p,S),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(R){if(s.debug.checkShaderErrors){let U=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(S)||"",P=n.getShaderInfoLog(E)||"",F=U.trim(),W=N.trim(),j=P.trim(),H=!0,it=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,S,E);else{let Y=qu(n,S,"vertex"),nt=qu(n,E,"fragment");Wt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+Y+`
`+nt)}else F!==""?Yt("WebGLProgram: Program Info Log:",F):(W===""||j==="")&&(it=!1);it&&(R.diagnostics={runnable:H,programLog:F,vertexShader:{log:W,prefix:x},fragmentShader:{log:j,prefix:m}})}n.deleteShader(S),n.deleteShader(E),v=new wr(n,p),T=mx(n,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(p,rx)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var Ax=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Oh(t),e.set(t,i)),i}},Oh=class{constructor(t){this.id=Ax++,this.code=t,this.usedTimes=0}};function Rx(s){return s===xs||s===uo||s===fo}function Cx(s,t,e,i,n,r){let o=new Yr,a=new Fh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,T,L,R,U,N){let P=R.fog,F=U.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=t.get(v.envMap||W,j),it=d[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&Yt("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,St=nt!==void 0?nt.length:0,At=0;F.morphAttributes.position!==void 0&&(At=1),F.morphAttributes.normal!==void 0&&(At=2),F.morphAttributes.color!==void 0&&(At=3);let se,tt,_t,Ct;if(it){let vt=In[it];se=vt.vertexShader,tt=vt.fragmentShader}else{se=v.vertexShader,tt=v.fragmentShader;let vt=a.getVertexShaderStage(v),Qt=a.getFragmentShaderStage(v);a.update(v,vt,Qt),_t=vt.id,Ct=Qt.id}let Ft=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),Jt=U.isInstancedMesh===!0,We=U.isBatchedMesh===!0,Ht=!!v.map,_e=!!v.matcap,Le=!!H,ae=Le&&H.isPMREMTexture===!0,ci=!!v.aoMap,Oe=!!v.lightMap,qi=!!v.bumpMap&&v.wireframe===!1,Pe=!!v.normalMap,ji=!!v.displacementMap,hi=!!v.emissiveMap,Pi=!!v.metalnessMap,Xi=!!v.roughnessMap,Yi=v.anisotropy>0,z=v.clearcoat>0,$i=v.diffuseRoughness>0,Ie=v.dispersion>0,ze=v.retroreflectivity>0,ht=v.iridescence>0,Ze=v.sheen>0,Gt=v.transmission>0,Zt=Yi&&!!v.anisotropyMap,A=z&&!!v.clearcoatMap,_=z&&!!v.clearcoatNormalMap,O=z&&!!v.clearcoatRoughnessMap,st=$i&&!!v.diffuseRoughnessMap,et=ht&&!!v.iridescenceMap,lt=ht&&!!v.iridescenceThicknessMap,dt=Ze&&!!v.sheenColorMap,Z=Ze&&!!v.sheenRoughnessMap,K=!!v.specularMap,ct=!!v.specularColorMap,Rt=!!v.specularIntensityMap,k=Gt&&!!v.transmissionMap,$=Gt&&!!v.thicknessMap,rt=!!v.gradientMap,at=!!v.alphaMap,pt=v.alphaTest>0,xt=!!v.alphaHash,Vt=!!v.extensions,ot=kn;v.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(ot=s.toneMapping);let jt=ae?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,It={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:tt,defines:v.defines,customVertexShaderID:_t,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:We,batchingColor:We&&U._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&U.instanceColor!==null,instancingMorph:Jt&&U.morphTexture!==null,outputColorSpace:Ft===null?s.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ht,matcap:_e,envMap:Le,envMapMode:Le&&H.mapping,envMapPMREM:ae,envMapMaxLod:ae?jt.length-1:null,envMapSize:ae?jt[0].width:null,aoMap:ci,lightMap:Oe,bumpMap:qi,normalMap:Pe,displacementMap:ji,emissiveMap:hi,normalMapObjectSpace:Pe&&v.normalMapType===vu,normalMapTangentSpace:Pe&&v.normalMapType===xh,packedNormalMap:Pe&&v.normalMapType===xh&&Rx(v.normalMap.format),metalnessMap:Pi,roughnessMap:Xi,anisotropy:Yi,anisotropyMap:Zt,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:$i,diffuseRoughnessMap:st,dispersion:Ie,retroreflection:ze,iridescence:ht,iridescenceMap:et,iridescenceThicknessMap:lt,sheen:Ze,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ct,specularIntensityMap:Rt,transmission:Gt,transmissionMap:k,thicknessMap:$,gradientMap:rt,opaque:v.transparent===!1&&v.blending===_r&&v.alphaToCoverage===!1,alphaMap:at,alphaTest:pt,alphaHash:xt,combine:v.combine,mapUv:Ht&&f(v.map.channel),aoMapUv:ci&&f(v.aoMap.channel),lightMapUv:Oe&&f(v.lightMap.channel),bumpMapUv:qi&&f(v.bumpMap.channel),normalMapUv:Pe&&f(v.normalMap.channel),displacementMapUv:ji&&f(v.displacementMap.channel),emissiveMapUv:hi&&f(v.emissiveMap.channel),metalnessMapUv:Pi&&f(v.metalnessMap.channel),roughnessMapUv:Xi&&f(v.roughnessMap.channel),anisotropyMapUv:Zt&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:K&&f(v.specularMap.channel),specularColorMapUv:ct&&f(v.specularColorMap.channel),specularIntensityMapUv:Rt&&f(v.specularIntensityMap.channel),transmissionMapUv:k&&f(v.transmissionMap.channel),thicknessMapUv:$&&f(v.thicknessMap.channel),alphaMapUv:at&&f(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Pe||Yi),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Ht||at),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&Pe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:bt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:At,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Ht&&v.map.isVideoTexture===!0&&ce.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:hi&&v.emissiveMap.isVideoTexture===!0&&ce.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===oi,flipSided:v.side===ui,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||We)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let T=d[v.type],L;if(T){let R=In[T];L=ku.clone(R.uniforms)}else L=v.uniforms;return L}function w(v,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new Ex(s,T,v,n),c.push(L),h.set(T,L)),L}function S(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:M}}function kx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Lx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ku(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ju(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let y=s[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),t++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(d,f,p,x,m,g);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):e.push(w)}function c(d,f,p,x,m,g){let y=a(d,f,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Lx),i.length>1&&i.sort(f||Ku),n.length>1&&n.sort(f||Ku)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Px(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Ju,s.set(i,[o])):n>=r.length?(o=new Ju,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ix(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new me};break;case"SpotLight":e={position:new V,direction:new V,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function zx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Dx=0;function Ux(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Nx(s){let t=new Ix,e=zx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new V,r=new De,o=new De;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,y=0,w=0,S=0,E=0,M=0,v=0,T=0,L=0;c.sort(Ux);for(let U=0,N=c.length;U<N;U++){let P=c[U],F=P.color,W=P.intensity,j=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===xs?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*W,u+=F.g*W,d+=F.b*W;else if(P.isSunLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,nt=e.get(P);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=H;let St=Y.getViewportCount();for(let At=0;At<St;At++)i.sunShadowMatrix[x+At]=Y.getMatrix(At),i.sunShadowCascade[x+At]=Y._cascadeData[At];x+=St,p++}i.sun[f]=it,f++}else if(P.isDirectionalLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,nt=e.get(P);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,E++}i.directional[m]=it,m++}else if(P.isSpotLight){let it=t.get(P);it.position.setFromMatrixPosition(P.matrixWorld),it.color.copy(F).multiplyScalar(W),it.distance=j,it.coneCos=Math.cos(P.angle),it.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),it.decay=P.decay,i.spot[y]=it;let Y=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,Y.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[y]=Y.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,i.spotShadow[y]=nt,i.spotShadowMap[y]=H,v++}y++}else if(P.isRectAreaLight){let it=t.get(P);it.color.copy(F).multiplyScalar(W),it.halfWidth.set(P.width*.5,0,0),it.halfHeight.set(0,P.height*.5,0),i.rectArea[w]=it,w++}else if(P.isPointLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),it.distance=P.distance,it.decay=P.decay,P.castShadow){let Y=P.shadow,nt=e.get(P);nt.shadowIntensity=Y.intensity,nt.shadowBias=Y.bias,nt.shadowNormalBias=Y.normalBias,nt.shadowRadius=Y.radius,nt.shadowMapSize=Y.mapSize,nt.shadowCameraNear=Y.camera.near,nt.shadowCameraFar=Y.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=it,g++}else if(P.isHemisphereLight){let it=t.get(P);it.skyColor.copy(P.color).multiplyScalar(W),it.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[S]=it,S++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=T,i.version=Dx++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),d++}else if(S.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function ju(s){let t=new Nx(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Fx(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new ju(s),t.set(n,[a])):r>=o.length?(a=new ju(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hx=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Gx=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Qu=new De,xo=new V,Ph=new V;function Vx(s,t,e){let i=new Ns,n=new re,r=new re,o=new ee,a=new La,l=new Pa,c={},h=e.maxTextureSize,u={[ln]:ui,[ui]:ln,[oi]:oi},d=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Je;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let g=this.type;this.render=function(M,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Qd&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Os),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=M.length;F<W;F++){let j=M[F],H=j.shadow;if(H===void 0){Yt("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;n.copy(H.mapSize);let it=H.getFrameExtents();n.multiply(it),r.copy(H.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/it.x),n.x=r.x*it.x,H.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/it.y),n.y=r.y*it.y,H.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===yr){if(j.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ri(n.x,n.y,{format:xs,type:Fi,minFilter:we,magFilter:we,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new an(n.x,n.y,ki),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Mn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te}else j.isPointLight?(H.map=new yo(n.x),H.map.depthTexture=new jr(n.x,Ni)):(H.map=new ri(n.x,n.y),H.map.depthTexture=new an(n.x,n.y,Ni)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Mn,this.type===no?(H.map.depthTexture.compareFunction=Y?vh:po,H.map.depthTexture.minFilter=we,H.map.depthTexture.magFilter=we):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Te,H.map.depthTexture.magFilter=Te);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==n.x||H.map.height!==n.y)&&H.map.setSize(n.x,n.y);let nt=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,T);let St=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:T.layers;for(let At=0;At<nt;At++){let se=H.getCamera(At);if(j.isPointLight){let tt=H.camera,_t=H.matrix,Ct=j.distance||tt.far;Ct!==tt.far&&(tt.far=Ct,tt.updateProjectionMatrix()),xo.setFromMatrixPosition(j.matrixWorld),tt.position.copy(xo),Ph.copy(tt.position),Ph.add(Hx[At]),tt.up.copy(Gx[At]),tt.lookAt(Ph),tt.updateMatrixWorld(),_t.makeTranslation(-xo.x,-xo.y,-xo.z),Qu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Qu,tt.coordinateSystem,tt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,At),s.clear();else{At===0&&(s.setRenderTarget(H.map),s.clear());let tt=H.getViewport(At);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),N.viewport(o)}i=H.getFrustum(At),S(v,T,se,j,St,this.type)}H.isPointLightShadow!==!0&&this.type===yr&&y(H,T),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(L,R,U)};function y(M,v){let T=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new ri(n.x,n.y,{format:xs,type:Fi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(v,null,T,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(v,null,T,f,x,null)}function w(M,v,T,L){let R=null,U=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,P=v.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let W=F[P];W===void 0&&(W=R.clone(),F[P]=W,v.addEventListener("dispose",E)),R=W}if(R.visible=v.visible,R.wireframe=v.wireframe,L===yr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=T}return R}function S(M,v,T,L,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===yr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let F=t.update(M),W=M.material;if(Array.isArray(W)){let j=F.groups;for(let H=0,it=j.length;H<it;H++){let Y=j[H],nt=W[Y.materialIndex];if(nt&&nt.visible){let St=w(M,nt,L,U);M.onBeforeShadow(s,M,v,T,F,St,Y),s.renderBufferDirect(T,null,F,St,M,Y),M.onAfterShadow(s,M,v,T,F,St,Y)}}}else if(W.visible){let j=w(M,W,L,U);M.onBeforeShadow(s,M,v,T,F,j,null),s.renderBufferDirect(T,null,F,j,M,null),M.onAfterShadow(s,M,v,T,F,j,null)}}let P=M.children;for(let F=0,W=P.length;F<W;F++)S(P[F],v,T,L,R,U)}function E(M){M.target.removeEventListener("dispose",E);for(let T in c){let L=c[T],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Wx(s,t){function e(){let k=!1,$=new ee,rt=null,at=new ee(0,0,0,0);return{setMask:function(pt){rt!==pt&&!k&&(s.colorMask(pt,pt,pt,pt),rt=pt)},setLocked:function(pt){k=pt},setClear:function(pt,xt,Vt,ot,jt){jt===!0&&(pt*=ot,xt*=ot,Vt*=ot),$.set(pt,xt,Vt,ot),at.equals($)===!1&&(s.clearColor(pt,xt,Vt,ot),at.copy($))},reset:function(){k=!1,rt=null,at.set(-1,0,0,0)}}}function i(){let k=!1,$=!1,rt=null,at=null,pt=null;return{setReversed:function(xt){if($!==xt){let Vt=t.get("EXT_clip_control");xt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),$=xt;let ot=pt;pt=null,this.setClear(ot)}},getReversed:function(){return $},setTest:function(xt){xt?bt(s.DEPTH_TEST):Jt(s.DEPTH_TEST)},setMask:function(xt){rt!==xt&&!k&&(s.depthMask(xt),rt=xt)},setFunc:function(xt){if($&&(xt=Ru[xt]),at!==xt){switch(xt){case ma:s.depthFunc(s.NEVER);break;case ga:s.depthFunc(s.ALWAYS);break;case xa:s.depthFunc(s.LESS);break;case ls:s.depthFunc(s.LEQUAL);break;case va:s.depthFunc(s.EQUAL);break;case ya:s.depthFunc(s.GEQUAL);break;case _a:s.depthFunc(s.GREATER);break;case ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=xt}},setLocked:function(xt){k=xt},setClear:function(xt){pt!==xt&&(pt=xt,$&&(xt=1-xt),s.clearDepth(xt))},reset:function(){k=!1,rt=null,at=null,pt=null,$=!1}}}function n(){let k=!1,$=null,rt=null,at=null,pt=null,xt=null,Vt=null,ot=null,jt=null;return{setTest:function(It){k||(It?bt(s.STENCIL_TEST):Jt(s.STENCIL_TEST))},setMask:function(It){$!==It&&!k&&(s.stencilMask(It),$=It)},setFunc:function(It,vt,Qt){(rt!==It||at!==vt||pt!==Qt)&&(s.stencilFunc(It,vt,Qt),rt=It,at=vt,pt=Qt)},setOp:function(It,vt,Qt){(xt!==It||Vt!==vt||ot!==Qt)&&(s.stencilOp(It,vt,Qt),xt=It,Vt=vt,ot=Qt)},setLocked:function(It){k=It},setClear:function(It){jt!==It&&(s.clearStencil(It),jt=It)},reset:function(){k=!1,$=null,rt=null,at=null,pt=null,xt=null,Vt=null,ot=null,jt=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,S=null,E=null,M=null,v=null,T=new me(0,0,0),L=0,R=!1,U=null,N=null,P=null,F=null,W=null,j=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=it>=2);let nt=null,St={},At=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),tt=new ee().fromArray(At),_t=new ee().fromArray(se);function Ct(k,$,rt,at){let pt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(k,xt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<rt;Vt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D($,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,pt):s.texImage2D($+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pt);return xt}let Ft={};Ft[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Ft[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ft[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(s.DEPTH_TEST),o.setFunc(ls),Pe(!1),ji(Kc),bt(s.CULL_FACE),Oe(Os);function bt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Jt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function We(k,$){return k===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===$&&d[s.READ_FRAMEBUFFER]===$?!1:(s.bindFramebuffer(s.FRAMEBUFFER,$),d[s.DRAW_FRAMEBUFFER]=$,d[s.READ_FRAMEBUFFER]=$,!0):d[k]===$?!1:(s.bindFramebuffer(k,$),d[k]=$,!0)}function Ht(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),d[k]||null}function _e(k,$){let rt=p,at=!1;if(k){rt=f.get($),rt===void 0&&(rt=[],f.set($,rt));let pt=k.textures;if(rt.length!==pt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Vt=pt.length;xt<Vt;xt++)rt[xt]=s.COLOR_ATTACHMENT0+xt;rt.length=pt.length,at=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,at=!0);at&&s.drawBuffers(rt)}function Le(k){return x!==k?(s.useProgram(k),x=k,!0):!1}let ae={[cn]:s.FUNC_ADD,[tu]:s.FUNC_SUBTRACT,[eu]:s.FUNC_REVERSE_SUBTRACT};ae[iu]=s.MIN,ae[Xa]=s.MAX;let ci={[Bs]:s.ZERO,[hn]:s.ONE,[nu]:s.SRC_COLOR,[so]:s.SRC_ALPHA,[cu]:s.SRC_ALPHA_SATURATE,[au]:s.DST_COLOR,[ru]:s.DST_ALPHA,[su]:s.ONE_MINUS_SRC_COLOR,[Cn]:s.ONE_MINUS_SRC_ALPHA,[lu]:s.ONE_MINUS_DST_COLOR,[ou]:s.ONE_MINUS_DST_ALPHA,[hu]:s.CONSTANT_COLOR,[du]:s.ONE_MINUS_CONSTANT_COLOR,[uu]:s.CONSTANT_ALPHA,[fu]:s.ONE_MINUS_CONSTANT_ALPHA};function Oe(k,$,rt,at,pt,xt,Vt,ot,jt,It){if(k===Os){m===!0&&(Jt(s.BLEND),m=!1);return}if(m===!1&&(bt(s.BLEND),m=!0),k!==Wn){if(k!==g||It!==R){if((y!==cn||E!==cn)&&(s.blendEquation(s.FUNC_ADD),y=cn,E=cn),It)switch(k){case _r:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jc:s.blendFunc(s.ONE,s.ONE);break;case jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Wt("WebGLState: Invalid blending: ",k);break}else switch(k){case _r:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Jc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case jc:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",k);break}w=null,S=null,M=null,v=null,T.set(0,0,0),L=0,g=k,R=It}return}pt=pt||$,xt=xt||rt,Vt=Vt||at,($!==y||pt!==E)&&(s.blendEquationSeparate(ae[$],ae[pt]),y=$,E=pt),(rt!==w||at!==S||xt!==M||Vt!==v)&&(s.blendFuncSeparate(ci[rt],ci[at],ci[xt],ci[Vt]),w=rt,S=at,M=xt,v=Vt),(ot.equals(T)===!1||jt!==L)&&(s.blendColor(ot.r,ot.g,ot.b,jt),T.copy(ot),L=jt),g=k,R=!1}function qi(k,$){k.side===oi?Jt(s.CULL_FACE):bt(s.CULL_FACE);let rt=k.side===ui;$&&(rt=!rt),Pe(rt),k.blending===_r&&k.transparent===!1?Oe(Os):Oe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let at=k.stencilWrite;a.setTest(at),at&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Pi(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):Jt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(k){U!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),U=k)}function ji(k){k!==Jd?(bt(s.CULL_FACE),k!==N&&(k===Kc?s.cullFace(s.BACK):k===jd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Jt(s.CULL_FACE),N=k}function hi(k){k!==P&&(H&&s.lineWidth(k),P=k)}function Pi(k,$,rt){k?(bt(s.POLYGON_OFFSET_FILL),(F!==$||W!==rt)&&(F=$,W=rt,o.getReversed()&&($=-$,rt=-rt),s.polygonOffset($,rt))):Jt(s.POLYGON_OFFSET_FILL)}function Xi(k){k?bt(s.SCISSOR_TEST):Jt(s.SCISSOR_TEST)}function Yi(k){k===void 0&&(k=s.TEXTURE0+j-1),nt!==k&&(s.activeTexture(k),nt=k)}function z(k,$,rt){rt===void 0&&(nt===null?rt=s.TEXTURE0+j-1:rt=nt);let at=St[rt];at===void 0&&(at={type:void 0,texture:void 0},St[rt]=at),(at.type!==k||at.texture!==$)&&(nt!==rt&&(s.activeTexture(rt),nt=rt),s.bindTexture(k,$||Ft[k]),at.type=k,at.texture=$)}function $i(){let k=St[nt];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ie(){try{s.compressedTexImage2D(...arguments)}catch(k){Wt("WebGLState:",k)}}function ze(){try{s.compressedTexImage3D(...arguments)}catch(k){Wt("WebGLState:",k)}}function ht(){try{s.texSubImage2D(...arguments)}catch(k){Wt("WebGLState:",k)}}function Ze(){try{s.texSubImage3D(...arguments)}catch(k){Wt("WebGLState:",k)}}function Gt(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Wt("WebGLState:",k)}}function Zt(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Wt("WebGLState:",k)}}function A(){try{s.texStorage2D(...arguments)}catch(k){Wt("WebGLState:",k)}}function _(){try{s.texStorage3D(...arguments)}catch(k){Wt("WebGLState:",k)}}function O(){try{s.texImage2D(...arguments)}catch(k){Wt("WebGLState:",k)}}function st(){try{s.texImage3D(...arguments)}catch(k){Wt("WebGLState:",k)}}function et(k){return u[k]!==void 0?u[k]:s.getParameter(k)}function lt(k,$){u[k]!==$&&(s.pixelStorei(k,$),u[k]=$)}function dt(k){tt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),tt.copy(k))}function Z(k){_t.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),_t.copy(k))}function K(k,$){let rt=c.get($);rt===void 0&&(rt=new WeakMap,c.set($,rt));let at=rt.get(k);at===void 0&&(at=s.getUniformBlockIndex($,k.name),s.uniformBlockBinding($,at,at),rt.set(k,at))}function ct(k,$,rt){let pt=c.get($).get(k);l[pt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,pt,rt),l[pt]=rt)}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,St={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,w=null,S=null,E=null,M=null,v=null,T=new me(0,0,0),L=0,R=!1,U=null,N=null,P=null,F=null,W=null,tt.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:Jt,bindFramebuffer:We,getBoundFramebuffer:Ht,drawBuffers:_e,useProgram:Le,setBlending:Oe,setMaterial:qi,setFlipSided:Pe,setCullFace:ji,setLineWidth:hi,setPolygonOffset:Pi,setScissorTest:Xi,activeTexture:Yi,bindTexture:z,unbindTexture:$i,compressedTexImage2D:Ie,compressedTexImage3D:ze,texImage2D:O,texImage3D:st,pixelStorei:lt,getParameter:et,updateUBOMapping:K,uniformBlockBinding:ct,texStorage2D:A,texStorage3D:_,texSubImage2D:ht,texSubImage3D:Ze,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Zt,scissor:dt,viewport:Z,reset:Rt}}function qx(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return m?new OffscreenCanvas(A,_):Xr("canvas")}function y(A,_,O){let st=1,et=Zt(A);if((et.width>O||et.height>O)&&(st=O/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let lt=Math.floor(st*et.width),dt=Math.floor(st*et.height);d===void 0&&(d=g(lt,dt));let Z=_?g(lt,dt):d;return Z.width=lt,Z.height=dt,Z.getContext("2d").drawImage(A,0,0,lt,dt),Yt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+lt+"x"+dt+")."),Z}else return"data"in A&&Yt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function w(A){return A.type===ki&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function S(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,_,O,st,et,lt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===s.RED&&(O===s.FLOAT&&(Z=s.R32F),O===s.HALF_FLOAT&&(Z=s.R16F),O===s.UNSIGNED_BYTE&&(Z=s.R8),O===s.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),O===s.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),_===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.R8UI),O===s.UNSIGNED_SHORT&&(Z=s.R16UI),O===s.UNSIGNED_INT&&(Z=s.R32UI),O===s.BYTE&&(Z=s.R8I),O===s.SHORT&&(Z=s.R16I),O===s.INT&&(Z=s.R32I)),_===s.RG&&(O===s.FLOAT&&(Z=s.RG32F),O===s.HALF_FLOAT&&(Z=s.RG16F),O===s.UNSIGNED_BYTE&&(Z=s.RG8),O===s.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),O===s.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),_===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RG8UI),O===s.UNSIGNED_SHORT&&(Z=s.RG16UI),O===s.UNSIGNED_INT&&(Z=s.RG32UI),O===s.BYTE&&(Z=s.RG8I),O===s.SHORT&&(Z=s.RG16I),O===s.INT&&(Z=s.RG32I)),_===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),O===s.UNSIGNED_INT&&(Z=s.RGB32UI),O===s.BYTE&&(Z=s.RGB8I),O===s.SHORT&&(Z=s.RGB16I),O===s.INT&&(Z=s.RGB32I)),_===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),O===s.UNSIGNED_INT&&(Z=s.RGBA32UI),O===s.BYTE&&(Z=s.RGBA8I),O===s.SHORT&&(Z=s.RGBA16I),O===s.INT&&(Z=s.RGBA32I)),_===s.RGB&&(O===s.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),O===s.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),_===s.RGBA){let K=lt?Wr:ce.getTransfer(et);O===s.FLOAT&&(Z=s.RGBA32F),O===s.HALF_FLOAT&&(Z=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Z=K===ve?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),O===s.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(A,_){let O;return A?_===null||_===Ni||_===Hs?O=s.DEPTH24_STENCIL8:_===ki?O=s.DEPTH32F_STENCIL8:_===br&&(O=s.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ni||_===Hs?O=s.DEPTH_COMPONENT24:_===ki?O=s.DEPTH_COMPONENT32F:_===br&&(O=s.DEPTH_COMPONENT16),O}function T(A,_){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==Te&&A.minFilter!==we?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function L(A){let _=new WeakRef(A);i.get(A).__ref=_,p.add(_),x.register(A,_,_)}function R(A){let _=i.get(A).__ref;_!==void 0&&(p.delete(_),x.unregister(_))}function U(A){P(A.target)}function N(A){F(A.target)}function P(A){A.removeEventListener("dispose",U),R(A),j(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function F(A){A.removeEventListener("dispose",N),R(A),it(A)}function W(){for(let A of p){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?F(_):P(_))}p.clear(),u.clear()}function j(A){let _=i.get(A);if(_.__webglInit===void 0)return;let O=A.source,st=f.get(O);if(st){let et=st[_.__cacheKey];et.usedTimes--,et.usedTimes===0&&H(A),Object.keys(st).length===0&&f.delete(O)}i.remove(A)}function H(A){let _=i.get(A);s.deleteTexture(_.__webglTexture);let O=A.source,st=f.get(O);delete st[_.__cacheKey],o.memory.textures--}function it(A){let _=i.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&P(O),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(_.__webglFramebuffer[et]))for(let lt=0;lt<_.__webglFramebuffer[et].length;lt++)s.deleteFramebuffer(_.__webglFramebuffer[et][lt]);else s.deleteFramebuffer(_.__webglFramebuffer[et]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[et])}else{if(Array.isArray(_.__webglFramebuffer))for(let et=0;et<_.__webglFramebuffer.length;et++)s.deleteFramebuffer(_.__webglFramebuffer[et]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let et=0;et<_.__webglColorRenderbuffer.length;et++)_.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[et]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let st=A.textures;for(let et=0,lt=st.length;et<lt;et++){let dt=i.get(st[et]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(st[et])}i.remove(A)}let Y=0;function nt(){Y=0}function St(){return Y}function At(A){Y=A}function se(){let A=Y;return A>=n.maxTextures&&Yt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,A}function tt(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function _t(A,_){let O=i.get(A);if(A.isVideoTexture&&Ze(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let st=A.image;if(st===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(O,A,_);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+_)}function Ct(A,_){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Oe(O,A,_);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+_)}function Ft(A,_){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Oe(O,A,_);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+_)}function bt(A,_){let O=i.get(A);if(A.version>0&&O.__version!==A.version){qi(O,A,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+_)}let Jt={[fr]:s.REPEAT,[wn]:s.CLAMP_TO_EDGE,[wa]:s.MIRRORED_REPEAT},We={[Te]:s.NEAREST,[Ya]:s.NEAREST_MIPMAP_NEAREST,[ch]:s.NEAREST_MIPMAP_LINEAR,[we]:s.LINEAR,[gu]:s.LINEAR_MIPMAP_NEAREST,[dn]:s.LINEAR_MIPMAP_LINEAR},Ht={[_u]:s.NEVER,[yh]:s.ALWAYS,[bu]:s.LESS,[po]:s.LEQUAL,[wu]:s.EQUAL,[vh]:s.GEQUAL,[Su]:s.GREATER,[Mu]:s.NOTEQUAL};function _e(A,_){let O=_.magFilter,st=_.minFilter;if(_.type===ki&&_.format!==Mn&&_.format!==Ln&&t.has("OES_texture_float_linear")===!1&&((O!==Te||st!==Te&&st!==Ya)&&Sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Te,st=st!==Te&&st!==we&&_.mipmaps.length>0?Ya:Te),s.texParameteri(A,s.TEXTURE_WRAP_S,Jt[_.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Jt[_.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Jt[_.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,We[O]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,We[st]),_.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ht[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Te||_.minFilter!==ch&&_.minFilter!==dn||_.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Le(A,_){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",U),L(_));let st=_.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let lt=tt(_);if(lt!==A.__cacheKey){et[lt]===void 0&&(et[lt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),et[lt].usedTimes++;let dt=et[A.__cacheKey];dt!==void 0&&(et[A.__cacheKey].usedTimes--,dt.usedTimes===0&&H(_)),A.__cacheKey=lt,A.__webglTexture=et[lt].texture}return O}function ae(A,_,O){return Math.floor(Math.floor(A/O)/_)}function ci(A,_,O,st){let lt=A.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,O,st,_.data);else{lt.sort((Rt,k)=>Rt.start-k.start);let dt=0;for(let Rt=1;Rt<lt.length;Rt++){let k=lt[dt],$=lt[Rt],rt=k.start+k.count,at=ae($.start,_.width,4),pt=ae(k.start,_.width,4);$.start<=rt+1&&at===pt&&ae($.start+$.count-1,_.width,4)===at?k.count=Math.max(k.count,$.start+$.count-k.start):(++dt,lt[dt]=$)}lt.length=dt+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let Rt=0,k=lt.length;Rt<k;Rt++){let $=lt[Rt],rt=Math.floor($.start/4),at=Math.ceil($.count/4),pt=rt%_.width,xt=Math.floor(rt/_.width),Vt=at,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(s.TEXTURE_2D,0,pt,xt,Vt,ot,O,st,_.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct)}}function Oe(A,_,O){let st=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(st=s.TEXTURE_3D);let et=Le(A,_),lt=_.source;e.bindTexture(st,A.__webglTexture,s.TEXTURE0+O);let dt=i.get(lt);if(lt.version!==dt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ot=ce.getPrimaries(ce.workingColorSpace),jt=_.colorSpace===Xn?null:ce.getPrimaries(_.colorSpace),It=_.colorSpace===Xn||ot===jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment);let K=y(_.image,!1,n.maxTextureSize);K=Gt(_,K);let ct=r.convert(_.format,_.colorSpace),Rt=r.convert(_.type),k=M(_.internalFormat,ct,Rt,_.normalized,_.colorSpace,_.isVideoTexture);_e(st,_);let $,rt=_.mipmaps,at=_.isVideoTexture!==!0,pt=dt.__version===void 0||et===!0,xt=lt.dataReady,Vt=T(_,K);if(_.isDepthTexture)k=v(_.format===Ln,_.type),pt&&(at?e.texStorage2D(s.TEXTURE_2D,1,k,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,k,K.width,K.height,0,ct,Rt,null));else if(_.isDataTexture)if(rt.length>0){at&&pt&&e.texStorage2D(s.TEXTURE_2D,Vt,k,rt[0].width,rt[0].height);for(let ot=0,jt=rt.length;ot<jt;ot++)$=rt[ot],at?xt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,$.width,$.height,ct,Rt,$.data):e.texImage2D(s.TEXTURE_2D,ot,k,$.width,$.height,0,ct,Rt,$.data);_.generateMipmaps=!1}else at?(pt&&e.texStorage2D(s.TEXTURE_2D,Vt,k,K.width,K.height),xt&&ci(_,K,ct,Rt)):e.texImage2D(s.TEXTURE_2D,0,k,K.width,K.height,0,ct,Rt,K.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){at&&pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,k,rt[0].width,rt[0].height,K.depth);for(let ot=0,jt=rt.length;ot<jt;ot++)if($=rt[ot],_.format!==Oi)if(ct!==null)if(at){if(xt)if(_.layerUpdates.size>0){let It=Th($.width,$.height,_.format,_.type);for(let vt of _.layerUpdates){let Qt=$.data.subarray(vt*It/$.data.BYTES_PER_ELEMENT,(vt+1)*It/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,vt,$.width,$.height,1,ct,Qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,K.depth,ct,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,k,$.width,$.height,K.depth,0,$.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?xt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,K.depth,ct,Rt,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,k,$.width,$.height,K.depth,0,ct,Rt,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{at&&pt&&e.texStorage2D(s.TEXTURE_2D,Vt,k,rt[0].width,rt[0].height);for(let ot=0,jt=rt.length;ot<jt;ot++)$=rt[ot],_.format!==Oi?ct!==null?at?xt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,$.width,$.height,ct,$.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,k,$.width,$.height,0,$.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?xt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,$.width,$.height,ct,Rt,$.data):e.texImage2D(s.TEXTURE_2D,ot,k,$.width,$.height,0,ct,Rt,$.data)}else if(_.isDataArrayTexture)if(at){if(pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,k,K.width,K.height,K.depth),xt)if(_.layerUpdates.size>0){let ot=Th(K.width,K.height,_.format,_.type);for(let jt of _.layerUpdates){let It=K.data.subarray(jt*ot/K.data.BYTES_PER_ELEMENT,(jt+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,jt,K.width,K.height,1,ct,Rt,It)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ct,Rt,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,k,K.width,K.height,K.depth,0,ct,Rt,K.data);else if(_.isData3DTexture)at?(pt&&e.texStorage3D(s.TEXTURE_3D,Vt,k,K.width,K.height,K.depth),xt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ct,Rt,K.data)):e.texImage3D(s.TEXTURE_3D,0,k,K.width,K.height,K.depth,0,ct,Rt,K.data);else if(_.isFramebufferTexture){if(pt)if(at)e.texStorage2D(s.TEXTURE_2D,Vt,k,K.width,K.height);else{let ot=K.width,jt=K.height;for(let It=0;It<Vt;It++)e.texImage2D(s.TEXTURE_2D,It,k,ot,jt,0,ct,Rt,null),ot>>=1,jt>>=1}}else if(_.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ot=s.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ot){ot.appendChild(K),u.add(_),ot.onpaint=Qt=>{let qe=Qt.changedElements;for(let Qi of u)qe.includes(Qi.image)&&(Qi.needsUpdate=!0)},ot.requestPaint();return}let jt;try{jt=ot.getElementImageDefaultSize(K)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;ot.requestPaint();return}let It=Math.ceil(jt.width),vt=Math.ceil(jt.height);if(It===0||vt===0)return;(pt||A.__width!==It||A.__height!==vt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,vt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=It,A.__height=vt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,K,{width:It,height:vt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(at&&pt){let ot=Zt(rt[0]);e.texStorage2D(s.TEXTURE_2D,Vt,k,ot.width,ot.height)}for(let ot=0,jt=rt.length;ot<jt;ot++)$=rt[ot],at?xt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,ct,Rt,$):e.texImage2D(s.TEXTURE_2D,ot,k,ct,Rt,$);_.generateMipmaps=!1}else if(at){if(pt){let ot=Zt(K);e.texStorage2D(s.TEXTURE_2D,Vt,k,ot.width,ot.height)}xt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,Rt,K)}else e.texImage2D(s.TEXTURE_2D,0,k,ct,Rt,K);w(_)&&_.mipmapsAutoUpdate===!0&&S(st),dt.__version=lt.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function qi(A,_,O){if(_.image.length!==6)return;let st=Le(A,_),et=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);let lt=i.get(et);if(et.version!==lt.__version||st===!0){e.activeTexture(s.TEXTURE0+O);let dt=ce.getPrimaries(ce.workingColorSpace),Z=_.colorSpace===Xn?null:ce.getPrimaries(_.colorSpace),K=_.colorSpace===Xn||dt===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ct=_.isCompressedTexture||_.image[0].isCompressedTexture,Rt=_.image[0]&&_.image[0].isDataTexture,k=[];for(let vt=0;vt<6;vt++)!ct&&!Rt?k[vt]=y(_.image[vt],!0,n.maxCubemapSize):k[vt]=Rt?_.image[vt].image:_.image[vt],k[vt]=Gt(_,k[vt]);let $=k[0],rt=r.convert(_.format,_.colorSpace),at=r.convert(_.type),pt=M(_.internalFormat,rt,at,_.normalized,_.colorSpace),xt=_.isVideoTexture!==!0,Vt=lt.__version===void 0||st===!0,ot=et.dataReady,jt=T(_,$);_e(s.TEXTURE_CUBE_MAP,_);let It;if(_.isDepthTexture){if(pt=v(_.format===Ln,_.type),Vt)if(xt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,$.width,$.height,0,rt,at,null)}else if(ct){xt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,pt,$.width,$.height);for(let vt=0;vt<6;vt++){It=k[vt].mipmaps;for(let Qt=0;Qt<It.length;Qt++){let qe=It[Qt];_.format!==Oi?rt!==null?xt?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt,0,0,qe.width,qe.height,rt,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt,pt,qe.width,qe.height,0,qe.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt,0,0,qe.width,qe.height,rt,at,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt,pt,qe.width,qe.height,0,rt,at,qe.data)}}}else{if(It=_.mipmaps,xt&&Vt){It.length>0&&jt++;let vt=Zt(k[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,jt,pt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Rt){xt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,k[vt].width,k[vt].height,rt,at,k[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,k[vt].width,k[vt].height,0,rt,at,k[vt].data);for(let Qt=0;Qt<It.length;Qt++){let Qi=It[Qt].image[vt].image;xt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt+1,0,0,Qi.width,Qi.height,rt,at,Qi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt+1,pt,Qi.width,Qi.height,0,rt,at,Qi.data)}}else{xt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,rt,at,k[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,rt,at,k[vt]);for(let Qt=0;Qt<It.length;Qt++){let qe=It[Qt];xt?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt+1,0,0,rt,at,qe.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Qt+1,pt,rt,at,qe.image[vt])}}}w(_)&&_.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),lt.__version=et.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Pe(A,_,O,st,et,lt){let dt=r.convert(O.format,O.colorSpace),Z=r.convert(O.type),K=M(O.internalFormat,dt,Z,O.normalized,O.colorSpace),ct=i.get(_),Rt=i.get(O);if(Rt.__renderTarget=_,!ct.__hasExternalTextures){let k=Math.max(1,_.width>>lt),$=Math.max(1,_.height>>lt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,lt,K,k,$,_.depth,0,dt,Z,null):e.texImage2D(et,lt,K,k,$,0,dt,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),ht(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,et,Rt.__webglTexture,0,ze(_)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,et,Rt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ji(A,_,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),_.depthBuffer){let st=_.depthTexture,et=st&&st.isDepthTexture?st.type:null,lt=v(_.stencilBuffer,et),dt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ht(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(_),lt,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(_),lt,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,lt,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,A)}else{let st=_.textures;for(let et=0;et<st.length;et++){let lt=st[et],dt=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),K=M(lt.internalFormat,dt,Z,lt.normalized,lt.colorSpace);ht(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ze(_),K,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ze(_),K,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,K,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function hi(A,_,O){let st=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(_.depthTexture);et.__renderTarget=_;let lt=st?_.depthTexture.image[0]:_.depthTexture.image;(!et.__webglTexture||lt.width!==_.width||lt.height!==_.height)&&(lt.width=_.width,lt.height=_.height,_.depthTexture.needsUpdate=!0),st?bt(_.depthTexture,0):_t(_.depthTexture,0);let dt=et.__webglTexture,Z=ze(_),K=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,ct=_.depthTexture.format===Ln?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===Mn)ht(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,K,dt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ct,K,dt,0);else if(_.depthTexture.format===Ln)ht(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,K,dt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ct,K,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pi(A){let _=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),st){let et=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),_.__depthDisposeCallback=et}_.__boundDepthTexture=st}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let st=0;st<6;st++)hi(_.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?hi(_.__webglFramebuffer[0],A,0):hi(_.__webglFramebuffer,A,0);else if(O){_.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[st]),_.__webglDepthbuffer[st]===void 0)_.__webglDepthbuffer[st]=s.createRenderbuffer(),ji(_.__webglDepthbuffer[st],A,!1);else{let et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=_.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,lt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),ji(_.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xi(A,_,O){let st=i.get(A);_!==void 0&&Pe(st.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Pi(A)}function Yi(A){let _=A.texture,O=i.get(A),st=i.get(_);A.addEventListener("dispose",N),L(A);let et=A.textures,lt=A.isWebGLCubeRenderTarget===!0,dt=et.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=_.version,o.memory.textures++),lt){O.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){O.__webglFramebuffer[Z]=[];for(let K=0;K<_.mipmaps.length;K++)O.__webglFramebuffer[Z][K]=s.createFramebuffer()}else O.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)O.__webglFramebuffer[Z]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(dt)for(let Z=0,K=et.length;Z<K;Z++){let ct=i.get(et[Z]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&ht(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Z=0;Z<et.length;Z++){let K=et[Z];O.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[Z]);let ct=r.convert(K.format,K.colorSpace),Rt=r.convert(K.type),k=M(K.internalFormat,ct,Rt,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),$=ze(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,k,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,O.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),ji(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),_e(s.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)Pe(O.__webglFramebuffer[Z][K],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else Pe(O.__webglFramebuffer[Z],A,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(_)?S(s.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,K=et.length;Z<K;Z++){let ct=et[Z],Rt=i.get(ct),k=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(k=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(k,Rt.__webglTexture),_e(k,ct),Pe(O.__webglFramebuffer,A,ct,s.COLOR_ATTACHMENT0+Z,k,0),w(ct)&&S(k)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),_e(Z,_),_.mipmaps.length>0)for(let K=0;K<_.mipmaps.length;K++)Pe(O.__webglFramebuffer[K],A,_,s.COLOR_ATTACHMENT0,Z,K);else Pe(O.__webglFramebuffer,A,_,s.COLOR_ATTACHMENT0,Z,0);w(_)?S(Z):_.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Pi(A)}function z(A){let _=A.textures;for(let O=0,st=_.length;O<st;O++){let et=_[O];if(w(et)&&et.mipmapsAutoUpdate===!0){let lt=E(A),dt=i.get(et).__webglTexture;e.bindTexture(lt,dt),S(lt),e.unbindTexture()}}}let $i=[];function Ie(A){if(A.samples>0){if(ht(A)===!1){let _=A.textures,O=A.width,st=A.height,et=s.COLOR_BUFFER_BIT,lt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=i.get(A),Z=_.length>1;if(Z)for(let ct=0;ct<_.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ct=0;ct<_.length;ct++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let Rt=i.get(_[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,O,st,0,0,O,st,et,s.NEAREST),l===!0&&($i.length=0,$i.push(s.COLOR_ATTACHMENT0+ct),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&$i.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$i))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ct=0;ct<_.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ct]);let Rt=i.get(_[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let _=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function ze(A){return Math.min(n.maxSamples,A.samples)}function ht(A){let _=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ze(A){let _=o.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function Gt(A,_){let O=A.colorSpace,st=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==Vr&&O!==Xn&&(ce.getTransfer(O)===ve?(st!==Oi||et!==Ai)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",O)),_}function Zt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=nt,this.getTextureUnits=St,this.setTextureUnits=At,this.setTexture2D=_t,this.setTexture2DArray=Ct,this.setTexture3D=Ft,this.setTextureCube=bt,this.rebindTextures=Xi,this.setupRenderTarget=Yi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Pi,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ht,this.dispose=W}function Xx(s,t){function e(i,n=Xn){let r,o=ce.getTransfer(n);if(i===Ai)return s.UNSIGNED_BYTE;if(i===Za)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ka)return s.UNSIGNED_SHORT_5_5_5_1;if(i===uh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===hh)return s.BYTE;if(i===dh)return s.SHORT;if(i===br)return s.UNSIGNED_SHORT;if(i===$a)return s.INT;if(i===Ni)return s.UNSIGNED_INT;if(i===ki)return s.FLOAT;if(i===Fi)return s.HALF_FLOAT;if(i===ph)return s.ALPHA;if(i===mh)return s.RGB;if(i===Oi)return s.RGBA;if(i===Mn)return s.DEPTH_COMPONENT;if(i===Ln)return s.DEPTH_STENCIL;if(i===gh)return s.RED;if(i===Ja)return s.RED_INTEGER;if(i===xs)return s.RG;if(i===ja)return s.RG_INTEGER;if(i===Qa)return s.RGBA_INTEGER;if(i===ao||i===lo||i===co||i===ho)if(o===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tl||i===el||i===il||i===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===tl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol||i===al||i===ll||i===uo||i===cl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return o===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===al)return r.COMPRESSED_R11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===uo)return r.COMPRESSED_RG11_EAC;if(i===cl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hl||i===dl||i===ul||i===fl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===bl||i===wl||i===Sl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ml)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return o===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ml||i===Tl||i===El)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ml)return o===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===Rl||i===fo||i===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Al)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Rn({vertexShader:Yx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new to(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Tn{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Bh,g={},y=e.getContextAttributes(),w=null,S=null,E=[],M=[],v=new re,T=null,L=null,R=new Ti;R.viewport=new ee;let U=new Ti;U.viewport=new ee;let N=[R,U],P=new Wa,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let _t=E[tt];return _t===void 0&&(_t=new gr,E[tt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(tt){let _t=E[tt];return _t===void 0&&(_t=new gr,E[tt]=_t),_t.getGripSpace()},this.getHand=function(tt){let _t=E[tt];return _t===void 0&&(_t=new gr,E[tt]=_t),_t.getHandSpace()};function j(tt){let _t=M.indexOf(tt.inputSource);if(_t===-1)return;let Ct=E[_t];Ct!==void 0&&(Ct.update(tt.inputSource,tt.frame,c||o),Ct.dispatchEvent({type:tt.type,data:tt.inputSource}))}function H(){n.removeEventListener("select",j),n.removeEventListener("selectstart",j),n.removeEventListener("selectend",j),n.removeEventListener("squeeze",j),n.removeEventListener("squeezestart",j),n.removeEventListener("squeezeend",j),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",it);for(let tt=0;tt<E.length;tt++){let _t=M[tt];_t!==null&&(M[tt]=null,E[tt].disconnect(_t))}F=null,W=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,S=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),L!==null){let tt=L.camera;tt.fov=L.fov,tt.zoom=L.zoom,tt.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(tt){if(n=tt,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",j),n.addEventListener("selectstart",j),n.addEventListener("selectend",j),n.addEventListener("squeeze",j),n.addEventListener("squeezestart",j),n.addEventListener("squeezeend",j),n.addEventListener("end",H),n.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ft=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=y.stencil?Ln:Mn,Ft=y.stencil?Hs:Ni);let Jt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Jt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new ri(d.textureWidth,d.textureHeight,{format:Oi,type:Ai,depthTexture:new an(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Ct),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new ri(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),se.setContext(n),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(tt){for(let _t=0;_t<tt.removed.length;_t++){let Ct=tt.removed[_t],Ft=M.indexOf(Ct);Ft>=0&&(M[Ft]=null,E[Ft].disconnect(Ct))}for(let _t=0;_t<tt.added.length;_t++){let Ct=tt.added[_t],Ft=M.indexOf(Ct);if(Ft===-1){for(let Jt=0;Jt<E.length;Jt++)if(Jt>=M.length){M.push(Ct),Ft=Jt;break}else if(M[Jt]===null){M[Jt]=Ct,Ft=Jt;break}if(Ft===-1)break}let bt=E[Ft];bt&&bt.connect(Ct)}}function Y(tt,_t){_t===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(_t.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(n===null)return;let _t=tt.near,Ct=tt.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),P.near=U.near=R.near=_t,P.far=U.far=R.far=Ct,(F!==P.near||W!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,W=P.far),P.layers.mask=tt.layers.mask|6,R.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;let Ft=tt.parent,bt=P.cameras;Y(P,Ft);for(let Jt=0;Jt<bt.length;Jt++)Y(bt[Jt],Ft);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&tt.isPerspectiveCamera&&(L={camera:tt,fov:tt.fov,zoom:tt.zoom}),nt(tt,P,Ft)};function nt(tt,_t,Ct){Ct===null?tt.matrix.copy(_t.matrixWorld):(tt.matrix.copy(Ct.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(_t.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(_t.projectionMatrix),tt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ma*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(tt){return g[tt]};let St=null;function At(tt,_t){if(h=_t.getViewerPose(c||o),p=_t,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Ft=!1;Ct.length!==P.cameras.length&&(P.cameras.length=0,Ft=!0);for(let Ht=0;Ht<Ct.length;Ht++){let _e=Ct[Ht],Le=null;if(f!==null)Le=f.getViewport(_e);else{let ci=u.getViewSubImage(d,_e);Le=ci.viewport,Ht===0&&(t.setRenderTargetTextures(S,ci.colorTexture,ci.depthStencilTexture),t.setRenderTarget(S))}let ae=N[Ht];ae===void 0&&(ae=new Ti,ae.layers.enable(Ht),ae.viewport=new ee,N[Ht]=ae),ae.matrix.fromArray(_e.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(_e.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(Le.x,Le.y,Le.width,Le.height),Ht===0&&(P.matrix.copy(ae.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ft===!0&&P.cameras.push(ae)}let bt=n.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ht=u.getDepthInformation(Ct[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(Ht,n.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<Ct.length;Ht++){let _e=Ct[Ht].camera;if(_e){let Le=g[_e];Le||(Le=new Qr,g[_e]=Le);let ae=u.getCameraImage(_e);Le.sourceTexture=ae}}}}for(let Ct=0;Ct<E.length;Ct++){let Ft=M[Ct],bt=E[Ct];Ft!==null&&bt!==void 0&&bt.update(Ft,_t,c||o)}St&&St(tt,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),p=null}let se=new tf;se.setAnimationLoop(At),this.setAnimationLoop=function(tt){St=tt},this.dispose=function(){}}},Zx=new De,df=new $t;df.set(-1,0,0,0,1,0,0,0,1);function Kx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,wh(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,w,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ui&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ui&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),w=y.envMap,S=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Zx.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(df),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Jx(s,t,e,i){let n={},r={};function o(y,w){let S=w.program;i.uniformBlockBinding(y,S,n[y.id])}function a(y,w){let S=n[y.id];S===void 0&&(p(y),S=l(y),n[y.id]=S,y.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let w=s.createBuffer(),S=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(y){let w=n[y.id],S=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let M=0,v=S.length;M<v;M++){let T=S[M];if(Array.isArray(T))for(let L=0,R=T.length;L<R;L++)h(T[L],M,L,E);else h(T,M,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,w,S,E){if(d(y,w,S,E)===!0){let M=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let L=0;L<v.length;L++){let R=v[L],U=x(R,!0);u(R,y.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,y.__data)}}function u(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function d(y,w,S,E){let M=y.value,v=w+"_"+S;if(Array.isArray(M)){E[v]===void 0&&(E[v]=[]);let T=E[v],L=!1;for(let R=0;R<M.length;R++)f(M[R],T,R)===!0&&(L=!0);return L}return f(M,E,v)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let E=w[S];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let w=y.uniforms,S=0,E=16;for(let v=0,T=w.length;v<T;v++){let L=Array.isArray(w[v])?w[v]:[w[v]];for(let R=0,U=L.length;R<U;R++){let N=L[R],P=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(w[v])||Array.isArray(N.value),W=S;for(let H=0,it=P.length;H<it;H++){let Y=P[H],nt=x(Y,F),St=S%E,At=St%nt.boundary,se=St+At;S+=At,se!==0&&E-se<nt.storage&&(S+=E-se),H===0&&(W=S),S+=nt.storage}let j=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new j((S-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let M=S%E;return M>0&&(S+=E-M),y.__size=S,y.__cache={},this}function x(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let w=y.target;w.removeEventListener("dispose",m),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function g(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:g}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pn=null;function Qx(){return Pn===null&&(Pn=new Us(jx,16,16,xs,Fi),Pn.name="DFG_LUT",Pn.minFilter=we,Pn.magFilter=we,Pn.wrapS=wn,Pn.wrapT=wn,Pn.generateMipmaps=!1,Pn.needsUpdate=!0),Pn}var Nl=class{constructor(t={}){let{canvas:e=Tu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Qa,ja,Ja]),g=new Set([Ai,Ni,br,Hs,Za,Ka]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,v=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,N=null,P=null,F=null,W=null;this._outputColorSpace=Di;let j=0,H=0,it=null,Y=-1,nt=null,St=new ee,At=new ee,se=null,tt=new me(0),_t=0,Ct=e.width,Ft=e.height,bt=1,Jt=null,We=null,Ht=new ee(0,0,Ct,Ft),_e=new ee(0,0,Ct,Ft),Le=!1,ae=new Ns,ci=new ka,Oe=!1,qi=!1,Pe=new De,ji=new V,hi=new ee,Pi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xi=!1;function Yi(){return it===null?bt:1}let z=i;function $i(b,I){return e.getContext(b,I)}let Ie,ze,ht,Ze,Gt,Zt,A,_,O,st,et,lt,dt,Z,K,ct,Rt,k,$,rt,at,pt,xt;try{let b={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let I="webgl2";if(z=$i(I,b),z===null)throw $i(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(b){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Wt("WebGLRenderer: "+b.message),b}function Vt(){Ie=new h1(z),Ie.init(),at=new Xx(z,Ie),ze=new Qg(z,Ie,t,at),ht=new Wx(z,Ie),ze.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),P=z.createFramebuffer(),F=z.createFramebuffer(),W=z.createFramebuffer(),Ze=new f1(z),Gt=new kx,Zt=new qx(z,Ie,ht,Gt,ze,at,Ze),A=new c1(R),_=new um(z),pt=new Jg(z,_),O=new d1(z,_,Ze,pt),st=new m1(z,O,_,pt,Ze),k=new p1(z,ze,Zt),K=new t1(Gt),et=new Cx(R,A,Ie,ze,pt,K),lt=new Kx(R,Gt),dt=new Px,Z=new Fx(Ie),Rt=new Kg(R,A,ht,st,p,l),ct=new Vx(R,st,ze),xt=new Jx(z,Ze,ze,ht),$=new jg(z,Ie,Ze),rt=new u1(z,Ie,Ze),Ze.programs=et.programs,R.capabilities=ze,R.extensions=Ie,R.properties=Gt,R.renderLists=dt,R.shadowMap=ct,R.state=ht,R.info=Ze}x!==Ai&&(L=new x1(x,e.width,e.height,a,n,r));let ot=new Hh(R,z);this.xr=ot,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=Ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(b){b===void 0||b===bt||(bt=b,this.setSize(Ct,Ft,!1))},this.getSize=function(b){return b.set(Ct,Ft)},this.setSize=function(b,I,q=!0){if(ot.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=b,Ft=I,e.width=Math.floor(b*bt),e.height=Math.floor(I*bt),q===!0&&(e.style.width=b+"px",e.style.height=I+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(Ct*bt,Ft*bt).floor()},this.setDrawingBufferSize=function(b,I,q){Ct=b,Ft=I,bt=q,e.width=Math.floor(b*q),e.height=Math.floor(I*q),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(x===Ai){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(St)},this.getViewport=function(b){return b.copy(Ht)},this.setViewport=function(b,I,q,B){b.isVector4?Ht.set(b.x,b.y,b.z,b.w):Ht.set(b,I,q,B),ht.viewport(St.copy(Ht).multiplyScalar(Yi()).round())},this.getScissor=function(b){return b.copy(_e)},this.setScissor=function(b,I,q,B){b.isVector4?_e.set(b.x,b.y,b.z,b.w):_e.set(b,I,q,B),ht.scissor(At.copy(_e).multiplyScalar(Yi()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(b){ht.setScissorTest(Le=b)},this.setOpaqueSort=function(b){Jt=b},this.setTransparentSort=function(b){We=b},this.getClearColor=function(b){return b.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,q=!0){let B=0;if(b){let G=!1;if(it!==null){let ut=it.texture.format;G=m.has(ut)}if(G){let ut=it.texture.type,kt=g.has(ut),ft=Rt.getClearColor(),wt=Rt.getClearAlpha(),Nt=ft.r,Xt=ft.g,le=ft.b;kt?(y[0]=Nt,y[1]=Xt,y[2]=le,y[3]=wt,z.clearBufferuiv(z.COLOR,0,y)):(w[0]=Nt,w[1]=Xt,w[2]=le,w[3]=wt,z.clearBufferiv(z.COLOR,0,w))}else B|=z.COLOR_BUFFER_BIT}I&&(B|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),L!==null&&L.dispose(),Rt.dispose(),dt.dispose(),Z.dispose(),Zt.dispose(),Gt.dispose(),A.dispose(),st.dispose(),O.dispose(),pt.dispose(),xt.dispose(),et.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",xd),ot.removeEventListener("sessionend",vd),Ts.stop()};function jt(b){b.preventDefault(),_h("WebGLRenderer: Context Lost."),U=!0}function It(){_h("WebGLRenderer: Context Restored."),U=!1;let b=Ze.autoReset,I=ct.enabled,q=ct.autoUpdate,B=ct.needsUpdate,G=ct.type;Vt(),Ze.autoReset=b,ct.enabled=I,ct.autoUpdate=q,ct.needsUpdate=B,ct.type=G}function vt(b){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Qt(b){let I=b.target;I.removeEventListener("dispose",Qt),qe(I)}function qe(b){Qi(b),Gt.remove(b)}function Qi(b){let I=Gt.get(b).programs;I!==void 0&&(I.forEach(function(q){et.releaseProgram(q)}),(b.isShaderMaterial||b.isNodeMaterial)&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,q,B,G,ut){I===null&&(I=Pi);let kt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ft=Sp(b,I,q,B,G);ht.setMaterial(B,kt);let wt=q.index,Nt=1;if(B.wireframe===!0){if(wt=O.getWireframeAttribute(q),wt===void 0)return;Nt=2}let Xt=q.drawRange,le=q.attributes.position,Pt=Xt.start*Nt,ie=(Xt.start+Xt.count)*Nt;ut!==null&&(Pt=Math.max(Pt,ut.start*Nt),ie=Math.min(ie,(ut.start+ut.count)*Nt)),wt!==null?(Pt=Math.max(Pt,0),ie=Math.min(ie,wt.count)):le!=null&&(Pt=Math.max(Pt,0),ie=Math.min(ie,le.count));let Be=ie-Pt;if(Be<0||Be===1/0)return;pt.setup(G,B,ft,q,wt);let Me,be=$;if(wt!==null&&(Me=_.get(wt),be=rt,be.setIndex(Me)),G.isMesh)B.wireframe===!0?(ht.setLineWidth(B.wireframeLinewidth*Yi()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if(G.isLine){let pi=B.linewidth;pi===void 0&&(pi=1),ht.setLineWidth(pi*Yi()),G.isLineSegments?be.setMode(z.LINES):G.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else G.isPoints?be.setMode(z.POINTS):G.isSprite&&be.setMode(z.TRIANGLES);if(G.isBatchedMesh)if(Ie.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let pi=G._multiDrawStarts,Lt=G._multiDrawCounts,Mi=G._multiDrawCount,xe=wt?_.get(wt).bytesPerElement:1,Es=Gt.get(B).currentProgram.getUniforms();for(let mi=0;mi<Mi;mi++)Es.setValue(z,"_gl_DrawID",mi),be.render(pi[mi]/xe,Lt[mi])}else if(G.isInstancedMesh)be.renderInstances(Pt,Be,G.count);else if(q.isInstancedBufferGeometry){let pi=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Lt=Math.min(q.instanceCount,pi);be.renderInstances(Pt,Be,Lt)}else be.render(Pt,Be)};function gd(b,I,q,B){N!==null&&b.isNodeMaterial&&N.setObject(B,b),Oe===!0&&K.setState(b,q,!1),b.transparent===!0&&b.side===oi&&b.forceSinglePass===!1?(b.side=ui,b.needsUpdate=!0,Nr(b,I,B),b.side=ln,b.needsUpdate=!0,Nr(b,I,B),b.side=oi):Nr(b,I,B)}this.compile=function(b,I,q=null){q===null&&(q=b),N!==null&&N.renderStart(b,I,q),M=Z.get(q),M.init(I),T.push(M),q.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),b!==q&&b.traverseVisible(function(G){G.isLight&&G.layers.test(I.layers)&&(M.pushLight(G),G.castShadow&&M.pushShadow(G))}),M.setupLights(),N!==null&&N.updateLights(M.state.lightsArray),qi=this.localClippingEnabled,Oe=K.init(this.clippingPlanes,qi),Oe===!0&&K.setGlobalState(this.clippingPlanes,I),N!==null&&ct.render(M.state.shadowsArray,q,I);let B=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let kt=0;kt<ut.length;kt++){let ft=ut[kt];gd(ft,q,I,G),B.add(ft)}else gd(ut,q,I,G),B.add(ut)}),M=T.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(b,I,q=null){let B=this.compile(b,I,q);return new Promise(G=>{function ut(){if(B.forEach(function(kt){let wt=Gt.get(kt).currentProgram;(wt===void 0||wt.isReady())&&B.delete(kt)}),B.size===0){G(b);return}setTimeout(ut,10)}Ie.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let yc=null;function bp(b){yc&&yc(b)}function xd(){Ts.stop()}function vd(){Ts.start()}let Ts=new tf;Ts.setAnimationLoop(bp),typeof self<"u"&&Ts.setContext(self),this.setAnimationLoop=function(b){yc=b,ot.setAnimationLoop(b),b===null?Ts.stop():Ts.start()},ot.addEventListener("sessionstart",xd),ot.addEventListener("sessionend",vd),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(b,I);let q=ot.enabled===!0&&ot.isPresenting===!0,B=L!==null&&(it===null||q)&&L.begin(R,it);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(I),I=ot.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,I,it),M=Z.get(b,T.length),M.init(I),M.state.textureUnits=Zt.getTextureUnits(),T.push(M),Pe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ci.setFromArrayCamera(I):ae.setFromProjectionMatrix(Pe,Ki,I.reversedDepth),qi=this.localClippingEnabled,Oe=K.init(this.clippingPlanes,qi),E=dt.get(b,v.length),E.init(),v.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let kt=R.xr.getDepthSensingMesh();kt!==null&&_c(kt,I,-1/0,R.sortObjects)}_c(b,I,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Jt,We),Xi=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Xi&&Rt.addToRenderList(E,b),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&K.beginShadows();let G=M.state.shadowsArray;if(ct.render(G,b,I),Oe===!0&&K.endShadows(),(B&&L.hasRenderPass())===!1){let kt=E.opaque,ft=E.transmissive;if(M.setupLights(),I.isArrayCamera){let wt=I.cameras;if(ft.length>0)for(let Nt=0,Xt=wt.length;Nt<Xt;Nt++){let le=wt[Nt];_d(kt,ft,b,le)}Xi&&Rt.render(b);for(let Nt=0,Xt=wt.length;Nt<Xt;Nt++){let le=wt[Nt];yd(E,b,le,le.viewport)}}else ft.length>0&&_d(kt,ft,b,I),Xi&&Rt.render(b),yd(E,b,I)}it!==null&&H===0&&(Zt.updateMultisampleRenderTarget(it),Zt.updateRenderTargetMipmap(it)),B&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,I),pt.resetDefaultState(),Y=-1,nt=null,T.pop(),T.length>0?(M=T[T.length-1],Zt.setTextureUnits(M.state.textureUnits),Oe===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function _c(b,I,q,B){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let kt=I.isArrayCamera?ci:ae;if(!b.frustumCulled||b.intersectsFrustum(kt)){B&&hi.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pe);let ft=st.update(b),wt=b.material;wt.visible&&E.push(b,ft,wt,q,hi.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){let kt=I.isArrayCamera?ci:ae;if(!b.frustumCulled||b.intersectsFrustum(kt)){let ft=st.update(b),wt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),hi.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),hi.copy(ft.boundingSphere.center)),hi.applyMatrix4(b.matrixWorld).applyMatrix4(Pe)),Array.isArray(wt)){let Nt=ft.groups;for(let Xt=0,le=Nt.length;Xt<le;Xt++){let Pt=Nt[Xt],ie=wt[Pt.materialIndex];ie&&ie.visible&&E.push(b,ft,ie,q,hi.z,Pt,I)}}else wt.visible&&E.push(b,ft,wt,q,hi.z,null,I)}}}let ut=b.children;for(let kt=0,ft=ut.length;kt<ft;kt++)_c(ut[kt],I,q,B)}function yd(b,I,q,B){let{opaque:G,transmissive:ut,transparent:kt}=b;M.setupLightsView(q),Oe===!0&&K.setGlobalState(R.clippingPlanes,q),B&&ht.viewport(St.copy(B)),G.length>0&&Bo(G,I,q),ut.length>0&&Bo(ut,I,q),kt.length>0&&Bo(kt,I,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function _d(b,I,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[B.id]===void 0){let Pt=Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[B.id]=new ri(1,1,{generateMipmaps:!0,type:Pt?Fi:Ai,minFilter:dn,samples:Math.max(4,ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let ut=M.state.transmissionRenderTarget[B.id],kt=B.viewport||St;ut.setSize(kt.z*R.transmissionResolutionScale,kt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),wt=R.getActiveCubeFace(),Nt=R.getActiveMipmapLevel();R.setRenderTarget(ut),R.getClearColor(tt),_t=R.getClearAlpha(),_t<1&&R.setClearColor(16777215,.5),R.clear(),Xi&&Rt.render(q);let Xt=R.toneMapping;R.toneMapping=kn;let le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),M.setupLightsView(B),Oe===!0&&K.setGlobalState(R.clippingPlanes,B),Bo(b,q,B),Zt.updateMultisampleRenderTarget(ut),Zt.updateRenderTargetMipmap(ut),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ie=0,Be=I.length;ie<Be;ie++){let Me=I[ie],{object:be,geometry:pi,material:Lt,group:Mi}=Me;if(Lt.side===oi&&be.layers.test(B.layers)){let xe=Lt.side;Lt.side=ui,Lt.needsUpdate=!0,bd(be,q,B,pi,Lt,Mi),Lt.side=xe,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Zt.updateMultisampleRenderTarget(ut),Zt.updateRenderTargetMipmap(ut))}R.setRenderTarget(ft,wt,Nt),R.setClearColor(tt,_t),le!==void 0&&(B.viewport=le),R.toneMapping=Xt}function Bo(b,I,q){let B=I.isScene===!0?I.overrideMaterial:null;for(let G=0,ut=b.length;G<ut;G++){let kt=b[G],{object:ft,geometry:wt,group:Nt}=kt,Xt=kt.material;Xt.allowOverride===!0&&B!==null&&(Xt=B),ft.layers.test(q.layers)&&bd(ft,I,q,wt,Xt,Nt)}}function bd(b,I,q,B,G,ut){N!==null&&G.isNodeMaterial&&N.setObject(b,G),b.onBeforeRender(R,I,q,B,G,ut),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(R,I,q,B,b,ut),G.transparent===!0&&G.side===oi&&G.forceSinglePass===!1?(G.side=ui,G.needsUpdate=!0,R.renderBufferDirect(q,I,B,G,b,ut),G.side=ln,G.needsUpdate=!0,R.renderBufferDirect(q,I,B,G,b,ut),G.side=oi):R.renderBufferDirect(q,I,B,G,b,ut),b.onAfterRender(R,I,q,B,G,ut)}function wd(b){let I=0;for(let q of b)q.texture!==null&&I++;return I}function Nr(b,I,q){I.isScene!==!0&&(I=Pi);let B=Gt.get(b),G=M.state.lights,ut=M.state.shadowsArray,kt=G.state.version,ft=et.getParameters(b,G.state,ut,I,q,M.state.lightProbeGridArray),wt=et.getProgramCacheKey(ft),Nt=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Xt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=A.get(b.envMap||B.environment,Xt),B.envMapRotation=B.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Nt===void 0&&(b.addEventListener("dispose",Qt),Nt=new Map,B.programs=Nt,B.programVariants=new Map);let le=Nt.get(wt);if(le!==void 0){if(B.currentProgram===le&&B.lightsStateVersion===kt)return Md(b,ft),le}else ft.uniforms=et.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,q,ft),b.onBeforeCompile(ft,R),le=et.acquireProgram(ft,wt),Nt.set(wt,le),B.uniforms=ft.uniforms;let Pt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=K.uniform),Md(b,ft),B.needsLights=Tp(b),B.lightsStateVersion=kt,B.needsLights&&(Pt.ambientLightColor.value=G.state.ambient,Pt.sunLights.value=G.state.sun,Pt.sunLightShadows.value=G.state.sunShadow,Pt.directionalLights.value=G.state.directional,Pt.directionalLightShadows.value=G.state.directionalShadow,Pt.spotLights.value=G.state.spot,Pt.spotLightShadows.value=G.state.spotShadow,Pt.rectAreaLights.value=G.state.rectArea,Pt.ltc_1.value=G.state.rectAreaLTC1,Pt.ltc_2.value=G.state.rectAreaLTC2,Pt.pointLights.value=G.state.point,Pt.pointLightShadows.value=G.state.pointShadow,Pt.hemisphereLights.value=G.state.hemi,Pt.sunShadowMatrix.value=G.state.sunShadowMatrix,Pt.sunShadowCascade.value=G.state.sunShadowCascade,Pt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Pt.spotLightMatrix.value=G.state.spotLightMatrix,Pt.spotLightMap.value=G.state.spotLightMap,Pt.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=wd(M.state.lightProbeGridArray),B.currentProgram=le,B.uniformsList=null,le}function wp(b,I,q,B,G){let ut=Gt.get(b),kt=ut.currentProgram.id+","+B+","+G,ft=ut.programVariants.get(kt);return ft===void 0?(ft=Nr(b,I,q),ut.programVariants.set(kt,ft)):(ut.currentProgram=ft,ut.uniformsList=null,ut.outputColorSpace=B,ut.toneMapping=G),ft}function Sd(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=wr.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Md(b,I){let q=Gt.get(b);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function Sp(b,I,q,B,G){I.isScene!==!0&&(I=Pi),Zt.resetTextureUnits();let ut=I.fog,kt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,ft=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ce.workingColorSpace,wt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Nt=A.get(B.envMap||kt,wt),Xt=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,le=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,Be=!!q.morphAttributes.color,Me=kn;B.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Me=R.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pi=be!==void 0?be.length:0,Lt=Gt.get(B),Mi=M.state.lights;if(Oe===!0&&(qi===!0||b!==nt)){let Re=b===nt&&B.id===Y;K.setState(B,b,Re)}let xe=!1,Es=!1;B.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Mi.state.version||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==Nt||B.fog===!0&&Lt.fog!==ut||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==K.numPlanes||Lt.numIntersection!==K.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==le||Lt.morphTargets!==Pt||Lt.morphNormals!==ie||Lt.morphColors!==Be||Lt.morphTargetsCount!==pi||Lt.numLightProbeGrids!==wd(M.state.lightProbeGridArray)?xe=!0:(Lt.outputColorSpace!==ft||Lt.toneMapping!==Me)&&(Es=!0):(xe=!0,Lt.__version=B.version);let mi=Lt.currentProgram;(xe===!0||Es===!0)&&(mi=Es===!0?wp(B,I,G,ft,Me):Nr(B,I,G),N&&B.isNodeMaterial&&N.onUpdateProgram(B,mi,Lt));let Ho=!1,ns=!1,As=!1,pe=mi.getUniforms(),si=Lt.uniforms;if(ht.useProgram(mi.program)&&(Ho=!0,ns=!0,As=!0),B.id!==Y&&(Y=B.id,ns=!0),Ho||nt!==b){ht.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",b.projectionMatrix),pe.setValue(z,"viewMatrix",b.matrixWorldInverse);let Ke=pe.map.cameraPosition;Ke!==void 0&&Ke.setValue(z,ji.setFromMatrixPosition(b.matrixWorld)),ze.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pe.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),nt!==b&&(nt=b,ns=!0,As=!0)}if(Lt.needsLights&&(Mi.state.sunShadowMap.length>0&&pe.setValue(z,"sunShadowMap",Mi.state.sunShadowMap,Zt),Mi.state.directionalShadowMap.length>0&&pe.setValue(z,"directionalShadowMap",Mi.state.directionalShadowMap,Zt),Mi.state.spotShadowMap.length>0&&pe.setValue(z,"spotShadowMap",Mi.state.spotShadowMap,Zt),Mi.state.pointShadowMap.length>0&&pe.setValue(z,"pointShadowMap",Mi.state.pointShadowMap,Zt)),G.isSkinnedMesh){pe.setOptional(z,G,"bindMatrix"),pe.setOptional(z,G,"bindMatrixInverse");let Re=G.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),pe.setValue(z,"boneTexture",Re.boneTexture,Zt))}G.isBatchedMesh&&(pe.setOptional(z,G,"batchingTexture"),pe.setValue(z,"batchingTexture",G._matricesTexture,Zt),pe.setOptional(z,G,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",G._indirectTexture,Zt),pe.setOptional(z,G,"batchingColorTexture"),G._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",G._colorsTexture,Zt));let tn=q.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&k.update(G,q,mi),(ns||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,pe.setValue(z,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(si.envMapIntensity.value=I.environmentIntensity),si.dfgLUT!==void 0&&(si.dfgLUT.value=Qx()),ns){if(pe.setValue(z,"toneMappingExposure",R.toneMappingExposure),Lt.needsLights&&Mp(si,As),ut&&B.fog===!0&&lt.refreshFogUniforms(si,ut),lt.refreshMaterialUniforms(si,B,bt,Ft,M.state.transmissionRenderTarget[b.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Re=S,Ke=0;for(let yn of M.state.lightProbeGridArray)yn.texture!==null&&(Re.textures[Ke]=yn.texture,Re.min[Ke]=yn.boundingBox.min,Re.max[Ke]=yn.boundingBox.max,Re.resolution[Ke]=yn.resolution,Re.intensity[Ke]=yn.intensity,Ke++);for(let yn in Re)Re[yn].length=Ke;si.probesSH.value=Re.textures,si.probesMin.value=Re.min,si.probesMax.value=Re.max,si.probesResolution.value=Re.resolution,si.probesIntensity.value=Re.intensity}wr.upload(z,Sd(Lt),si,Zt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(wr.upload(z,Sd(Lt),si,Zt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pe.setValue(z,"center",G.center),pe.setValue(z,"modelViewMatrix",G.modelViewMatrix),pe.setValue(z,"normalMatrix",G.normalMatrix),pe.setValue(z,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let Re=B.uniformsGroups;for(let Ke=0,yn=Re.length;Ke<yn;Ke++){let Ed=Re[Ke];xt.update(Ed,mi),xt.bind(Ed,mi)}}return mi}function Mp(b,I){b.ambientLightColor.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Tp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(b,I,q){let B=Gt.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Gt.get(b.texture).__webglTexture=I,Gt.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let q=Gt.get(b);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,q=0){it=b,j=I,H=q;let B=null,G=!1,ut=!1;if(b){let ft=Gt.get(b);if(ft.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(z.FRAMEBUFFER,ft.__webglFramebuffer),St.copy(b.viewport),At.copy(b.scissor),se=b.scissorTest,ht.viewport(St),ht.scissor(At),ht.setScissorTest(se),Y=-1;return}else if(ft.__webglFramebuffer===void 0)Zt.setupRenderTarget(b);else if(ft.__hasExternalTextures)Zt.rebindTextures(b,Gt.get(b.texture).__webglTexture,Gt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Xt=b.depthTexture;if(ft.__boundDepthTexture!==Xt){if(Xt!==null&&Gt.has(Xt)&&(b.width!==Xt.image.width||b.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ut=!0);let Nt=Gt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Nt[I])?B=Nt[I][q]:B=Nt[I],G=!0):b.samples>0&&Zt.useMultisampledRTT(b)===!1?B=Gt.get(b).__webglMultisampledFramebuffer:Array.isArray(Nt)?B=Nt[q]:B=Nt,St.copy(b.viewport),At.copy(b.scissor),se=b.scissorTest}else St.copy(Ht).multiplyScalar(bt).round(),At.copy(_e).multiplyScalar(bt).round(),se=Le;if(q!==0&&(B=P),ht.bindFramebuffer(z.FRAMEBUFFER,B)&&ht.drawBuffers(b,B),ht.viewport(St),ht.scissor(At),ht.setScissorTest(se),G){let ft=Gt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+I,ft.__webglTexture,q)}else if(ut){let ft=I;for(let wt=0;wt<b.textures.length;wt++){let Nt=Gt.get(b.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,Nt.__webglTexture,q,ft)}}else if(b!==null&&q!==0){let ft=Gt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ft.__webglTexture,q)}Y=-1};function Td(b){let I=Gt.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=ze.textureFormatReadable(b.format),I.__typeReadable=ze.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,q,B,G,ut,kt,ft=0){if(!(b&&b.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(wt=wt[kt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Nt=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let Xt=b.textures[ft],le=Xt.format,Pt=Xt.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft);let ie=Td(Xt);if(ie.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-B&&q>=0&&q<=b.height-G&&z.readPixels(I,q,B,G,at.convert(le),at.convert(Pt),ut)}finally{ht.bindFramebuffer(z.READ_FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(b,I,q,B,G,ut,kt,ft=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Gt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&kt!==void 0&&(wt=wt[kt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(I>=0&&I<=b.width-B&&q>=0&&q<=b.height-G){let Nt=ht.getBoundFramebuffer(z.READ_FRAMEBUFFER);ht.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let Xt=b.textures[ft],le=Xt.format,Pt=Xt.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ft);let ie=Td(Xt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Be),z.bufferData(z.PIXEL_PACK_BUFFER,ut.byteLength,z.STREAM_READ),z.readPixels(I,q,B,G,at.convert(le),at.convert(Pt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let Me=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Au(z,Me,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Be),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ut),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Be),z.deleteSync(Me),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,q=0){let B=Math.pow(2,-q),G=Math.floor(b.image.width*B),ut=Math.floor(b.image.height*B),kt=I!==null?I.x:0,ft=I!==null?I.y:0;Zt.setTexture2D(b,0),ht.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,kt,ft,G,ut),ht.unbindTexture()},this.copyTextureToTexture=function(b,I,q=null,B=null,G=0,ut=0){let kt,ft,wt,Nt,Xt,le,Pt,ie,Be,Me=b.isCompressedTexture?b.mipmaps[ut]:b.image;if(q!==null)kt=q.max.x-q.min.x,ft=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Nt=q.min.x,Xt=q.min.y,le=q.isBox3?q.min.z:0;else{let pe=Math.pow(2,-G);kt=Math.floor(b.width*pe),ft=Math.floor(b.height*pe),b.isDataArrayTexture?wt=Me.depth:b.isData3DTexture?wt=Math.floor(Me.depth*pe):wt=1,Nt=0,Xt=0,le=0}B!==null?(Pt=B.x,ie=B.y,Be=B.z):(Pt=0,ie=0,Be=0);let be=at.convert(I.format),pi=at.convert(I.type),Lt;I.isData3DTexture?(Zt.setTexture3D(I,0),Lt=z.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Zt.setTexture2DArray(I,0),Lt=z.TEXTURE_2D_ARRAY):(Zt.setTexture2D(I,0),Lt=z.TEXTURE_2D),ht.activeTexture(z.TEXTURE0),ht.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,I.flipY),ht.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ht.pixelStorei(z.UNPACK_ALIGNMENT,I.unpackAlignment);let Mi=ht.getParameter(z.UNPACK_ROW_LENGTH),xe=ht.getParameter(z.UNPACK_IMAGE_HEIGHT),Es=ht.getParameter(z.UNPACK_SKIP_PIXELS),mi=ht.getParameter(z.UNPACK_SKIP_ROWS),Ho=ht.getParameter(z.UNPACK_SKIP_IMAGES);ht.pixelStorei(z.UNPACK_ROW_LENGTH,Me.width),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Me.height),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,Nt),ht.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,le);let ns=b.isDataArrayTexture||b.isData3DTexture,As=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let pe=Gt.get(b),si=Gt.get(I),tn=Gt.get(pe.__renderTarget),Re=Gt.get(si.__renderTarget);ht.bindFramebuffer(z.READ_FRAMEBUFFER,tn.__webglFramebuffer),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ke=0;Ke<wt;Ke++)ns&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(b).__webglTexture,G,le+Ke),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(I).__webglTexture,ut,Be+Ke)),z.blitFramebuffer(Nt,Xt,Nt+kt,Xt+ft,Pt,ie,Pt+kt,ie+ft,z.DEPTH_BUFFER_BIT,z.NEAREST);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Gt.has(b)){let pe=Gt.get(b),si=Gt.get(I);ht.bindFramebuffer(z.READ_FRAMEBUFFER,F),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let tn=0;tn<wt;tn++)ns?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.__webglTexture,G,le+tn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,G),As?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,si.__webglTexture,ut,Be+tn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,si.__webglTexture,ut),G!==0?z.blitFramebuffer(Nt,Xt,Nt+kt,Xt+ft,Pt,ie,Pt+kt,ie+ft,z.COLOR_BUFFER_BIT,z.NEAREST):As?z.copyTexSubImage3D(Lt,ut,Pt,ie,Be+tn,Nt,Xt,kt,ft):z.copyTexSubImage2D(Lt,ut,Pt,ie,Nt,Xt,kt,ft);ht.bindFramebuffer(z.READ_FRAMEBUFFER,null),ht.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else As?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Lt,ut,Pt,ie,Be,kt,ft,wt,be,pi,Me.data):I.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,ut,Pt,ie,Be,Me.width,Me.height,wt,be,Me.data):z.texSubImage3D(Lt,ut,Pt,ie,Be,kt,ft,wt,be,pi,Me):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ut,Pt,ie,kt,ft,be,pi,Me.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ut,Pt,ie,Me.width,Me.height,be,Me.data):z.texSubImage2D(z.TEXTURE_2D,ut,Pt,ie,kt,ft,be,pi,Me);ht.pixelStorei(z.UNPACK_ROW_LENGTH,Mi),ht.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),ht.pixelStorei(z.UNPACK_SKIP_PIXELS,Es),ht.pixelStorei(z.UNPACK_SKIP_ROWS,mi),ht.pixelStorei(z.UNPACK_SKIP_IMAGES,Ho),ut===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&z.generateMipmap(Lt),ht.unbindTexture()},this.initRenderTarget=function(b){Gt.get(b).__webglFramebuffer===void 0&&Zt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Zt.setTextureCube(b,0):b.isData3DTexture?Zt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Zt.setTexture2DArray(b,0):Zt.setTexture2D(b,0),ht.unbindTexture()},this.resetState=function(){j=0,H=0,it=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var uf={h_sniper:0,h_ken:1,h_emman:2,h_bourbon:3,h_harry:4,h_shade:5,h_william:6,h_mae:7,h_kalpe:8,h_calli:9,h_henry:10,t_net0:11,t_net1:12,t_net2:13,t_neta:14,t_netb:15,t_trap0:16,t_trap1:17,t_trap2:18,t_trapa:19,t_trapb:20,t_bar0:21,t_bar1:22,t_bar2:23,t_bara:24,t_barb:25,t_moss0:26,t_moss1:27,t_moss2:28,t_mossa:29,t_mossb:30,t_cog0:31,t_cog1:32,t_cog2:33,t_coga:34,t_cogb:35,t_ink0:36,t_ink1:37,t_ink2:38,t_inka:39,t_inkb:40,e_runner:41,e_sword:42,e_trapper:43,e_kennel:44,e_hound:45,e_monkey:46,e_croc:47,e_swift:48,e_moth:49,e_goat:50,e_shield:51,e_lantern:52,e_brute:53,e_sapper:54,e_drummer:55,e_toad:56,e_miner:57,e_blot:58,e_blotlet:59,e_juno:60,e_snapper:61,e_otto:62,e_vesper:63,e_boiler:64,i_soldier:65,i_shield:66,i_fan:67,i_villager:68,i_bear:69,i_greg:70,i_dog:71,i_crow:72,i_little:73,b_bolt:74,b_arrow:75,b_stone:76,b_rock:77,b_netball:78,b_net:79,b_cog:80,b_cog2:81,b_jar:82,b_keg:83,b_coal:84,b_ink:85,b_fan:86,b_parasol:87,b_log:88,b_trapo:89,b_traps:90,b_trapbo:91,b_trapbs:92,b_line:93,b_wall:94,b_spike:95,b_roots:96,b_caltrop:97,b_hook:98,b_coin:99,b_hold:100};var ff={pause:0,play:1,fast:2,close:3,check:4,back:5,next:6,gear:7,home:8,book:9,star:10,heart:11,coin:12,lock:13,sound:14,mute:15,music:16,two:17,retry:18,flag:19,sell:20,up:21,down:22,first:23,strong:24,fly:25,hammer:26,sword:27,shield:28,magic:29,bow:30,clock:31,boot:32,crown:33,horn:34,rain:35,net:36,trap:37,helmet:38,rock:39,drop:40,cog:41,map:42,info:43,endless:44,flame:45,cart:46,rocket:47,bolt:48,wave:49,bell:50,tent:51,lantern:52,moss:53,hand:54,swap:55,skull2:56,eye:57,phone:58,copy:59,save:60,quality:61,shake:62,gate:63,reach:64,rope:65,weight:66,twonets:67,spring:68,traps:69,teeth:70,rust:71,bread:72,line:73,burst:74,shiver:75,after:76,bounce:77,oil:78,parts:79,glass:80,stain:81,page:82,fork:83,third:84,ration:85,whet:86,wing:87};var C=(s,t,...e)=>{let[i,...n]=s.split("."),r=document.createElement(i||"div");n.length&&(r.className=n.join(" ")),t&&(t.nodeType||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(let o in t||{}){let a=t[o];if(!(a==null||a===!1))if(o==="tap")r.addEventListener("click",l=>{l.stopPropagation(),C.click?.(t.snd),a(l)});else if(o.startsWith("on"))r.addEventListener(o.slice(2),a);else if(o==="style")r.style.cssText=a;else if(o==="css")for(let l in a)r.style.setProperty(l,a[l]);else o==="html"?r.innerHTML=a:r.setAttribute(o,a===!0?"":a)}for(let o of e.flat(3))o!=null&&o!==!1&&r.append(o.nodeType?o:String(o));return r},pf=(s,t,e,i,n)=>{let r=typeof n=="number"?`calc(var(--u) * ${n})`:n;return C("i."+s,{style:`width:${r};height:${r};background-size:${e*100}% ${i*100}%;background-position:${t%e/(e-1)*100}% ${Math.floor(t/e)/(i-1)*100}%`})},Ri=(s,t=12)=>pf("pc",uf[s]??0,11,10,t),ue=(s,t=6)=>pf("sg",ff[s]??0,10,9,t),ne=(s,t,e={})=>C("button.btn"+(e.g?".g":"")+(e.big?".big":"")+(e.sq?".sq":""),{tap:t,disabled:e.off,title:e.title,"aria-label":e.title||(typeof s=="string"?s:void 0),snd:e.snd},e.sign&&ue(e.sign,e.ss||(e.big?7:6)),s),_i=(s,t,e={})=>C("button.rnd"+(e.cls||""),{tap:t,"aria-label":e.title,title:e.title,css:e.s?{"--s":typeof e.s=="number"?`calc(var(--u) * ${e.s})`:e.s}:null,snd:e.snd},s,e.tag!==void 0&&C("span.tag",e.tag),e.key&&C("span.key",e.key)),Bl=(s,t=3,e=6)=>C("span.stars",Array.from({length:t},(i,n)=>{let r=ue("star",e);return n>=s&&r.classList.add("off"),r})),Se=s=>{for(;s.firstChild;)s.firstChild.remove();return s};{let s=globalThis.Element?.prototype,t=s?.append;t&&(s.append=function(...e){t.apply(this,e.flat(9).filter(i=>i!=null&&i!==!1))})}var mf={plain:[.8,0,.5,.8],skin:[.62,0,.35,.9],cloth:[.95,0,.8,1],knit:[1,0,1.3,1],leather:[.58,0,.9,1],fur:[.95,0,1.2,1],hair:[.5,0,1,1],iron:[.52,.8,.8,1],steel:[.3,.95,.45,1],gold:[.3,1,.6,1],wood:[.78,0,.8,1],bark:[.95,0,1.6,1],planks:[.82,0,1.2,1],rock:[.9,0,1.6,1],masonry:[.9,0,1.6,1],cobble:[.82,0,1.6,1],shingle:[.85,0,1.4,1],thatch:[.95,0,1.4,1],moss:[1,0,1.3,1],leaf:[.6,0,.5,.9],grass:[.95,0,1.1,1],dirt:[.95,0,1.2,1],snow:[.7,0,.7,.9],sand:[.95,0,.9,1],paper:[.95,0,.5,.8],scales:[.42,0,1.2,1],shell:[.55,0,1.4,1],feather:[.7,0,.9,1],rope:[.92,0,1.4,1],glaze:[.16,0,.4,.8],brick:[.9,0,1.4,1],quilt:[.8,0,1.3,1],strata:[.92,0,1.8,1],tile:[.6,0,1.4,1],needles:[.85,0,1.2,1]},bo=Object.keys(mf),sv=`const vec4 SURF[${bo.length}] = vec4[${bo.length}](${bo.map(s=>`vec4(${mf[s].map(t=>t.toFixed(2)).join(",")})`).join(",")});`,bi=`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform mat4 uView, uProj; uniform vec3 uCam; uniform float uTime; uniform vec4 uWind;`,Vs=`
uniform vec3 uSunDir, uSunCol, uSky, uHorizon, uBounce, uFogCol; uniform vec4 uFog; uniform mat4 uSM0, uSM1; uniform sampler2DShadow tS0, tS1; uniform sampler2D tLight; uniform vec4 uLR; uniform vec4 uShade; uniform float uExpo; uniform vec4 uCloud;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float pcf(sampler2DShadow s, vec3 c, float r){
#ifdef LOW
  return texture(s, c);
#else
  float a = h21(gl_FragCoord.xy) * 6.283; vec2 d = vec2(cos(a), sin(a)) * r, e = vec2(-d.y, d.x);
  return (texture(s, c) + texture(s, c + vec3(d, 0)) + texture(s, c - vec3(d, 0)) + texture(s, c + vec3(e*.62, 0)) + texture(s, c - vec3(e*.62, 0))) * .2;
#endif
}
float inBox(vec3 c){ vec2 q = min(c.xy, 1. - c.xy); return smoothstep(0., .02, min(q.x, q.y)) * step(c.z, 1.); }
float shadowAt(vec3 w, vec3 n){
  vec3 p = w + n * uShade.y; vec3 a = (uSM0 * vec4(p, 1)).xyz, b = (uSM1 * vec4(p, 1)).xyz; float s = 1.;
  s = min(s, mix(1., pcf(tS0, a, uShade.z), inBox(a))); s = min(s, mix(1., pcf(tS1, b, uShade.w), inBox(b)));
  float c = vn(w.xz * uCloud.y + uTime * uCloud.zw); return s * mix(1., smoothstep(.3, .62, c), uCloud.x);
}
vec3 envAt(vec3 d, float rough){ float y = d.y; vec3 c = mix(uHorizon, uSky, smoothstep(-.05, .75, y)); c = mix(c, uBounce, smoothstep(.12 + rough*.3, -.5, y)); float s = max(dot(d, uSunDir), 0.); return c + uSunCol * (pow(s, mix(180., 6., rough)) * mix(1.6, .12, rough)); }
vec3 lampAt(vec3 w, vec3 n){ vec2 q = (w.xz + n.xz * .7 - uLR.xy) / uLR.zw; vec4 l = texture(tLight, q); return l.rgb * (.55 + .45 * clamp(n.y * .4 + .6, 0., 1.)) * clamp(1.15 - (w.y - l.a) * .16, .15, 1.); }
vec3 fogged(vec3 c, vec3 w){ float d = length(w - uCam); float f = 1. - exp(-max(d - uFog.x, 0.) * uFog.y); float low = smoothstep(uFog.z, uFog.z - uFog.w, w.y); f = clamp(f + low * .85, 0., 1.); vec3 v = normalize(w - uCam); vec3 fc = uFogCol + uSunCol * pow(max(dot(v, uSunDir), 0.), 8.) * .1; return mix(c, fc, f); }
vec3 toneMap(vec3 x){ x *= uExpo; x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); return pow(clamp(x, 0., 1.), vec3(1. / 2.2)); }
vec3 lin(vec3 c){ return c * c * (c * .305306011 + .682171111) + c * .012522878; }
// the painted-surface model: soft sun, sky light under baked shade, a highlight, a rim from the sky
vec3 surface(vec3 al, vec3 n, vec3 v, vec3 w, float rough, float metal, float ao, float sss, float sh, out float glint){
  float nl = dot(n, uSunDir), nv = clamp(dot(n, v), 0., 1.); float d = clamp((nl + sss) / (1. + sss), 0., 1.); d *= mix(1., d, sss); vec3 sun = uSunCol * sh;
  vec3 sky = mix(uBounce, mix(uHorizon, uSky, clamp(n.y, 0., 1.)), n.y * .5 + .5); float a2 = ao * ao; vec3 amb = sky * mix(ao, a2, .4);
  vec3 lamp = lampAt(w, n); vec3 dif = al * (1. - metal) * (sun * d * mix(.55, 1., ao) + amb + lamp * mix(.5, 1., ao));
  dif += al * sun * sss * .35 * pow(clamp(dot(-v, uSunDir) * .5 + .5, 0., 1.), 3.) * (1. - metal);
  vec3 hv = normalize(uSunDir + v); float nh = clamp(dot(n, hv), 0., 1.), a = rough * rough, q = nh * nh * (a * a - 1.) + 1.; float D = a * a / (3.14159 * q * q + 1e-5); float k = a * .5 + .1; float G = 1. / ((nv * (1. - k) + k) * (max(nl, 0.) * (1. - k) + k) * 4. + .02);
  vec3 f0 = mix(vec3(.035), al, metal); float fr = pow(1. - nv, 5.); vec3 F = f0 + (1. - f0) * fr * (1. - rough * .7); vec3 sp = sun * F * min(D * G, 12.) * max(nl, 0.);
  vec3 r = reflect(-v, n); vec3 env = envAt(r, rough) * mix(.35, 1., ao) * ao; vec3 rf = env * F * mix(1., 1.15, metal) + lamp * F * .7;
  vec3 rim = mix(uSky, uSunCol, .35 + .35 * nl) * pow(1. - nv, 3.5) * ao * .22 * (1. - metal * .5) * smoothstep(-.4, .5, n.y + .3);
  glint = clamp((max(sp.r, sp.g) - .9) * .5, 0., 1.); return dif + sp + rf + rim * (al * .7 + .3);
}`,gf=`
vec3 bump(vec3 n, vec3 w, vec2 uv, vec2 t){ vec3 p1 = dFdx(w), p2 = dFdy(w); vec2 u1 = dFdx(uv), u2 = dFdy(uv); vec3 a = cross(p2, n), b = cross(n, p1); vec3 T = a * u1.x + b * u2.x, B = a * u1.y + b * u2.y; float m = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return normalize(n + (T * t.x + B * t.y) * m); }`,xf="in vec4 aP, aN, aC, aK; in vec2 aUV; uniform vec3 uLo, uSz;",rv="uniform highp sampler2D tB; mat4 boneM(float b, int r){ int x = int(b + .5) * 3; vec4 a = texelFetch(tB, ivec2(x, r), 0), c = texelFetch(tB, ivec2(x + 1, r), 0), d = texelFetch(tB, ivec2(x + 2, r), 0); return mat4(a.x, c.x, d.x, 0, a.y, c.y, d.y, 0, a.z, c.z, d.z, 0, a.w, c.w, d.w, 1); }",vf=`
in vec4 iPos, iRot; // place and size; turn (cos, sin), lean, row of bones
#ifdef SKIN
in vec4 iFx, iTint; ${rv}
#else
in vec4 iTint;
#endif
void place(out vec3 w, out vec3 n){
  vec3 p = uLo + aP.xyz * uSz; n = aN.xyz;
#ifdef SKIN
  int row = int(iRot.w + .5); mat4 m = boneM(aK.x, row) * (aK.z / 255.) + boneM(aK.y, row) * (1. - aK.z / 255.); p = (m * vec4(p, 1)).xyz; n = mat3(m) * n;
#endif
  p *= iPos.w; float c = iRot.x, s = iRot.y; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); n = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
#ifndef SKIN
  float lean = iRot.z; p.x += p.y * lean;
#endif
  w = p + iPos.xyz;
#ifdef WIND
  float g = aK.x / 255.; float ph = dot(iPos.xz, vec2(.35, .27)); float gust = sin(uTime * uWind.z + ph) * .5 + sin(uTime * uWind.z * 2.7 + ph * 2.3 + w.y) * .28 + .45; float fl = sin(uTime * 6.3 + dot(w, vec3(5.1, 3.7, 4.3))) * .16;
  w.xz += uWind.xy * (gust + fl) * g * iPos.w; w.y -= gust * g * .1 * length(uWind.xy);
#endif
}`,yf=`${bi} ${xf} ${vf} ${sv}
out vec3 vW, vN; out vec2 vUV; out vec4 vC; flat out vec4 vS; flat out float vL; out float vGlow;
#ifdef SKIN
out vec4 vFx; out vec3 vL0;
#endif
void main(){ vec3 w, n; place(w, n); vW = w; vN = n; vUV = aUV / 1024.; int k = int(aK.w + .5); vL = float(k); vS = SURF[k]; vC = vec4(aC.rgb * iTint.rgb, aC.a); vGlow = aN.w * iTint.a;
#ifdef SKIN
  vFx = iFx; vL0 = uLo + aP.xyz * uSz;
#endif
  gl_Position = uProj * uView * vec4(w, 1); }`,_f=`${bi} uniform sampler2DArray tM; ${Vs} ${gf}
in vec3 vW, vN; in vec2 vUV; in vec4 vC; flat in vec4 vS; flat in float vL; in float vGlow; out vec4 o; uniform float uCut; 
#ifdef SKIN
in vec4 vFx; in vec3 vL0;
#endif
void main(){
#ifdef SKIN
  float grain = vn(vL0.xy * 14. + vL0.z * 9.); if (vFx.y > 0. && grain < vFx.y * 1.08) discard; if (vFx.y < 0. && vL0.y > -vFx.y + (grain - .5) * .22) discard;
#endif
  if (vW.y > uCut) discard;
  vec3 v = normalize(uCam - vW); vec3 n = normalize(vN); vec4 t = texture(tM, vec3(vUV, vL)); vec2 b = (t.rg * 2. - 1.) * vS.z;
  n = bump(n, vW, vUV, -b); float tone = mix(1., t.b * 2., vS.w * .85); vec3 al = lin(clamp(vC.rgb, 0., 1.)) * tone; float rough = clamp(vS.x + (.5 - t.a) * .35, .08, 1.), metal = vS.y; float ao = vC.a * mix(1., t.a * .6 + .62, .7);
#ifdef SKIN
  al = mix(al, vec3(.006, .007, .012) + al * .05, vFx.z); rough = mix(rough, .22, vFx.z * .8); metal *= 1. - vFx.z; al = mix(al, vec3(.55, .72, .85), vFx.w * .6);
#endif
  float sss = vL < 1.5 && vL > .5 ? .35 : (vL > 17.5 && vL < 20.5) || vL > 33.5 ? .5 : 0.; float g; float sh = shadowAt(vW, normalize(vN)); vec3 c = surface(al, n, v, vW, rough, metal, ao, sss, sh, g);
#ifdef SKIN
  { float nv = clamp(dot(n, v), 0., 1.); c += (mix(uSky, uSunCol, .45) * pow(1. - nv, 2.4) * (.55 + .45 * n.y) * .5) * (al * .7 + .06) + al * (uSky + uBounce) * .22 * ao; }
#endif
  c = mix(c, al * 2.1, min(vGlow * 1.2, 1.)); float gl = clamp(vGlow * 1.1 + g * .55, 0., 1.);
#ifdef SKIN
  if (vFx.y > 0.) { float e = smoothstep(.12, 0., grain - vFx.y * 1.08); c = mix(c, vFx.z > .5 ? vec3(.0) : vec3(1.6, .7, .22), e * .85); gl = max(gl, e * .5 * (1. - vFx.z)); }
  c = mix(c, vec3(1.5, 1.35, 1.15), vFx.x * .6);
#endif
  o = vec4(toneMap(fogged(c, vW)), gl);
}`,bf=`${bi} ${xf} ${vf} void main(){ vec3 w, n; place(w, n); gl_Position = uProj * uView * vec4(w, 1); }`,Hl="precision mediump float; void main(){}",wf=`${bi} in vec3 position; in vec3 normal; in vec4 aC, aW; out vec3 vW, vN; out vec4 vC, vB; void main(){ vW = position; vN = normal; vC = aC; vB = aW; gl_Position = uProj * uView * vec4(position, 1); }`,Sf=`${bi} uniform sampler2DArray tM; ${Vs} ${gf}
in vec3 vW, vN; in vec4 vC, vB; out vec4 o; uniform vec4 uGL, uGS; uniform vec3 uG0, uG1, uG2, uG3; uniform vec4 uRough; uniform float uWetAll, uSpark; uniform vec4 uRingA[4]; uniform vec4 uRingC[4];
vec4 lay(float k, vec2 uv){ return texture(tM, vec3(uv, k)); }
void main(){
  vec3 N = normalize(vN), v = normalize(uCam - vW); vec2 p = vW.xz; vec3 an = abs(N); float big = vn(p * .23) * .6 + vn(p * .61 + 7.) * .4;
  // the same tile seen at two sizes, mixed by a slow noise, so it never repeats to the eye
  vec2 ug = p * uGS.x; vec4 g0 = mix(lay(uGL.x, ug), lay(uGL.x, ug.yx * .43 + .37), smoothstep(.35, .65, big));
  vec2 up = p * uGS.y; vec4 g1 = lay(uGL.y, up);
  bool xf = an.x > an.z; vec2 ur = (an.y > .72 ? p : (xf ? vec2(p.y, vW.y) : vec2(p.x, vW.y))) * uGS.z; vec4 g2 = lay(uGL.z, ur);
  vec2 ue = p * uGS.w; vec4 g3 = lay(uGL.w, ue);
  float w1 = smoothstep(.36, .64, vB.x + (g1.a - .5) * .5 - (g0.a - .5) * .3 + (big - .5) * .1), w2 = smoothstep(.38, .62, vB.y + (g2.a - .5) * .45), w3 = smoothstep(.4, .6, vB.z + (g3.a - .5) * .4 + (big - .5) * .2);
  vec3 a0 = lin(uG0) * g0.b * 2., a1 = lin(uG1) * g1.b * 2., a2 = lin(uG2) * g2.b * 2., a3 = lin(uG3) * g3.b * 2.;
  vec3 al = mix(mix(mix(a0, a1, w1), a2, w2), a3, w3) * (vC.rgb * 2.); vec2 b = mix(mix(mix(g0.rg, g1.rg, w1), g2.rg, w2), g3.rg, w3) * 2. - 1.; float h = mix(mix(mix(g0.a, g1.a, w1), g2.a, w2), g3.a, w3);
  float rough = mix(mix(mix(uRough.x, uRough.y, w1), uRough.z, w2), uRough.w, w3); vec2 uvb = w2 > .5 ? ur : p; float bs = w2 > .5 ? 1.5 : 1.3; vec3 n = bump(N, vW, uvb, -b * bs);
  float wet = clamp(vB.w + uWetAll, 0., 1.); float pud = smoothstep(.52, .3, h + (1. - wet) * .7 + (1. - N.y) * 2.); al *= mix(1., .55, wet); rough = mix(rough, mix(.42, .06, pud), wet); n = normalize(mix(n, N, pud * .92));
  float ao = vC.a * mix(1., h * .6 + .62, .8); float g; vec3 c = surface(al, n, v, vW, rough, 0., ao, w1 + w2 + w3 < .4 ? .3 : 0., shadowAt(vW, N), g);
  c += uSunCol * uSpark * w3 * step(.988, h21(floor(p * 34.))) * pow(max(0., sin(h21(floor(p * 34.) + 3.) * 40. + dot(v, vec3(40)))), 20.) * 2.;
  float gl = g * .5;
  for (int i = 0; i < 4; i++) { vec4 r = uRingA[i]; if (r.w <= 0.) continue; float d = length(p - r.xy); float e = fwidth(d); float line = smoothstep(r.z + e, r.z, d) * smoothstep(r.z - .07 - e * 1.6, r.z - .05 - e * .8, d); float dash = smoothstep(-.1, .1, sin(atan(p.y - r.y, p.x - r.x) * floor(r.z * 7.) + uTime * 1.2)); float inside = smoothstep(r.z, r.z - .3, d) * (.05 + .1 * smoothstep(r.z - 1.2, r.z, d)); float q = max(line * mix(.45, 1., dash), inside) * r.w; c = mix(c, uRingC[i].rgb * 1.15, q); gl = max(gl, line * r.w * .10); }
  o = vec4(toneMap(fogged(c, vW)), gl);
}`,Mf=`${bi} in vec3 position; void main(){ gl_Position = uProj * uView * vec4(position, 1); }`,Tf=`${bi} in vec3 position; in vec4 aW; in vec2 aUV; out vec3 vW; out vec4 vB; out vec2 vUV; void main(){ vec3 p = position; vB = aW; vUV = aUV; p.y += (sin(p.x * 1.7 + uTime * 1.3) + sin(p.z * 2.1 - uTime * 1.1)) * .012; vW = p; gl_Position = uProj * uView * vec4(p, 1); }`,Ef=`${bi} ${Vs} in vec3 vW; in vec4 vB; in vec2 vUV; out vec4 o; uniform vec3 uDeep, uShallow, uFoam; uniform float uRough, uRain, uFall;
float wav(vec2 p){ return vn(p) * .6 + vn(p * 2.3 + 11.) * .3 + vn(p * 5.1 + 3.) * .1; }
void main(){ vec3 v = normalize(uCam - vW);
  if (uFall > .5) { // falling water: ropes of it, tearing as they drop
    float x = vUV.x, y = vUV.y; float s = uTime * 2.3; float a = vn(vec2(x * 9., y * 1.1 + s)), b = vn(vec2(x * 23. + 5., y * 2.6 + s * 1.5)), c0 = vn(vec2(x * 4., y * .6 + s * .7)); float f = a * .45 + b * .35 + c0 * .35; float edge = smoothstep(0., .12, vB.x) ; float white = smoothstep(.42, .78, f + vB.w * .3); vec3 col = mix(uDeep, uShallow, .2 + f * .8); vec3 lit = (uSunCol * shadowAt(vW, vec3(0, 1, 0)) * .62 + mix(uHorizon, uSky, .5) * .85 + lampAt(vW, vec3(0, 1, 0))); col = mix(lin(col), lin(uFoam), white) * lit; float al = clamp(edge * (.5 + white * .6) * smoothstep(.02, .2, edge * f + edge * .25), 0., 1.); o = vec4(toneMap(fogged(col, vW)) , al * .96); return; }
  vec2 f = vB.yz * 2.; float t = uTime; float p0 = fract(t * .35), p1 = fract(t * .35 + .5); vec2 q = vW.xz; vec2 e = vec2(.06, 0); float mixp = abs(p0 * 2. - 1.);
  #define H(u) mix(wav((u) * 1.7 - f * p0 * 2.6), wav((u) * 1.7 - f * p1 * 2.6 + 5.), mixp)
  float h = H(q), hx = H(q + e.xy), hz = H(q + e.yx); vec3 n = normalize(vec3((h - hx) * uRough, .22, (h - hz) * uRough));
  if (uRain > 0.) { vec2 c = floor(q * 2.4), r = fract(q * 2.4) - .5; float k = h21(c); float ph = fract(t * 1.1 + k); float d = length(r - (vec2(h21(c + 3.), h21(c + 9.)) - .5) * .5); n.xz += normalize(r + 1e-4) * sin((d - ph * .5) * 50.) * smoothstep(.08, 0., abs(d - ph * .5)) * (1. - ph) * uRain * .5; n = normalize(n); }
  float dep = vB.x; float nv = max(dot(n, v), 0.); float fr = .03 + .97 * pow(1. - nv, 5.); vec3 body = mix(lin(uShallow), lin(uDeep), smoothstep(0., 1., dep)); float sh = shadowAt(vW, vec3(0, 1, 0)); vec3 lamp = lampAt(vW, vec3(0, 1, 0)); vec3 c = body * (uSunCol * sh * .7 + mix(uHorizon, uSky, .6) + lamp);
  vec3 r = reflect(-v, n); r.y = abs(r.y); vec3 env = envAt(r, .08); c = mix(c, env + lamp * 1.6 * smoothstep(.35, .8, h), clamp(fr * 1.3, 0., 1.)); vec3 hv = normalize(uSunDir + v); float sp = pow(max(dot(n, hv), 0.), 260.) * 7. * sh; c += uSunCol * sp;
  float sp0 = length(f); vec2 fd = sp0 > .06 ? f / sp0 : vec2(1, 0); vec2 fq = vec2(dot(q, fd) - t * (.35 + sp0 * 1.1), dot(q, vec2(-fd.y, fd.x))); float strk = vn(fq * vec2(1.5, 7.)) * .55 + vn(fq * vec2(3.4, 15.) + 9.) * .45; float shore = smoothstep(.2, .02, dep + (h - .5) * .12); float lace = smoothstep(.52, .72, strk + shore * .3 + vB.w * .34 - .04); float foam = clamp(max(shore * .8, vB.w) * lace, 0., 1.); c = mix(c, lin(uFoam) * (uSunCol * sh * .75 + mix(uHorizon, uSky, .7) + lamp), foam * .92);
  float al = clamp(.55 + dep * 1.2 + foam + fr, 0., 1.) * smoothstep(-.01, .05, dep + foam * .1); o = vec4(toneMap(fogged(c, vW)), al); }`,Af=`${bi} in vec3 position; out vec3 vD; void main(){ vD = position; vec4 p = uProj * vec4(mat3(uView) * position, 1); gl_Position = p.xyww; }`,Rf=`${bi} ${Vs} in vec3 vD; out vec4 o; uniform vec3 uSkyTop, uSkyLow; uniform vec4 uSkyK; // clouds, stars, sun disc, cloud speed
float fb(vec2 p){ float a = 0., w = .5; for (int i = 0; i < 5; i++) { a += vn(p) * w; p = p * 2.03 + 7.1; w *= .5; } return a; }
void main(){ vec3 d = normalize(vD); float y = d.y; vec3 c = mix(uSkyLow, uSkyTop, smoothstep(-.06, .55, y)); float s = max(dot(d, uSunDir), 0.); c += uSunCol * (pow(s, 6.) * .12 + pow(s, 40.) * .22 + smoothstep(.9985, .9992, s) * uSkyK.z * 3.); vec2 p = d.xz / (abs(y) + .16); float k = fb(p * .9 + uTime * uSkyK.w); float cl = smoothstep(.48, .8, k) * uSkyK.x * smoothstep(-.05, .12, y); float lit = smoothstep(.75, .4, fb(p * .9 + uSunDir.xz * .22 + uTime * uSkyK.w)); c = mix(c, mix(uFogCol * .8, uSunCol * .55 + uSkyLow * .6, lit), cl); vec2 g = floor(d.xz / (y + .6) * 90.); float st = step(.9965, h21(g)) * uSkyK.y * (.5 + .5 * sin(uTime * 2. + h21(g + 1.) * 40.)) * smoothstep(.05, .3, y) * (1. - cl); c += st; c = mix(c, uFogCol, smoothstep(.1, -.08, y)); o = vec4(toneMap(c), clamp(pow(s, 60.) * .3 + st * .6, 0., 1.)); }`,Cf="in vec2 position; in vec4 iA, iB; uniform vec4 uLR; out vec2 vQ; out vec4 vCol; void main(){ vQ = position; vCol = vec4(iB.rgb, iA.y); vec2 p = iA.xz + position * iA.w; vec2 q = (p - uLR.xy) / uLR.zw * 2. - 1.; gl_Position = vec4(q, 0, 1); }",kf="precision highp float; in vec2 vQ; in vec4 vCol; out vec4 o; void main(){ float d = length(vQ); float f = clamp(1. - d, 0., 1.); f = f * f * (1. + 2. * f * f); o = vec4(vCol.rgb * f, vCol.a * step(d, 1.) * f); }",Lf="in vec2 position; out vec2 vUV; void main(){ vUV = position * .5 + .5; gl_Position = vec4(position, 0, 1); }",Pf="precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec3 c = vec3(0); float w = 0.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1) * 2. - 1.; vec4 s = texture(t, vUV + d * uPx); float l = max(s.r, max(s.g, s.b)); vec3 k = s.rgb * s.rgb * (s.a * 1.25 + smoothstep(.86, 1., l) * .18); c += k; } o = vec4(c * .25, 1); }",If="precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec3 c = texture(t, vUV).rgb * 4.; c += texture(t, vUV + uPx).rgb + texture(t, vUV - uPx).rgb + texture(t, vUV + vec2(uPx.x, -uPx.y)).rgb + texture(t, vUV + vec2(-uPx.x, uPx.y)).rgb; o = vec4(c / 8., 1); }",zf="precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec2 h = uPx; vec3 c = texture(t, vUV + vec2(-h.x * 2., 0)).rgb + texture(t, vUV + vec2(h.x * 2., 0)).rgb + texture(t, vUV + vec2(0, h.y * 2.)).rgb + texture(t, vUV - vec2(0, h.y * 2.)).rgb; c += (texture(t, vUV + h).rgb + texture(t, vUV - h).rgb + texture(t, vUV + vec2(h.x, -h.y)).rgb + texture(t, vUV + vec2(-h.x, h.y)).rgb) * 2.; o = vec4(c / 12., 1); }",Df=`precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t, tG; uniform vec2 uPx; uniform vec4 uGrade, uLens; uniform vec3 uTintLo, uTintHi, uFlash; uniform float uTime, uAspect;
float hh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){ vec2 uv = vUV; vec3 c;
  // a little of the lens' softness toward the top and foot of the picture, as when a small thing is photographed close
  float b = smoothstep(uLens.y, 1., abs(uv.y - uLens.z) * 2.) * uLens.x; c = texture(t, uv).rgb;
#ifdef BLUR
  if (b > .02) { vec3 s = c; float w = 1.; for (int i = 0; i < 10; i++) { float a = float(i) * 2.399 + hh(uv * 900.) * .6, r = sqrt(float(i) + .6) * b * 1.6; s += texture(t, uv + vec2(cos(a), sin(a)) * r * uPx * 1.6).rgb; w += 1.; } c = s / w; }
#else
  // smooth the stairs left on hard edges
  vec3 L = vec3(.299, .587, .114); float m = dot(c, L), n1 = dot(texture(t, uv + vec2(-.5, -.5) * uPx).rgb, L), n2 = dot(texture(t, uv + vec2(.5, -.5) * uPx).rgb, L), n3 = dot(texture(t, uv + vec2(-.5, .5) * uPx).rgb, L), n4 = dot(texture(t, uv + vec2(.5, .5) * uPx).rgb, L); float lo = min(m, min(min(n1, n2), min(n3, n4))), hi = max(m, max(max(n1, n2), max(n3, n4))); vec2 d = vec2(-((n1 + n2) - (n3 + n4)), (n1 + n3) - (n2 + n4)); if (hi - lo > .09) { float q = 1. / (min(abs(d.x), abs(d.y)) + .03); d = clamp(d * q, -5., 5.) * uPx; c = .5 * (texture(t, uv + d * -.166).rgb + texture(t, uv + d * .166).rgb); }
#endif
  vec3 g = texture(tG, uv).rgb; c = 1. - (1. - c) * (1. - clamp(sqrt(max(g, 0.)) * uGrade.w, 0., 1.));
  float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, uGrade.x); c = (c - .5) * uGrade.y + .5 + uGrade.z; c += uTintLo * (1. - l) * (1. - l) + uTintHi * l * l; vec2 q = (uv - .5) * vec2(uAspect * .72, 1.); c *= 1. - uLens.w * smoothstep(.28, .95, dot(q, q) * 1.9); c += uFlash * (1. - l * .3); c += (hh(uv * vec2(917., 631.) + fract(uTime)) - .5) * .018; o = vec4(clamp(c, 0., 1.), 1); }`,Uf=`${bi}  in vec2 position; in vec4 iA, iB, iC; out vec2 vUV; out vec4 vC; flat out vec2 vK; out vec3 vW; void main(){ // iA place+size, iB colour+alpha, iC angle, cell, add, stretch
  float a = iC.x, c = cos(a), s = sin(a); vec2 p = position; vec3 R = vec3(uView[0][0], uView[1][0], uView[2][0]), U = vec3(uView[0][1], uView[1][1], uView[2][1]); p.y *= iC.w; p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * iA.w; vec3 w = iA.xyz + R * p.x + U * p.y; vW = w; float k = iC.y; vUV = (vec2(mod(k, 8.), floor(k / 8.)) + (position * vec2(1, -1) * .485 + .5)) / vec2(8., 4.); vC = iB; vK = vec2(iC.z, k); gl_Position = uProj * uView * vec4(w, 1); gl_Position.z -= .0006 * gl_Position.w; }`,Nf=`${bi} ${Vs} uniform sampler2D tP; in vec2 vUV; in vec4 vC; flat in vec2 vK; in vec3 vW; out vec4 o; void main(){ vec4 t = texture(tP, vUV); float a = t.a * vC.a; if (a < .004) discard; vec3 c = lin(vC.rgb) * t.rgb * 1.3; vec3 lit = uSunCol * .52 + mix(uHorizon, uSky, .5) * .8 + lampAt(vW, vec3(0, 1, 0)); c = mix(c * lit, c * 3.2, step(.01, vK.x)); c = toneMap(fogged(c, vW)); o = vec4(c * a, a * (1. - vK.x)); }`,Ff=`${bi} in vec3 position; in vec4 aC; in vec2 aUV; out vec4 vC; out vec2 vUV; out vec3 vW; void main(){ vC = aC; vUV = aUV; vW = position; gl_Position = uProj * uView * vec4(position, 1); }`,Of=`${bi} ${Vs} in vec4 vC; in vec2 vUV; in vec3 vW; out vec4 o; void main(){ float e = 1. - abs(vUV.x * 2. - 1.); float k = smoothstep(0., .55, e); float a = vC.a * k; vec3 c = lin(vC.rgb) * mix(1.2, 3.4, smoothstep(.55, 1., e) * vUV.y); c = toneMap(c); o = vec4(c * a, a * (1. - vUV.y)); }`,Bf=`${bi} in vec2 position; in vec4 iA, iB, iC; out vec2 vUV; out vec4 vC; flat out vec4 vK; out vec3 vW; void main(){ float c = cos(iC.x), s = sin(iC.x); vec2 p = position * iA.w; p = vec2(p.x * c - p.y * s * iC.w, p.x * s + p.y * c * iC.w); vW = iA.xyz + vec3(p.x, .03, p.y); vUV = position; vC = iB; vK = iC; gl_Position = uProj * uView * vec4(vW, 1); gl_Position.z -= .0016 * gl_Position.w; }`,Hf=`${bi} ${Vs} in vec2 vUV; in vec4 vC; flat in vec4 vK; in vec3 vW; out vec4 o; void main(){ float d = length(vUV), a = 0.; float k = vK.y; float an = atan(vUV.y, vUV.x);
  if (k < .5) a = smoothstep(1., 0., d) * smoothstep(1., .2, d); // soft shade
  else if (k < 1.5) { float n = vn(vUV * 5. + vK.z) * .5 + vn(vUV * 13.) * .3; a = smoothstep(.95, .2, d + n * .5 - .1); } // scorch, ink, wet
  else if (k < 2.5) { a = smoothstep(1., .97, d) * smoothstep(.84, .9, d) + smoothstep(.74, .72, d) * smoothstep(.69, .71, d) * step(.2, sin(an * 24. + uTime * 2.)); a += smoothstep(1., 0., d) * .16; } // warning ring
  else if (k < 3.5) { a = smoothstep(1., .9, d) * smoothstep(.62, .86, d); a *= .75 + .25 * sin(an * 3. + uTime * 4.); } // under a chosen one
  else if (k < 4.5) { float f = fract(d * 1. - vK.z); a = smoothstep(vK.z, vK.z - .05, d) * smoothstep(vK.z - .28, vK.z - .04, d) * (1. - vK.z); } // shock
  else { vec2 q = abs(vUV); a = smoothstep(1., .92, max(q.x, q.y)) * (smoothstep(.8, .95, max(q.x, q.y)) + .14 + .3 * step(.5, fract((vUV.x * 3. - abs(vUV.y) * 1.2) - uTime * 1.6))); } // lane
  a *= vC.a; if (a < .003) discard; vec3 c = lin(vC.rgb) * mix(uSunCol * shadowAt(vW, vec3(0, 1, 0)) * .6 + mix(uHorizon, uSky, .6) * .8 + lampAt(vW, vec3(0, 1, 0)), vec3(2.2), step(1.5, k)); o = vec4(toneMap(c) * a, a); }`;var ti={base:"assets/",v:"",async bytes(s){let t=await fetch(ti.base+s+ti.v);if(!t.ok)throw new Error(s+" "+t.status);return new Uint8Array(await t.arrayBuffer())},async gunzip(s){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},async gray(s){let t=new Image;t.src=ti.base+s+ti.v,await t.decode();let e=document.createElement("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d",{willReadFrequently:!0});return i.drawImage(t,0,0),{w:t.width,h:t.height,d:i.getImageData(0,0,t.width,t.height).data}},async rgba(s){let t=new Image;return t.src=ti.base+s+ti.v,await t.decode(),t}},ke={},ov=(s,t,e)=>{let i=(a,l,c,h)=>{let u=new a(e,l,c*h),d=new a(c*h);for(let f=0;f<h;f++)for(let p=0;p<c;p++)d[p*h+f]=u[f*c+p];return d},n=new Je,r=i(Uint16Array,t.p,t.n,3),o=new Uint16Array(t.n*4);for(let a=0;a<t.n;a++)o[a*4]=r[a*3],o[a*4+1]=r[a*3+1],o[a*4+2]=r[a*3+2];return n.setAttribute("aP",new de(o,4,!0)),n.setAttribute("aN",new de(i(Int8Array,t.nr,t.n,4),4,!0)),n.setAttribute("aUV",new de(i(Int16Array,t.uv,t.n,2),2,!1)),n.setAttribute("aC",new de(i(Uint8Array,t.c,t.n,4),4,!0)),n.setAttribute("aK",new de(i(Uint8Array,t.k,t.n,4),4,!1)),n.setIndex(new de(t.w?new Uint32Array(e,t.ix,t.i).slice():new Uint16Array(e,t.ix,t.i).slice(),1)),n.boundingSphere=new di(new V,1e6),n};async function Gl(s){let t=await ti.bytes(s);t[0]===31&&t[1]===139&&(t=await ti.gunzip(t));let e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=t.slice(4+e).buffer;for(let[r,o]of Object.entries(i.models))ke[r]={name:r,lo:o.lo,sz:o.sz,bones:o.bones.map(([a,l,c])=>({name:a,p:l,r:c})),marks:o.marks,geo:o.lod.map(a=>ov(o,a,n)),tris:o.lod.map(a=>a.i/3)};return i.buf=n,i}async function Vh(s=512){let t=bo.length,e=Math.ceil(t/2),i=512/s,n=new Uint8Array(s*s*4*t),r=await Promise.all([ti.gray("mat0.webp"),ti.gray("mat1.webp")]),o=new Float32Array(s*s);for(let l=0;l<t;l++){let c=r[l<e?0:1],h=l%e*512,u=c.w,d=c.d,f=(g,y)=>d[((h+y)*u+g)*4];for(let g=0;g<s;g++)for(let y=0;y<s;y++){let w=y*i,S=g*i;o[g*s+y]=i>1?(f(w,S)+f(w+1,S)+f(w,S+1)+f(w+1,S+1))/4:f(w,S)}let p=l*s*s*4,x=s-1,m=s/512;for(let g=0;g<s;g++)for(let y=0;y<s;y++){let w=(o[g*s+(y+1&x)]-o[g*s+(y-1&x)])*1.35*m,S=(o[(g+1&x)*s+y]-o[(g-1&x)*s+y])*1.35*m;n[p++]=Math.max(0,Math.min(255,128+w)),n[p++]=Math.max(0,Math.min(255,128+S)),n[p++]=f(512+y*i,g*i),n[p++]=o[g*s+y]}}let a=new zs(n,s,s,t);return a.wrapS=a.wrapT=fr,a.minFilter=dn,a.magFilter=we,a.generateMipmaps=!0,a.anisotropy=4,a.needsUpdate=!0,a}var Ge=V,vs=De,wo=320,Ji=96,Wh=mo;var Vl=class{constructor(t,{context:e,quality:i=2,width:n,height:r,ratio:o=1,preserve:a=!1}={}){let l=this.r=new Nl({canvas:t,context:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:a,stencil:!1});l.autoClear=!1,l.info.autoReset=!1,l.sortObjects=!0,this.q=i,this.scene=new Gn,this.shS=new Gn,this.shD=new Gn,this.noCam=new Fs,this.cam=new Ti(32,1,1,260),this.scene.matrixAutoUpdate=!1,this.bones=new Float32Array(Ji*4*wo),this.tB=new Us(this.bones,Ji,wo,Oi,ki),this.tB.needsUpdate=!0,this.free=[];for(let h=wo-1;h>=0;h--)this.free.push(h);let c=h=>({value:h});this.U={uView:c(new vs),uProj:c(new vs),uCam:c(new Ge),uTime:c(0),uWind:c(new ee(.05,.02,1.3,0)),uSunDir:c(new Ge(.4,.7,.3).normalize()),uSunCol:c(new Ge(3,2.7,2.2)),uSky:c(new Ge(.4,.55,.8)),uHorizon:c(new Ge(.6,.6,.6)),uBounce:c(new Ge(.25,.2,.14)),uFogCol:c(new Ge(.6,.65,.7)),uFog:c(new ee(30,.012,-3,4)),uSM0:c(new vs),uSM1:c(new vs),tS0:c(null),tS1:c(null),tLight:c(null),uLR:c(new ee(-32,-22,64,44)),uShade:c(new ee(0,.05,9e-4,.0012)),uExpo:c(1),uCloud:c(new ee(0,.06,.02,.01)),tM:c(null),tB:c(this.tB),tP:c(null),uCut:c(1e3)},this.post={grade:[1.08,1.06,0,.9],lens:[1.6,.55,.5,.42],lo:[0,0,0],hi:[0,0,0],flash:[0,0,0]},this.batches=[],this.lamps=[],this.maxLamps=160,this.sunSpan=[34,24],this.staticDirty=!0,this.shadowEvery=0,this.drawn={calls:0,tris:0},this._quad(),this._shadows(),this._lampPass(),this.resize(n||t.width,r||t.height,o)}mat(t,e,i={},n={},r={}){return this.q<1&&(r={...r,LOW:1}),new ds({glslVersion:Wh,vertexShader:t,fragmentShader:e,uniforms:{...this.U,...n},defines:r,...i})}_quad(){let t=new Je;t.setAttribute("position",new de(new Float32Array([-1,-1,3,-1,-1,3]),2)),t.boundingSphere=new di(new Ge,1e6),this.quad=new He(t),this.quad.frustumCulled=!1,this.qs=new Gn,this.qs.add(this.quad)}_shadows(){let t=i=>{let n=new ri(i,i,{depthBuffer:!0,stencilBuffer:!1,minFilter:Te,magFilter:Te}),r=new an(i,i,Ni);return r.compareFunction=po,r.minFilter=r.magFilter=we,n.depthTexture=r,n},e=[[1024,768],[2048,1024],[2048,1536],[4096,2048]][this.q];this.rtS0?.dispose(),this.rtS1?.dispose(),this.rtS0=t(e[0]),this.rtS1=t(e[1]),this.U.tS0.value=this.rtS0.depthTexture,this.U.tS1.value=this.rtS1.depthTexture,this.U.uShade.value.z=1.3/e[0],this.U.uShade.value.w=1.4/e[1],this.staticDirty=!0}_lampPass(){let t=this.r.extensions.has("EXT_color_buffer_float")||this.r.extensions.has("EXT_color_buffer_half_float");this.rtL=new ri(256,176,{type:t?Fi:Ai,depthBuffer:!1,minFilter:we,magFilter:we}),this.U.tLight.value=this.rtL.texture;let e=new ms;e.setAttribute("position",new de(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),2)),this.lA=new Vn(new Float32Array(this.maxLamps*4),4),this.lB=new Vn(new Float32Array(this.maxLamps*4),4),this.lA.setUsage(Yn),this.lB.setUsage(Yn),e.setAttribute("iA",this.lA),e.setAttribute("iB",this.lB),e.boundingSphere=new di(new Ge,1e6);let i=new ds({glslVersion:Wh,vertexShader:"precision highp float; "+Cf,fragmentShader:kf,uniforms:{uLR:this.U.uLR},transparent:!0,blending:Wn,blendSrc:hn,blendDst:hn,blendEquation:cn,blendSrcAlpha:hn,blendDstAlpha:hn,blendEquationAlpha:Xa,depthTest:!1,depthWrite:!1});this.lampMesh=new He(e,i),this.lampMesh.frustumCulled=!1,this.ls=new Gn,this.ls.add(this.lampMesh)}resize(t,e,i=1){this.w=t,this.h=e,this.ratio=i;let n=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));this.r.setPixelRatio(1),this.r.setSize(n,r,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.rt?.dispose(),this.bl?.forEach(d=>d.dispose()),this.rt=new ri(n,r,{samples:this.q>=2&&!this.noMsaa?4:0,minFilter:we,magFilter:we,depthBuffer:!0,stencilBuffer:!1}),this.W=n,this.H=r,this.bl=[];let o=this.q>=1?this.q>=2?5:4:0,a=n>>1,l=r>>1;for(let d=0;d<o;d++)this.bl.push(new ri(Math.max(2,a),Math.max(2,l),{depthBuffer:!1,minFilter:we,magFilter:we})),a>>=1,l>>=1;let c="precision highp float; "+Lf,h=(d,f,p={})=>new ds({glslVersion:Wh,vertexShader:c,fragmentShader:d,uniforms:f,defines:p,depthTest:!1,depthWrite:!1}),u=()=>({value:new re});this.pB??=h(Pf,{t:{value:null},uPx:u()}),this.pD??=h(If,{t:{value:null},uPx:u()}),this.pU||(this.pU=h(zf,{t:{value:null},uPx:u()}),Object.assign(this.pU,{transparent:!0,blending:Wn,blendSrc:hn,blendDst:hn})),this.pF?.dispose(),this.pF=h(Df,{t:{value:null},tG:{value:null},uPx:u(),uGrade:{value:new ee},uLens:{value:new ee},uTintLo:{value:new Ge},uTintHi:{value:new Ge},uFlash:{value:new Ge},uTime:this.U.uTime,uAspect:{value:t/e}},this.q>=2?{BLUR:1}:{}),this.black??=(()=>{let d=new Us(new Uint8Array([0,0,0,255]),1,1);return d.needsUpdate=!0,d})()}setQuality(t){t!==this.q&&(this.q=t,this._shadows(),this.resize(this.w,this.h,this.ratio))}row(){return this.free.pop()??0}freeRow(t){this.free.push(t)}batch(t,e,i={}){let n=typeof t=="string"?ke[t]:t;if(!n)throw new Error("no model "+t);let r=n.geo[Math.min(i.lod||0,n.geo.length-1)],o=n.geo[Math.min(i.shLod??n.geo.length-1,n.geo.length-1)],a={},l=i.skin?["iPos","iRot","iFx","iTint"]:["iPos","iRot","iTint"];for(let m of l)a[m]=new Vn(new Float32Array(e*4),4),a[m].setUsage(i.still?kl:Yn);let c=m=>{let g=new ms;g.index=m.index;for(let y in m.attributes)g.setAttribute(y,m.attributes[y]);for(let y of l)g.setAttribute(y,a[y]);return g.boundingSphere=new di(new Ge,1e6),g.instanceCount=0,g},h={};i.skin&&(h.SKIN=1),i.wind&&(h.WIND=1),i.flip&&(h.FLIP=1);let u={uLo:{value:new Ge(...n.lo)},uSz:{value:new Ge(...n.sz)}},d=i.flip?oi:ln,f=new He(c(r),this.mat(yf,_f,{side:d},u,h));f.frustumCulled=!1,f.renderOrder=i.order??0,f.matrixAutoUpdate=!1,this.scene.add(f);let p=null;i.noShadow||(p=new He(c(o),this.mat(bf,Hl,{side:i.flip?oi:ln,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3},u,h)),p.frustumCulled=!1,p.matrixAutoUpdate=!1,(i.still?this.shS:this.shD).add(p));let x={m:n,mesh:f,sh:p,I:a,cap:e,n:0,skin:!!i.skin,still:!!i.still,tris:r.index.count/3,visible:!0,begin(){x.n=0},add(m,g,y,w,S,E=0,M=0,v=null,T=null){if(x.n>=e)return-1;let L=x.n++*4,R=a.iPos.array,U=a.iRot.array,N=a.iTint.array;if(R[L]=m,R[L+1]=g,R[L+2]=y,R[L+3]=w,U[L]=Math.cos(S),U[L+1]=Math.sin(S),U[L+2]=E,U[L+3]=M,T?(N[L]=T[0],N[L+1]=T[1],N[L+2]=T[2],N[L+3]=T[3]??1):N[L]=N[L+1]=N[L+2]=N[L+3]=1,x.skin){let P=a.iFx.array;v?(P[L]=v[0],P[L+1]=v[1],P[L+2]=v[2],P[L+3]=v[3]):P[L]=P[L+1]=P[L+2]=P[L+3]=0}return x.n-1},end(){f.geometry.instanceCount=x.n,f.visible=x.n>0&&x.visible,p&&(p.geometry.instanceCount=x.n,p.visible=f.visible);for(let m of l){let g=a[m];g.clearUpdateRanges(),g.addUpdateRange(0,x.n*4),g.needsUpdate=!0}}};return this.batches.push(x),x}drop(t){this.scene.remove(t.mesh),t.mesh.material.dispose(),t.mesh.geometry.dispose(),t.sh&&(t.sh.parent?.remove(t.sh),t.sh.material.dispose(),t.sh.geometry.dispose()),this.batches.splice(this.batches.indexOf(t),1)}lamp(t,e,i,n,r,o,a){this.lamps.length<this.maxLamps*8&&this.lamps.push(t,e,i,n,r,o,a)}look(t){let e=this.U,i=(n,r)=>r&&e[n].value.set(...r);i("uSunCol",t.sun),i("uSky",t.sky),i("uHorizon",t.horizon),i("uBounce",t.bounce),i("uFogCol",t.fog),i("uFog",t.fogK),i("uCloud",t.cloud),i("uWind",t.wind),t.dir&&e.uSunDir.value.set(...t.dir).normalize(),t.expo&&(e.uExpo.value=t.expo),t.grade&&(this.post.grade=t.grade),t.lens&&(this.post.lens=t.lens),t.lo&&(this.post.lo=t.lo),t.hi&&(this.post.hi=t.hi)}_light(t,e,i,n,r,o,a){let l=this.U.uSunDir.value,c=new Ge(l.x,l.y,l.z),h=Math.abs(c.y)>.98?new Ge(0,0,1):new Ge(0,1,0),u=c.clone(),d=new Ge().crossVectors(h,u).normalize(),f=new Ge().crossVectors(u,d),p=0,x=0;for(let T of[-1,1])for(let L of[-1,1])for(let R of[-2,7]){let U=new Ge(T*n,R,L*r);p=Math.max(p,Math.abs(U.dot(d))),x=Math.max(x,Math.abs(U.dot(f)))}let m=new Ge(e,0,i),g=m.dot(d),y=m.dot(f),w=p*2/a,S=x*2/a;g=Math.round(g/w)*w,y=Math.round(y/S)*S;let E=m.dot(u),M=new vs().set(d.x,d.y,d.z,-g,f.x,f.y,f.z,-y,u.x,u.y,u.z,-E-60,0,0,0,1),v=new vs().set(1/p,0,0,0,0,1/x,0,0,0,0,-1/60,-1,0,0,0,1);return o.value.multiplyMatrices(new vs().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),new vs().multiplyMatrices(v,M)),[M,v]}_pass(t,e,i,n){this.U.uView.value.copy(i),this.U.uProj.value.copy(n),this.r.setRenderTarget(e),this.r.clear(!0,!0,!1),this.r.render(t,this.noCam)}render(t){let e=this.r,i=this.U,n=this.cam;if(e.info.reset(),n.updateMatrixWorld(),this.tB.needsUpdate=!0,e.setClearColor(this.clear||0,this.clear?1:0),this.staticDirty){let[h,u]=this._light(this.rtS0,this.mapC?.[0]||0,this.mapC?.[1]||0,this.sunSpan[0],this.sunSpan[1],i.uSM0,this.rtS0.width);this._pass(this.shS,this.rtS0,h,u),this.staticDirty=!1}let r=t||{x:0,z:0,hw:20,hd:13};{let[h,u]=this._light(this.rtS1,r.x,r.z,r.hw,r.hd,i.uSM1,this.rtS1.width);this._pass(this.shD,this.rtS1,h,u)}{let h=this.lamps,u=Math.min(h.length/7,this.maxLamps);for(let d=0;d<u;d++){let f=d*7,p=d*4;this.lA.array.set([h[f],h[f+1],h[f+2],h[f+3]],p),this.lB.array.set([h[f+4],h[f+5],h[f+6],0],p)}this.lA.needsUpdate=this.lB.needsUpdate=!0,this.lampMesh.geometry.instanceCount=u,e.setRenderTarget(this.rtL),e.clear(!0,!1,!1),u&&e.render(this.ls,this.noCam),h.length=0}i.uView.value.copy(n.matrixWorldInverse),i.uProj.value.copy(n.projectionMatrix),i.uCam.value.setFromMatrixPosition(n.matrixWorld),e.setRenderTarget(this.rt),e.clear(!0,!0,!1),e.render(this.scene,this.noCam);let o=(h,u)=>{this.quad.material=h,e.setRenderTarget(u),e.render(this.qs,this.noCam)},a=this.black;if(this.bl.length){let h=this.bl;this.pB.uniforms.t.value=this.rt.texture,this.pB.uniforms.uPx.value.set(1/this.W,1/this.H),o(this.pB,h[0]);for(let u=1;u<h.length;u++)this.pD.uniforms.t.value=h[u-1].texture,this.pD.uniforms.uPx.value.set(1/h[u-1].width,1/h[u-1].height),o(this.pD,h[u]);for(let u=h.length-1;u>0;u--)this.pU.uniforms.t.value=h[u].texture,this.pU.uniforms.uPx.value.set(.5/h[u].width,.5/h[u].height),o(this.pU,h[u-1]);a=h[0].texture}let l=this.pF.uniforms,c=this.post;l.t.value=this.rt.texture,l.tG.value=a,l.uPx.value.set(1/this.W,1/this.H),l.uGrade.value.set(...c.grade),l.uLens.value.set(...c.lens),l.uTintLo.value.set(...c.lo),l.uTintHi.value.set(...c.hi),l.uFlash.value.set(...c.flash),o(this.pF,null),this.drawn.calls=e.info.render.calls,this.drawn.tris=e.info.render.triangles}};var Gf={larchfall:{title:"Larchfall",ground:{layers:[20,21,32,22],scale:[.86,.42,.46,.34],col:["#717c40","#9a7f60","#857b70","#eef3fa"],rough:[.95,.9,.9,.6],spark:1},water:{deep:"#1d4a55",shallow:"#5f9a93",rough:.16},lamp:{r:2.6,c:[.62,.34,.12]},amb:{leaf:2.2,mote:3,mc:"#ffe2b0"},ambTurn:{leaf:3.2,snow:1.5},base:{dir:[-.74,.4,.42],sun:[2.5,1.62,.98],sky:[.24,.32,.52],horizon:[.44,.36,.34],bounce:[.17,.13,.09],fog:[.62,.5,.46],fogK:[34,.012,-1.8,3.2],cloud:[.3,.05,.015,.006],wind:[.06,.03,1.2,0],expo:.92,skyTop:[.16,.28,.55],skyLow:[.95,.62,.42],skyK:[.9,.12,1,.006],grade:[1.1,1.08,0,.9],lens:[.42,.84,.48,.32],lo:[.012,.008,.03],hi:[.03,.012,-.02]},turn:{dir:[-.5,.72,.46],sun:[2.7,2.35,1.85],sky:[.3,.42,.64],horizon:[.42,.45,.46],bounce:[.19,.16,.1],fog:[.62,.68,.74],fogK:[38,.009,-2,3.2],cloud:[.35,.05,.02,.008],wind:[.08,.04,1.5,0],expo:.88,skyTop:[.2,.42,.8],skyLow:[.75,.8,.82],skyK:[.8,0,1,.006],grade:[1.12,1.07,0,.8],lens:[.42,.84,.48,.3],lo:[0,.004,.016],hi:[.014,.008,-.008]}},rootwater:{title:"Rootwater",ground:{layers:[20,21,13,18],scale:[.8,.4,.42,.5],col:["#5d7434","#8a6a48","#6d7563","#6f8a3a"],rough:[.8,.62,.7,.85],wet:.35},water:{deep:"#123f3a",shallow:"#5b9a80",rough:.3,rain:.5},lamp:{r:3,c:[.7,.4,.14]},base:{dir:[.62,.6,.34],sun:[2.55,2,1.12],sky:[.24,.4,.38],horizon:[.36,.44,.32],bounce:[.13,.17,.07],fog:[.5,.62,.5],fogK:[30,.013,-1.2,3],cloud:[.42,.06,.02,.01],wind:[.05,.03,1.1,0],expo:.94,skyTop:[.2,.42,.46],skyLow:[.8,.82,.56],skyK:[.9,.1,1,.006],grade:[1.12,1.1,0,.85],lens:[.42,.84,.48,.3],lo:[0,.012,.012],hi:[.02,.014,-.018]},turn:{dir:[.42,.8,.3],sun:[1.15,1.22,1.06],sky:[.34,.46,.5],horizon:[.34,.42,.42],bounce:[.1,.13,.08],fog:[.42,.52,.52],fogK:[28,.019,-1.4,3.4],cloud:[.55,.05,.05,.02],wind:[.12,.06,1.9,0],expo:.98,skyTop:[.28,.38,.42],skyLow:[.5,.6,.58],skyK:[.6,0,1,.006],grade:[1.12,1.04,0,.9],lens:[.42,.84,.48,.3],lo:[0,.01,.018],hi:[0,.008,0]},amb:{rain:34,rc:"#e2ecd8",mote:5,mc:"#f4e8a0",mist:.8,mistc:"#dfeadc",leaf:.6,lc:["#7aa040","#a8b848","#c8b04a"]},ambTurn:{rain:170,rc:"#d6e6e6",mist:1.6,mistc:"#cfdedc",leaf:1.6,lc:["#7aa040","#a8b848","#c8b04a"],bolt:.5}},mine:{title:"The Mine",nobirds:1,ground:{layers:[21,21,32,9],scale:[.55,.66,.32,.6],col:["#5a4d45","#8a7050","#6c6157","#d8a548"],rough:[.92,.85,.72,.4],wet:.15},water:{deep:"#0c3a3c",shallow:"#3f9a8c",rough:.07},lamp:{r:4.1,c:[1.2,.64,.22]},base:{dir:[-.34,.86,.38],sun:[.62,.74,.92],sky:[.15,.19,.27],horizon:[.13,.13,.15],bounce:[.12,.08,.05],fog:[.045,.06,.085],fogK:[27,.03,-2.5,2.4],cloud:[0,.05,0,0],wind:[0,0,1,0],expo:1.15,skyTop:[.01,.012,.02],skyLow:[.05,.06,.09],skyK:[0,0,0,.006],grade:[1.12,1.12,0,1],lens:[.42,.84,.62,.42],lo:[0,.006,.018],hi:[.03,.014,-.02]},turn:{dir:[-.8,.5,.26],sun:[2.5,1.75,.98],sky:[.18,.2,.26],horizon:[.2,.16,.13],bounce:[.17,.12,.07],fog:[.16,.125,.095],fogK:[27,.02,-2.5,2.4],cloud:[.55,.11,.012,.004],wind:[0,0,1,0],expo:1,skyTop:[.02,.02,.03],skyLow:[.16,.12,.08],skyK:[0,0,0,.006],grade:[1.12,1.12,0,.95],lens:[.42,.84,.56,.38],lo:[.004,.004,.012],hi:[.034,.016,-.02]},amb:{mote:9,mc:"#ffc070",mist:.35,mistc:"#6a6c74"},ambTurn:{mote:22,mc:"#ffd9a0",mist:.9,mistc:"#8a7a68"}},row:{title:"Lantern Row",ground:{layers:[14,15,13,20],scale:[.46,.5,.5,.8],col:["#5d5f68","#a59a8e","#7c7a7c","#54703a"],rough:[.62,.42,.6,.9],wet:.42},water:{deep:"#0c2c38",shallow:"#3a7478",rough:.07},lamp:{r:3.9,c:[1.75,.72,.26]},base:{dir:[-.48,.72,.4],sun:[.62,.84,1.3],sky:[.13,.19,.33],horizon:[.2,.17,.2],bounce:[.13,.09,.07],fog:[.1,.13,.2],fogK:[32,.012,-1.8,3],cloud:[.2,.04,.012,.005],wind:[.05,.03,1.1,0],expo:1.12,skyTop:[.015,.03,.085],skyLow:[.16,.17,.25],skyK:[.35,1,.3,.006],grade:[1.12,1.14,0,1],lens:[.42,.84,.58,.36],lo:[0,.006,.026],hi:[.03,.012,-.02]},turn:{dir:[-.4,.8,.34],sun:[.42,.6,.92],sky:[.14,.2,.32],horizon:[.17,.16,.2],bounce:[.12,.09,.08],fog:[.105,.135,.19],fogK:[29,.02,-1.8,3.2],cloud:[.4,.05,.04,.015],wind:[.11,.05,1.8,0],expo:1.16,skyTop:[.02,.03,.06],skyLow:[.12,.13,.18],skyK:[.5,0,.3,.006],grade:[1.12,1.12,0,1],lens:[.42,.84,.58,.38],lo:[0,.006,.026],hi:[.03,.012,-.02],wet:.95},amb:{petal:3.2,mote:4,mc:"#ffb060",fw:1},ambTurn:{rain:120,rc:"#bcd0ea",petal:1.2,mist:.5,mistc:"#8a94a8",fw:.5}},keep:{title:"Storm Keep",ground:{layers:[20,14,13,18],scale:[.82,.4,.4,.5],col:["#5f6f45","#878a8c","#6d747c","#61723e"],rough:[.8,.6,.66,.85],wet:.45},water:{deep:"#15343f",shallow:"#6f98a4",rough:.5,rain:.8},lamp:null,base:{dir:[.56,.58,-.18],sun:[1.55,1.5,1.42],sky:[.3,.37,.47],horizon:[.36,.38,.4],bounce:[.11,.12,.1],fog:[.47,.53,.58],fogK:[31,.014,-2.6,3.4],cloud:[.5,.05,.06,.02],wind:[.11,.05,1.9,0],expo:.97,skyTop:[.2,.27,.35],skyLow:[.66,.66,.62],skyK:[1,0,1,.02],grade:[1.14,1.04,0,.95],lens:[.42,.84,.5,.34],lo:[0,.008,.02],hi:[.016,.008,-.008]},turn:{dir:[.34,.78,.26],sun:[.86,1.02,1.28],sky:[.21,.28,.4],horizon:[.24,.27,.32],bounce:[.09,.1,.1],fog:[.27,.33,.4],fogK:[28,.021,-2.6,3.6],cloud:[.6,.05,.09,.03],wind:[.18,.08,2.7,0],expo:1.08,skyTop:[.08,.115,.17],skyLow:[.32,.36,.42],skyK:[1,0,.5,.03],grade:[1.15,1.04,0,1],lens:[.42,.84,.56,.4],lo:[0,.008,.024],hi:[.02,.01,-.01]},amb:{rain:70,rc:"#d8e4ec",mist:1.1,mistc:"#dbe4ea",bolt:.5},ambTurn:{rain:230,rc:"#cddcec",mist:1.8,mistc:"#aab8c6",bolt:1.6}}};var lv=/^(larch|pine|bush|tuft|palm|fern|vine|jungle|reed|flag|gate|stall|willow|maple|lilies|bamboo|banner)/,Vf=/^(tuft|fern|reed|lilies)/,cv=/^(tuft|larch|bush|palm|fern|reed|flag|stall|jungle|vine|willow|maple|bamboo|lilies)/,Ws=s=>new V(...[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)/255)),So=class{constructor(t){this.G=t,this.meshes=[],this.batches=[]}async load(t,{props:e=!0}={}){let[i,n]=await Promise.all([e?Gl(`p_${t}.pc`):null,this.read(`m_${t}.pc`)]);this.h=n,this.name=t;let r=this.look=Gf[t],o=n.buf,a=this.G;this.routes=n.routes,this.roads=Object.fromEntries(Object.entries(n.roads).map(([c,h])=>[c,h])),this.spots=n.spots;let l=n.hf;this.hf={...l,d:new Uint16Array(o,l.o,l.nx*l.nz)},this.ground(n.ground,o,r);for(let c of n.water)this.water(c,o,r);return e&&this.props(n.props),this.sky(r),this.apply(r.base),this.lamps=(n.lamps||[]).map(([c,h,u,d,f])=>{let p=Math.cos(d),x=Math.sin(d);return{x:c+.25*f*p,y:h+.93*f,z:u-.25*f*x,on:1,seed:Math.random()*9}}),this}async read(t){let e=await ti.bytes(t);e[0]===31&&e[1]===139&&(e=await ti.gunzip(e));let i=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i)));return n.buf=e.slice(4+i).buffer,n}y(t,e){let i=this.hf,n=Math.max(0,Math.min(i.nx-1.001,(t-i.x)/i.s)),r=Math.max(0,Math.min(i.nz-1.001,(e-i.z)/i.s)),o=n|0,a=r|0,l=n-o,c=r-a,h=i.d,u=a*i.nx+o;return i.lo+i.sz*((h[u]*(1-l)+h[u+1]*l)*(1-c)+(h[u+i.nx]*(1-l)+h[u+i.nx+1]*l)*c)/65535}add(t,e=this.G.scene){return t.frustumCulled=!1,t.matrixAutoUpdate=!1,e.add(t),this.meshes.push([e,t]),t}ground(t,e,i){let n=(d,f,p,x,m=x)=>{let g=new d(e,f,p*x),y=new d(p*m);for(let w=0;w<x;w++)for(let S=0;S<p;S++)y[S*m+w]=g[w*p+S];return y},r=n(Uint16Array,t.p,t.n,3),o=new Float32Array(t.n*3);for(let d=0;d<t.n*3;d++)o[d]=t.lo[d%3]+r[d]/65535*t.sz[d%3];let a=new Je;a.setAttribute("position",new de(o,3)),a.setAttribute("normal",new de(n(Int8Array,t.nr,t.n,3,4),4,!0)),a.setAttribute("aC",new de(n(Uint8Array,t.c,t.n,4),4,!0)),a.setAttribute("aW",new de(n(Uint8Array,t.w,t.n,4),4,!0)),a.setIndex(new de(new Uint32Array(e,t.ix,t.i).slice(),1)),a.boundingSphere=new di(new V,1e5);let l=i.ground,c=()=>new ee(999,999,1,0);this.rings={A:[c(),c(),c(),c()],C:[c(),c(),c(),c()]},this.gu={uGL:{value:new ee(...l.layers)},uGS:{value:new ee(...l.scale)},uG0:{value:Ws(l.col[0])},uG1:{value:Ws(l.col[1])},uG2:{value:Ws(l.col[2])},uG3:{value:Ws(l.col[3])},uRough:{value:new ee(...l.rough)},uWetAll:{value:l.wet||0},uSpark:{value:l.spark||0},uRingA:{value:this.rings.A},uRingC:{value:this.rings.C}};let h=this.add(new He(a,this.G.mat(wf,Sf,{},this.gu)));h.renderOrder=6,this.groundMesh=h;let u=this.add(new He(a,this.G.mat(Mf,Hl,{colorWrite:!1,side:oi,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})),this.G.shS)}water(t,e,i){let n=new Je;n.setAttribute("position",new de(new Float32Array(e,t.p,t.n*3).slice(),3)),n.setAttribute("aW",new de(new Float32Array(e,t.w,t.n*4).slice(),4)),n.setAttribute("aUV",new de(new Float32Array(e,t.uv,t.n*2).slice(),2)),n.setIndex(new de(new Uint32Array(e,t.ix,t.i).slice(),1));let r=i.water,o={uDeep:{value:Ws(r.deep)},uShallow:{value:Ws(r.shallow)},uFoam:{value:Ws(r.foam||"#f2f6f8")},uRough:{value:r.rough??.5},uRain:{value:r.rain||0},uFall:{value:t.kind==="fall"?1:0}},a=this.add(new He(n,this.G.mat(Tf,Ef,{transparent:!0,blending:Wn,blendSrc:so,blendDst:Cn,blendSrcAlpha:Bs,blendDstAlpha:Cn,depthWrite:!1,side:oi},o)));a.renderOrder=t.kind==="fall"?11:10,(this.waters??=[]).push({m:a,u:o,kind:t.kind,ps:n.attributes.position.array})}sky(t){let e=new eo(1,24,14);this.su={uSkyTop:{value:new V},uSkyLow:{value:new V},uSkyK:{value:new ee}};let i=this.add(new He(e,this.G.mat(Af,Rf,{side:ui,depthWrite:!1,depthFunc:ls},this.su)));i.renderOrder=8}props(t){let e=this.G.q;for(let[i,n]of Object.entries(t)){if(!ke[i]){console.warn("no prop",i);continue}let r=Vf.test(i),o=n;r&&e<2&&(o=o.filter((c,h)=>h%(e<1?4:2)===0));let a=/^(larch|pine|jungle|palm|maple|willow|bamboo)/.test(i);if(a){let c=([u,,d])=>Math.abs(u)<20.5&&d>-13&&d<12.5,h=o.filter(u=>!c(u));if(h.length&&this.put(i,h,1,e),o=o.filter(c),!o.length)continue}let l=e>=3||a||r?0:/^(house|gate|belltower|shop|keep|town)/.test(i)?e>=2?0:1:e>=1?0:1;this.put(i,o,l,e)}}put(t,e,i,n){{let r=Vf.test(t),o=this.G.batch(t,e.length,{still:!0,wind:lv.test(t),flip:cv.test(t),lod:i,shLod:1,noShadow:r,order:r?5:3});o.begin();for(let[a,l,c,h,u,d,f,p,x]of e)o.add(a,l,c,h,u,d,0,null,[f,p,x,1]);o.end(),o.list=e,this.batches.push(o)}}prop(t){return this.batches.find(e=>e.m.name===t)}apply(t){this.now={...t},this.G.look(t),this.su&&(this.su.uSkyTop.value.set(...t.skyTop),this.su.uSkyLow.value.set(...t.skyLow),this.su.uSkyK.value.set(...t.skyK)),this.gu&&t.wet!==void 0&&(this.gu.uWetAll.value=t.wet),this.G.staticDirty=!0}blend(t,e,i){let n=(o,a)=>Array.isArray(o)?o.map((l,c)=>l+(a[c]-l)*i):typeof o=="number"?o+(a-o)*i:o,r={};for(let o in t)r[o]=e[o]===void 0?t[o]:n(t[o],e[o]);this.apply(r)}ring(t,e,i,n,r,o=[1,.82,.4]){this.rings.A[t].set(e,i,n,r),this.rings.C[t].set(o[0],o[1],o[2],1)}light(t){let e=this.look.lamp;if(e)for(let i of this.lamps){if(i.on<.01)continue;let n=(1+Math.sin(t*9+i.seed*7)*.04+Math.sin(t*23+i.seed)*.03)*i.on*(this.lampK??1);this.G.lamp(i.x,i.y-.9,i.z,e.r,e.c[0]*n,e.c[1]*n,e.c[2]*n)}}dispose(){for(let[t,e]of this.meshes)t.remove(e),e.geometry.dispose(),e.material.dispose();for(let t of this.batches)this.G.drop(t);this.meshes=[],this.batches=[],this.waters=[]}};var{sin:$n,cos:Tr,sqrt:Mo,min:Xf,max:hv,abs:Wf,PI:qf,atan2:dv,acos:t2}=Math,Ye=new Float64Array(12),Wl=(s,t,e,i,n,r,o,a,l)=>{s[0]=n*r+t*l+e*a-i*o,s[1]=n*o-t*a+e*l+i*r,s[2]=n*a+t*o-e*r+i*l,s[3]=n*l-t*r-e*o-i*a},ge=(s,t=0,e=1)=>s<t?t:s>e?e:s,J=s=>(s=ge(s),s*s*(3-2*s)),D=(s,t,e)=>s+(t-s)*e,ys=(s,t=1.7)=>(s=ge(s)-1,s*s*((t+1)*s+t)+1),fe=(s,t,e,i,n)=>s<t||s>n?0:s<e?J((s-t)/(e-t)):s<i?1:1-J((s-i)/(n-i));function ql(s,t,e=J){if(t<=s[0][0])return s[0][1];for(let i=1;i<s.length;i++)if(t<=s[i][0]){let n=s[i-1],r=s[i],o=(r[2]||e)((t-n[0])/(r[0]-n[0]));return Array.isArray(n[1])?n[1].map((a,l)=>D(a,r[1][l],o)):D(n[1],r[1],o)}return s[s.length-1][1]}var Er=class{constructor(t){this.m=t;let e=this.B=t.bones,i=this.n=e.length;this.i={},e.forEach((o,a)=>this.i[o.name]=a),this.p=Int8Array.from(e,o=>o.p),this.r=new Float32Array(i*3),e.forEach((o,a)=>this.r.set(o.r,a*3)),this.o=new Float32Array(i*3),e.forEach((o,a)=>{for(let l=0;l<3;l++)this.o[a*3+l]=o.r[l]-(o.p>=0?e[o.p].r[l]:0)}),this.q=new Float32Array(i*4),this.d=new Float32Array(i*3),this.s=new Float32Array(i*3),this.wq=new Float32Array(i*4),this.wp=new Float32Array(i*3),this.abs=new Uint8Array(i),this.out=new Float32Array(i*12),this.sp={};let n=o=>this.r.subarray(this.i[o]*3,this.i[o]*3+3),r=(o,a)=>Math.hypot(o[0]-a[0],o[1]-a[1],o[2]-a[2]);this.limb={};for(let[o,a,l,c]of[["armL","armL","foreL","handL"],["armR","armR","foreR","handR"],["legL","legL","shinL","footL"],["legR","legR","shinR","footR"],["fl","fl0","fl1","fl2"],["fr","fr0","fr1","fr2"],["bl","bl0","bl1","bl2"],["br","br0","br1","br2"]])this.i[a]!==void 0&&this.i[c]!==void 0&&(this.limb[o]={a:this.i[a],b:this.i[l],c:this.i[c],la:r(n(a),n(l)),lb:r(n(l),n(c)),ua:this.dir(n(a),n(l)),ub:this.dir(n(l),n(c))});this.reset()}dir(t,e){let i=e[0]-t[0],n=e[1]-t[1],r=e[2]-t[2],o=Math.hypot(i,n,r)||1;return[i/o,n/o,r/o]}has(t){return this.i[t]!==void 0}at(t){let e=this.i[t]*3;return[this.r[e],this.r[e+1],this.r[e+2]]}reset(){let{q:t,d:e,s:i,abs:n,n:r}=this;for(let o=0;o<r;o++)t[o*4]=t[o*4+1]=t[o*4+2]=0,t[o*4+3]=1,e[o*3]=e[o*3+1]=e[o*3+2]=0,i[o*3]=i[o*3+1]=i[o*3+2]=1,n[o]=0;return this.goal={},this}t(t,e=0,i=0,n=0){let r=this.i[t];if(r===void 0)return this;let o=Tr(e/2),a=$n(e/2),l=Tr(i/2),c=$n(i/2),h=Tr(n/2),u=$n(n/2),d=a*l*h+o*c*u,f=o*c*h-a*l*u,p=o*l*u-a*c*h,x=o*l*h+a*c*u,m=this.q,g=r*4;return Wl(Ye,m[g],m[g+1],m[g+2],m[g+3],d,f,p,x),m[g]=Ye[0],m[g+1]=Ye[1],m[g+2]=Ye[2],m[g+3]=Ye[3],this}mv(t,e=0,i=0,n=0){let r=this.i[t]*3;return r===r&&(this.d[r]+=e,this.d[r+1]+=i,this.d[r+2]+=n),this}sc(t,e=1,i=e,n=e){let r=this.i[t]*3;return r===r&&(this.s[r]*=e,this.s[r+1]*=i,this.s[r+2]*=n),this}reach(t,e,i,n,r,o,a){return this.goal[t]=[e,i,n,r,o,a],this}hold(t,e,i,n,r,o,a){return this.goal[t]=[e,i,n,r,o,a,1],this}point(t,e,i,n,r=0,o=1,a=0){let l=this.i[t];return l===void 0?this:(this.goal["@"+t]=[l,e,i,n,r,o,a],this)}_w(t){let e=this.p[t],i=t*3,n=this.wq,r=this.wp,o=this.q;if(e<0){n.set(o.subarray(t*4,t*4+4),t*4);for(let w=0;w<3;w++)r[i+w]=this.o[i+w]+this.d[i+w];return}let a=e*4,l=this.o[i]*this.s[e*3]+this.d[i],c=this.o[i+1]*this.s[e*3+1]+this.d[i+1],h=this.o[i+2]*this.s[e*3+2]+this.d[i+2],u=n[a],d=n[a+1],f=n[a+2],p=n[a+3],x=2*(d*h-f*c),m=2*(f*l-u*h),g=2*(u*c-d*l);if(r[i]=r[e*3]+l+p*x+d*g-f*m,r[i+1]=r[e*3+1]+c+p*m+f*x-u*g,r[i+2]=r[e*3+2]+h+p*g+u*m-d*x,this.abs[t])return;let y=t*4;Wl(Ye,u,d,f,p,o[y],o[y+1],o[y+2],o[y+3]),n[y]=Ye[0],n[y+1]=Ye[1],n[y+2]=Ye[2],n[y+3]=Ye[3]}_frame(t,e,i,n,r){let o=(w,S)=>{let E=[...w],M=S.map((T,L)=>T-E[L]*(S[0]*E[0]+S[1]*E[1]+S[2]*E[2])),v=Math.hypot(...M);if(v<1e-4){M=Wf(E[1])<.9?[0,1,0]:[1,0,0];let T=M[0]*E[0]+M[1]*E[1]+M[2]*E[2];M=M.map((L,R)=>L-E[R]*T),v=Math.hypot(...M)}return M=M.map(T=>T/v),[E,M,[E[1]*M[2]-E[2]*M[1],E[2]*M[0]-E[0]*M[2],E[0]*M[1]-E[1]*M[0]]]},a=o(e,i),l=o(n,r),c=(w,S)=>l[0][w]*a[0][S]+l[1][w]*a[1][S]+l[2][w]*a[2][S],h=c(0,0),u=c(1,1),d=c(2,2),f=h+u+d,p,x,m,g;if(f>0){let w=Mo(f+1)*2;g=w/4,p=(c(2,1)-c(1,2))/w,x=(c(0,2)-c(2,0))/w,m=(c(1,0)-c(0,1))/w}else if(h>u&&h>d){let w=Mo(1+h-u-d)*2;g=(c(2,1)-c(1,2))/w,p=w/4,x=(c(0,1)+c(1,0))/w,m=(c(0,2)+c(2,0))/w}else if(u>d){let w=Mo(1+u-h-d)*2;g=(c(0,2)-c(2,0))/w,p=(c(0,1)+c(1,0))/w,x=w/4,m=(c(1,2)+c(2,1))/w}else{let w=Mo(1+d-h-u)*2;g=(c(1,0)-c(0,1))/w,p=(c(0,2)+c(2,0))/w,x=(c(1,2)+c(2,1))/w,m=w/4}let y=t*4;this.wq[y]=p,this.wq[y+1]=x,this.wq[y+2]=m,this.wq[y+3]=g,this.abs[t]=1}_limb(t,e){let i=this.limb[t];if(!i)return;let{a:n,b:r,c:o}=i,a=this.wp,l=[a[n*3],a[n*3+1],a[n*3+2]],c=[e[0],e[1],e[2]],h=[e[3]??0,e[4]??0,e[5]??(t[0]==="a"?-1:1)];if(e[6]){let N=this.i.chest??this.i.body,P=this.rot(N,c);c=[P[0]+a[N*3],P[1]+a[N*3+1],P[2]+a[N*3+2]],h=this.rot(N,h)}let u=c[0]-l[0],d=c[1]-l[1],f=c[2]-l[2],p=Math.hypot(u,d,f)||1e-4,x=(i.la+i.lb)*.999,m=Wf(i.la-i.lb)+.004,g=ge(p,m,x);u/=p,d/=p,f/=p;let y=ge((i.la*i.la+g*g-i.lb*i.lb)/(2*i.la*g),-1,1),w=Mo(1-y*y),S=h[0]*u+h[1]*d+h[2]*f,E=[h[0]-u*S,h[1]-d*S,h[2]-f*S],M=Math.hypot(...E);M<.001&&(E=[0,0,1],M=1),E=E.map(N=>N/M);let v=[u*y+E[0]*w,d*y+E[1]*w,f*y+E[2]*w],T=[l[0]+v[0]*i.la,l[1]+v[1]*i.la,l[2]+v[2]*i.la],L=[l[0]+u*g,l[1]+d*g,l[2]+f*g],R=[(L[0]-T[0])/i.lb,(L[1]-T[1])/i.lb,(L[2]-T[2])/i.lb],U=t[0]==="a"?[0,0,-1]:t[0]==="b"?[0,0,i.ua[2]<0?-1:1]:[0,0,1];if(this._frame(n,i.ua,U,v,E),this._w2(r),this._frame(r,i.ub,U,R,E),this._w2(o),t[0]!=="a"){let N=this.i.hips??this.i.body,P=o*4,F=e[7]||0,W=this.q;if(N!==void 0){let j=N*4,H=dv(2*(this.wq[j+3]*this.wq[j+1]+this.wq[j]*this.wq[j+2]),1-2*(this.wq[j]**2+this.wq[j+1]**2));Wl(Ye,0,$n(H/2),0,Tr(H/2),W[P],W[P+1],W[P+2],W[P+3]),this.wq.set([Ye[0],Ye[1],Ye[2],Ye[3]],P),this.abs[o]=1}}}_w2(t){let e=this.abs[t];this.abs[t]=1,this._w(t),this.abs[t]=e}rot(t,e){let i=t*4,n=this.wq,r=e[0],o=e[1],a=e[2],l=n[i],c=n[i+1],h=n[i+2],u=n[i+3],d=2*(c*a-h*o),f=2*(h*r-l*a),p=2*(l*o-c*r);return[r+u*d+c*p-h*f,o+u*f+h*d-l*p,a+u*p+l*f-c*d]}spot(t,e,i,n){let r=this.i[t]??0,o=this.r,a=this.rot(r,[e-o[r*3],i-o[r*3+1],n-o[r*3+2]]);return[a[0]+this.wp[r*3],a[1]+this.wp[r*3+1],a[2]+this.wp[r*3+2]]}mark(t){let e=this.m.marks[t];return e?this.spot(this.B[e.b].name,...e.p):[0,.6,0]}solve(t=this.out,e=0){let i=this.n,n=this.goal,r={};for(let u in this.limb)n[u]&&(r[this.limb[u].a]=u);let o=[];for(let u=0;u<i;u++){let d=r[u];if(d){this._w2(u),this._limb(d,n[d]);continue}let f=n["@"+this.B[u].name];if(f){this._w2(u);let p=Math.hypot(f[1],f[2],f[3])||1;if(this._frame(u,[0,0,1],[0,1,0],[f[1]/p,f[2]/p,f[3]/p],[f[4],f[5],f[6]]),this.q[u*4+3]!==1){let x=u*4,m=this.wq,g=this.q;Wl(Ye,m[x],m[x+1],m[x+2],m[x+3],g[x],g[x+1],g[x+2],g[x+3]),m[x]=Ye[0],m[x+1]=Ye[1],m[x+2]=Ye[2],m[x+3]=Ye[3]}continue}this.abs[u]?this._w2(u):this._w(u)}let{wq:a,wp:l,r:c,s:h}=this;for(let u=0;u<i;u++){let d=u*4,f=u*3,p=a[d],x=a[d+1],m=a[d+2],g=a[d+3],y=h[f],w=h[f+1],S=h[f+2],E=(1-2*(x*x+m*m))*y,M=2*(p*x-m*g)*w,v=2*(p*m+x*g)*S,T=2*(p*x+m*g)*y,L=(1-2*(p*p+m*m))*w,R=2*(x*m-p*g)*S,U=2*(p*m-x*g)*y,N=2*(x*m+p*g)*w,P=(1-2*(p*p+x*x))*S,F=c[f],W=c[f+1],j=c[f+2],H=e+u*12;t[H]=E,t[H+1]=M,t[H+2]=v,t[H+3]=l[f]-E*F-M*W-v*j,t[H+4]=T,t[H+5]=L,t[H+6]=R,t[H+7]=l[f+1]-T*F-L*W-R*j,t[H+8]=U,t[H+9]=N,t[H+10]=P,t[H+11]=l[f+2]-U*F-N*W-P*j}return t}sway(t,e,i,n,r={}){let o=this.sp[t[0]]??=t.map(()=>[0,0,0,0]),a=r.k??46,l=r.c??7.5,c=r.wind??0;return t.forEach((h,u)=>{let d=o[u],f=1/(1+u*.55),p=ge(n*(r.gain??.5),-.4,1.15)*(u?.55:1)+c*(.5+u*.3)+(r.rest??0),x=ge(-i*(r.gain??.5),-.8,.8)*(u?.5:1);for(let m=0;m<2;m++){let g=Xf(e,.05)/2;d[2]+=((p-d[0])*a*f-d[2]*l)*g,d[3]+=((x-d[1])*a*f-d[3]*l)*g,d[0]+=d[2]*g,d[1]+=d[3]*g}d[0]=ge(d[0],-.5,1.7),d[1]=ge(d[1],-1,1),this.t(h,d[0],0,d[1])}),this}};function Xl(s,t,e={}){let i=e.S??.8,n=e.duty??.62,r=e.lift??.1,o=e.w??1,a=e.hip??.02,l=i*n,c=e.k??1,h=[];for(let[d,f,p]of[["L",1,0],["R",-1,.5]]){let x=s.at("foot"+d),m=(t+p)%1;m<0&&(m+=1);let g,y=0,w=0;if(m<n){let E=m/n;g=l*(.5-E),w=E<.12?-D(e.strike??.35,0,E/.12):E>.62?J((E-.62)/.38)*(e.toe??.75):0,y=w>0?$n(w)*.075:0}else{let E=(m-n)/(1-n),M=J(E);g=D(-l/2,l/2,M),y=$n(E*qf)**.8*r+(1-E)*$n(e.toe??.75)*.075,w=D(e.toe??.75,-(e.strike??.35),J(E*1.1))}let S=x[0]*(e.wide??1)+f*(e.out??0);s.reach("leg"+d,S,x[1]+y*c,x[2]+g*c,f*(e.knee??.12),.1,1),s.t("foot"+d,w*c,f*(e.turn??.12),0),h.push(m)}let u=t*qf*2;return s.mv("hips",$n(u)*(e.sway??.012),(e.bob??.02)*Tr(u*2+(e.bobP??2.6))-(e.sink??.02),e.dz??0),s.t("hips",e.lean??.06,$n(u)*-(e.twist??.12),Tr(u)*a),u}function Yf(s,t,e,i=30,n=!0){let r=new Er(s),o=hv(2,Math.round(e*i))+(n?0:1),a=r.n*12,l=new Float32Array(o*a);for(let c=0;c<o;c++){r.reset();let h=n?c/o:c/(o-1);t(r,h,h*e),r.solve(l,c*a)}return{d:l,n:o,w:a,dur:e,loop:n,fps:i}}function Yl(s,t,e,i,n,r,o){let a=(w,S)=>{let E=w.loop?(S%1+1)%1*w.n:ge(S)*(w.n-1),M=Math.floor(E),v=w.loop?(M+1)%w.n:Xf(M+1,w.n-1);return[M*w.w,v*w.w,E-M]},l=s.bones,c=t*Ji*4,[h,u,d]=a(e,i),f=e.d,p=e.w;if(!n||o<=0){for(let w=0;w<p;w++)l[c+w]=f[h+w]+(f[u+w]-f[h+w])*d;return}let[x,m,g]=a(n,r),y=n.d;for(let w=0;w<p;w++){let S=f[h+w]+(f[u+w]-f[h+w])*d,E=y[x+w]+(y[m+w]-y[x+w])*g;l[c+w]=S+(E-S)*o}}var{sin:X,cos:Hi,PI:Bi,max:Gi,min:To,abs:Ar}=Math,Tt=Bi*2,Ut={},Kn=(s,t)=>Ut[s]=t,Ee=(s,t,e)=>({d:s,f:t,loop:!0,...e}),Et=(s,t,e)=>({d:s,f:t,loop:!1,...e});function zt(s,t,e={}){let i=X(t*Tt);s.mv("hips",e.shift??0,(e.sink??-.012)+i*.004,e.dz??0).t("hips",e.lean??.02,e.yaw??0,e.roll??0).t("chest",.02+i*.018,e.twist??0,0);for(let[n,r]of[["L",1],["R",-1]]){let o=s.at("foot"+n);s.reach("leg"+n,o[0]*(e.wide??1.1),o[1],o[2]+(e.split??.02)*r*(e.fore??1),r*.16,.1,1).t("foot"+n,0,r*(e.turn??.2)+(e.yaw??0)*.3,0)}}var Ql=(s,t,e=.7)=>{let i=Ar((t-e+1.5)%1-.5);s.sc("eyes",1,i<.018?.12:1,1)},qs=(s,t,e)=>{t&&s.hold("armL",...t),e&&s.hold("armR",...e)},Zn=(s,t,e={})=>{let i=e.k??.13,n=e.y??0,r=e.x??.235,o=X(t+(e.p??0));e.noL||s.hold("armL",r+.01*o,n+Gi(0,o)*(e.up??.07),.03+o*i,.5,.1,-1),e.noR||s.hold("armR",-r+.01*o,n+Gi(0,-o)*(e.up??.07),.03-o*i,-.5,.1,-1)},Jl={back:(s,t)=>{let e=J(t*1.5),i=t>.62?X((t-.62)/.38*Bi)*.03*(1-t):0;s.t("root",-e*1.5,0,.08*e).mv("root",0,.1*e+X(To(1,t*1.6)*Bi)*.16+i,-.25*e),qs(s,[.34,.1+.12*e,-.02,1,0,0],[-.34,.1+.16*e,-.02,-1,0,0]),s.t("legL",-.5*e,0,.14).t("legR",-.2*e,0,-.2).t("shinL",.7*e).t("head",.25*e,.4*e,0)},spin:(s,t)=>{let e=J(t*1.35);s.t("root",1.35*J((t-.3)*2),e*5.2,0).mv("root",0,X(To(1,t*1.5)*Bi)*.22+.13*J((t-.3)*2),.1*e),qs(s,[.36,.12,.05,1,0,0],[-.36,.06,.05,-1,0,0]),s.t("legL",.3*e,0,.2*e).t("legR",-.35*e).t("shinR",.8*e).t("head",.2*e,.5*e)},crumple:(s,t)=>{let e=J(t*2.1),i=J((t-.42)*2.4);s.mv("hips",.02*e,-.17*e-.03*i,-.03*e).t("hips",.25*e+.9*i,.3*i,.35*i).t("chest",.5*e,0,.15*i).t("head",.45*e,0,.3*i);for(let[n,r]of[["L",1],["R",-1]]){let o=s.at("foot"+n);s.reach("leg"+n,o[0]*1.35,o[1]+.01*i,o[2]-.1*e,r*.3,-.1,1).t("foot"+n,.7*e,r*.3)}qs(s,[.2,-.18*e,.12+.1*i,1,.2,-.5],[-.2,-.18*e,.16+.06*i,-1,.2,-.5])},face:(s,t)=>{let e=J(t*2.4),i=J((t-.25)*2.2),n=J((t-.5)*2)*.12;s.t("root",i*1.48,0,0).mv("root",0,.15*i+X(ge(t*1.5)*Bi)*.08,.1*e+n),s.t("head",-.7*i,.3*i,0),qs(s,[.2,.28*i,.16,1,0,0],[-.22,.3*i,.12,-1,0,0]),s.t("legL",-.15*i).t("legR",.1*i).t("shinL",.5*(1-i)+.1)},sit:(s,t)=>{let e=J(t*2),i=J((t-.5)*2.2);s.mv("hips",0,-.24*e,-.14*e).t("hips",-.25*e-1.15*i,0,.1*i).mv("root",0,.05*i,0).t("chest",.4*e-.3*i).t("head",.35*e-.3*i,.4*i);for(let[n,r]of[["L",1],["R",-1]]){let o=s.at("foot"+n);s.reach("leg"+n,o[0]*1.7,o[1]+.02*e,o[2]+.16*e,r*.3,1,.3).t("foot"+n,-.5*e,r*.4)}qs(s,[.27,-.12*e,-.08*e,1,0,-.6],[-.27,-.12*e,-.1*e,-1,0,-.6])},fly:(s,t)=>{let e=J(t*1.15);s.t("root",-e*1.55-X(t*Bi)*1.2,e*.6,0).mv("root",0,X(ge(t*1.25)*Bi)*.5+.12*e,-.7*e),qs(s,[.33,.16,.1,1,0,0],[-.3,.22,.06,-1,0,0]),s.t("legL",-.8*(1-e)-.2,0,.2).t("legR",-.4,0,-.25).t("shinL",.8*(1-e*.7)).t("shinR",.5)}},qh=(s,t=0,e=0,i=0,n=0,r=0)=>{s.hold("armR",-.115,.085+t,.17+e,-1,-.25,-.4).point("propR",X(n),-X(i),Hi(n)*Hi(i)),s.hold("armL",.055-r*.02,.075+t+r*.05,.335+e-r*.17,1,-.7,-.2)};Kn("sniper",{idle:Ee(3.4,(s,t)=>{zt(s,t,{yaw:.35,split:.07,turn:.25,lean:.03}),s.t("chest",.02,-.2,0).t("head",.02,-.12+X(t*Tt)*.12,0),s.hold("armR",-.17,-.02,.13,-1,-.1,-.6).point("propR",.55,-.35+X(t*Tt)*.02,.75),s.hold("armL",.06,0,.27,1,-.5,-.3),Ql(s,t)}),walk:Ee(.62,(s,t)=>{let e=Xl(s,t,{S:1.25,duty:.5,lift:.13,lean:.2,bob:.035,twist:.16,sink:.03});s.t("chest",.06,.3+X(e)*.1,0).t("head",-.16,-.28,0),s.hold("armR",-.19,-.01,.08+X(e)*.015,-1,.1,-.7).point("propR",.62,.42,.6),s.hold("armL",.07,.05,.23+X(e)*.015,1,-.5,-.2)},{S:1.25}),atk:Et(.8,(s,t)=>{let e=ql([[0,0],[.16,1],[.34,1],[.38,1],[1,0]],t),i=fe(t,.34,.37,.38,.62),n=fe(t,.5,.62,.72,.9);zt(s,0,{yaw:.5*e+.2,split:.12,sink:-.03,lean:.05-i*.16}),s.t("chest",.05-i*.1,-.42*e,0).t("head",.1*e,-.1,-.12*e),qh(s,.02*e,-.05*i,-.02-i*.16+n*.4,0,n)},{hit:.35}),cast:Et(1.5,(s,t)=>{let e=J(t*3.4),i=fe(t,.6,.625,.64,.85),n=J((t-.84)*6),r=e*(1-n);zt(s,0,{yaw:.4,split:.16,sink:-.02-.13*r,lean:.06-i*.25}),s.reach("legR",s.at("footR")[0]*1.2,.075+.02*r,-.2*r-.05,-.5,-.2,1).t("footR",.8*r),s.t("chest",.06-i*.15,-.36,0).t("head",.12*r,-.06,-.16*r),qh(s,.02*r,-.09*i,-i*.25)},{hit:.61}),cast2:Et(.95,(s,t)=>{let e=J(t*3.2),i=fe(t,.5,.53,.55,.8);zt(s,0,{yaw:.4-e*.2,split:.1,sink:-.03,lean:.02-i*.14}),s.t("chest",-.1*e-i*.1,-.35,.08).t("head",-.14*e,0,-.1),qh(s,.05,-.06*i,-.42*e-i*.12)},{hit:.51}),die:Et(1.1,(s,t)=>{Jl.sit(s,t),s.point("propR",.7,-.4*(1-t),.5)}),win:Ee(1.6,(s,t)=>{zt(s,t,{yaw:.2,split:.05}),s.hold("armR",-.19,.16,.1,-1,-.2,-.4).point("propR",.25,.95,.1),s.hold("armL",.24,-.02,.05,.6,0,-1),s.t("head",-.06,X(t*Tt)*.15,0)})});Kn("ken",{idle:Ee(3,(s,t)=>{zt(s,t,{shift:.015,roll:-.04,split:.03,turn:.3}),s.t("head",.02,X(t*Tt)*.2,.05),s.hold("armL",.17,-.09,.13,1,.2,-.5),s.hold("armR",-.2,-.1+X(t*Tt)*.008,.06,-1,.2,-.6),Ql(s,t,.4)}),walk:Ee(.66,(s,t)=>{let e=Xl(s,t,{S:1.2,duty:.52,lift:.12,lean:.14,bob:.04,twist:.2});s.t("chest",.04,-X(e)*-.18,0).t("head",-.08,-X(e)*.06,0),Zn(s,e,{k:.16,up:.1,y:-.05})},{S:1.2}),atk:Et(.85,(s,t)=>{let e=t<.45?t/.45:1,i=J((t-.42)/.16),n=J((t-.7)/.3);zt(s,0,{yaw:D(.45,-.4,i)*(1-n),split:.1,lean:D(-.08,.16,i)*(1-n)});let r=e*Tt*1.5;s.t("chest",0,D(.3,-.35,i)*(1-n),0),t<.45?s.hold("armR",-.2+X(r)*.07,.26,.02+Hi(r)*.09,-1,.1,-.3):s.hold("armR",D(-.2,.02,i),D(.28,.06,i)-.14*n,D(-.04,.3,i)-.2*n,-1,-.3,-.2),s.hold("armL",.2,.02,.16,1,.1,-.5),s.t("head",0,D(-.3,.2,i)*(1-n),0)},{hit:.52}),cast:Et(1.15,(s,t)=>{let e=To(1,t/.5),i=J((t-.48)/.14),n=J((t-.76)/.24),r=e*Tt*2;zt(s,0,{yaw:D(.5,-.5,i)*(1-n),split:.16,sink:-.04,lean:D(-.14,.28,i)*(1-n)}),s.t("chest",D(-.08,.1,i),D(.3,-.4,i)*(1-n),0),t<.5?(s.hold("armR",-.17+X(r)*.1,.3,Hi(r)*.1,-1,.2,-.2),s.hold("armL",.16+X(r)*.05,.16,.14+Hi(r)*.05,1,0,-.4)):(s.hold("armR",D(-.17,-.05,i),D(.3,.1,i)-.16*n,D(-.06,.34,i)-.22*n,-1,-.3,-.2),s.hold("armL",D(.16,.1,i)+.08*n,D(.2,.08,i)-.14*n,D(0,.32,i)-.2*n,1,-.3,-.2))},{hit:.55}),cast2:Et(1.2,(s,t)=>{let e=J(t*3),i=J((t-.42)/.16),n=J((t-.75)/.25);zt(s,0,{split:.18,sink:-.05-.05*i,lean:D(.28*e,-.34,i)*(1-n),dz:-.05*i*(1-n)}),s.t("chest",D(.14*e,-.2,i)*(1-n),0,0).t("head",-.1,0,0);let r=D(.3,.1,i);s.hold("armR",-.07,D(.02,.06,i),r,-1,0,-.5),s.hold("armL",.07,D(.05,0,i),r+.03,1,0,-.5)},{hit:.5}),die:Et(1.1,(s,t)=>Jl.spin(s,t)),win:Ee(1.3,(s,t)=>{zt(s,t,{split:.04});let e=t*Tt*2;s.hold("armR",-.14+X(e)*.05,.32,Hi(e)*.06,-1,.3,0),s.hold("armL",.19,-.02,.1,1,0,-.6),s.t("head",-.08,0,.06)})});var ye=(s,t,e,i={})=>Et(s,(n,r,o)=>{let a=ql(e,r);if(zt(n,0,{yaw:a[6],split:.06+a[10],sink:-.02-a[9],lean:a[8],wide:i.wide??1.2,dz:(a[10]||0)*.4}),n.t("chest",a[8]*.5,a[7],0).t("head",-a[8]*.8,-(a[6]+a[7])*.55,0),n.hold("armR",a[0],a[1],a[2],-1,-.2,-.5).point("propR",a[3],a[4],a[5],...i.up||[0,1,0]),i.two){let l=Math.hypot(a[3],a[4],a[5])||1,c=i.two;n.hold("armL",a[0]+a[3]/l*c+.02,a[1]+a[4]/l*c,a[2]+a[5]/l*c,1,-.3,-.3)}else if(i.L){let l=ql(i.L,r);n.hold("armL",l[0],l[1],l[2],1,-.1,-.5),l.length>3&&n.point("propL",l[3],l[4],l[5])}else n.hold("armL",.22,-.02,.1,1,0,-.6);i.x&&i.x(n,r,o)},{hit:t}),un=(s=.42,t=1)=>[[0,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]],[s*.62,[-.2,.3,-.08,-.1,.75,-.65,.35*t,.35*t,-.14,0,.08]],[s,[-.06,.06,.33,.1,-.25,.95,-.3*t,-.4*t,.22,.05,.14]],[s+.16,[0,-.1,.28,.35,-.75,.5,-.35*t,-.45*t,.24,.06,.14]],[1,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]]],Rr=(s=.42,t=1)=>[[0,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]],[s*.62,[-.33,.12,-.06,-.85,.3,-.35,.5*t,.5*t,0,.03,.06]],[s,[-.02,.06,.34,.2,.05,.98,-.25*t,-.35*t,.12,.05,.12]],[s+.14,[.13,.05,.24,.96,.05,.1,-.5*t,-.6*t,.1,.05,.12]],[1,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]]],Eo=(s=.42,t=1)=>[[0,[-.24,-.04,.1,0,.3,.95,0,0,.04,0,.02]],[s*.62,[-.27,0,-.1,.1,.08,.99,.45*t,.4*t,-.04,.02,.05]],[s,[-.08,.06,.38,.02,0,1,-.35*t,-.45*t,.2,.06,.18]],[s+.12,[-.09,.06,.35,.02,0,1,-.3*t,-.4*t,.18,.06,.17]],[1,[-.24,-.04,.1,0,.3,.95,0,0,.04,0,.02]]],$e=(s,t)=>Kn(s,{idle:Ee(t.id??2.8,(e,i)=>{zt(e,i,{split:.05,turn:.25,lean:.03,...t.st||{}}),(t.pose||bs.blade)(e,i,0),e.t("head",t.hd??.02,X(i*Tt+(t.ph??0))*.16,0),Ql(e,i),t.ix?.(e,i)}),walk:Ee(1,(e,i)=>{let n=Xl(e,i,{S:1.15,duty:.56,lift:.09,lean:.08,...t.g||{}});e.t("chest",.04,X(n)*(t.ct??.12),0).t("head",-(t.g?.lean??.08)*.9,-X(n)*.05,0),(t.pose||bs.blade)(e,i,X(n)),t.wx?.(e,i,n)},{S:t.g?.S??1.15}),...t.m||{},die:t.die,d1:Et(t.dd??1,(e,i)=>{Jl[t.die[0]](e,i),t.dx?.(e,i)}),d2:Et(t.dd??1,(e,i)=>{Jl[t.die[1]||t.die[0]](e,i),t.dx?.(e,i)})}),bs={blade:(s,t,e)=>{s.hold("armR",-.25,-.05+Gi(0,-e)*.04,.1-e*.09,-1,.1,-.6).point("propR",.15,.55,.8),Zn(s,_s(e),{noR:1})},low:(s,t,e)=>{s.hold("armR",-.27,-.09,-.02-e*.1,-1,.1,-.6).point("propR",-.15,-.35,-.9),s.hold("armL",.24,-.06,.1+e*.1,1,.1,-.6)},spear:(s,t,e)=>{s.hold("armR",-.24,-.06,.1-e*.05,-1,.1,-.6).point("propR",.05,.94,.3),s.hold("armL",.23,-.02,.12+e*.06,1,.1,-.6)},shoulder:(s,t,e)=>{s.hold("armR",-.2,.04,.14+e*.02,-1,-.3,-.3).point("propR",.1,.55,-.82),Zn(s,_s(e),{noR:1})},shield:(s,t,e)=>{s.hold("armR",-.27,-.05,.04-e*.08,-1,.1,-.6).point("propR",.1,.7,.7),s.hold("armL",.16,.03+Ar(e)*.01,.2,1,-.3,-.4).point("propL",.1,0,1)},staff:(s,t,e)=>{s.hold("armR",-.27,.02,.17-e*.03,-1,-.2,-.5).point("propR",.02,.99,.1,0,0,-1),Zn(s,_s(e),{noR:1})}},_s=s=>Math.asin(ge(s,-1,1)),jl=(s=.2)=>[[0,[.18,.03,.2,.1,0,1]],[.4,[.17,.06,.24,.1,0,1]],[1,[.18,.03,.2,.1,0,1]]];$e("soldier",{st:{split:.08},pose:bs.shield,g:{S:1.1,lift:.09},die:["back","crumple"],m:{atk:ye(.75,.42,un(),{L:jl()}),atk2:ye(.7,.42,Eo(),{L:jl()})}});$e("shieldman",{st:{split:.1,sink:-.04,wide:1.3},pose:bs.shield,g:{S:1,lift:.07,lean:.05,bob:.025,duty:.62},die:["sit","face"],m:{atk:ye(.8,.42,Eo(),{L:jl()}),atk2:ye(.85,.42,un(),{L:jl()}),bash:ye(.6,.4,[[0,[-.27,-.05,.04,.1,.7,.7,0,0,.04,0,.02]],[.25,[-.3,0,-.06,.1,.7,.7,-.4,-.3,-.1,.03,.04]],[.42,[-.28,-.02,.1,.1,.7,.7,.4,.4,.3,.05,.2]],[1,[-.27,-.05,.04,.1,.7,.7,0,0,.04,0,.02]]],{L:[[0,[.16,.03,.2,.1,0,1]],[.25,[.2,.03,.1,.1,0,1]],[.42,[.1,.06,.38,.05,0,1]],[1,[.16,.03,.2,.1,0,1]]]})}});var uv=(s,t,e)=>{s.hold("armR",-.24,-.02,.12-e*.1,-1,0,-.5).point("propR",-.5,.1,.85,0,1,.3),s.hold("armL",.24,-.02,.12+e*.1,1,0,-.5).point("propL",.5,.1,.85,0,1,.3)};$e("fangirl",{id:2.2,st:{split:.1,turn:.35},pose:uv,ph:1,g:{S:1.25,lift:.11,lean:.12,bob:.03,twist:.2},die:["spin","sit"],m:{atk:Et(.7,(s,t)=>{let e=J((t-.12)/.4);zt(s,0,{split:.1}),s.t("root",0,-e*Tt*(t<.6,1),0);let i=fe(t,0,.2,.5,1);s.hold("armR",-.26-.08*i,.05,.1,-1,0,-.3).point("propR",-.95,.1,.2,0,1,0),s.hold("armL",.26+.08*i,.05,.1,1,0,-.3).point("propL",.95,.1,.2,0,1,0)},{hit:.36}),cast:Et(.75,(s,t)=>{let e=J(t/.28),i=J((t-.3)/.12),n=J((t-.62)/.38);zt(s,0,{yaw:D(.5*e,-.4,i)*(1-n),split:.12,lean:.1*i*(1-n)}),s.t("chest",0,D(.4*e,-.5,i)*(1-n),0),s.hold("armR",D(-.32,.02,i)-.22*n,D(.14,.08,i),D(-.04,.36,i)-.22*n,-1,0,-.4).point("propR",D(-.9,.1,i),.1,D(-.2,1,i)),s.hold("armL",.26,0,.08,1,0,-.5).point("propL",.7,.1,.6)},{hit:.36})}});$e("villager",{ph:2,pose:bs.spear,g:{S:1,lift:.1,lean:.1,bob:.035},die:["sit","back"],m:{atk:ye(.85,.42,Eo(),{two:.2}),atk2:ye(.9,.42,un(.42,.8),{two:.16})}});$e("crew",{pose:(s,t,e)=>Zn(s,_s(e),{y:-.05}),g:{S:.95},die:["sit"],m:{haul:Et(.9,(s,t)=>{let e=J(t*4),i=J((t-.3)/.16),n=J((t-.7)/.3);zt(s,0,{split:.16,sink:-.05*e*(1-n),lean:D(.22*e,-.25,i)*(1-n)});let r=D(.28,.1,i);s.hold("armR",-.07,D(.18,-.02,i)-.05*n,r,-1,0,-.5),s.hold("armL",.07,D(.22,.02,i)-.05*n,r+.02,1,0,-.5),s.t("head",-.1)},{hit:.4}),work:Ee(1.1,(s,t)=>{let e=t*Tt;zt(s,t,{split:.08,lean:.1}),s.hold("armR",-.12,.06+Gi(0,X(e))*.18,.24-Gi(0,X(e))*.08,-1,-.2,-.4).point("propR",.1,.2+X(e)*.8,.9),s.hold("armL",.14,-.02,.22,1,0,-.5),s.t("head",.18,0,0)}),cheer:Ee(.8,(s,t)=>{let e=Ar(X(t*Bi*2));zt(s,t),s.mv("root",0,e*.1,0),s.hold("armR",-.2,.3+e*.05,.06,-1,.2,0),s.hold("armL",.2,.3+e*.05,.06,1,.2,0)})}});Ut.netboy=Ut.trapboy=Ut.tinker=Ut.scribe=Ut.crew;$e("runner",{id:1.3,st:{split:.1,sink:-.05,lean:.16},hd:-.1,pose:(s,t,e)=>{s.hold("armR",-.28,-.02+Gi(0,-e)*.08,.02-e*.2,-1,.2,-.7).point("propR",-.1,-.1,-1),s.hold("armL",.28,-.02+Gi(0,e)*.08,.02+e*.2,1,.2,-.7).point("propL",.1,-.1,-1)},g:{S:1.45,duty:.42,lift:.16,lean:.34,bob:.05,twist:.2,sink:.04,toe:1},die:["fly","face"],dd:.85,m:{atk:ye(.5,.4,Rr(.4),{L:[[0,[.26,0,.05,.1,0,1]],[.4,[.3,.1,-.1,.4,.2,-.6]],[.7,[0,.06,.34,-.6,0,.8]],[1,[.26,0,.05,.1,0,1]]]})}});$e("sword",{id:3.2,st:{yaw:.35,split:.14,sink:-.05,wide:1.3},pose:(s,t,e)=>{s.hold("armR",-.2,0,.17-e*.02,-1,-.2,-.4).point("propR",.25,.5,.82),s.hold("armL",-.11,-.02,.15-e*.02,.6,-.6,-.2)},g:{S:1.05,duty:.64,lift:.05,lean:.08,bob:.01,strike:.1,toe:.4},die:["spin","crumple"],m:{atk:ye(.72,.42,Rr(),{two:-.08}),atk2:ye(.75,.42,un(),{two:-.08}),dodge:Et(.5,(s,t)=>{s.t("root",0,J(t)*Tt,0).mv("root",0,X(t*Bi)*.25,0),zt(s,0,{sink:-.1}),bs.low(s,t,0)})}});$e("trapper",{st:{lean:.14,split:.06},pose:(s,t,e)=>{s.hold("armR",-.27,.04,.15-e*.04,-1,-.2,-.5).point("propR",.05,.97,.2),s.hold("armL",.22,-.08,.14,1,.1,-.6).point("propL",.3,0,.9)},g:{S:.95,duty:.62,lift:.08,lean:.2,bob:.02,k:1},die:["crumple","sit"],m:{atk:ye(.95,.42,Rr(),{two:.18}),cast:Et(.8,(s,t)=>{let e=To(1,t/.5)*Tt*1.5,i=J((t-.48)/.16),n=J((t-.72)/.28);zt(s,0,{yaw:D(-.4,.4,i)*(1-n),split:.1,lean:.1}),t<.5?s.hold("armL",.2+X(e)*.06,.24,Hi(e)*.1,1,.1,-.3):s.hold("armL",D(.2,.02,i)+.18*n,D(.26,.08,i)-.14*n,D(0,.34,i)-.2*n,1,0,-.4),s.hold("armR",-.27,.04,.15,-1,-.2,-.5).point("propR",.05,.97,.2)},{hit:.55})}});$e("kennel",{id:2.4,st:{split:.06,lean:-.03},pose:(s,t,e)=>{s.hold("armR",-.33,-.08,.08-e*.06,-1,.1,-.6).point("propR",-.1,-.2,.95),s.hold("armL",.3,0,.12+e*.05,1,.2,-.5)},g:{S:1.1,duty:.6,lift:.08,lean:.04,bob:.03,hip:.06,sway:.03},die:["back","face"],m:{atk:ye(.8,.44,[[0,[-.3,-.06,.08,0,-.2,.95,0,0,0,0,.02]],[.26,[-.26,.34,-.12,-.1,.8,-.6,.4,.4,-.16,0,.06]],[.44,[-.04,.12,.36,.1,0,1,-.3,-.4,.2,.03,.12]],[.62,[-.02,-.08,.32,.3,-.6,.7,-.3,-.4,.2,.03,.12]],[1,[-.3,-.06,.08,0,-.2,.95,0,0,0,0,.02]]]),cast:Et(.9,(s,t)=>{let e=fe(t,0,.25,.6,1);zt(s,0,{split:.1,lean:.1*e}),s.hold("armL",.16,.1+.06*e,.16+.22*e,1,0,-.4),s.hold("armR",-.3,.16*e,.06,-1,0,-.5).point("propR",-.3,.8,.3),s.t("head",-.16*e)},{hit:.35})}});$e("shield",{id:3,st:{split:.09,sink:-.04,lean:.06,wide:1.25},pose:(s,t,e)=>{s.hold("armR",-.3,-.07,.04-e*.06,-1,.1,-.6).point("propR",-.1,.5,.85),s.hold("armL",.19,0+Ar(e)*.02,.24,1,-.3,-.4).point("propL",.05,0,1)},g:{S:.8,duty:.68,lift:.07,lean:.1,bob:.03,hip:.07,sway:.035},die:["back","face"],dd:1.2,m:{atk:ye(1,.44,un(.44),{L:[[0,[.19,0,.24,.05,0,1]],[.44,[.24,0,.14,.3,0,1]],[1,[.19,0,.24,.05,0,1]]]})}});$e("lantern",{id:3.4,st:{lean:.12,split:.03},hd:.08,pose:(s,t,e)=>{s.hold("armR",-.2,.02,.14,-1,-.2,-.5).point("propR",.12,.72+e*.03,.68,0,.7,-.7),s.hold("armL",-.02,-.08,.2,1,-.2,-.4)},g:{S:.8,duty:.7,lift:.05,lean:.16,bob:.012,strike:.1},die:["crumple","sit"],m:{atk:ye(1,.44,un(.44,.6),{two:-.12}),cast:Et(1,(s,t)=>{let e=fe(t,0,.3,.6,1);zt(s,0,{split:.06,lean:-.06*e}),s.hold("armR",-.12,.1+.2*e,.2,-1,-.2,-.3).point("propR",.05,.95,.3+.2*e,0,.3,-1),s.hold("armL",.12,.06+.2*e,.2,1,-.2,-.3),s.t("head",-.2*e)},{hit:.4})}});$e("brute",{id:2.6,st:{split:.1,sink:-.03,wide:1.25,lean:.1},pose:(s,t,e)=>{s.hold("armR",-.42,-.1,.06-e*.1,-1,.15,-.5).point("propR",-.25,.85,-.5),s.hold("armL",.44,-.14,.06+e*.14,1,.15,-.5)},g:{S:1,duty:.66,lift:.1,lean:.1,bob:.05,hip:.1,sway:.06,twist:.2,wide:1.2},die:["face","back"],dd:1.35,m:{atk:ye(1.2,.5,[[0,[-.42,-.1,.06,-.2,.85,-.4,0,0,.06,0,.02]],[.34,[-.5,.24,-.16,-.7,.6,-.5,.7,.6,-.12,0,.1]],[.5,[-.1,0,.46,.1,-.2,1,-.4,-.5,.26,.08,.2]],[.64,[.16,-.06,.38,.9,-.3,.4,-.7,-.7,.22,.08,.2]],[1,[-.42,-.1,.06,-.2,.85,-.4,0,0,.06,0,.02]]],{L:[[0,[.44,-.14,.06]],[.34,[.4,.1,.22]],[.55,[.5,0,-.2]],[1,[.44,-.14,.06]]]})}});$e("sapper",{id:1.8,st:{split:.05,lean:.08},pose:(s,t,e)=>{s.hold("armR",-.24,.06,.16-e*.03,-1,0,-.5).point("propR",.1,.8,.5),Zn(s,_s(e),{noR:1})},g:{S:.95,duty:.52,lift:.12,lean:.1,bob:.05,hip:.06},die:["fly","spin"],m:{atk:ye(.7,.4,un(.4)),cast:Et(.95,(s,t)=>{let e=J(t/.3),i=J((t-.46)/.14),n=J((t-.72)/.28);zt(s,0,{split:.12,lean:D(-.22*e,.32,i)*(1-n)});let r=D(.34*e,.12,i)-.14*n,o=D(-.1,.36,i)-.2*n;s.hold("armR",-.12,r,o,-1,.2,-.2).point("propR",-.6,.6,.3),s.hold("armL",.12,r,o,1,.2,-.2),t<.6?s.mv("keg",0,.2*e,.18*e):s.sc("keg",.01)},{hit:.56})}});var fv=(s,t,e,i=1)=>{let n=t*Tt*2;s.hold("armR",-.18,-0+Gi(0,X(n))*.16*i,.24,-1,0,-.4).point("propR",.35,.3-X(n)*.6,.8),s.hold("armL",.18,-0+Gi(0,-X(n))*.16*i,.24,1,0,-.4).point("propL",-.35,.3+X(n)*.6,.8)};$e("drummer",{id:1.6,st:{split:.05,lean:-.05},pose:fv,g:{S:1,duty:.56,lift:.15,lean:-.04,bob:.05,hip:.05},die:["back","sit"],m:{atk:ye(.8,.42,un(.42),{L:[[0,[.18,0,.24,-.3,.2,.9]],[.42,[.22,.2,.1,-.3,.8,.3]],[.7,[.02,0,.34,-.3,-.2,.9]],[1,[.18,0,.24,-.3,.2,.9]]]})}});$e("miner",{id:2.7,st:{split:.06,lean:.12},pose:bs.shoulder,g:{S:.95,duty:.6,lift:.08,lean:.14,bob:.03,hip:.05},die:["crumple","back"],m:{atk:ye(1,.46,un(.46),{two:.2}),dig:Ee(.5,(s,t)=>{let e=X(t*Tt);zt(s,0,{split:.1,sink:-.12,lean:.5}),s.hold("armR",-.08,.1+e*.18,.3,-1,0,-.2).point("propR",.1,e*.8,.6),s.hold("armL",.06,.06+e*.16,.3,1,0,-.2)})}});$e("monkey",{id:1.1,st:{split:.04,sink:-.09,lean:.3},hd:-.24,pose:(s,t,e)=>{s.hold("armR",-.27,-.16+Gi(0,-e)*.1,.16-e*.2,-1,.3,-.4),s.hold("armL",.2,.1,.02+e*.06,1,.2,-.5).point("propL",0,1,.1)},g:{S:1.15,duty:.46,lift:.14,lean:.42,bob:.09,twist:.25,sink:.09},ix:(s,t)=>{s.t("tail1",0,0,X(t*Tt)*.4).t("tail2",0,0,X(t*Tt+1)*.5)},wx:(s,t,e)=>{s.t("tail0",-.5).t("tail1",X(e)*.3,0,X(e)*.3).t("tail2",0,0,Hi(e)*.4)},die:["fly","spin"],dd:.8,m:{atk:ye(.55,.4,Rr(.4)),hop:Et(.5,(s,t)=>{s.t("root",-t*Tt,0,0).mv("root",0,X(t*Bi)*.75,0),s.t("legL",-1.4).t("legR",-1.4).t("shinL",1.8).t("shinR",1.8),qs(s,[.12,-.1,.24,1,0,0],[-.12,-.1,.24,-1,0,0])})}});var Jn=(s,t)=>{let e=(n,r,o)=>{for(let[a,l]of Object.entries(o.order??{fl:0,br:.06,fr:.5,bl:.56})){let c=n.at(a+"2"),h=o.duty??.5,u=o.S*h,d=(r+l)%1,f,p=0;if(d<h)f=u*(.5-d/h);else{let x=(d-h)/(1-h);f=D(-u/2,u/2,J(x)),p=X(x*Bi)*(o.lift??.1)}n.reach(a,c[0]*(o.wide??1),c[1]+p,c[2]+f,0,0,a[0]==="f"?-1:1)}},i=(n,r=1)=>{for(let o of["fl","fr","bl","br"]){let a=n.at(o+"2");n.reach(o,a[0]*(t.wide??1),a[1],a[2],0,0,o[0]==="f"?-1:1)}};Kn(s,{idle:Ee(t.id??2.4,(n,r)=>{let o=X(r*Tt);i(n),n.mv("body",0,o*.006-.01,0).t("chest",o*.015).t("neck",-.06+o*.03,X(r*Tt)*.12,0).t("head",.05,X(r*Tt+.6)*.15,0).t("jaw",.12+o*.06),Xh(n,r,t.wag??.25),Ql(n,r),t.ix?.(n,r)}),walk:Ee(1,(n,r)=>{let o=t.g,a=r*Tt;e(n,r,o),n.mv("body",0,X(a*(o.hz??2))*(o.bob??.02)-(o.sink??.01),0).t("body",(o.pitch??.02)*X(a*(o.hz??2)+.7),X(a)*(o.yaw??.05),X(a)*(o.roll??.03)).t("chest",-(o.pitch??.02)*X(a*(o.hz??2))*1.2,-X(a)*(o.yaw??.05)*1.4,0).t("neck",(o.neck??0)+X(a*(o.hz??2)+1)*.06,-X(a)*(o.yaw??.05),0).t("jaw",o.jaw??.15),Xh(n,r,t.wag??.25),t.wx?.(n,r,a)},{S:t.g.S}),atk:Et(t.ad??.6,(n,r)=>{let o=J(r/.3),a=J((r-.3)/.13),l=J((r-.55)/.45);i(n);let c=D(-o,1.2,a)*(1-l);n.mv("body",0,-.03*o*(1-l),c*(t.lunge??.12)).t("body",-c*.08).t("neck",c*(t.nk??.35)).t("head",-c*.2).t("jaw",fe(r,.08,.3,.36,.46)*(t.jaw??.7)),Xh(n,r,.1),t.ax?.(n,r)},{hit:.42}),...t.m||{},die:["side"],d1:Et(t.dd??.9,(n,r)=>{let o=J(r*1.7);n.mv("root",.1*o,(t.fall??.12)*o+X(To(1,r*2)*Bi)*.1,0).t("root",0,.2*o,-1.45*o);for(let a of["fl","fr","bl","br"])n.t(a+"0",(a[0]==="f"?-.5:.5)*o,0,0).t(a+"1",.6*o);n.t("neck",.3*o).t("head",0,.3*o,.2*o).t("jaw",.3*o)}),d2:null}),Ut[s].d2=Ut[s].d1},Xh=(s,t,e)=>{for(let i=0;i<4;i++)s.t("tail"+i,0,X(t*Tt*2-i*.8)*e,0)},tc={fl:0,fr:.12,bl:.52,br:.62};Jn("hound",{g:{S:1.7,duty:.34,lift:.14,order:tc,hz:1,bob:.07,pitch:.2,sink:.03,neck:.1,yaw:0,jaw:.35},wag:.15,jaw:.8,lunge:.2,wx:(s,t,e)=>{s.t("tail0",-.5)}});Jn("towerdog",{g:{S:1.7,duty:.34,lift:.14,order:tc,hz:1,bob:.07,pitch:.18,sink:.03,yaw:0,jaw:.4},wag:.5,jaw:.8,lunge:.2});Jn("greg",{g:{S:1.05,duty:.34,lift:.1,order:tc,hz:1,bob:.08,pitch:.26,sink:.01,yaw:0,jaw:.3},wag:.9,id:1.2,lunge:.16,ix:(s,t)=>s.t("head",0,0,X(t*Tt)*.2)});Jn("bear",{g:{S:1.6,duty:.42,lift:.16,order:tc,hz:1,bob:.08,pitch:.16,sink:.04,yaw:0,roll:.05,jaw:.4},lunge:.2,ad:.85,m:{roar:Et(1.1,(s,t)=>{let e=fe(t,0,.28,.7,1);s.t("body",-.9*e).mv("body",0,.16*e,-.1*e);for(let i of["bl","br"]){let n=s.at(i+"2");s.reach(i,n[0],n[1],n[2]+.1*e,0,0,1)}s.t("fl0",-.5*e).t("fr0",-.5*e).t("neck",.5*e).t("head",-.3*e,X(t*30)*.06*e).t("jaw",.9*e)})}});Jn("goat",{g:{S:1.35,duty:.5,lift:.13,bob:.025,neck:.3,pitch:.04,jaw:0},nk:.7,lunge:.25,jaw:.1,m:{charge:Ee(.5,(s,t)=>{Ut.goat.walk.f(s,t),s.t("neck",.6).t("head",.5)})}});Jn("croc",{g:{S:.95,duty:.62,lift:.07,bob:.01,yaw:.2,roll:.05,pitch:.01,wide:1.25,jaw:.08},wide:1.25,wag:.3,nk:-.25,jaw:1.1,lunge:.3,ad:.8,fall:.18,m:{swim:Ee(1.4,(s,t)=>{let e=t*Tt;s.t("body",0,X(e)*.12,0).t("chest",0,-X(e)*.2,0).t("neck",0,-X(e+.5)*.15,0);for(let i=0;i<4;i++)s.t("tail"+i,0,X(e-i*.9-.6)*.5,0);for(let i of["fl","fr","bl","br"])s.t(i+"0",.9,0,0)})}});Jn("toad",{g:{S:.95,duty:.5,lift:.1,order:{fl:0,fr:.04,bl:.5,br:.54},hz:1,bob:.08,pitch:.16,yaw:0,jaw:0},jaw:1,lunge:.2,nk:.1,fall:.2,ad:.9,ix:(s,t)=>s.sc("jaw",1+Gi(0,X(t*Tt*2))*.22),m:{gulp:Et(1,(s,t)=>{let e=fe(t,.05,.28,.4,.6),i=J((t-.5)*2);s.mv("body",0,.1*e,.25*e).t("body",-.3*e).t("head",-.5*e).t("jaw",.9*e).sc("body",1+.12*i,1+.1*i,1+.1*i);for(let n of["bl","br"]){let r=s.at(n+"2");s.reach(n,r[0],r[1],r[2],0,0,1)}}),full:Ee(1.2,(s,t)=>{s.sc("body",1.14+X(t*Tt)*.03,1.1,1.1).mv("body",0,-.04,0).t("head",.1)})}});Jn("little",{g:{S:.6,duty:.5,lift:.07,bob:.03,roll:.12,pitch:.03,hz:2},id:1.4,lunge:.15,m:{roll:Ee(.5,(s,t)=>{s.t("body",t*Tt,0,0).mv("body",0,.08,0);for(let e of["fl","fr","bl","br"])s.sc(e+"0",.3).sc(e+"1",.3)})}});Ut.littlea=Ut.littleb=Ut.little;var Yh=(s,t,e,i=.8)=>{s.t("wl0",0,0,X(t)*e).t("wr0",0,0,-X(t)*e).t("wl1",0,0,X(t-.9)*e*i).t("wr1",0,0,-X(t-.9)*e*i)},$f=(s,t)=>Kn(s,{walk:Ee(1,(e,i)=>{let n=i*Tt,r=t.glide&&i>.55?0:1;Yh(e,n*t.f,t.k*(t.glide?.4+.6*r:1)),e.mv("body",0,-X(n*t.f)*.03,0).t("body",-.05+X(n)*.04,0,X(n)*.1).t("tail0",X(n*t.f)*.12).t("head",.1)},{S:0}),idle:Ee(3,(e,i)=>{e.t("wl0",.1,-1.15,-.5).t("wr0",.1,1.15,.5).t("wl1",0,-.5,0).t("wr1",0,.5,0).mv("body",0,-.16,0).t("body",-.35),e.t("head",.3,X(i*Tt)>.3?.7:X(i*Tt)<-.6?-.6:0,0)}),down:Ee(.5,(e,i)=>{Yh(e,i*Tt,.3),e.mv("body",0,-.2,0).t("body",.2,0,X(i*Tt)*.3)}),d1:Et(.9,(e,i)=>{Yh(e,i*30,.4*(1-i)),e.t("root",i*3,i*5,0)}),die:["drop"]});$f("swift",{f:3,k:1,glide:0});$f("crow",{f:2,k:.95,glide:1});Ut.swift.d2=Ut.swift.d1;Ut.crow.d2=Ut.crow.d1;Kn("moth",{walk:Ee(1,(s,t)=>{let e=t*Tt*3;s.t("wl",0,0,.25+X(e)*.75).t("wr",0,0,-.25-X(e)*.75).t("vl",0,0,.1+X(e-.6)*.6).t("vr",0,0,-.1-X(e-.6)*.6).mv("body",0,-X(e)*.05,0).t("body",.25,X(t*Tt)*.1,0).t("tail0",X(e)*.15)},{S:0}),d1:Et(1,(s,t)=>{s.t("wl",0,0,.9).t("wr",0,0,-.9).t("root",0,t*7,.3)}),die:["drop"]});Ut.moth.idle=Ut.moth.down=Ut.moth.walk;Ut.moth.d2=Ut.moth.d1;Kn("blot",{idle:Ee(1.8,(s,t)=>{let e=X(t*Tt);s.sc("body",1+e*.04,1-e*.06,1+e*.04).t("head",0,e*.3,0).t("armL",0,0,e*.2).t("armR",0,0,-e*.2)}),walk:Ee(.9,(s,t)=>{let e=t*Tt,i=X(e),n=Hi(e);s.sc("root",1+i*.1,1-i*.12,1+i*.16).mv("body",n*.03,0,i*.06).t("body",.14+i*.12,0,n*.1).t("head",-.1,n*.2,n*.1).t("armL",i*.7).t("armR",-i*.7)},{S:.55}),atk:Et(.8,(s,t)=>{let e=J(t/.3),i=J((t-.3)/.14),n=J((t-.6)/.4),r=D(-e,1.4,i)*(1-n);s.t("body",r*.4).sc("body",1,1+e*.12*(1-i),1).t("armL",-1.6*e*(1-i)+r*.3).t("armR",-1.6*e*(1-i)+r*.3)},{hit:.44}),d1:Et(.8,(s,t)=>{let e=J(t*1.4);s.sc("root",1+e*.9,1-e*.93,1+e*.9)}),die:["melt"]});Ut.blot.d2=Ut.blot.d1;Ut.blotlet=Ut.blot;$e("juno",{id:3.2,st:{split:.08,wide:1.2,lean:-.02},pose:(s,t,e)=>{s.hold("armR",-.45,-.08,.1-e*.12,-1,.15,-.5).point("propR",.1,.1,1),s.hold("armL",.45,-.12,.1+e*.14,1,.15,-.5)},g:{S:1.05,duty:.62,lift:.1,lean:.06,bob:.045,hip:.09,sway:.06,twist:.18},wx:(s,t,e)=>s.t("skb0",.2+X(e*2)*.12),die:["back","back"],dd:1.8,m:{atk:ye(1.1,.44,[[0,[-.45,-.08,.1,.1,.1,1,0,0,0,0,.02]],[.28,[-.5,.12,-.2,.1,.1,1,.6,.6,-.08,.02,.08]],[.44,[-.08,.1,.55,.1,.1,1,-.5,-.6,.2,.05,.2]],[.6,[.02,.06,.5,.1,.1,1,-.55,-.6,.18,.05,.2]],[1,[-.45,-.08,.1,.1,.1,1,0,0,0,0,.02]]],{L:[[0,[.45,-.1,.1]],[.44,[.5,.1,-.16]],[1,[.45,-.1,.1]]]}),throw:Et(1.3,(s,t)=>{let e=J(t/.4),i=J((t-.5)/.14),n=J((t-.78)/.22);zt(s,0,{yaw:D(-.9*e,1.1,i)*(1-n),split:.2,wide:1.35,sink:-.1*e*(1-n),lean:D(.4*e,-.1,i)*(1-n)}),s.t("chest",0,D(-.5*e,.8,i)*(1-n),0),s.hold("armR",D(-.3,-.6,i),D(-.16*e,.3,i)*(1-n)-.08*n,D(.4*e,.1,i),-1,0,-.3),s.hold("armL",D(.2,.62,i)*(1-n)+.45*n,D(-.16*e,.3,i)*(1-n)-.1*n,D(.4*e,.1,i),1,0,-.3),s.t("head",-.2*e,0,0)},{hit:.6}),jar:Et(1.1,(s,t)=>{let e=J(t/.35),i=J((t-.42)/.12),n=J((t-.7)/.3);zt(s,0,{yaw:D(.6*e,-.4,i)*(1-n),split:.14,lean:D(-.16*e,.2,i)*(1-n)}),s.t("chest",0,D(.4*e,-.4,i)*(1-n),0),s.hold("armR",D(-.45,-.36,e)+i*.26*(1-n),D(-.08,.4,e)-.25*i-.2*n,D(.1,-.16,e)+.6*i-.4*n,-1,.1,-.3).point("propR",.1,.1,1),t>.5&&s.sc("propR",.01),s.hold("armL",.44,.04*e,.2,1,0,-.5)},{hit:.48}),roar:Et(1.6,(s,t)=>{let e=fe(t,.05,.25,.8,1);zt(s,0,{split:.1,wide:1.4,lean:-.2*e}),s.t("chest",-.2*e,X(t*40)*.02*e,0).t("head",-.3*e),s.hold("armR",-.45-.15*e,.1*e-.08,.1,-1,0,-.4).hold("armL",.45+.15*e,.1*e-.08,.1,1,0,-.4)})}});Jn("snapper",{id:3.4,g:{S:.9,duty:.72,lift:.1,bob:.02,yaw:.05,roll:.05,pitch:.015,jaw:.05},wag:.2,nk:.15,jaw:1,lunge:.1,dd:2.2,fall:.3,ix:(s,t)=>s.t("tree0",X(t*Tt)*.02,0,X(t*Tt+1)*.03),wx:(s,t,e)=>s.t("tree0",X(e*2)*.04,0,X(e)*.05),m:{shell:Et(4.2,(s,t)=>{let e=fe(t,0,.06,.92,1);s.mv("body",0,-.42*e,0).mv("neck",0,.02*e,-.55*e).mv("head",0,-.1*e,-.35*e).sc("neck",1-.15*e).t("body",0,0,X(t*60)*.012*e);for(let i of["fl","fr","bl","br"])s.sc(i+"0",1-.45*e).mv(i+"0",0,.2*e,0)}),snap:Et(1.3,(s,t)=>{let e=J(t/.55),i=J((t-.62)/.09),n=J((t-.8)/.2);for(let r of["fl","fr","bl","br"]){let o=s.at(r+"2");s.reach(r,o[0],o[1],o[2],0,0,r[0]==="f"?-1:1)}s.mv("neck",0,.06*e*(1-i),D(-.3*e,.35,i)*(1-n)).t("neck",D(-.4*e,.2,i)*(1-n)).t("head",D(.3*e,-.1,i)*(1-n)).t("jaw",D(.9*e,0,i)*(1-n))},{hit:.7}),stomp:Et(1.6,(s,t)=>{let e=J(t/.5),i=J((t-.6)/.1),n=J((t-.8)/.2),r=D(e,-.12,i)*(1-n);s.t("body",-.3*r).mv("body",0,.2*r,0);for(let o of["bl","br"]){let a=s.at(o+"2");s.reach(o,a[0],a[1],a[2],0,0,1)}for(let o of["fl","fr"]){let a=s.at(o+"2");s.reach(o,a[0],a[1]+.55*Gi(0,r),a[2]+.1*Gi(0,r),0,0,-1)}s.t("neck",.2*r).t("jaw",.6*e*(1-n))},{hit:.68}),wake:Et(3,(s,t)=>{let e=1-J((t-.25)*1.6);s.mv("body",0,-.5*e,0).mv("neck",0,0,-.6*e).mv("head",0,-.1*e,-.35*e).t("body",0,0,X(t*50)*.02*(1-t));for(let i of["fl","fr","bl","br"])s.sc(i+"0",1-.5*e).mv(i+"0",0,.2*e,0)})}});Ut.snapper.throw=Ut.snapper.shell;Ut.snapper.roar=Ut.snapper.wake;$e("otto",{id:2.8,st:{split:.1,wide:1.25,lean:.02},pose:(s,t,e)=>{s.hold("armR",-.36,.06,.24+e*.03,-1,-.3,-.3).point("propR",.2,.55,-.8,0,.7,.5),s.hold("armL",.5,-.12,.08+e*.15,1,.15,-.5)},g:{S:1.1,duty:.64,lift:.11,lean:.08,bob:.05,hip:.09,sway:.06,twist:.2},die:["face","face"],dd:1.9,m:{atk:ye(1.2,.46,[[0,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]],[.3,[-.5,.3,-.1,-.3,.7,-.7,.6,.6,-.14,0,.1]],[.46,[-.1,-.02,.5,.1,-.4,.9,-.4,-.5,.3,.08,.2]],[.66,[-.1,-.04,.48,.1,-.45,.9,-.4,-.5,.3,.08,.2]],[1,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]]],{two:.3}),hammer:ye(2.1,.76,[[0,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]],[.35,[-.24,.46,-.1,-.05,.9,-.5,.3,.3,-.24,.02,.1]],[.66,[-.2,.5,-.12,-.05,.9,-.6,.3,.3,-.3,.02,.1]],[.76,[-.08,-.12,.5,.02,-.45,.9,-.1,-.2,.5,.16,.24]],[.88,[-.08,-.12,.5,.02,-.45,.9,-.1,-.2,.48,.16,.24]],[1,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]]],{two:.3}),roar:Et(1.8,(s,t)=>{let e=fe(t,.05,.25,.8,1);zt(s,0,{split:.12,wide:1.4,lean:-.16*e}),s.hold("armR",-.36,.1+.3*e,.1,-1,0,-.3).point("propR",-.1,1,-.1,0,0,-1),s.hold("armL",.5,.1*e,.1,1,0,-.4),s.t("head",-.26*e).t("visor",.9*J((t-.5)*3))})}});Ut.otto.ground=Ut.otto.hammer;{let s=Ut.otto.walk.f;Ut.otto.walk.f=(t,e,i)=>{s(t,e,i)}}var $h=(s,t,e=.55,i=.15)=>s.t("wl",0,-i-X(t)*e,0).t("wr",0,i+X(t)*e,0).t("vl",0,-i-X(t-.7)*e*.8,0).t("vr",0,i+X(t-.7)*e*.8,0),$l=(s,t,e=0)=>{s.hold("armR",-.2-.1*e,0+.25*e,.12,-1,.2,-.4).hold("armL",.2+.1*e,0+.25*e,.12,1,.2,-.4),s.t("ant",X(t*Tt)*.1)};Kn("vesper",{idle:Ee(1.6,(s,t)=>{$h(s,t*Tt*2),$l(s,t),s.mv("root",0,X(t*Tt)*.05,0).t("gown1",.15+X(t*Tt)*.1).t("gown0",.1).t("legL",.3).t("legR",.4)}),walk:Ee(1.4,(s,t)=>{$h(s,t*Tt*2,.6),$l(s,t,.15),s.mv("root",0,X(t*Tt)*.07,0).t("hips",.22).t("gown0",.25+X(t*Tt)*.08).t("gown1",.3+X(t*Tt-.6)*.16).t("head",-.16,X(t*Tt)*.1,0).t("legL",.5).t("legR",.6)},{S:0}),dark:Et(1.3,(s,t)=>{let e=J(t/.5),i=J((t-.68)/.12),n=J((t-.82)/.18),r=D(e,-.4,i)*(1-n);s.t("wl",0,-.9*r,0).t("wr",0,.9*r,0).t("vl",0,-.7*r,0).t("vr",0,.7*r,0),$l(s,t,D(e*1.2,-.3,i)*(1-n)),s.mv("root",0,.2*r,0).t("head",-.25*r).t("gown1",.2)},{hit:.76}),d1:Et(2,(s,t)=>{let e=J(t*1.2);$h(s,t*40,.3*(1-t),.4),s.t("root",1.2*e,t*2.5,0).mv("root",0,.1,0),$l(s,t,.6)}),die:["drop"]});Ut.vesper.atk=Ut.vesper.throw=Ut.vesper.roar=Ut.vesper.dark;Ut.vesper.down=Ut.vesper.idle;Ut.vesper.d2=Ut.vesper.d1;$e("boiler",{id:1.6,st:{split:.1,wide:1.1,sink:-.03},pose:(s,t,e)=>{let i=s.at("handL"),n=s.at("chest");s.hold("armR",-(i[0]-n[0]),i[1]-n[1]+.06,.42-e*.16,-1,.1,-.5),s.hold("armL",i[0]-n[0],i[1]-n[1]+.06,.42+e*.16,1,.1,-.5),s.t("claw0",-.2+X(t*Tt)*.1).t("claw1",.2-X(t*Tt)*.1).t("wheel",t*Tt,0,0)},g:{S:1.35,duty:.68,lift:.16,lean:.06,bob:.05,hip:.08,sway:.07,twist:.12,strike:0,toe:.15,knee:.3},ct:.08,die:["back","back"],dd:2.4,ix:(s,t)=>s.mv("chest",0,X(t*Tt*6)*.006,0),m:{atk:Et(1.3,(s,t)=>{let e=J(t/.4),i=J((t-.44)/.12),n=J((t-.7)/.3);zt(s,0,{split:.2,yaw:D(-.4*e,.5,i)*(1-n),lean:D(-.1*e,.26,i)*(1-n)}),s.hold("armL",D(.95,.4,i)*(1-n)+.95*n,D(.5*e,-.1,i)*(1-n)-.3*n,D(.1,1,i)*(1-n)+.4*n,1,.2,-.4),s.hold("armR",-.95,-.2,.4,-1,.1,-.5),s.t("claw0",-.7*e*(1-i)).t("claw1",.7*e*(1-i))},{hit:.5}),grind:Et(1.5,(s,t)=>{let e=J(t/.5),i=J((t-.62)/.1),n=J((t-.82)/.18);zt(s,0,{split:.2,yaw:D(.5*e,-.5,i)*(1-n),lean:D(-.1*e,.34,i)*(1-n)}),s.hold("armR",D(-1,-.2,i)*(1-n)-.95*n,D(.5*e,-.45,i)*(1-n)-.3*n,D(0,1.1,i)*(1-n)+.4*n,-1,.2,-.4),s.hold("armL",.95,-.2,.4,1,.1,-.5),s.t("handR",0,0,t*40)},{hit:.68}),coal:Et(1,(s,t)=>{let e=fe(t,.1,.4,.6,1);zt(s,0,{split:.14,sink:-.12*e,lean:-.16*e}),s.hold("armR",-1,-.1+.2*e,.2,-1,0,-.4).hold("armL",1,-.1+.2*e,.2,1,0,-.4),s.t("doorl",0,1.6*e,0).t("doorr",0,-1.6*e,0)},{hit:.5}),heat:Et(4.4,(s,t,e)=>{let i=fe(t,0,.08,.9,1);zt(s,0,{split:.14,sink:-.16*i,lean:.22*i}),s.t("head",.4*i,X(e*34)*.05*i,0).t("chest",X(e*50)*.012*i),s.hold("armR",-.8,-.62*i,.5,-1,.3,-.3).hold("armL",.8,-.62*i,.5,1,.3,-.3),s.t("doorl",0,2.2*ys(i),0).t("doorr",0,-2.2*ys(i),0).t("wheel",e*14,0,0)}),roar:Et(2,(s,t)=>{let e=fe(t,.05,.3,.8,1);zt(s,0,{split:.12,lean:-.14*e}),s.hold("armR",-1.05,.3*e,.2,-1,0,-.4).hold("armL",1.05,.3*e,.2,1,0,-.4),s.t("head",-.2*e,X(t*60)*.04*e),s.t("claw0",-.7*e).t("claw1",.7*e).t("doorl",0,.5*e,0).t("doorr",0,-.5*e,0)})}});var jn=(s,t)=>{$e(s,{...t,die:t.die}),Ut[s].dieh=Ut[s].d1,Ut[s].win=t.win?Ee(t.win[0],t.win[1]):Ut[s].idle};jn("emman",{id:3,st:{split:.06,yaw:.15,wide:1.15},pose:(s,t,e)=>{s.hold("armR",-.2,.05,.2+e*.02,-1,-.3,-.3).point("propR",-.05,.5,-.86,0,.8,.4),Zn(s,_s(e),{noR:1,x:.27})},g:{S:1.1,duty:.58,lift:.1,lean:.1,bob:.035,hip:.05},die:["face"],m:{atk:ye(.95,.46,un(.46),{two:.24}),atk2:ye(.95,.46,Rr(.46),{two:.24}),cast:Et(1.1,(s,t)=>{let e=fe(t,0,.3,.66,1);zt(s,0,{split:.2,sink:-.2*e,lean:.5*e}),s.hold("armL",.1,-.12*e,.3*e+.08,1,0,-.3),s.hold("armR",D(-.2,-.1,e),.05-.16*e,.2+.1*e,-1,0,-.3).point("propR",D(-.05,-.9,e),D(.5,0,e),D(-.86,.3,e)),s.t("head",-.2*e)},{hit:.45}),cast2:Et(1.1,(s,t)=>{let e=fe(t,0,.2,.4,.55),i=fe(t,.45,.6,.82,1);zt(s,0,{split:.08,lean:-.1*e+.1*i}),s.hold("armL",D(.24,.05,e)-.1*i,.2*e+.14*i-.04,.1+.12*e+.32*i,1,.2,-.3),bs.shoulder(s,t,0),s.hold("armL",D(.24,.05,e)-.1*i,.2*e+.14*i-.04,.1+.12*e+.32*i,1,.2,-.3),s.t("head",-.14*e)},{hit:.55})},win:[1.6,(s,t)=>{let e=X(t*Tt);zt(s,t,{split:.08}),s.hold("armR",-.22,.34+e*.04,.08,-1,.1,-.2).point("propR",-.1,1,.1),s.hold("armL",.3,.1,.1,1,0,-.4),s.t("head",-.16,0,e*.06)}]});jn("bourbon",{id:3.8,st:{split:.02,lean:.14,wide:1.2},hd:.06,pose:(s,t,e)=>{s.hold("armR",-.29,0,.2-e*.05,-1,-.1,-.5).point("propR",.03,.99,.12+e*.1,0,0,-1),s.hold("armL",.27,-.08,.1+e*.07,1,.1,-.6)},g:{S:.78,duty:.66,lift:.06,lean:.18,bob:.02,hip:.06,sway:.03},die:["sit"],m:{atk:ye(1,.46,[[0,[-.29,0,.2,.03,.99,.12,0,0,.12,0,.02]],[.28,[-.2,.28,.02,-.1,.8,-.5,.3,.3,-.1,0,.06]],[.46,[-.08,.05,.36,.06,.1,1,-.25,-.35,.28,.05,.12]],[.6,[-.08,.02,.34,.1,-.1,1,-.25,-.35,.28,.05,.12]],[1,[-.29,0,.2,.03,.99,.12,0,0,.12,0,.02]]],{two:.2,up:[0,.5,-1]}),cast:Et(1.2,(s,t)=>{let e=J(t/.36),i=J((t-.4)/.1),n=J((t-.72)/.28),r=D(0,.32,e)-.36*i*(1-n)-.32*n;zt(s,0,{split:.12,wide:1.3,sink:-.1*i*(1-n),lean:D(.14-.3*e,.3,i)*(1-n)+.14*n}),s.hold("armR",-.1-.19*n,r,.3,-1,0,-.4).point("propR",0,1,.02,0,0,-1),s.hold("armL",.1+.17*n,r+.03-.08*n,.3-.2*n,1,0,-.4),s.t("head",-.3*e*(1-i))},{hit:.48})},win:[2,(s,t)=>{let e=X(t*Tt);zt(s,t,{lean:.02}),s.hold("armR",-.29,.1,.2,-1,0,-.4).point("propR",.03,.99,.1,0,0,-1),s.hold("armL",.06,-.02+e*.02,.24,1,0,-.4),s.t("head",-.1+e*.06)}]});Ut.bourbon.cast2=Ut.bourbon.cast;var Zl=(s,t,e,i)=>s.point("propR",t,e,i,0,i>0?1:-.4,i>0?-.4:1);jn("harry",{id:3.6,st:{split:.04,yaw:-.1},pose:(s,t,e)=>{s.hold("armR",-.22,0,.16,-1,-.2,-.5),Zl(s,-.18,.78,.6+e*.03),Zn(s,_s(e),{noR:1})},g:{S:1.12,duty:.57,lift:.09,lean:.08,bob:.03,hip:.04},wx:(s,t,e)=>s.t("lamp",X(e*2)*.2,0,X(e)*.2),ix:(s,t)=>s.t("lamp",0,0,X(t*Tt)*.14),die:["back"],m:{atk:Et(.95,(s,t)=>{let e=J(t/.3),i=J((t-.32)/.12),n=J((t-.62)/.38);zt(s,0,{split:.12,yaw:D(.3*e,-.15,i)*(1-n),lean:D(-.12*e,.14,i)*(1-n)}),s.hold("armR",-.2,D(.06+.18*e,.06,i)*(1-n),D(.12-.12*e,.34,i)*(1-n)+.16*n,-1,0,-.4),Zl(s,-.1,D(.78,.3,i)*(1-n)+.78*n,D(.6-1.3*e,1,i)*(1-n)+.6*n),s.t("rod",D(-.4*e,.3,i)*(1-n)),s.hold("armL",.14,0,.24,1,0,-.4)},{hit:.42}),cast:Et(2.4,(s,t,e)=>{let i=J(t/.12),n=J((t-.13)/.06),r=fe(t,.22,.3,.86,1);zt(s,0,{split:.2,wide:1.3,sink:-.08*r,lean:D(-.16*i,.2,n)*(1-r)-.34*r,dz:-.06*r}),s.hold("armR",-.14,D(.24*i,.06,n)+.08*r,D(0,.36,n)-.12*r,-1,0,-.4),Zl(s,-.05,D(.9,.35,n)+.45*r,D(-.6,1,n)-.35*r),s.t("rod",.55*r+X(e*22)*.04*r);let o=e*16;s.hold("armL",.02+Hi(o)*.04*r,.06+X(o)*.05*r,.28-.1*r,1,0,-.4),s.t("head",.1*r)},{hit:.2}),cast2:Et(1.1,(s,t)=>{let e=J(t/.4),i=J((t-.42)/.16),n=J((t-.74)/.26);zt(s,0,{split:.14,sink:-.08*e*(1-n),lean:D(.3*e,-.16,i)*(1-n)}),s.hold("armR",-.18,D(-.1*e,.34,i)*(1-n),.24,-1,0,-.4),Zl(s,0,D(-.35*e+.3,1,i)*(1-n)+.78*n,.8),s.hold("armL",.18,D(-.1*e,.3,i)*(1-n),.24,1,0,-.4)},{hit:.5})}});var pv=(s,t,e)=>{s.hold("armR",-.24,-.06,.02-e*.14,-1,.1,-.6).point("propR",-.2,-.3,-.9),s.hold("armL",.24,-.06,.02+e*.14,1,.1,-.6).point("propL",.2,-.3,-.9)};jn("shade",{id:3.4,st:{yaw:-.3,split:.12,sink:-.06,lean:.12},hd:-.06,pose:pv,ix:(s,t)=>s.t("crowh",0,X(t*Tt)>.4?.8:-.3,0),g:{S:1.4,duty:.5,lift:.1,lean:.3,bob:.015,sink:.07,twist:.2},die:["crumple"],m:{atk:Et(.62,(s,t)=>{let e=J((t-.08)/.26),i=J((t-.36)/.22),n=J((t-.68)/.32);zt(s,0,{yaw:D(.6,-.5,e)*(1-n)+i*.7*(1-n),split:.16,sink:-.08,lean:.16}),s.t("chest",0,(D(.4,-.5,e)+i*.9)*(1-n),0),s.hold("armR",D(-.36,.06,e)-.3*n,.06,D(-.06,.36,e)-.3*n,-1,0,-.4).point("propR",D(-.9,.9,e),.1,.5),s.hold("armL",D(.36,-.06,i)+.3*n,.06,D(-.06,.36,i)-.3*n,1,0,-.4).point("propL",D(.9,-.9,i),.1,.5)},{hit:.3}),cast:Et(1.25,(s,t)=>{let e=J(t/.14),i=J((t-.8)/.06),n=J((t-.92)/.08);zt(s,0,{split:.24,sink:-.14*e,lean:D(.35*e,.5,i)}),s.t("root",0,e*Tt*(1-i)*.8,0),s.hold("armR",-.05,D(.1,-.06,i),D(.2,.36,i),-1,0,-.3).point("propR",.1,D(.5,-.6,i),.8),s.hold("armL",.05,D(.1,-.06,i),D(.2,.36,i),1,0,-.3).point("propL",-.1,D(.5,-.6,i),.8)},{hit:.84}),cast2:Et(1.1,(s,t)=>{let e=fe(t,0,.3,.7,1);zt(s,0,{split:.06,lean:-.1*e}),s.hold("armR",-.24-.12*e,-.06+.32*e,.04,-1,.1,-.3).point("propR",-.4,.8,.2),s.hold("armL",.24+.12*e,-.06+.32*e,.04,1,.1,-.3).point("propL",.4,.8,.2),s.t("head",-.24*e).t("crow",-.4*e)},{hit:.4})}});jn("william",{id:2.4,st:{split:.03,shift:.012,roll:-.03},pose:(s,t,e)=>{s.hold("armR",-.21,.03,.15+e*.02,-1,-.3,-.4).point("propR",.05,.6,-.75),s.hold("armL",.22,-.06,.14+e*.08,1,.1,-.5).point("propL",.2,0,1)},ix:(s,t)=>s.t("greg",0,X(t*Tt*2)*.3,X(t*Tt)*.15),g:{S:1.12,duty:.55,lift:.11,lean:.1,bob:.04,twist:.16},wx:(s,t,e)=>s.t("greg",X(e*2)*.1).mv("greg",0,Ar(X(e))*.015,0),die:["sit"],m:{atk:Et(.75,(s,t)=>{let e=J(t/.28),i=J((t-.3)/.12),n=J((t-.6)/.4);zt(s,0,{yaw:D(-.5*e,.4,i)*(1-n),split:.1,lean:D(-.08*e,.16,i)*(1-n)}),s.t("chest",0,D(-.4*e,.4,i)*(1-n),0),s.hold("armL",D(.22+.12*e,.04,i)*(1-n)+.22*n,D(-.06+.3*e,.08,i)*(1-n)-.06*n,D(.14-.2*e,.38,i)*(1-n)+.14*n,1,0,-.4).point("propL",.2,.1,1),t>.4&&t<.8&&s.sc("cog",.01).sc("propL",.01),s.hold("armR",-.21,.03,.15,-1,-.3,-.4).point("propR",.05,.6,-.75)},{hit:.4}),cast:Et(1,(s,t)=>{let e=fe(t,0,.22,.4,.55),i=fe(t,.42,.56,.84,1);zt(s,0,{split:.08,sink:-.08*e,lean:.24*e+.08*i}),s.hold("armL",.06+.08*i,.04-.1*e+.16*i,.24+.16*i,1,0,-.4),s.sc("propL",.01),s.hold("armR",-.21,.03,.15,-1,-.3,-.4).point("propR",.05,.6,-.75),t>.4&&s.sc("greg",.01),s.t("head",.2*e-.06*i)},{hit:.45}),cast2:Et(1.2,(s,t)=>{let e=J(t/.2),i=X(ge((t-.2)/.6)*Tt*2),n=J((t-.84)/.16),r=e*(1-n);zt(s,0,{split:.1,lean:-.06*r}),s.hold("armR",-.21+.1*r+i*.06*r,.03+.26*r,.15+.06*r,-1,0,-.3).point("propR",.05+i*.7*r,.6+.3*r,-.75+.75*r),s.hold("armL",.1,.24*r,.2,1,0,-.3),s.t("head",-.18*r)},{hit:.5})},win:[1,(s,t)=>{let e=Ar(X(t*Bi*2));zt(s,t),s.mv("root",0,e*.07,0),s.hold("armR",-.22,.32,.06,-1,.1,-.2).point("propR",0,1,0),s.hold("armL",.06,.02,.22,1,0,-.4),s.t("greg",0,0,X(t*Tt*2)*.3).mv("greg",0,e*.03,0)}]});var Zh=s=>s.sc("open",.2,.2,1.15);jn("mae",{id:2.8,st:{split:.06,turn:.35,roll:.03},pose:(s,t,e)=>{Zh(s),s.hold("armR",-.18,.05,.16+e*.02,-1,-.3,-.4).point("propR",.06,.5,-.86),Zn(s,_s(e),{noR:1,k:.11})},g:{S:1.3,duty:.5,lift:.13,lean:.12,bob:.045,twist:.18,sink:.02},die:["spin"],m:{atk:Et(.72,(s,t)=>{let e=J((t-.06)/.5),i=fe(t,.02,.16,.6,.85);zt(s,0,{split:.1}),s.t("root",0,-e*Tt,0),s.sc("open",D(.2,1,i),D(.2,1,i),D(1.15,1,i)),s.hold("armR",-.2,.04,.18+.1*i,-1,0,-.4).point("propR",D(.06,-.35,i),D(.5,.1,i),D(-.86,.93,i)),s.hold("armL",.32,.06,-.06,1,0,-.4)},{hit:.36}),atk2:ye(.6,.4,Eo(.4),{x:s=>Zh(s)}),cast:Et(1.05,(s,t)=>{let e=J(t/.14),i=J((t-.8)/.1),n=J((t-.92)/.08);s.sc("open",D(.2,1,e)*(1-n*.8),D(.2,1,e)*(1-n*.8),1),s.mv("root",0,0,0).t("root",0,-t*Tt*2,0),s.hold("armR",-.06,.34-.2*i,.06+.2*i,-1,.2,0).point("propR",.02,D(1,.15,i),D(.02,1,i),0,0,-1),s.hold("armL",.3,.1,-.04,1,0,-.3),s.t("legL",-.7*(1-i)).t("shinL",1.1*(1-i)).t("legR",.2*(1-i)).t("shinR",.5*(1-i))},{hit:.88}),cast2:Et(1.75,(s,t)=>{let e=J(t/.14),i=J((t-.16)/.06),n=J((t-.9)/.08);zt(s,0,{yaw:D(.6*e,-.4,i)*(1-n),split:.14,lean:.12*i*(1-n)}),s.hold("armR",D(-.3,0,i)-.18*n,.08,D(-.06,.38,i)-.2*n,-1,0,-.4).point("propR",D(-.8,.1,i),.1,D(.2,1,i)),t>.2&&t<.92?s.sc("propR",.01).sc("open",.01):Zh(s),s.hold("armL",.28,.04,0,1,0,-.4)},{hit:.2})},win:[2.2,(s,t)=>{zt(s,t,{split:.04,roll:.04}),s.hold("armR",-.12,.16,.16,-1,0,-.3).point("propR",.1,.9,-.42).t("open",0,0,t*Tt),s.hold("armL",.2,-.04,.12,1,.1,-.5),s.t("head",0,X(t*Tt)*.1,.08)}]});jn("kalpe",{id:3.8,st:{yaw:.4,split:.14,sink:-.05,wide:1.2},hd:.06,pose:(s,t,e)=>{s.hold("armR",-.27,-.08,-.02-e*.02,-1,.1,-.6).point("propR",-.2,-.25,-.95),s.hold("armL",.2,-.08,.1+e*.03,1,.1,-.6)},g:{S:1.6,duty:.42,lift:.13,lean:.42,bob:.02,sink:.07,twist:.1,toe:1},die:["crumple"],m:{atk:ye(.6,.38,[[0,[-.27,-.08,-.02,-.2,-.25,-.95,0,0,.06,.03,.02]],[.22,[.12,-.02,.1,.8,-.1,-.6,-.6,-.5,.1,.08,.06]],[.38,[-.1,.06,.38,0,.05,1,.1,.1,.22,.08,.2]],[.52,[-.36,.08,.1,-.95,.1,.1,.6,.6,.14,.06,.18]],[1,[-.27,-.08,-.02,-.2,-.25,-.95,0,0,.06,.03,.02]]]),atk2:ye(.6,.4,un(.4),{two:-.08}),cast:Et(1,(s,t)=>{let e=fe(t,0,.12,.8,.92),i=J((t-.84)/.16);zt(s,0,{split:.22,sink:-.12*e,lean:.3*e}),s.hold("armR",-.2,.04,.22*e,-1,0,-.4).point("propR",-.95,.05,.3),s.hold("armL",.02,.1*e,.24,1,0,-.3)},{hit:.4}),cast2:Et(.8,(s,t)=>{let e=J(t/.3),i=J((t-.32)/.12),n=J((t-.6)/.4);zt(s,0,{yaw:D(-.4*e,.35,i)*(1-n),split:.14,sink:-.06,lean:.1*i*(1-n)}),s.hold("armL",D(.02,.36,i)*(1-n)+.2*n,D(.12*e,0,i)*(1-n)-.08*n,.28-.16*n,1,0,-.4),s.hold("armR",-.27,-.08,-.02,-1,.1,-.6).point("propR",-.2,-.25,-.95)},{hit:.4})},win:[2.6,(s,t)=>{zt(s,t,{split:.03}),s.hold("armR",-.2,.04,.18,-1,0,-.4).point("propR",.9,-.1,.2),s.hold("armL",.14,0,.2,1,0,-.4),s.t("head",.22,0,0)}]});var Kl=(s,t,e,i,n,r,o)=>s.hold("armR",t,e,i,-1,-.1,-.4).point("propR",n,r,o);jn("calli",{id:3,st:{split:.02},pose:(s,t,e)=>{Kl(s,-.2,.04,.15+e*.02,.1,.6,-.8),s.hold("armL",.16,-.02,.18+e*.04,1,0,-.5)},g:{S:1.05,duty:.55,lift:.1,lean:.08,bob:.035},wx:(s,t,e)=>s.t("book",0,0,X(e)*.1),die:["sit"],m:{atk:Et(1,(s,t)=>{let e=t*Tt*1.25,i=fe(t,0,.12,.7,1);zt(s,0,{split:.08,yaw:X(e)*.25*i}),Kl(s,-.16+X(e)*.16*i,.08+Hi(e)*.14*i,.15+.16*i,X(e)*.5*i+.1,.6-.5*i+Hi(e)*.3*i,-.8+1.7*i),s.hold("armL",.14,.02,.22,1,0,-.4)},{hit:.42}),cast:Et(1.3,(s,t)=>{let e=J(t/.32),i=J((t-.34)/.22),n=J((t-.74)/.26),r=1-n;zt(s,0,{yaw:D(.8*e,-.8,i)*r,split:.18,sink:-.14*e*r,lean:.3*e*r}),s.t("chest",0,D(.5*e,-.6,i)*r,0),Kl(s,D(-.36,.14,i)*r-.2*n,-.06*r+.04*n,D(0,.3,i)*r+.15*n,D(-.8,.8,i)*r+.1*n,-.45*r+.6*n,.6*r-.8*n),s.hold("armL",.26,.1*e*r,-.02,1,0,-.4)},{hit:.42}),cast2:Et(.6,(s,t)=>{let e=J(t);zt(s,0),s.mv("root",0,-1.1*e,0).t("root",0,e*3,0),s.hold("armR",-.1,.3,.08,-1,0,0).point("propR",0,1,0),s.hold("armL",.1,.3,.08,1,0,0)},{hit:.6})},win:[2.4,(s,t)=>{zt(s,t);let e=t*Tt;Kl(s,-.12+X(e)*.08,.14+Hi(e*2)*.05,.24,.1,.3,.9),s.hold("armL",.1,.02,.22,1,0,-.4),s.t("head",.06,0,.06)}]});jn("henry",{id:3.8,st:{split:.05,wide:1.2,lean:-.02},pose:(s,t,e)=>{s.hold("armR",-.34,.03,.18-e*.04,-1,-.1,-.5).point("propR",0,1,.08+e*.08,0,0,-1),s.hold("armL",.3,-.1,.1+e*.08,1,.1,-.6)},g:{S:1,duty:.62,lift:.08,lean:.03,bob:.025,hip:.05,sway:.025},die:["sit"],m:{atk:ye(1,.46,Rr(.46),{two:.26,up:[0,.6,-.8]}),atk2:ye(.95,.44,Eo(.44),{two:.26,up:[0,1,-.1]}),cast:Et(1.5,(s,t)=>{let e=J(t/.4),i=J((t-.52)/.1),n=J((t-.8)/.2),r=D(.03,.4,e)*(1-n)-.44*i*(1-n)+.03*n;zt(s,0,{split:.14,wide:1.3,sink:-.12*i*(1-n),lean:D(-.18*e,.24,i)*(1-n)}),s.hold("armR",-.1-.24*n,r,.28,-1,0,-.4).point("propR",0,1,.02,0,0,-1),s.hold("armL",.1+.2*n,r+.02-.12*n,.28-.18*n,1,0,-.4),s.t("head",-.34*e*(1-i))},{hit:.58}),cast2:Et(1.2,(s,t)=>{let e=fe(t,0,.3,.72,1);zt(s,0,{split:.06,lean:-.1*e}),s.hold("armR",-.34+.1*e,.03+.33*e,.18,-1,0,-.4).point("propR",0,1,.02,0,0,-1),s.hold("armL",.3+.1*e,-.1+.3*e,.14,1,0,-.4),s.t("head",-.22*e)},{hit:.4})}});for(let s of["sniper","ken"])Ut[s].dieh=Ut[s].d1=Ut[s].d2=Ut[s].die;Kn("log",{});var{random:ts,sin:Cr,cos:Zf,min:Xs,max:mv,PI:ec,floor:Kf,sqrt:Jf,abs:gv}=Math,Qn=(s,t)=>s+ts()*(t-s),xv={transparent:!0,blending:Wn,blendEquation:cn,blendSrc:hn,blendDst:Cn,blendSrcAlpha:Bs,blendDstAlpha:Cn,depthWrite:!1},kr={smoke:0,dust:3,spark:4,glow:5,star:6,flame:7,drop:9,splash:10,splat:11,wisp:12,leaf:13,maple:14,feather:15,snow:16,petal:17,coin:18,chip:19,splint:20,paper:21,ring:22,heal:23,bolt:24,rain:25,bird:26,ember:27,bubble:28,slash:29,rag:30,mark:31},vv={},ic=s=>vv[s]??=[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)/255),yv="precision highp float; uniform mat4 uView, uProj; in vec2 position; in vec4 iA, iB; out vec2 vUV; flat out vec4 vB; void main(){ vec3 R = vec3(uView[0][0], uView[1][0], uView[2][0]), U = vec3(uView[0][1], uView[1][1], uView[2][1]); vUV = position * .5 + .5; vB = iB; vec3 w = iA.xyz + R * position.x * iA.w + U * position.y * (iB.z > 1.5 ? .075 : .05); gl_Position = uProj * uView * vec4(w, 1); gl_Position.z -= .02 * gl_Position.w; }",_v="precision highp float; in vec2 vUV; flat in vec4 vB; out vec4 o; void main(){ vec2 px = fwidth(vUV); vec2 e = smoothstep(vec2(0), px * 1.2, vUV) * smoothstep(vec2(0), px * 1.2, 1. - vUV); vec2 b = px * 1.1; float in1 = step(b.x, vUV.x) * step(vUV.x, 1. - b.x) * step(b.y, vUV.y) * step(vUV.y, 1. - b.y); float f = (vUV.x - b.x) / (1. - 2. * b.x); vec3 good = vB.z < .5 ? mix(vec3(.80, .20, .12), vec3(.93, .44, .16), smoothstep(.2, .9, vB.x)) : vB.z < 1.5 ? vec3(.42, .72, .28) : vec3(.95, .74, .26); vec3 c = f < vB.x ? good * (.78 + .4 * vUV.y) : f < vB.y ? vec3(.95, .9, .8) : vec3(.10, .08, .07); c = mix(vec3(.05, .04, .035), c, in1); o = vec4(c, 0.) * e.x * e.y * vB.w + vec4(0, 0, 0, 1) * e.x * e.y * vB.w * .92; }",nc=class{constructor(t,e){this.G=t,this.W=e,this.max=[320,520,800,1100][t.q],this.p=[],this.free=[],this.m=[],this.rib=[],this.scale=[.45,.7,1,1][t.q],this.t=0;let i=()=>{let a=new ms;return a.setAttribute("position",new de(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),2)),a.boundingSphere=new di(new V,1e6),a.instanceCount=0,a},n=(a,l,c)=>{let h={};for(let u of l)h[u]=new Vn(new Float32Array(c*4),4),h[u].setUsage(Yn),a.setAttribute(u,h[u]);return h},r=(a,l,c,h,u={})=>{let d=new He(a,t.mat(l,c,{...xv,...u}));return d.frustumCulled=!1,d.matrixAutoUpdate=!1,d.renderOrder=h,t.scene.add(d),(this.meshes??=[]).push(d),d};this.pg=i(),this.pa=n(this.pg,["iA","iB","iC"],this.max),r(this.pg,Uf,Nf,30),this.mg=i(),this.ma=n(this.mg,["iA","iB","iC"],200),r(this.mg,Bf,Hf,12),this.bg=i(),this.ba=n(this.bg,["iA","iB"],160),r(this.bg,yv,_v,40,{depthTest:!0}),this.RN=2400,this.rg=new Je,this.rp=new Float32Array(this.RN*3),this.rc=new Float32Array(this.RN*4),this.ru=new Float32Array(this.RN*2),this.ri=new Uint16Array(this.RN*3);for(let[a,l,c]of[["position",this.rp,3],["aC",this.rc,4],["aUV",this.ru,2]]){let h=new de(l,c);h.setUsage(Yn),this.rg.setAttribute(a,h)}let o=new de(this.ri,1);o.setUsage(Yn),this.rg.setIndex(o),this.rg.boundingSphere=new di(new V,1e6),r(this.rg,Ff,Of,31,{side:oi}),this.bars=[]}puff(t,e,i,n){if(this.p.length>=this.max)if(n.keep)this.p.shift();else return;let r=ic(n.c||"#ffffff");this.p.push({x:t,y:e,z:i,vx:n.vx||0,vy:n.vy||0,vz:n.vz||0,g:n.g||0,d:n.d||0,t:0,L:n.L||1,s0:n.s??.3,s1:n.s1??n.s??.3,r:r[0],gg:r[1],b:r[2],c1:n.c1?ic(n.c1):null,a:n.a??1,k:n.k||0,add:n.add||0,an:n.an??ts()*6.28,sp:n.sp??0,st:n.st??1,fl:n.fl,floor:n.floor,dir:n.dir,fi:n.fi??.1,fo:n.fo??.5,wind:n.wind||0,home:n.home,sway:n.sway||0})}n(t){let e=t*this.scale;return Kf(e)+(ts()<e%1?1:0)}burst(t,e,i,n,r){for(let o=this.n(n);o>0;o--){let a=ts()*ec*2,l=Qn(r.v0??.5,r.v1??2),c=Qn(r.u0??.3,r.u1??2);this.puff(t+Zf(a)*(r.r||0)*ts(),e+(r.dy||0)*ts(),i+Cr(a)*(r.r||0)*ts(),{...r,vx:Zf(a)*l+(r.bx||0),vz:Cr(a)*l+(r.bz||0),vy:c,L:r.L*Qn(.7,1.3),s:(r.s??.3)*Qn(.7,1.3),s1:(r.s1??r.s??.3)*Qn(.7,1.3),k:r.k2?r.k+Kf(ts()*r.k2):r.k,sp:(r.sp||0)*Qn(-1,1)})}}dust(t,e,i=6,n=1,r="#b8a184"){let o=this.W.y(t,e);this.burst(t,o+.08,e,i,{r:.2*n,v0:.4*n,v1:1.5*n,u0:.15,u1:.7*n,L:.8,s:.16*n,s1:.5*n,c:r,a:.55,k:0,k2:4,d:2.6,sp:.7,fi:.06})}sparks(t,e,i,n=7,r="#ffd27a",o=4){this.burst(t,e,i,n,{v0:o*.4,v1:o,u0:.5,u1:o*.8,L:.32,s:.05,s1:.02,st:4.5,c:r,k:4,add:1,g:9,dir:1,fi:0,fo:.3})}chips(t,e,i,n=5,r="#9a9080",o=.07,a=19){this.burst(t,e,i,n,{v0:.8,v1:2.6,u0:1.5,u1:4,L:1,s:o,s1:o,c:r,k:a,g:11,sp:9,floor:1,fo:.25,fi:0})}flash(t,e,i,n=.8,r="#fff0c8",o=.14){this.puff(t,e,i,{L:o,s:n*.6,s1:n,c:r,k:6,add:1,fi:0,fo:.9,keep:1}),this.puff(t,e,i,{L:o*1.5,s:n*.9,s1:n*1.3,c:r,k:5,add:1,a:.55,fi:0,fo:.9})}slash(t,e,i,n,r=.7,o="#ffffff"){this.puff(t,e,i,{L:.2,s:r,s1:r*1.35,c:o,k:29,add:.6,an:n,sp:-4,fi:0,fo:.8,keep:1})}splash(t,e,i,n=6,r="#bfe4ea",o=1){this.burst(t,e,i,n,{v0:.3*o,v1:1.4*o,u0:1.5*o,u1:3.4*o,L:.55,s:.06*o,s1:.03,c:r,k:9,g:10,fi:0,dir:1,st:1.4}),this.puff(t,e+.16*o,i,{L:.4,s:.3*o,s1:.55*o,c:r,k:10,a:.8,an:0,fi:0,fo:.7}),this.mark(t,i,{k:4,s:.7*o,c:r,a:.5,L:.7})}ink(t,e,i,n=6,r=1){this.burst(t,e,i,n,{v0:.4*r,v1:1.8*r,u0:.8,u1:2.6*r,L:.6,s:.08*r,s1:.04,c:"#10131f",c1:"#26355c",k:11,g:9,sp:3,fi:0}),this.burst(t,e,i,n*.6,{v0:.2,v1:.7,u0:.4,u1:1,L:.9,s:.18*r,s1:.42*r,c:"#141826",k:12,a:.7,d:2,sp:1})}boom(t,e,i,n=1){this.flash(t,e+.3,i,1.6*n,"#ffd9a0",.18),this.burst(t,e+.2,i,10*n,{v0:.6,v1:2.4*n,u0:.6,u1:2.6*n,L:.5,s:.3*n,s1:.6*n,c:"#ffb050",c1:"#a8300c",k:7,k2:2,add:.8,d:3,sp:1,fi:0}),this.burst(t,e+.2,i,9*n,{v0:.4,v1:1.6*n,u0:.5,u1:1.7*n,L:1.5,s:.3*n,s1:1*n,c:"#4a423c",a:.7,k:0,k2:4,d:1.8,sp:.5}),this.chips(t,e+.2,i,6*n,"#6a5a4a",.08*n),this.sparks(t,e+.3,i,8*n,"#ffb050",6*n),this.mark(t,i,{k:4,s:1.7*n,c:"#ffe0b0",a:.7,L:.4}),this.mark(t,i,{k:1,s:.9*n,c:"#1c1612",a:.6,L:7})}mark(t,e,i){let n={x:t,z:e,y:i.y??this.W.y(t,e),s:i.s??1,c:ic(i.c||"#ffffff"),a:i.a??1,k:i.k??0,an:i.an??0,L:i.L??1,t:0,seed:i.seed??ts()*9,w:i.w??1,hold:i.hold};return this.m.length>150&&this.m.shift(),this.m.push(n),n}ribbon(t,e,i,n=.25,r={}){let o={pts:t,w:e,c:ic(i),L:n,t:0,a:r.a??1,add:r.add??1,taper:r.taper??1,live:r.live,max:r.max||14};return this.rib.push(o),o}bolt(t,e,i="#bfe6ff",n=.07){let r=[];for(let a=0;a<=9;a++){let l=a/9,c=Cr(l*ec)*.28;r.push([t[0]+(e[0]-t[0])*l+Qn(-c,c),t[1]+(e[1]-t[1])*l+Qn(-c,c)*.8+Cr(l*ec)*.25,t[2]+(e[2]-t[2])*l+Qn(-c,c)])}this.ribbon(r,n,i,.22,{taper:0}),this.ribbon(r.map(a=>[...a]),n*3.2,"#5fa8e8",.16,{a:.5,taper:0})}bar(t,e,i,n,r,o,a,l=1){this.bars.push([t,e,i,n,r,o,a,l])}update(t){this.t+=t;let{pa:e,ma:i,ba:n}=this,r=this.G.U.uWind.value,o=0,a=e.iA.array,l=e.iB.array,c=e.iC.array,h=0;for(let u=0;u<this.p.length;u++){let d=this.p[u];d.t+=t;let f=d.t/d.L;if(f>=1)continue;if(this.p[h++]=d,d.vy-=d.g*t,d.d){let S=Math.exp(-d.d*t);d.vx*=S,d.vy*=S,d.vz*=S}if(d.home){let S=d.home,E=f*f*9*t;d.x+=(S[0]-d.x)*E,d.y+=(S[1]-d.y)*E,d.z+=(S[2]-d.z)*E}if(d.x+=(d.vx+d.wind*r.x*14+(d.sway?Cr(d.t*3+d.an)*d.sway:0))*t,d.y+=d.vy*t,d.z+=(d.vz+d.wind*r.y*14)*t,d.an+=d.sp*t,d.floor){let S=this.W.y(d.x,d.z)+d.s0*.4;d.y<S&&(d.y=S,gv(d.vy)>1?(d.vy*=-.38,d.vx*=.6,d.vz*=.6,d.sp*=.5):(d.vy=0,d.vx=d.vz=0,d.sp=0))}let p=1-(1-f)*(1-f),x=d.s0+(d.s1-d.s0)*p,m=d.a*Xs(1,d.fi?f/d.fi:1)*(f>1-d.fo?(1-f)/d.fo:1),g=o++*4;a[g]=d.x,a[g+1]=d.y,a[g+2]=d.z,a[g+3]=x;let y=d.c1;y?(l[g]=d.r+(y[0]-d.r)*f,l[g+1]=d.gg+(y[1]-d.gg)*f,l[g+2]=d.b+(y[2]-d.b)*f):(l[g]=d.r,l[g+1]=d.gg,l[g+2]=d.b),l[g+3]=m;let w=d.an;if(d.dir){let S=this.G.U.uView.value.elements,E=d.vx*S[0]+d.vy*S[4]+d.vz*S[8],M=d.vx*S[1]+d.vy*S[5]+d.vz*S[9];w=Math.atan2(M,E)-ec/2}c[g]=w,c[g+1]=d.k,c[g+2]=d.add,c[g+3]=d.st}this.p.length=h,this._up(this.pg,e,o),o=0,h=0;{let u=i.iA.array,d=i.iB.array,f=i.iC.array;for(let p of this.m){if(p.t+=t,p.t>=p.L&&!p.hold)continue;this.m[h++]=p;let x=Xs(1,p.t/p.L),m=o++*4;if(o>200)break;let g=p.hold||p.k===4?p.a:p.k===2||p.k===5?p.a*Xs(1,p.t*9)*(.75+.25*Cr(p.t*16)):p.a*Xs(1,p.t*12)*Xs(1,(1-x)*3);u[m]=p.x,u[m+1]=p.y,u[m+2]=p.z,u[m+3]=p.s,d[m]=p.c[0],d[m+1]=p.c[1],d[m+2]=p.c[2],d[m+3]=g,f[m]=p.an,f[m+1]=p.k,f[m+2]=p.k===4?Jf(x):p.seed,f[m+3]=p.w}this.m.length=h,this._up(this.mg,i,Xs(o,200))}o=0;{let u=n.iA.array,d=n.iB.array;for(let f of this.bars){if(o>=160)break;let p=o++*4;u[p]=f[0],u[p+1]=f[1],u[p+2]=f[2],u[p+3]=f[3],d[p]=f[4],d[p+1]=f[5],d[p+2]=f[6],d[p+3]=f[7]}this.bars.length=0,this._up(this.bg,n,o)}this._ribs(t)}_up(t,e,i){t.instanceCount=i;for(let n in e)e[n].clearUpdateRanges(),e[n].addUpdateRange(0,i*4),e[n].needsUpdate=i>0}_ribs(t){let e=this.G.cam.position,{rp:i,rc:n,ru:r,ri:o,RN:a}=this,l=0,c=0;this.rib=this.rib.filter(h=>{if(h.live){if(h.t<0)return!1}else h.t+=t;return h.t<h.L});for(let h of this.rib){let u=h.pts,d=u.length;if(d<2||l+d*2>a)continue;let f=h.live?1:1-h.t/h.L;for(let p=0;p<d;p++){let x=u[p],m=u[mv(0,p-1)],g=u[Xs(d-1,p+1)],y=g[0]-m[0],w=g[1]-m[1],S=g[2]-m[2],E=e.x-x[0],M=e.y-x[1],v=e.z-x[2],T=w*v-S*M,L=S*E-y*v,R=y*M-w*E,U=Jf(T*T+L*L+R*R)||1,N=p/(d-1),P=h.w*(h.taper?N:1)*(h.live?1:.4+.6*f)/U;T*=P,L*=P,R*=P;for(let F of[-1,1])i[l*3]=x[0]+T*F,i[l*3+1]=x[1]+L*F,i[l*3+2]=x[2]+R*F,n[l*4]=h.c[0],n[l*4+1]=h.c[1],n[l*4+2]=h.c[2],n[l*4+3]=h.a*f*(h.taper?N:1),r[l*2]=F*.5+.5,r[l*2+1]=h.add,l++;p&&(o[c++]=l-4,o[c++]=l-3,o[c++]=l-2,o[c++]=l-3,o[c++]=l-1,o[c++]=l-2)}}if(this.rg.setDrawRange(0,c),c){for(let h of["position","aC","aUV"]){let u=this.rg.attributes[h];u.clearUpdateRanges(),u.addUpdateRange(0,l*u.itemSize),u.needsUpdate=!0}this.rg.index.clearUpdateRanges(),this.rg.index.addUpdateRange(0,c),this.rg.index.needsUpdate=!0}}dispose(){for(let t of this.meshes)this.G.scene.remove(t),t.geometry.dispose(),t.material.dispose()}};var{sin:Kh,cos:o2,random:fn,floor:ko,atan2:Jh,hypot:bv,max:wv,min:Sv,PI:Mv}=Math,Kt=(s,t)=>s+(t-s)*fn(),Ao=(s,t,e)=>s+(t-s)*e,Tv=s=>{let t=s.G.row();return s.mat(t,0,0,1,0,1,0,1),t};function Ro(s,t,e,i){let n=s.W.roads.b;if(!n||s.s.turned||s.o.live===0)return;let r=s.W.h.bounds,o=n.findIndex(p=>p[0]>r[0]+1.6&&p[0]<r[1]-1.6&&p[2]>r[2]+1.2&&p[2]<r[3]-.9);if(o<0)return;let a=n[o],l=n[Math.min(n.length-1,o+2)],c=bv(l[0]-a[0],l[2]-a[2])||1,h=(l[0]-a[0])/c,u=(l[2]-a[2])/c,d={},f=0;for(let[p,x,m,g,y=0]of t){let w=a[0]-u*m+h*g,S=a[2]+h*m+u*g;(d[p]??=[]).push([w,s.W.y(w,S)+y-.06,S,x,f++*2.1,0,e[0],e[1],e[2]])}s.heap={list:Object.entries(d).map(([p,x])=>{let m=s.G.batch(p,x.length,{still:!0,lod:0,shLod:1});m.begin();for(let[g,y,w,S,E,,M,v,T]of x)m.add(g,y,w,S,E,0,0,null,[M,v,T,1]);return m.end(),m}),x:a[0],z:a[2],dust:i},s.G.staticDirty=!0}function Ev(s){let t=s.heap;if(t){s.heap=null;for(let e of t.list)s.G.drop(e);s.G.staticDirty=!0;for(let e=0;e<3;e++)s.fx.dust(t.x+Kt(-1,1),t.z+Kt(-1,1),10,1.8,t.dust);s.debris(t.x,s.y(t.x,t.z)+.5,t.z,14,"b_chip",1.6,1.5),s.kick(.3),s.sfx("crash",t.x,t.z,.9),s.sfx("roll",t.x,t.z,.7)}}var jf=(s,t=1)=>(e,i)=>{if(!e.low)for(let[n,r,o,a]of s)fn()<i*9*t&&e.fx.puff(n+Kt(-a,a),r+Kt(0,.3),o+Kt(-.2,.5),{vx:Kt(-.3,.3),vy:Kt(.3,.9)*t,vz:Kt(.2,.8),L:2.4,s:.35*t,s1:1.1*t,c:"#eef6f8",a:.28,k:ko(fn()*4),sp:.2,fi:.25,fo:.6})},sc=[["rock0",.85,-.9,0],["rock1",.95,.1,.1],["rock2",.8,1,-.1],["rock1",.6,-.4,.5,.45],["rock0",.6,.55,-.3,.5],["rock2",.5,-1.3,.5]],Av={juno(s,t){for(let e=0;e<3;e++)s.after.push({t:.25+e*.42,f:()=>{s.kick(.3),s.fx.dust(t.x,t.z,10,1.8),s.sfx("thump",t.x,t.z,1)}})},snapper(s,t){t.once("wake",0,0,1);for(let e=0;e<9;e++)s.after.push({t:e*.28,f:()=>{s.kick(.24),s.fx.dust(t.x+Kt(-1.4,1.4),t.z+Kt(-1.2,1.2),6,1.6,"#8a7a5a"),s.debris(t.x+Kt(-1,1),t.y+1.2,t.z+Kt(-.6,.6),2,"b_chip",1.2,.8),e%3===0&&s.sfx("crash",t.x,t.z,.6)}})},otto(s,t){s.kick(.5),s.sfx("crash",t.x,t.z,1);for(let e=0;e<4;e++)s.after.push({t:e*.5,f:()=>{s.fx.sparks(t.x,t.y+1.2,t.z,20,"#ffb050",5),s.fx.flash(t.x,t.y+1.4,t.z,1.6,"#ffb060",.2),s.fx.dust(t.x,t.z,8,1.6),s.sfx("clang",t.x,t.z,.9)}})},vesper(s,t){s.lampDip=2.6,s.sfx("blow",t.x,t.z,1);for(let e=0;e<26;e++)s.after.push({t:fn()*2.4,f:()=>s.fx.puff(t.x+Kt(-2,2),t.y+Kt(2,5),t.z+Kt(-1.5,1.5),{L:2.6,s:.07,s1:.02,c:"#ffe2a0",k:kr.glow,add:1,vy:-1.2,sway:.6})})},boiler(s,t){let e=[t.x,t.y+2.4,t.z];for(let i=0;i<3;i++)s.after.push({t:.2+i*.45,f:()=>{s.fx.bolt([t.x+Kt(-3,3),16,t.z-5],e,"#e6f4ff",.2),s.G.post.flash=[.2,.22,.28],s.after.push({t:.08,f:()=>s.G.post.flash=[0,0,0]}),s.fx.sparks(...e,22,"#cfe8ff",6),s.kick(.4),s.sfx("thunder",t.x,t.z,1);for(let n=0;n<5;n++)s.fx.puff(t.x+Kt(-.6,.6),t.y+1.6,t.z+Kt(-.6,.6),{vy:Kt(1,2.4),L:1.8,s:.3,s1:1.1,c:"#f2f4f4",a:.6,k:ko(fn()*4),sp:1})}})}},Co=(s,t)=>{s.ev==="boss"?t.after.push({t:.02,f:()=>{let e=t.fig.get(s.id);e&&Av[s.k]?.(t,e)}}):s.ev==="turn"?Ev(t):s.ev==="relight"&&(t.lampDip=0)},jh=(s,t)=>{s.lampDip>0&&(s.lampDip-=t,s.W.lampK=s.lampDip>.4?.12+.2*(fn()<.12):1-s.lampDip*2,s.lampDip<=0&&(s.W.lampK=1))},Qf={larchfall:{start(s){Ro(s,[...sc,["rock0",.7,.3,-.7],["rock1",.5,-.8,-.6]],[1.9,2.05,2.25],"#f4f8ff")},on:Co,frame:jh},rootwater:{start(s){Ro(s,[...sc,["fern0",1.2,-.9,.6],["fern0",1.1,.8,.6],["bush2",.8,0,-.7]],[.84,.95,.8],"#9a8a68");let t=s.s.M.bossAt;t&&s.o.live&&!s.s.E.some(e=>e.k==="snapper")&&(s.hill={x:t[0],z:t[1]})},on(s,t){Co(s,t),s.ev==="boss"&&t.hill&&(t.hill.f?.free(),t.hill=null)},frame(s,t){jh(s,t),kv(s,t);let e=s.hill;if(e&&(e.f||(e.f=s.figure("snapper"),e.f?(e.f.x=e.f.px=e.x,e.f.z=e.f.pz=e.z,e.f.yaw=2.2,e.f.y=s.W.y(e.x,e.z)-.34):s.hill=null),e.f&&(e.f.hold("wake",.02+.012*Kh(s.t*.7)),e.f.draw(0,[0,0,0,0]))),s.turned&&(s.rise??0)<1){s.rise=Sv(1,(s.rise??0)+t/9);for(let i of s.W.waters)i.kind!=="fall"&&(i.m.matrix.makeTranslation(0,.1*s.rise,0),i.m.matrixWorld.copy(i.m.matrix))}},tap(s,t){if(s.k==="dam"){t.sfx("dam",-.4,-10,1),t.kick(.25);for(let e=0;e<46;e++)t.after.push({t:e*.022,f:()=>{let i=-.4+Kt(-1.2,1.2);t.fx.puff(i,5,-11.7,{vx:Kt(-.6,.6),vy:Kt(-.5,.6),vz:Kt(1.4,2.6),g:8,L:1,s:.4,s1:.9,c:"#e8f6f8",a:.9,k:ko(fn()*4),sp:1.5}),t.fx.puff(i,5,-11.6,{vx:Kt(-1,1),vz:Kt(2,4),vy:Kt(0,1),g:9,L:.9,s:.08,c:"#ffffff",k:kr.drop,dir:1})}})}},tapfx(s,t){Pv(t,s.x,s.z)}},mine:{start(s){Ro(s,sc,[.72,.7,.7],"#8a7a6a"),s.cartRow=Tv(s),s.cartT=-1},on:Co,stop(s){s.G.freeRow(s.cartRow)},tap(s,t){s.k==="cart"&&(t.cartT=0,t.sfx("cart",0,0,1))},tapfx(s,t){t.fx.sparks(s.x,t.y(s.x,s.z)+.2,s.z,7,"#ffc070",4),t.fx.dust(s.x,s.z,3,1.1),fn()<.3&&t.kick(.12)},frame(s,t){let e=s.s.o.world.tap?.path;if(!e||s.o.live===0)return;let i,n,r,o;if(s.cartT>=0){s.cartT+=t;let a=wv(0,(s.cartT-.5)/.13),l=ko(a);if(l>=e.length-1){let c=(a-e.length+1)*.13;[i,n]=e[e.length-1];let[h,u]=e[e.length-2];if(r=Jh(i-h,n-u),n+=c*5.2,o=s.W.y(e[e.length-1][0],e[e.length-1][1])+c*1.2-c*c*9,c>1.3){s.cartT=-1;return}}else{let[c,h]=e[l],[u,d]=e[l+1],f=a-l;i=Ao(c,u,f),n=Ao(h,d,f),r=Jh(u-c,d-h),o=s.W.y(i,n)+Rv(Kh(s.cartT*34))*.03,a>0&&fn()<t*40&&s.fx.sparks(i+Kt(-.3,.3),o+.08,n,1,"#ffd08a",3)}}else if(s.s.tapCd<3)[i,n]=e[0],r=Jh(e[1][0]-i,e[1][1]-n),o=s.W.y(i,n),n-=s.s.tapCd*.7;else return;s.put(s.batch("mcart",3),i,o+.03,n,1.12,r+Cv,0,s.cartRow,[0,0,0,0])}},row:{start(s){Ro(s,[["crate",1.2,-.8,0],["crate",1.1,.2,.15],["barrel",1.1,1,0],["crate",.9,-.3,.1,.62],["barrel",1,-1.4,.3],["crate",.9,.7,-.5]],[1,1,1],"#a89a88"),s.rk=[]},on:Co,tap(s,t){if(s.k!=="rocket")return;let e=t.s.o.world.tap;for(let i=0;i<5;i++)t.rk.push({t:-i*.22,x0:e.x+(i-2)*.22,z0:e.z,y0:t.W.y(e.x,e.z)+1.2,x1:s.x+[0,1.3,-1.1,.4,-.6][i],z1:s.z+[0,.3,.8,-1.2,-.7][i]});t.sfx("rocket",e.x,e.z,1)},tapfx(s,t){let e=t.y(s.x,s.z)+.7;t.firework(s.x,e,s.z,.62),t.fx.boom(s.x,t.y(s.x,s.z),s.z,.55),t.kick(.12)},frame(s,t){if(jh(s,t),s.rk)for(let e=s.rk.length-1;e>=0;e--){let i=s.rk[e];if(i.t+=t,i.t<0)continue;i.s||(i.s=1,s.fx.puff(i.x0,i.y0-.4,i.z0+.3,{L:1,s:.2,s1:.8,c:"#d8d4cc",a:.7,k:0}));let n=i.t/.9;if(n>=1){s.rk.splice(e,1);continue}let r=Ao(i.x0,i.x1,n),o=Ao(i.z0,i.z1,n),a=Ao(i.y0,s.y(i.x1,i.z1)+.7,n)+Kh(n*Mv)*5.4;s.fx.puff(r,a,o,{L:.12,s:.2,c:"#fff4d0",k:kr.glow,add:1,fi:0});for(let l=0;l<2;l++)s.fx.puff(r,a,o,{vx:Kt(-.5,.5),vy:Kt(-.8,.2),vz:Kt(-.5,.5),L:.5,s:.05,c:"#ffb050",c1:"#ff5a20",k:kr.spark,add:1});s.G.lamp(r,1,o,3,.5,.3,.1)}}},keep:{start(s){Ro(s,sc,[.86,.92,1.02],"#a8aeb4")},on:Co,tap(s,t){if(s.k!=="rod")return;let e=t.s.o.world.tap,i=[e.x,t.W.y(e.x,e.z)+3.3,e.z];t.rodT=.8,t.sfx("zap",e.x,e.z,.9);for(let n=0;n<14;n++)t.after.push({t:n*.05,f:()=>{t.fx.sparks(...i,3,"#cfe8ff",3),t.G.lamp(e.x,2,e.z,4,.3,.5,.8)}});t.after.push({t:.72,f:()=>{t.fx.bolt([e.x+Kt(-2,2),18,e.z-6],i,"#eaf6ff",.24),t.fx.flash(...i,2.4,"#dff0ff",.2)}})},tapfx(s,t){let e=t.s.o.world.tap,i=t.y(s.x,s.z);for(let n=0;n<3;n++)t.fx.bolt([e.x,t.W.y(e.x,e.z)+3.3,e.z],[s.x+Kt(-.8,.8),i+.1,s.z+Kt(-.8,.8)],"#dff0ff",.17);Qh(t,s.x,s.z,1.2)},frame(s,t){Lv(s,t)}}},{abs:Rv}=Math,Cv=0,kv=jf([[-.4,.5,-10.5,1]],.8),Lv=jf([[-3.1,-4.4,-11.5,1.4],[3.1,-4.4,-11.5,1.4],[0,-4.4,-11.6,.8]],1.9);function Qh(s,t,e,i=1){let n=s.y(t,e);s.fx.flash(t,n+.5,e,2.6*i,"#dff0ff",.22),s.fx.sparks(t,n+.3,e,24*i,"#cfe8ff",6),s.fx.mark(t,e,{k:2,s:1.6*i,c:"#1a1c20",a:.7,L:6}),s.fx.dust(t,e,8,1.3),s.G.post.flash=[.13,.15,.2],s.after.push({t:.07,f:()=>s.G.post.flash=[0,0,0]}),s.kick(.32*i),s.sfx("thunder",t,e,1)}function Pv(s,t,e){let i=s.y(t,e)+.1;for(let n=0;n<6*s.fx.scale;n++)s.fx.puff(t+Kt(-.8,.8),i+Kt(0,.9),e+Kt(-.8,.8),{L:.8,s:.4,s1:.95,c:"#dff2f4",a:.9,k:ko(fn()*4),vx:Kt(-1.4,1.4),vy:Kt(.6,2.6),vz:Kt(-.6,1.6),g:6,sp:2}),s.fx.puff(t+Kt(-.6,.6),i+.4,e+Kt(-.6,.6),{L:.7,s:.07,c:"#ffffff",k:kr.drop,vx:Kt(-2,2),vy:Kt(2,5),vz:Kt(-1,2),g:11,dir:1});s.fx.mark(t,e,{k:1,s:1.5,c:"#2a4a44",a:.5,L:3}),fn()<.4&&s.kick(.1)}var Iv=s=>Array.isArray(s)?s.map(t=>Math.round(t*1.5)):Math.round(s*1.5),Lr=s=>{for(let t of[...s.lv,s.a,s.b])for(let e of["dmg","slideDmg","bearDmg","babyDmg","dogDmg","fanDmg","crowDmg","lineDmg","rootDps","holdDps","hp","dogHp"])t[e]!==void 0&&(t[e]=Iv(t[e]));return s},mn={net:Lr({name:"Net Post",who:"Ken's boys",role:"Slows groups, pulls flyers down",air:1,kind:"net",dmgType:"phys",lv:[{cost:70,dmg:[4,7],cd:1.35,r:5.2,slow:.26,slowT:1.4,area:.8,down:1.6},{cost:100,dmg:[7,11],cd:1.25,r:5.6,slow:.31,slowT:1.6,area:.95,down:2},{cost:150,dmg:[11,17],cd:1.15,r:6,slow:.36,slowT:1.7,area:1.1,down:2.4}],a:{id:"rockslide",name:"Rockslide",role:"Boulders roll down the road",cost:230,dmg:[14,22],cd:1.25,r:6.2,slow:.36,slowT:1.7,area:1.1,down:2.4,slideCd:10,slideN:2,slideDmg:[23,35],sk:[{id:"more",name:"Fuller Crib",text:"One more boulder each time",cost:[150,150],max:2},{id:"heavy",name:"Heavier Stone",text:"Boulders hit 35% harder and stun",cost:[160,160],max:2}]},b:{id:"bearnet",name:"Bear Net",role:"Holds the strongest enemy",cost:230,dmg:[16,25],cd:1.1,r:6.4,slow:.4,slowT:1.9,area:1.2,down:3,holdCd:8,holdT:3,holdDps:28,sk:[{id:"barb",name:"Barbed Cord",text:"The held enemy bleeds 18 more a second",cost:[150,150],max:2},{id:"wide",name:"Second Net",text:"Also holds the next strongest",cost:[220],max:1}]}}),trap:Lr({name:"Trapper Camp",who:"Emman",role:"Lays jaw traps on the road",air:0,kind:"trap",dmgType:"phys",lv:[{cost:90,dmg:[38,52],cd:4.2,r:4.6,n:3,hold:.8},{cost:130,dmg:[70,95],cd:3.8,r:4.9,n:4,hold:1},{cost:190,dmg:[115,155],cd:3.4,r:5.2,n:5,hold:1.2}],a:{id:"bearden",name:"Bear Den",role:"A bear charges down the road",cost:280,dmg:[130,170],cd:3.4,r:5.4,n:5,hold:1.2,bearCd:13,bearDmg:[110,150],bearRun:13,sk:[{id:"old",name:"Old Scar",text:"The bear hits 40% harder",cost:[170,170],max:2},{id:"far",name:"Long Chain",text:"She runs further and comes sooner",cost:[180],max:1}]},b:{id:"snare",name:"Snare Line",role:"Ropes across the road trip everyone",cost:250,dmg:[120,160],cd:3.4,r:5.4,n:4,hold:1.2,lineCd:6,lineT:5,lineDmg:26,lineHold:1.1,sk:[{id:"whip",name:"Whip Trees",text:"Small ones are thrown back down the road",cost:[180],max:1},{id:"wire",name:"Waxed Cord",text:"Lines hurt 60% more and last longer",cost:[140,140],max:2}]}}),bar:Lr({name:"Barracks",who:"Parcademy soldiers",role:"Three soldiers block the road",air:0,kind:"bar",dmgType:"phys",lv:[{cost:70,dmg:[3,5],cd:1.1,r:4.6,hp:55,arm:0,back:10},{cost:110,dmg:[6,10],cd:1.05,r:4.8,hp:95,arm:.15,back:10},{cost:160,dmg:[11,16],cd:1,r:5,hp:150,arm:.3,back:9}],a:{id:"shield",name:"Shield Wall",role:"Locked shields that will not move",cost:230,dmg:[14,21],cd:1.05,r:5.2,hp:260,arm:.5,back:9,sk:[{id:"bash",name:"Shield Bash",text:"Blows can stun for a second",cost:[130,130],max:2},{id:"lock",name:"Locked Rim",text:"Side by side they take a third less",cost:[180],max:1}]},b:{id:"fans",name:"Fan Girls",role:"Steel fans that fly out and come back",cost:230,dmg:[15,24],cd:1,r:5.6,hp:170,arm:.15,back:8,fanR:4.2,fanCd:1.9,fanDmg:[20,30],air:1,sk:[{id:"twin",name:"Twin Fans",text:"Fans cut deeper on both passes",cost:[150,150],max:2},{id:"petal",name:"Petal Step",text:"They slip four blows in ten",cost:[170],max:1}]}}),moss:Lr({name:"Moss Shrine",who:"Bourbon",role:"Boulders that burst on groups",air:0,kind:"moss",dmgType:"phys",lv:[{cost:125,dmg:[14,24],cd:2.9,r:5.6,area:1.35},{cost:200,dmg:[32,52],cd:2.8,r:6,area:1.45},{cost:300,dmg:[55,88],cd:2.7,r:6.4,area:1.6}],a:{id:"little",name:"Little Ones",role:"Baby mossbacks roll into the crowd",cost:375,dmg:[70,110],cd:2.7,r:6.6,area:1.65,babyCd:6,babyN:2,babyDmg:[60,85],sk:[{id:"third",name:"Another One",text:"One more little one each time",cost:[220,220],max:2},{id:"head",name:"Hard Heads",text:"Whoever they hit is dazed for longer",cost:[180],max:1}]},b:{id:"roots",name:"Root Hands",role:"Hands of root hold them where they stand",cost:350,dmg:[65,100],cd:2.7,r:6.6,area:1.6,rootCd:6.5,rootN:4,rootT:1.9,rootDps:26,sk:[{id:"deep",name:"Deeper Roots",text:"Two more are held each time",cost:[190,190],max:2},{id:"thorn",name:"Thorns",text:"Held ones bleed twice as fast",cost:[200],max:1}]}}),cog:Lr({name:"Cog Tower",who:"William",role:"Cogs that bounce from one to the next",air:1,kind:"cog",dmgType:"phys",lv:[{cost:90,dmg:[7,11],cd:1.55,r:5.4,n:2},{cost:140,dmg:[13,19],cd:1.45,r:5.8,n:3},{cost:210,dmg:[21,30],cd:1.4,r:6.2,n:4}],a:{id:"coil",name:"Storm Coil",role:"Lightning that jumps along the line",cost:330,dmg:[36,57],cd:1.95,r:6.4,n:4,dmgType:"storm",sk:[{id:"over",name:"Overcharge",text:"Every fourth bolt is double and stuns",cost:[200],max:1},{id:"reach",name:"Longer Arc",text:"Two more enemies in the chain",cost:[170,170],max:2}]},b:{id:"kennel",name:"The Kennel",role:"Hounds that hunt down the road",cost:290,dmg:[25,36],cd:1.4,r:6.2,n:4,dogs:3,dogHp:130,dogDmg:[13,20],dogCd:.8,dogR:7.5,back:9,sk:[{id:"pack",name:"Fourth Hound",text:"One more in the pack",cost:[200],max:1},{id:"jaw",name:"Steel Collar",text:"Hounds bite harder and last longer",cost:[150,150],max:2}]}}),ink:Lr({name:"Ink Lantern",who:"Calli",role:"Magic that armour cannot stop",air:1,kind:"ink",dmgType:"magic",lv:[{cost:100,dmg:[11,19],cd:1.6,r:5.2},{cost:160,dmg:[27,45],cd:1.55,r:5.6},{cost:240,dmg:[48,78],cd:1.5,r:6}],a:{id:"grim",name:"Grimoire",role:"The fallen rise as ink and fight for you",cost:310,dmg:[66,108],cd:1.45,r:6.4,rise:.45,riseHp:.5,riseT:16,riseMax:4,sk:[{id:"deep",name:"Deeper Ink",text:"They rise more often and stronger",cost:[190,190],max:2},{id:"curse",name:"Black Verse",text:"Bolts strip a third of magic resistance",cost:[180],max:1}]},b:{id:"crow",name:"Crow Roost",role:"Crows that hunt flyers",cost:290,dmg:[58,92],cd:1.45,r:6.4,crows:3,crowDmg:[34,50],crowCd:1.3,crowR:8,sk:[{id:"murder",name:"More Crows",text:"One more crow",cost:[170,170],max:2},{id:"blind",name:"At the Eyes",text:"Pecked ones miss half their blows",cost:[160],max:1}]}})},Lo=["bar","net","ink","trap","cog","moss"],Ue=(s,t,e,i,n,r,o={})=>({name:s,hp:t,sp:e,dmg:i,cd:n,gold:Math.round(r*(o.boss?1:1.65)),arm:0,mr:0,lives:1,r:.32,...o}),Ot={runner:Ue("Masked Runner",30,1.85,[2,4],.9,4,{text:"Quick and thin. Many at once."}),sword:Ue("Masked Swordsman",95,1.25,[6,10],1.1,9,{smoke:1,text:"The first blow finds only smoke."}),trapper:Ue("Night Trapper",130,1.1,[6,10],1.2,13,{snare:6,snareR:3.2,text:"Throws a snare on one of your soldiers."}),kennel:Ue("Kennelman",190,1,[8,14],1.2,17,{dogs:2,text:"Lets two hounds off the lead when he is hurt or stopped."}),hound:Ue("Hound",48,2.35,[4,7],.7,4,{r:.3,text:"Faster than anyone on two legs."}),monkey:Ue("Coin Monkey",75,2,[1,3],1,12,{steal:45,hop:1,lives:0,r:.26,text:"Climbs over soldiers, takes gold at the gate and runs back with it. Catch it to get it back."}),croc:Ue("Marsh Croc",330,.95,[22,34],1.5,24,{arm:.4,slip:.4,swim:1,r:.5,text:"Goes under where the road is wet. Nothing can touch it there."}),swift:Ue("Swiftlet",42,2.1,[0,0],1,5,{fly:1,r:.28,text:"Flies past every soldier."}),moth:Ue("Dust Moth",130,1,[0,0],1,14,{fly:1,mr:.5,dust:2.6,r:.4,text:"Its dust halves the pace of towers it passes."}),goat:Ue("Mountain Goat",165,1.5,[9,14],1.1,14,{charge:1,r:.42,text:"Charges straight through the first soldiers it meets."}),shield:Ue("Shield Man",270,.9,[9,14],1.3,20,{arm:.65,cover:1.6,text:"Heavy shield. Cogs stop dead on it, and those close behind him are covered too."}),lantern:Ue("Lantern Bearer",145,1.05,[4,7],1.3,17,{mr:.5,heal:14,healCd:2.4,healR:2.6,text:"His light heals everyone near him."}),brute:Ue("Iron Brute",950,.62,[40,65],1.8,60,{arm:.5,slip:.6,lives:3,sweep:.9,r:.55,text:"Plated head to foot. He tears nets, stops cogs, and hits everyone in front of him."}),sapper:Ue("Powder Man",150,1.3,[4,8],1.2,18,{keg:1,kegR:2.9,kegT:5,text:"Rolls a powder keg at one tower and puts it out for a while."}),drummer:Ue("War Drummer",200,1,[4,8],1.3,18,{haste:.4,hasteR:3,text:"Everyone near his drum walks faster."}),toad:Ue("Mudback Toad",460,1,[14,22],1.6,30,{mr:.5,slip:.5,gulp:1,r:.5,text:"Swallows a soldier whole, then sits to digest. Nets slide off him and ink runs off his back."}),miner:Ue("Tunnel Miner",230,1.05,[10,16],1.2,18,{dig:1,arm:.2,text:"Digs under the first soldiers who stop him."}),blot:Ue("Ink Blot",210,.95,[7,12],1.2,9,{mr:.75,slip:1,split:"blotlet",r:.42,text:"Drinks magic and pours through nets. Cut it and there are two."}),blotlet:Ue("Ink Drop",60,1.35,[3,6],1,4,{mr:.75,slip:1,r:.26,text:"Half of something worse."}),juno:Ue("Big Juno",3400,.5,[55,85],1.7,300,{boss:1,arm:.2,lives:20,r:.7,title:"The Doorman",text:"Throws soldiers aside and lobs powder jars. Walls of men do not stop him: hurt him from afar."}),snapper:Ue("Old Snapper",6200,.42,[80,120],2.2,400,{boss:1,arm:.55,lives:20,r:1.3,unblock:1,title:"The Hill That Woke",text:"Goes into his shell when hurt, and nothing gets through it. Hit him while his neck is out."}),otto:Ue("Otto",7600,.5,[90,130],2,450,{boss:1,arm:.4,lives:20,r:.8,title:"The Foreman",text:"His hammer puts out towers. Tap a broken tower to get it going again."}),vesper:Ue("Vesper",6400,.5,[0,0],1,450,{boss:1,fly:1,mr:.35,lives:20,r:.8,title:"The Moth Queen",text:"She puts out the lamps, and towers in the dark see half as far. Tap a lamp to light it."}),boiler:Ue("The Boiler",11500,.42,[110,150],2.2,600,{boss:1,arm:.6,lives:20,r:1.1,unblock:1,title:"Gone Wild",text:"Its steam scalds everyone near. When it overheats it stands still with its plates open: that is your moment."})},pn=(s,t,e,i,n,r,o,a)=>({name:s,title:t,hp:e,dmg:i,cd:n,r,sp:o,arm:0,back:18,dmgType:"phys",...a}),Ve={sniper:pn("Sniper","Long black crossbow",190,[22,34],1.15,6.2,1.9,{air:1,look:"Cold and far away",s1:{id:"long",name:"Long Shot",cd:17,text:"One bolt goes through everyone on the road ahead of him."},s2:{id:"rico",name:"Ricochet Bolt",cd:9,text:"A heavy bolt that jumps to four more."}}),ken:pn("Ken","The Trapper",300,[16,24],1,3.6,2.1,{arm:.1,air:1,look:"Rope, net and patience",s1:{id:"net",name:"Snare Net",cd:14,text:"Holds a whole group where it stands."},s2:{id:"slide",name:"Rockslide",cd:16,text:"Pulls a line and rocks come down the road."}}),emman:pn("Emman","The Poacher",390,[26,40],1.35,.9,1.9,{arm:.2,look:"A bear on his back, an axe in his hands",s1:{id:"btrap",name:"Bear Trap",cd:7,text:"Up to three wait on the road until someone steps in."},s2:{id:"bear",name:"Loose the Bear",cd:20,text:"She charges down the road and stands to fight."}}),bourbon:pn("Bourbon","The Hermit",430,[20,32],1.5,1,1.55,{arm:.3,look:"Old as the hill, twice as stubborn",s1:{id:"wall",name:"Earth Wall",cd:18,text:"Closes the road until they break it."},s2:{id:"spike",name:"Stone Spikes",cd:11,text:"A row of stone comes up under them."}}),harry:pn("Harry","The Angler",320,[18,28],1.2,3,1.85,{arm:.1,look:"Yellow oilskin, one lamp, no small talk",s1:{id:"reel",name:"Reel In",cd:13,text:"Hooks the front runner and drags them all the way back."},s2:{id:"flood",name:"Flood Tide",cd:16,text:"Cold water runs up the road and sweeps them back."}}),shade:pn("Shade","The Iron Crow",250,[24,38],.95,.9,2.3,{arm:.1,look:"You see the mask last",s1:{id:"vanish",name:"Vanish",cd:16,text:"Unseen, then one huge strike on the strongest enemy."},s2:{id:"crows",name:"Murder of Crows",cd:13,text:"Crows blind and tear at everyone round her."}}),william:pn("William","The Mechanic",280,[15,22],1,3.2,1.9,{arm:.1,look:"Greg does the running",s1:{id:"dog",name:"Good Dog",cd:14,text:"Greg chases runners and holds them."},s2:{id:"over",name:"Overclock",cd:15,text:"The nearest tower works nearly twice as fast."}}),mae:pn("Mae","The Canopy",290,[20,30],.85,.95,2.3,{arm:.1,look:"Light feet, sharp edges",s1:{id:"canopy",name:"Canopy Step",cd:13,aim:1,text:"Her umbrella takes her anywhere and lands spinning."},s2:{id:"parasol",name:"Parasol Throw",cd:10,text:"It flies out along the road and comes back."}}),kalpe:pn("Kalpe","The Ninja",270,[28,42],.9,.95,2.4,{arm:.1,look:"One cut, already made",s1:{id:"smoke",name:"Smoke Step",cd:13,text:"A log takes the hit and he cuts down the whole line."},s2:{id:"caltrop",name:"Caltrops",cd:12,text:"Spikes across the road: slow and sore."}}),calli:pn("Calli","The Dusk",230,[24,38],1.25,4.6,1.9,{air:1,dmgType:"magic",look:"Writes, and it happens",s1:{id:"tide",name:"Ink Tide",cd:17,text:"Floods the road. They slow down and hit weaker."},s2:{id:"slip",name:"Ink Slip",cd:12,text:"Melts away and leaves a pool that burns."}}),henry:pn("King Henry","Of the Great Falls",480,[30,46],1.4,1.1,1.6,{arm:.35,look:"The falls answer when he calls",s1:{id:"cataract",name:"Cataract",cd:20,text:"A waterfall runs down the road and takes them with it."},s2:{id:"decree",name:"Royal Decree",cd:16,text:"Everyone near him is healed and strikes harder."}})},td=["sniper","ken","emman","bourbon","harry","shade","william","mae","kalpe","calli","henry"],Ys={sniper:0,ken:0,emman:0,mae:1,bourbon:1,harry:2,shade:2,william:3,kalpe:4,calli:4,henry:5},$s={max:10,hp:.11,dmg:.1,xp:s=>60+s*55+s*s*14},es={men:{name:"Reinforcements",cd:15,n:2,hp:60,dmg:[3,6],t:18,text:"Two villagers take up what they have and stand where you point."},rain:{name:"Rain of Arrows",cd:55,r:1.9,waves:6,dmg:[16,24],text:"Every bow on the wall lets go at once."}},Po={net:{name:"Nets",it:[["Longer Cast","Net Posts reach 10% further","reach"],["Wet Rope","Nets slow a little more","rope"],["Lead Weights","Nets hit 15% harder","weight"],["Double Throw","One net in five is two","twonets"]]},trap:{name:"Traps",it:[["Oiled Springs","Traps are set 15% faster","spring"],["Spare Jaws","One more trap can wait","traps"],["Filed Teeth","Traps hit 20% harder","teeth"],["Rust","Trapped ones lose armour","rust"]]},bar:{name:"Soldiers",it:[["Hard Bread","Soldiers have 15% more health","bread"],["Better Boots","They come back sooner","boot"],["Good Steel","They hit 20% harder","sword"],["Hold the Line","They heal while they stand","line"]]},moss:{name:"Stone",it:[["Wide Burst","Boulders burst 12% wider","burst"],["Old Granite","They hit 12% harder","rock"],["Shiver","They slow whoever they hit","shiver"],["Aftershock","One in four bursts again","after"]]},cog:{name:"Machines",it:[["True Gears","Cog Towers work 10% faster","gear"],["One More Bounce","Cogs reach one more","bounce"],["Hot Oil","Cogs ignore a quarter of armour","oil"],["Spare Parts","Cog Towers cost 10% less","parts"]]},ink:{name:"Ink",it:[["Clear Glass","Ink Lanterns reach 10% further","glass"],["Dark Ink","Ink hits 12% harder","drop"],["Stain","Ink slows","stain"],["Second Page","One bolt in six is free and double","page"]]},call:{name:"Calls",it:[["Quick Horn","Reinforcements come 3 s sooner","horn"],["Pitchforks","Villagers are half again as strong","fork"],["More Bows","Rain of Arrows lasts longer","bow"],["Third Man","Three villagers come","third"]]},hero:{name:"Heroes",it:[["Old Stories","Heroes learn 20% faster","book"],["Iron Rations","Heroes have 12% more health","ration"],["Whetstone","Heroes hit 12% harder","whet"],["Second Wind","Heroes come back 30% sooner","wing"]]}},Pr=[1,1,1,2],Mt=(...s)=>s,fi=["larchfall","rootwater","mine","row","keep"],ei={larchfall:{grow:[.9,.055,1.25],name:"Larchfall",gold:270,boss:"juno",towers:["bar","net","ink","trap","cog","moss"],tap:"bell",turnAt:7,turn:["The sun is over the ridge","The snow has let go of the high pass"],line:"The first village on the road down. They came before the sun did.",waves:[Mt(["runner",5,1.5,"a"]),Mt(["runner",9,1.1,"a"]),Mt(["sword",3,2.4,"a"],["runner",6,.9,"a",4]),Mt(["runner",14,.7,"a"]),Mt(["sword",6,1.7,"a"],["goat",1,1,"a",6]),Mt(["goat",4,2.2,"a"],["runner",8,.8,"a",5]),Mt(["runner",10,.7,"b"],["sword",6,1.5,"a",3]),Mt(["shield",2,3,"a"],["sword",6,1.4,"a",2]),Mt(["goat",5,1.4,"b"],["runner",14,.55,"a",2]),Mt(["swift",8,.9,"b"],["sword",6,1.5,"a",2]),Mt(["shield",3,2.4,"a"],["runner",16,.5,"b",3],["goat",3,1.5,"a",9]),Mt(["sword",12,.9,"a"],["swift",10,.7,"b",4],["shield",2,2,"b",8]),Mt(["juno",1,1,"a"],["runner",14,1.2,"b",8],["sword",8,2.2,"a",14])]},rootwater:{grow:[1.75,.21,2.4],name:"Rootwater",gold:300,boss:"snapper",towers:["bar","net","ink","trap","cog","moss"],tap:"dam",tapTurn:.62,rise:2.6,bossAt:[-17,7.9],turnAt:7,turn:["The river is rising","A second road is open, from the south"],line:"The road goes under water here. So do some of them.",waves:[Mt(["runner",8,1.1,"a"]),Mt(["sword",4,2,"a"],["runner",6,.9,"a",4]),Mt(["monkey",3,2.4,"a"],["runner",8,.8,"a",3]),Mt(["croc",2,3,"a"],["sword",5,1.6,"a",3]),Mt(["trapper",4,2.2,"a"],["runner",10,.7,"a",4]),Mt(["swift",9,.8,"a"],["sword",6,1.5,"a",3]),Mt(["croc",4,3,"a"],["monkey",4,1.8,"a",5]),Mt(["runner",12,.6,"b"],["trapper",5,1.8,"a",3]),Mt(["toad",3,4,"a"],["sword",8,1.2,"b",3]),Mt(["croc",5,2.4,"b"],["swift",10,.7,"a",4]),Mt(["monkey",8,1.1,"b"],["shield",3,2.4,"a",2]),Mt(["toad",5,3,"b"],["trapper",7,1.4,"a",3],["swift",8,.7,"b",10]),Mt(["croc",7,2,"a"],["toad",2,5,"b",6],["sword",12,.9,"b",4]),Mt(["snapper",1,1,"a"],["runner",16,1.2,"b",10],["croc",3,6,"b",18],["trapper",6,2.6,"b",30])]},mine:{grow:[1.15,.125,1.8],name:"The Mine",gold:330,boss:"otto",towers:["bar","net","ink","trap","cog","moss"],tap:"cart",tapTurn:.8,turnAt:7,turn:["The west wall comes down","They are through the old tunnel"],line:"Follow the lamps. Not all of them were lit by us.",waves:[Mt(["runner",12,.8,"a"]),Mt(["miner",3,2.6,"a"],["runner",8,.8,"a",4]),Mt(["sword",8,1.3,"a"]),Mt(["lantern",1,1,"a",3],["sword",6,1.4,"a"]),Mt(["sapper",2,4,"a"],["miner",4,2,"a",3]),Mt(["moth",4,2,"a"],["runner",14,.6,"a",3]),Mt(["shield",3,2.4,"a"],["lantern",2,3,"a",2]),Mt(["miner",7,1.3,"b"],["sword",8,1.1,"a",3]),Mt(["brute",1,1,"a"],["sapper",3,3,"b",5]),Mt(["moth",7,1.4,"b"],["miner",6,1.4,"a",3]),Mt(["shield",5,1.8,"b"],["lantern",3,2.4,"b",2],["runner",16,.5,"a",6]),Mt(["brute",2,6,"a"],["drummer",2,4,"a",2],["sapper",4,2.4,"b",6]),Mt(["miner",12,.9,"b"],["moth",8,1.2,"a",4],["lantern",2,3,"b",5]),Mt(["otto",1,1,"a"],["miner",8,2.2,"b",10],["shield",5,3,"b",26],["runner",20,1,"b",40])]},row:{grow:[1.2,.128,2],name:"Lantern Row",gold:350,boss:"vesper",towers:["bar","net","ink","trap","cog","moss"],tap:"rocket",storm:"gust",turnAt:7,turn:["Rain over the festival","The wind takes the lamps. Tap a dark tower to light it"],line:"Everyone wears a mask tonight. That is the trouble.",waves:[Mt(["runner",14,.7,"a"]),Mt(["kennel",2,4,"a"],["runner",6,.9,"a",3]),Mt(["drummer",1,1,"a",2],["sword",9,1.1,"a"]),Mt(["swift",12,.6,"a"]),Mt(["monkey",5,1.5,"a"],["shield",3,2.4,"a",3]),Mt(["moth",6,1.6,"a"],["kennel",2,4,"a",4]),Mt(["blot",3,3,"a"],["drummer",1,1,"a",4]),Mt(["sword",14,.8,"b"],["lantern",2,3,"b",3]),Mt(["brute",2,5,"a"],["swift",12,.6,"b",4]),Mt(["kennel",5,2,"b"],["blot",4,2.2,"a",3]),Mt(["moth",10,1.1,"b"],["monkey",7,1.2,"a",3]),Mt(["shield",6,1.6,"a"],["drummer",3,3,"a",2],["blot",4,2.4,"b",5]),Mt(["brute",3,5,"b"],["lantern",4,2.4,"b",2],["runner",24,.4,"a",6]),Mt(["swift",20,.4,"a"],["kennel",6,1.7,"b",3],["goat",6,1.4,"a",8]),Mt(["vesper",1,1,"a"],["moth",9,3,"b",10],["sword",14,1.4,"b",20],["blot",5,3.4,"a",34])]},keep:{grow:[1.33,.165,2.3],name:"Storm Keep",gold:380,boss:"boiler",towers:["bar","net","ink","trap","cog","moss"],tap:"rod",tapTurn:.7,storm:"bolt",turnAt:7,turn:["The storm breaks","Lightning walks the walls, and the west road is open"],line:"The last bridge. Behind it there is only the king.",waves:[Mt(["sword",10,1.1,"a"]),Mt(["runner",18,.5,"a"],["trapper",3,2,"a",4]),Mt(["goat",6,1.4,"a"]),Mt(["shield",4,2,"a"],["lantern",2,3,"a",2]),Mt(["brute",1,1,"a"],["swift",12,.6,"a",4]),Mt(["blot",5,2,"a"],["sapper",3,3,"a",4]),Mt(["kennel",5,2,"a"],["drummer",2,4,"a",2]),Mt(["toad",4,3,"b"],["miner",8,1.2,"a",3]),Mt(["brute",3,5,"a"],["moth",8,1.2,"b",3]),Mt(["goat",10,1,"b"],["shield",6,1.7,"a",3],["lantern",3,3,"a",5]),Mt(["swift",22,.4,"b"],["blot",6,1.8,"a",3]),Mt(["brute",4,4,"b"],["sapper",5,2,"a",4],["monkey",8,1.2,"b",8]),Mt(["toad",6,2.4,"a"],["drummer",3,3,"a",2],["kennel",6,1.6,"b",6]),Mt(["runner",40,.28,"b"],["brute",4,4,"a",5],["lantern",5,2,"a",6]),Mt(["boiler",1,1,"a"],["shield",6,3,"b",12],["moth",10,2.4,"b",24],["brute",3,9,"b",40],["sword",20,1,"b",60])]}},tp={normal:{hp:1,gold:1,lives:20},hard:{hp:1.12,gold:1,lives:5},endless:{hp:1,gold:1,lives:20}};var Ci=1/30,{sqrt:ii,floor:Vi,min:oe,max:Bt,abs:rc,round:gn}=Math,qt=(s,t)=>(s.x-t.x)*(s.x-t.x)+(s.z-t.z)*(s.z-t.z),Ae=(s,t,e)=>(e.x-s)*(e.x-s)+(e.z-t)*(e.z-t),ed=class{constructor(t){this.X=t.map(e=>e[0]),this.Y=t.map(e=>e[1]),this.Z=t.map(e=>e[2]),this.n=t.length,this.L=(this.n-1)*.25,this.swim=[]}at(t,e={}){let i=Bt(0,oe(this.n-1.0001,t*4)),n=Vi(i),r=i-n,{X:o,Y:a,Z:l}=this;e.x=o[n]+(o[n+1]-o[n])*r,e.y=a[n]+(a[n+1]-a[n])*r,e.z=l[n]+(l[n+1]-l[n])*r;let c=Bt(0,n-1),h=oe(this.n-1,n+2),u=o[h]-o[c],d=l[h]-l[c],f=ii(u*u+d*d)||1;return e.dx=u/f,e.dz=d/f,e}near(t,e){let i=0,n=1e9;for(let r=0;r<this.n;r++){let o=this.X[r]-t,a=this.Z[r]-e,l=o*o+a*a;l<n&&(n=l,i=r)}return{s:i*.25,d:ii(n)}}},id=class{constructor(t,e){this.x0=e[0]-3,this.z0=e[2]-4,this.w=Vi((e[1]-e[0]+6)/.5)+1,this.h=Vi((e[3]-e[2]+8)/.5)+1,this.ok=new Uint8Array(this.w*this.h);let i=1.15;for(let n of t)for(let r=0;r<n.n;r++){let o=(n.X[r]-this.x0)/.5,a=(n.Z[r]-this.z0)/.5;for(let l=Vi(o-2.4);l<=o+2.4;l++)for(let c=Vi(a-2.4);c<=a+2.4;c++)if(l>=0&&c>=0&&l<this.w&&c<this.h){let h=(l-o)*.5,u=(c-a)*.5;h*h+u*u<i*i&&(this.ok[c*this.w+l]=1)}}}cell(t,e){return[Bt(0,oe(this.w-1,gn((t-this.x0)/.5))),Bt(0,oe(this.h-1,gn((e-this.z0)/.5)))]}snap(t,e){let[i,n]=this.cell(t,e);if(this.ok[n*this.w+i])return[t,e];let r=null,o=1e9;for(let a=0;a<this.h;a++)for(let l=0;l<this.w;l++)if(this.ok[a*this.w+l]){let c=this.x0+l*.5,h=this.z0+a*.5,u=(c-t)*(c-t)+(h-e)*(h-e);u<o&&(o=u,r=[c,h])}return r}clear(t,e,i,n){let r=i-t,o=n-e,a=Vi(ii(r*r+o*o)/.25)+1;for(let l=0;l<=a;l++){let[c,h]=this.cell(t+r*l/a,e+o*l/a);if(!this.ok[h*this.w+c])return!1}return!0}path(t,e,i,n){if(this.clear(t,e,i,n))return[[i,n]];let{w:r,h:o,ok:a}=this,l=this.cell(...this.snap(t,e)),c=this.cell(...this.snap(i,n)),h=new Int32Array(r*o).fill(1e9),u=new Int32Array(r*o).fill(-1),d=Array.from({length:15},()=>[]),f=l[1]*r+l[0],p=c[1]*r+c[0];h[f]=0,d[0].push(f);let x=0,m=0;for(;m<15;){let M=d[x%15];if(!M.length){x++,m++;continue}m=0;let v=M.pop();if(h[v]<x)continue;if(v===p)break;let T=v%r,L=(v-T)/r;for(let R=-1;R<=1;R++)for(let U=-1;U<=1;U++){if(!R&&!U)continue;let N=T+R,P=L+U;if(N<0||P<0||N>=r||P>=o)continue;let F=P*r+N;if(!a[F])continue;let W=x+(R&&U?14:10);W<h[F]&&(h[F]=W,u[F]=v,d[W%15].push(F))}}if(h[p]===1e9)return[[i,n]];let g=[];for(let M=p;M>=0;M=u[M])g.push([this.x0+M%r*.5,this.z0+Vi(M/r)*.5]);g.reverse(),g[g.length-1]=[i,n];let y=[],w=0,S=t,E=e;for(;w<g.length;){let M=g.length-1;for(;M>w&&!this.clear(S,E,g[M][0],g[M][1]);)M--;y.push(g[M]),[S,E]=g[M],w=M+1}return y}},Io=class{constructor(t){this.o=t;let e=this.M=ei[t.map];this.mode=t.mode||"normal",this.D=tp[this.mode],this.seed=(t.seed||1)>>>0,this.t=0,this.tick=0,this.ev=[],this.id=1,this.ups=t.ups||{},this.routes={};for(let[i,n]of Object.entries(t.world.routes)){let r=[];for(let o of n)r=r.concat(r.length?t.world.roads[o].slice(1):t.world.roads[o]);this.routes[i]=new ed(r),this.routes[i].k=i,this.routes[i].swim=t.world.swims?.[i]||[]}this.rl=Object.values(this.routes),this.nav=new id(this.rl,t.world.bounds),this.gate=t.world.gate,this.gold=t.gold??gn(e.gold*(this.mode==="hard"?2.6:1)),this.lives=this.D.lives,this.max=this.lives,this.kills=0,this.earned=0,this.over=null,this.turned=!1,this.score=0,this.E=[],this.U=[],this.S=[],this.Z=[],this.walls=[],this.towers=t.world.spots.map((i,n)=>({i:n,x:i[0],y:i[1],z:i[2],k:null})),this.H=t.heroes.map((i,n)=>this._hero(i,n)),this.waves=this.mode==="hard"?zv(e):e.waves,this.lesson=!!t.lesson,t.lesson&&(this.waves=[[["runner",4,1.6,"a"]],[["runner",7,1.2,"a"],["sword",1,1,"a",6]],[["runner",9,.9,"a"],["sword",3,2,"a",4]]],this.gold=300),this.wn=-1,this.q=[],this.wait=-1,this.waitMax=1,this.menCd=0,this.rainCd=12,this.tapCd=0,this.tap=e.tapK,this.dark=0,this.stats={built:0,used:{}},this.out=0}rnd(){let t=this.seed=this.seed+1831565813|0;return t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}roll(t){return t[0]+(t[1]-t[0])*this.rnd()}up(t,e){return(this.ups[t]||0)>=e}e(t,e){this.ev.push({...e,ev:t})}cmd(t){if(this.over&&t.c!=="x")return!1;let e=this.towers[t.i];switch(t.c){case"build":{if(!e||e.k||!mn[t.k]||this.M.towers&&!this.M.towers.includes(t.k))return!1;let i=this.price(t.k,0);return this.gold<i?this.e("poor",{}):(this.gold-=i,Object.assign(e,{k:t.k,lv:0,f:null,spent:i,cd:.9,cd2:3,born:this.t,sk:{},aim:"first",out:0,stun:0,hits:0,buff:0,n:0}),e.rally=this.rally0(e),this.stats.built++,this.stats.used[t.k]=(this.stats.used[t.k]||0)+1,this._crew(e),this.e("build",{i:e.i,k:t.k}),!0)}case"up":{if(!e?.k)return!1;let i=this.nextUp(e,t.b);return i?this.gold<i.cost?this.e("poor",{}):(this.gold-=i.cost,e.spent+=i.cost,e.lv<2?e.lv++:e.f=t.b,e.born=this.t,e.cd=.9,e.cd2=2.5,this._crew(e),this.e("up",{i:e.i,k:e.k,lv:e.lv,f:e.f}),!0):!1}case"skill":{if(!e?.f)return!1;let i=this.st(e).sk.find(o=>o.id===t.k),n=e.sk[t.k]||0;if(!i||n>=i.max)return!1;let r=i.cost[n];return this.gold<r?this.e("poor",{}):(this.gold-=r,e.spent+=r,e.sk[t.k]=n+1,this._crew(e),this.e("skill",{i:e.i,k:t.k}),!0)}case"sell":{if(!e?.k)return!1;let i=this.refund(e);return this.gold+=i,this.U=this.U.filter(n=>n.tw!==e.i),this.Z=this.Z.filter(n=>n.tw!==e.i),this.e("sell",{i:e.i,k:e.k,g:i}),e.k=null,e.f=null,!0}case"rally":{if(!e?.k)return!1;let i=this.st(e).r,[n,r]=this.nav.snap(t.x,t.z);if(Ae(n,r,e)>i*i){let o=ii(Ae(n,r,e));if([n,r]=this.nav.snap(e.x+(n-e.x)/o*i,e.z+(r-e.z)/o*i),Ae(n,r,e)>(i+1)*(i+1))return!1}return e.rally=[n,r],this._posts(e),this.e("rally",{i:e.i,x:n,z:r}),!0}case"aim":return e?.k&&(e.aim=t.m),!0;case"fix":return e?.k&&e.out>0&&(e.out=Bt(0,e.out-1.6),this.e("fix",{i:e.i,done:e.out<=0})),!0;case"hero":return this.go(this.H[t.h],t.x,t.z);case"cast":return this.cast(this.H[t.h],t.s,t.x,t.z);case"men":{if(this.menCd>0)return!1;let[i,n]=this.nav.snap(t.x,t.z),r=this.up("call",4)?3:2,o=this.up("call",2)?1.5:1,a=es.men;for(let l=0;l<r;l++)this.unit({k:"villager",v:this.id%3,x:i+(l-(r-1)/2)*.7,z:n+l%2*.4,hp:a.hp*o,dmg:a.dmg.map(c=>c*o),cd:1.1,life:a.t,sp:1.8,home:[i+(l-(r-1)/2)*.7,n+l%2*.4],leash:1.9,drop:1});return this.menCd=this.menMax=a.cd-(this.up("call",1)?3:0),this.e("men",{x:i,z:n}),!0}case"rain":{if(this.rainCd>0)return!1;let i=es.rain;return this.Z.push({k:"rain",x:t.x,z:t.z,r:i.r,t:.7,n:i.waves+(this.up("call",3)?3:0),gap:.32,dmg:i.dmg,id:this.id++}),this.rainCd=this.rainMax=i.cd,this.e("rain",{x:t.x,z:t.z,r:i.r,n:i.waves+(this.up("call",3)?3:0)}),!0}case"relight":return this.relight(t.i);case"next":return this.call();case"tap":return this.mapTap(t)}return!1}price(t,e){let i=mn[t].lv[e].cost;return e||(i=gn(i*(1+.18*this.towers.filter(n=>n.k===t).length)/5)*5),t==="cog"&&this.up("cog",4)?gn(i*.9):i}st(t){let e=mn[t.k];return t.f?e[t.f]:e.lv[t.lv]}nextUp(t,e){let i=mn[t.k];if(t.lv<2)return{...i.lv[t.lv+1],cost:this.price(t.k,t.lv+1)};if(t.f||!e)return null;let n=i[e];return n&&!(this.M.locked||[]).includes(n.id)?n:null}refund(t){return this.t-t.born<3&&t.lv===0?t.spent:gn(t.spent*.65)}range(t){let e=this.st(t).r;return(t.k==="net"&&this.up("net",1)||t.k==="ink"&&this.up("ink",1))&&(e*=1.1),t.dark>0&&(e*=.55),e}rally0(t){let e=null,i=1e9;for(let n of this.rl){let r=n.near(t.x,t.z);if(r.d<i){i=r.d;let o=n.at(r.s);e=[o.x,o.z]}}return e}sk(t,e){return t.sk[e]||0}_crew(t){let e=this.st(t),i=(o,a)=>{let l=this.U.filter(c=>c.tw===t.i&&!c.wall);for(let c=0;c<o;c++){let h=l.find(u=>u.slot===c);if(h){let u=h.hp>0?h.hp/h.max:0;Object.assign(h,a),h.max=h.hp,h.hp=Bt(1,h.max*(u||1)),u===0&&h.dead>0?h.hp=0:h.dead=0}else this.unit({...a,slot:c,tw:t.i,x:t.x+(c-1)*.3,z:t.z+.9})}},n=this.up("bar",1)?1.15:1,r=this.up("bar",3)?1.2:1;t.k==="bar"&&i(3,{k:t.f==="a"?"shieldman":t.f==="b"?"fangirl":"soldier",lv:t.lv,hp:e.hp*n,dmg:e.dmg.map(o=>o*r),cd:e.cd,arm:e.arm,sp:t.f==="b"?2.2:1.8,back:e.back-(this.up("bar",2)?2.5:0),leash:2.2,fan:t.f==="b"?1:0,bash:this.sk(t,"bash")*.12,lock:this.sk(t,"lock"),slip:this.sk(t,"petal")?.4:0}),t.f==="b"&&t.k==="cog"&&i(e.dogs+this.sk(t,"pack"),{k:"towerdog",hp:e.dogHp*(1+this.sk(t,"jaw")*.3),dmg:e.dogDmg.map(o=>o*(1+this.sk(t,"jaw")*.3)),cd:e.dogCd,arm:.1,sp:3.6,back:e.back,leash:e.dogR,dog:1,slowHit:.25}),t.f==="b"&&t.k==="ink"&&(t.crows=Array.from({length:e.crows+this.sk(t,"murder")},(o,a)=>t.crows?.[a]||{cd:a*.4,e:0})),this._posts(t)}_posts(t){let e=this.U.filter(l=>l.tw===t.i&&l.slot!==void 0),[i,n]=t.rally,r=this.rl[0],o=1e9;for(let l of this.rl){let c=l.near(i,n);c.d<o&&(o=c.d,r=l,r._s=c.s)}let a=r.at(r._s);e.forEach(l=>{let c=l.slot,h,u;l.dog?(h=(c-1)*.7,u=c%2?.5:-.5):(h=c===0?-.45:.3,u=c===0?0:c===1?.62:-.62),l.home=[i-a.dx*h-a.dz*u,n-a.dz*h+a.dx*u],l.t||(l.go=1)})}unit(t){let e={id:this.id++,hp:50,max:0,dmg:[1,2],cd:1,c:.3,arm:0,sp:1.8,r:.3,t:0,st:0,dx:0,dz:1,home:null,leash:1.8,dead:0,...t};return e.max=e.max||e.hp,e.home||(e.home=[e.x,e.z]),this.U.push(e),e}_hero(t,e){let i=Ve[t],n=this.routes[Object.keys(this.routes)[0]],r=n.at(n.L-7-e*1.6),o=this.unit({k:t,hero:e+1,x:r.x,z:r.z+(e?.5:-.4),lv:1,xp:0,air:i.air,rng:i.r,sp:i.sp,back:i.back,arm:i.arm,leash:i.r>2?i.r:2.1,cs:[3,3],path:[],type:i.dmgType,p:e});return this.stat(o),o.hp=o.max,o}stat(t){let e=Ve[t.k],i=t.lv-1,n=t.max?t.hp/t.max:1;t.max=gn(e.hp*(1+$s.hp*i)*(this.up("hero",2)?1.12:1)),t.hp=t.max*n,t.dmg=e.dmg.map(r=>r*.52*(1+$s.dmg*i)*(this.up("hero",3)?1.12:1)),t.cd=e.cd}xp(t,e){if(!(!t||t.lv>=$s.max))for(t.xp+=e*(this.up("hero",1)?1.2:1);t.lv<$s.max&&t.xp>=$s.xp(t.lv);)t.xp-=$s.xp(t.lv),t.lv++,this.stat(t),t.hp=oe(t.max,t.hp+t.max*.35),this.e("level",{id:t.id,lv:t.lv,x:t.x,z:t.z})}go(t,e,i){if(!t||t.dead>0)return!1;[e,i]=this.nav.snap(e,i),t.path=this.nav.path(t.x,t.z,e,i),t.home=[e,i],t.t=0,t.go=1,t.ord=1;for(let n of this.E)n.by===t.id&&(n.by=0);return this.e("go",{id:t.id,x:e,z:i}),!0}k(t){return .54*(1+(t.lv-1)*.13)}cast(t,e,i,n){if(!t||t.dead>0||t.st>0||t.cs[e]>0||t.busy>0)return!1;let r=Ve[t.k],o=e?r.s2:r.s1,a=this.k(t),l=!0,c=(f,p=t,x=99,m=()=>!0)=>this.E.filter(g=>this.can(g,1)&&qt(g,p)<f*f&&m(g)).sort((g,y)=>this.left(g)-this.left(y)).slice(0,x),h=f=>{let p=null,x=f*f;for(let m of this.E)if(this.can(m,1)){let g=qt(m,t);g<x&&(x=g,p=m)}return p},u=f=>{let p=h(f);return p?this.ahead(p):null},d=o.id;if(d==="long"){let f=c(11)[0];if(!f)return!1;let p=ii(qt(f,t))||1,x=(f.x-t.x)/p,m=(f.z-t.z)/p;t.busy=1,this.later(.9,{k:"line",x:t.x,z:t.z,dx:x,dz:m,len:15,w:.75,dmg:150*a,src:t.id}),this.e("cast",{id:t.id,s:e,k:d,x:t.x,z:t.z,dx:x,dz:m})}else if(d==="rico"){let f=c(8)[0];if(!f)return!1;t.busy=.5,this.shot({k:"rico",u:t,e:f,T:.28,dmg:[60*a,80*a],n:4,delay:.45}),this.e("cast",{id:t.id,s:e,k:d,to:f.id})}else if(d==="net"){let f=c(6)[0];if(!f)return!1;t.busy=.6;let p=this.lead(f,.8);this.shot({k:"bignet",u:t,x:p.x,z:p.z,T:.5,delay:.55,r:2.1,dmg:[20*a,30*a],hold:2.6+t.lv*.12}),this.e("cast",{id:t.id,s:e,k:d,x:p.x,z:p.z})}else if(d==="slide"){let f=h(9);if(!f)return!1;let p=this.routes[f.r];t.busy=.6;let x=Bt(4,oe(f.s+1,p.near(t.x,t.z).s));for(let m=0;m<3;m++)this.S.push({k:"roll",kind:"rock",id:this.id++,r:f.r,s:x+m*.4,off:(m-1)*.6,sp:5,len:12,t:-.55-m*.22,dmg:[55*a,80*a],hit:{},stun:.4,push:.4,rad:.62});this.e("cast",{id:t.id,s:e,k:d})}else if(d==="btrap"){let f=this.Z.filter(x=>x.k==="btrap"&&x.own===t.id),p=this.nav.snap(i??t.x,n??t.z);f.length>=3&&this.Z.splice(this.Z.indexOf(f[0]),1),t.busy=.5,this.Z.push({k:"btrap",own:t.id,id:this.id++,x:p[0],z:p[1],arm:.6,dmg:[95*a,125*a],hold:2.2,r:.55}),this.e("cast",{id:t.id,s:e,k:d,x:p[0],z:p[1]})}else if(d==="bear"){let f=h(10);if(!f)return!1;t.busy=.5,this.bear(f.r,this.routes[f.r].near(t.x,t.z).s,[80*a,115*a],9,{stay:9,hp:320*a,own:t.id}),this.e("cast",{id:t.id,s:e,k:d})}else if(d==="wall"){let f=u(6)||this.near(t);if(!f)return!1;t.busy=.6,this.walls=this.walls.filter(x=>x.own!==t.id||(this.e("wallend",{id:x.id}),0));let p={id:this.id++,own:t.id,r:f.r,s:f.s,x:f.x,z:f.z,dx:f.dx,dz:f.dz,hp:300*a,max:300*a,t:14,rise:.5};this.walls.push(p),this.e("cast",{id:t.id,s:e,k:d,x:f.x,z:f.z}),this.e("wall",{...p}),this.boom(f.x,f.z,1.4,[18*a,26*a],"phys",{stun:.7,src:t.id,ground:1})}else if(d==="spike"){let f=h(5);if(!f)return!1;let p=ii(qt(f,t))||1,x=(f.x-t.x)/p,m=(f.z-t.z)/p;t.busy=.6;for(let g=0;g<6;g++)this.later(.45+g*.09,{k:"boom",x:t.x+x*(1+g*.85),z:t.z+m*(1+g*.85),r:.8,dmg:[36*a,52*a],o:{stun:.8,ground:1,src:t.id,once:"sp"+this.id},v:"spike"});this.id++,this.e("cast",{id:t.id,s:e,k:d,dx:x,dz:m})}else if(d==="reel"){let p=this.E.filter(x=>this.can(x,1)&&!Ot[x.k].boss).sort((x,m)=>this.left(x)-this.left(m)).find(x=>qt(x,t)<121);if(!p)return!1;t.busy=.9,this.free(p),this.later(.5,{k:"reel",e:p.id,dmg:40*a,src:t.id}),this.e("cast",{id:t.id,s:e,k:d,to:p.id})}else if(d==="flood"){let f=h(8);if(!f)return!1;t.busy=.6;let p=this.routes[f.r],x=p.near(t.x,t.z).s;this.S.push({k:"wave",kind:"flood",id:this.id++,r:f.r,s:oe(p.L,x+1),sp:5.5,len:11,t:-.45,dmg:[26*a,36*a],push:2.6,slow:.4,hit:{},rad:1.5,src:t.id}),this.e("cast",{id:t.id,s:e,k:d})}else if(d==="vanish"){let f=c(9).sort((p,x)=>x.hp-p.hp||p.id-x.id)[0];if(!f)return!1;t.busy=1.25,t.hid=1.1,this.free2(t),this.later(1.05,{k:"strike",e:f.id,u:t.id,dmg:240*a}),this.e("cast",{id:t.id,s:e,k:d,to:f.id})}else if(d==="crows"){if(!h(4))return!1;t.busy=.5,this.Z.push({k:"crows",own:t.id,id:this.id++,x:t.x,z:t.z,follow:t.id,r:2.7,t:0,n:8,gap:.5,dmg:[13*a,19*a],blind:1.5}),this.e("cast",{id:t.id,s:e,k:d})}else if(d==="dog"){if(!c(12)[0])return!1;t.busy=.4;let p=this.U.find(x=>x.k==="greg");p&&(p.life=0),this.unit({k:"greg",x:t.x,z:t.z+.3,hp:210*a,dmg:[14*a,20*a],cd:.75,sp:4.4,life:13,home:[t.x,t.z],leash:12,dog:1,fast:1,slowHit:.4,drop:0}),this.e("cast",{id:t.id,s:e,k:d})}else if(d==="over"){let f=this.towers.filter(p=>p.k&&p.out<=0).sort((p,x)=>qt(p,t)-qt(x,t))[0];if(!f||qt(f,t)>64)return!1;t.busy=.8,f.buff=9,this.e("cast",{id:t.id,s:e,k:d,i:f.i})}else if(d==="canopy"){let f=i===void 0?this.best(2):{x:i,z:n};if(!f)return!1;[i,n]=this.nav.snap(f.x,f.z),t.busy=1.05,t.hid=.95,this.free2(t),t.path=[],t.home=[i,n];let p=t.x,x=t.z;this.later(.95,{k:"land",u:t.id,x:i,z:n,r:1.7,dmg:[70*a,95*a]}),this.e("cast",{id:t.id,s:e,k:d,x:i,z:n,x0:p,z0:x})}else if(d==="parasol"){let f=h(7);if(!f)return!1;t.busy=.5;let p=ii(qt(f,t))||1;this.S.push({k:"boomer",id:this.id++,x:t.x,z:t.z,dx:(f.x-t.x)/p,dz:(f.z-t.z)/p,t:-.3,T:1.3,len:6.5,own:t.id,dmg:[30*a,44*a],rad:.95,hit:{},push:.5}),this.e("cast",{id:t.id,s:e,k:d})}else if(d==="smoke"){let f=c(6.5);if(!f.length)return!1;t.busy=1,t.hid=.8,this.free2(t);let p=t.x,x=t.z;f.slice(0,7).forEach((m,g)=>this.later(.35+g*.07,{k:"cut",e:m.id,u:t.id,dmg:75*a,i:g})),this.later(.35+oe(7,f.length)*.07,{k:"back",u:t.id}),this.unit({k:"log",x:p,z:x,hp:130*a,dmg:[0,0],cd:9,life:4,sp:0,leash:1.6,taunt:1,still:1,home:[p,x],drop:0}),this.e("cast",{id:t.id,s:e,k:d,hits:f.slice(0,7).map(m=>m.id)})}else if(d==="caltrop"){let f=u(5)||this.near(t);if(!f)return!1;t.busy=.4,this.Z.push({k:"caltrop",own:t.id,id:this.id++,x:f.x,z:f.z,r:1.5,t:.3,n:14,gap:.5,dmg:[8*a,12*a],slow:.5}),this.e("cast",{id:t.id,s:e,k:d,x:f.x,z:f.z})}else if(d==="tide"){let f=h(8);if(!f)return!1;t.busy=.8;let p=this.routes[f.r];this.S.push({k:"wave",kind:"ink",id:this.id++,r:f.r,s:oe(p.L,p.near(t.x,t.z).s+1),sp:4.6,len:13,t:-.5,dmg:[42*a,58*a],type:"magic",push:.3,slow:.55,slowT:5,weak:.5,hit:{},rad:1.5,src:t.id,pool:1}),this.e("cast",{id:t.id,s:e,k:d})}else if(d==="slip"){t.busy=.6,t.hid=.55,this.free2(t),this.Z.push({k:"pool",own:t.id,id:this.id++,x:t.x,z:t.z,r:1.6,t:.2,n:10,gap:.5,dmg:[12*a,18*a],type:"magic",slow:.35});let f=this.near(t),p=this.routes[f.r],x=p.at(oe(p.L-2,f.s+3.2));this.later(.5,{k:"move",u:t.id,x:x.x,z:x.z}),t.home=[x.x,x.z],t.path=[],this.e("cast",{id:t.id,s:e,k:d,x:x.x,z:x.z})}else if(d==="cataract"){let f=h(10);if(!f)return!1;t.busy=1;let p=this.routes[f.r];this.S.push({k:"wave",kind:"cataract",id:this.id++,r:f.r,s:oe(p.L,p.near(t.x,t.z).s+2.5),sp:6.5,len:18,t:-.8,dmg:[80*a,110*a],push:3.4,slow:.3,stun:.8,hit:{},rad:1.7,src:t.id}),this.e("cast",{id:t.id,s:e,k:d})}else if(d==="decree"){t.busy=.8;let f=0;for(let p of this.U)p.dead<=0&&qt(p,t)<25&&(p.hp=oe(p.max,p.hp+p.max*.4),p.pow=7,f++);this.e("cast",{id:t.id,s:e,k:d,n:f})}else l=!1;return l&&(t.cs[e]=o.cd*(1-(t.lv-1)*.02),(t.cm||=[])[e]=t.cs[e]),l}near(t){let e=null,i=1e9;for(let n of this.rl){let r=n.near(t.x,t.z);r.d<i&&(i=r.d,e={r:n.k,s:r.s,...n.at(r.s)})}return e}best(t){let e=null,i=0;for(let n of this.E)if(this.can(n,1)){let r=0;for(let o of this.E)this.can(o,1)&&qt(n,o)<t*t&&(r+=1+oe(3,o.hp/200));r>i&&(i=r,e=n)}return e}ahead(t){let e=this.routes[t.r],i=oe(e.L-1.5,t.s+1.3);return{r:t.r,s:i,...e.at(i)}}later(t,e){this.S.push({...e,k:"later",what:e.k,t:-t,id:this.id++})}free(t){for(let e of this.U)e.t===t.id&&(e.t=0);t.by=0}free2(t){for(let e of this.E)e.by===t.id&&(e.by=0);t.t=0}left(t){return this.routes[t.r].L-t.s}can(t,e){return t.hp>0&&!t.under&&(e||!t.fly||t.down>0)&&!t.gone}spawn(t,e,i=0,n={}){let r=Ot[t],o=this.routes[e]||this.rl[0],a=this.mode==="endless"?1+Bt(0,this.wn-11)*.09:1,l=this.M.grow||[1,0],c=gn(r.hp*this.D.hp*a*(this.lesson?1:r.boss?l[2]||1:l[0]+l[1]*Bt(0,this.wn))),h={id:this.id++,k:t,r:o.k,s:i,off:r.boss?0:(this.rnd()-.5)*1.25,hp:c,max:c,sp:r.sp*(r.boss?1:.95+this.rnd()*.1),arm:r.arm,mr:r.mr,fly:r.fly||0,hasten:0,by:0,c:.5,st:0,rt:0,slow:0,slowT:0,down:0,weak:0,blind:0,dot:0,dotT:0,smoke:r.smoke||0,sx:1.5+this.rnd()*2,x:0,z:0,dx:1,dz:0,rad:r.r,age:0,...n};if(r.snare&&(h.sx=2+this.rnd()*3),r.boss&&this.M.bossAt&&t===this.M.boss){let[u,d]=this.M.bossAt,f=1e9;for(let p=0;p<o.n;p++){let x=Ae(u,d,{x:o.X[p],z:o.Z[p]});x<f&&(f=x,h.s=p*o.L/(o.n-1))}o.at(h.s,h),h.off=(u-h.x)*-h.dz+(d-h.z)*h.dx,h.busy=3}return o.at(h.s,h),h.x+=-h.dz*h.off,h.z+=h.dx*h.off,this.E.push(h),this.e("spawn",{id:h.id,k:t,boss:r.boss}),r.boss&&this.e("boss",{id:h.id,k:t}),h}hurt(t,e,i="phys",n={}){if(t.hp<=0||t.under||t.gone)return 0;let r=Ot[t.k];if(t.smoke)return t.smoke=0,this.e("dodge",{id:t.id,x:t.x,z:t.z}),0;let o=0;i==="phys"||i==="storm"?(o=t.arm,t.cov>0&&(o=Bt(o,.4)),t.rust>0&&(o*=.6),o*=1-(n.pierce||0),i==="storm"&&(o*=.5)):i==="magic"&&(o=t.mr,t.curse>0&&(o*=.66)),t.shell>0&&(o=i==="magic"?.85:.95),t.open>0&&(o=0);let a=e*(1-o);t.hp-=a,t.hot=.12;let l=n.src&&this.U.find(c=>c.id===n.src);return l?.hero&&this.xp(l,a*.11),this.e("hurt",{id:t.id,n:a,type:i,big:a>t.max*.3}),t.k==="kennel"&&!t.let&&t.hp<t.max*.6&&this.dogs(t),t.hp<=0&&this.kill(t,i,n),a}kill(t,e,i={}){let n=Ot[t.k];t.gone=1,this.free(t),this.kills++;let r=gn(n.gold*this.D.gold*(this.mode==="endless"&&this.wn>14?.6:1))+(t.loot||0);this.gold+=r,this.earned+=r,this.score+=n.gold*10;for(let a of this.H)a.dead<=0&&qt(a,t)<90&&this.xp(a,4+n.gold*.9);if(this.e("kill",{id:t.id,k:t.k,x:t.x,z:t.z,dx:t.dx,dz:t.dz,g:r,type:e,big:i.big,fly:t.fly&&t.down<=0,how:i.how}),n.split)for(let a of[-.4,.4])this.spawn(n.split,t.r,Bt(0,t.s+a),{off:t.off+a*.8});let o=i.tw!==void 0?this.towers[i.tw]:this.towers.find(a=>a.f==="a"&&a.k==="ink"&&qt(a,t)<41);if(o&&o.k==="ink"&&o.f==="a"&&!n.boss&&!t.fly&&t.k!=="monkey"){let a=this.st(o),l=this.sk(o,"deep");if(this.U.filter(c=>c.own==="g"+o.i).length<a.riseMax+l&&this.rnd()<a.rise+l*.15){let c=this.unit({k:"risen",as:t.k,own:"g"+o.i,x:t.x,z:t.z,hp:oe(700,t.max*(a.riseHp+l*.12)),dmg:n.dmg[1]?n.dmg:[6,10],cd:n.cd,arm:n.arm*.5,sp:Bt(.8,n.sp*.75),life:a.riseT,rt:t.r,rs:t.s,leash:2,drop:1,born:.9});this.e("rise",{id:c.id,x:t.x,z:t.z,i:o.i})}}if(n.boss){this.bossDead=1;for(let a of[...this.E])a!==t&&a.hp>0&&(a.hp=0,this.kill(a,"true",{}));this.q=[]}}dogs(t){t.let=1;for(let e=0;e<2;e++)this.spawn("hound",t.r,t.s+.5+e*.3,{off:t.off+(e?.5:-.5)});this.e("dogs",{id:t.id})}slow(t,e,i){Ot[t.k].boss&&(e*=.5),(e>=t.slow||t.slowT<=0)&&(t.slow=e),t.slowT=Bt(t.slowT,i)}wary(t,e){let i=1/(1+(t.wary||0)*.55);return t.wary=oe(6,(t.wary||0)+e),e*i}stun(t,e){Ot[t.k].boss&&(e*=.3),t.st=Bt(t.st,this.wary(t,e))}root(t,e){Ot[t.k].boss&&(e*=.35),t.rt=Bt(t.rt,this.wary(t,e))}push(t,e){(Ot[t.k].boss||t.arm>.6)&&(e*=.25),t.k==="brute"&&(e*=.4),t.kb=(t.kb||0)+e,this.free(t)}boom(t,e,i,n,r,o={}){let a=0;for(let l of[...this.E]){if(!this.can(l,!o.ground)||Ae(t,e,l)>(i+l.rad*.5)**2)continue;if(o.once){if(l.once===o.once)continue;l.once=o.once}a++;let c=Array.isArray(n)?this.roll(n):n;if(o.net){let h=Ot[l.k].slip;if(h){this.hurt(l,c*(1-h),r,o),this.slow(l,o.slow*(1-h),o.slowT*(1-h));continue}}o.stun&&this.stun(l,o.stun),o.slow&&this.slow(l,o.slow,o.slowT||2),o.down&&l.fly&&this.ground(l,o.down),o.root&&this.root(l,o.root),o.push&&this.push(l,o.push),this.hurt(l,c,r,o)}return a}ground(t,e){t.fly&&(Ot[t.k].boss&&(e=oe(e,2.2)),t.down<=0&&this.e("down",{id:t.id}),t.down=Bt(t.down,e))}hitU(t,e,i,n={}){if(t.dead>0||t.hid>0||t.hp<=0)return;if(i&&i.blind>0&&this.rnd()<.5)return this.e("miss",{id:t.id});if(t.slip&&this.rnd()<t.slip)return this.e("miss",{id:t.id});let r=t.arm;t.lock&&(r=1-(1-r)*.67),i?.weak>0&&(e*=1-i.weakK),t.hp-=e*(1-(n.true?0:r)),t.hot=.12,t.calm=0,this.e("uhurt",{id:t.id,n:e}),t.hp<=0&&this.fall(t)}fall(t){t.hp=0,this.free2(t),t.path=[],t.hero||t.tw!==void 0?(t.dead=t.back*(t.hero&&this.up("hero",4)?.7:1)+(t.hero?t.lv*.8:0),t.deadMax=t.dead):t.dead=1e9,this.e("fall",{id:t.id,k:t.k,x:t.x,z:t.z})}bear(t,e,i,n,r={}){let o=this.unit({k:"bear",x:0,z:0,hp:r.hp||1,dmg:i.map(a=>a*.4),cd:1.2,arm:.3,sp:2,life:30,leash:2,own:r.own,rt:t,rs:e,run:n,runDmg:i,hit:{},stay:r.stay||0,drop:1,r:.55,tw2:r.tw});return this.routes[t].at(e,o),this.e("bear",{id:o.id}),o}lead(t,e){let i=this.routes[t.r],n=t.st>0||t.rt>0||t.by?0:t.sp*(1-(t.slowT>0?t.slow:0)),r=i.at(oe(i.L,t.s+n*e));return{x:r.x-r.dz*t.off,z:r.z+r.dx*t.off}}shot(t){let e={t:-(t.delay||0),id:this.id++,...t};return t.u&&(e.x0=t.u.x,e.z0=t.u.z,e.src=t.u.id,delete e.u),t.e&&(e.to=t.e.id,e.x=t.e.x,e.z=t.e.z,delete e.e),this.S.push(e),this.e("shot",{...e}),e}land(t){let e=t.to&&this.E.find(n=>n.id===t.to),i={src:t.src,tw:t.tw,pierce:t.pierce};switch(t.k){case"bolt":case"ricob":e&&this.can(e,1)&&this.hurt(e,this.roll(t.dmg),t.type||"phys",i);break;case"rico":{if(e&&this.can(e,1)&&this.hurt(e,this.roll(t.dmg),"phys",{...i,pierce:.4}),t.n>0){let n={...t.seen||{},[t.to]:1},r=this.E.filter(o=>this.can(o,1)&&!n[o.id]&&Ae(t.x,t.z,o)<16).sort((o,a)=>Ae(t.x,t.z,o)-Ae(t.x,t.z,a))[0];if(r){let o=this.shot({k:"rico",e:r,T:.16,dmg:t.dmg.map(a=>a*.85),n:t.n-1,x0:t.x,z0:t.z,src:t.src,low:1});o.seen=n}}break}case"net":{let n=this.boom(t.x,t.z,t.area,t.dmg,"phys",{...i,slow:t.slow,slowT:t.slowT,down:t.down,net:1});this.e("net",{x:t.x,z:t.z,r:t.area,n});break}case"bignet":this.boom(t.x,t.z,t.r,t.dmg,"phys",{...i,root:t.hold,down:t.hold}),this.e("netbig",{x:t.x,z:t.z,r:t.r,t:t.hold});break;case"hold":e&&this.can(e,1)&&(this.ground(e,t.hold),this.root(e,t.hold),this.stun(e,t.hold),e.dot=Bt(e.dot,t.dps),e.dotT=t.hold,this.e("held",{id:e.id,t:t.hold}));break;case"stone":{let n=this.boom(t.x,t.z,t.area,t.dmg,"phys",{...i,ground:1,slow:t.shiver?.25:0,slowT:1});this.e("crash",{x:t.x,z:t.z,r:t.area,n}),t.after&&this.later(.35,{k:"boom",x:t.x,z:t.z,r:t.area*1.1,dmg:t.dmg.map(r=>r*.5),o:{ground:1},v:"after"});break}case"cog":{if(e&&this.can(e,1)&&(this.hurt(e,this.roll(t.dmg),"phys",i),this.e("cogh",{x:e.x,z:e.z,id:e.id})),t.n>1&&!(e&&e.arm>=.4&&!t.pierce)){let n={...t.seen||{},[t.to]:1},r=e?e.x:t.x,o=e?e.z:t.z,a=this.E.filter(l=>this.can(l,1)&&!n[l.id]&&Ae(r,o,l)<10.5).sort((l,c)=>Ae(r,o,l)-Ae(r,o,c))[0];if(a){let l=this.shot({k:"cog",e:a,T:.24,dmg:t.dmg.map(c=>c*.78),n:t.n-1,x0:r,z0:o,tw:t.tw,low:1,pierce:t.pierce,lv:t.lv});l.seen=n}else this.e("cogdrop",{x:r,z:o})}else this.e("cogdrop",{x:t.x,z:t.z});break}case"ink":e&&this.can(e,1)&&(t.curse&&(e.curse=4),t.stain&&this.slow(e,.2,1.2),this.hurt(e,this.roll(t.dmg),"magic",i)),this.e("inkh",{x:t.x,z:t.z});break;case"snare":{let n=this.U.find(r=>r.id===t.tu);n&&n.dead<=0&&!n.hid&&(n.st=Bt(n.st,n.hero?1.6:3.2),this.hitU(n,8,null),this.e("snared",{id:n.id,t:n.st}));break}case"keg":{let n=this.towers[t.i];n.k&&(n.out=Bt(n.out,t.out),this.e("towerout",{i:t.i,t:t.out,why:"keg"}));for(let r of this.U)Ae(t.x,t.z,r)<2.2&&this.hitU(r,24);break}case"jar":for(let n of this.U)Ae(t.x,t.z,n)<t.r*t.r&&this.hitU(n,t.d,null);this.e("jar",{x:t.x,z:t.z,r:t.r});break;case"coal":{for(let r of this.U)Ae(t.x,t.z,r)<2.6&&this.hitU(r,t.d,null);let n=this.towers[t.i];n?.k&&(n.out=Bt(n.out,3.5),this.e("towerout",{i:t.i,t:3.5,why:"coal"})),this.e("jar",{x:t.x,z:t.z,r:1.4,hot:1});break}}}_later(t){let e=t.u&&this.U.find(n=>n.id===t.u),i=t.e&&this.E.find(n=>n.id===t.e);switch(t.what){case"line":{let n=0;for(let r of[...this.E]){if(!this.can(r,1))continue;let o=r.x-t.x,a=r.z-t.z,l=o*t.dx+a*t.dz,c=rc(o*t.dz-a*t.dx);l>0&&l<t.len&&c<t.w+r.rad*.5&&(n++,this.hurt(r,t.dmg*(.9+this.rnd()*.2),"phys",{src:t.src,pierce:.5,how:"shot"}))}this.e("long",{x:t.x,z:t.z,dx:t.dx,dz:t.dz,len:t.len,n,src:t.src});break}case"boom":this.boom(t.x,t.z,t.r,t.dmg,t.type||"phys",t.o||{}),this.e(t.v||"boom",{x:t.x,z:t.z,r:t.r});break;case"reel":if(i&&i.hp>0&&!i.gone){let n=this.routes[i.r],r=Bt(8,i.s*.92);i.drag={v:r/1.9,left:oe(i.s,r)},this.stun(i,2.3),i.under=0,this.e("reel",{id:i.id,src:t.src}),this.hurt(i,t.dmg,"phys",{src:t.src})}break;case"strike":e&&(e.hid=0,i&&this.can(i,1)&&(e.x=i.x-i.dx*.7,e.z=i.z-i.dz*.7,this.hurt(i,t.dmg,"phys",{src:t.u,pierce:.6,how:"cut",big:1}),this.stun(i,1)),e.home=[e.x,e.z],this.e("strike",{id:e.id,x:e.x,z:e.z}));break;case"land":e&&(e.hid=0,e.x=t.x,e.z=t.z,this.boom(t.x,t.z,t.r,t.dmg,"phys",{src:t.u,stun:.9,down:1.5}),this.e("mland",{id:e.id,x:t.x,z:t.z,r:t.r}));break;case"cut":e&&i&&this.can(i,1)&&(e.x=i.x+i.dx*.5,e.z=i.z+i.dz*.5,this.hurt(i,t.dmg,"phys",{src:t.u,how:"cut"}),this.e("cut",{x:i.x,z:i.z,i:t.i,id:e.id}));break;case"back":if(e){e.hid=0;let n=this.nav.snap(e.x,e.z);e.x=n[0],e.z=n[1],e.home=[e.x,e.z],this.e("back",{id:e.id,x:e.x,z:e.z})}break;case"move":e&&(e.hid=0,e.x=t.x,e.z=t.z,this.e("back",{id:e.id,x:e.x,z:e.z,ink:1}));break;case"fan":e&&e.dead<=0&&this.S.push({k:"boomer",kind:"fan",id:this.id++,x:e.x,z:e.z,dx:t.dx,dz:t.dz,t:0,T:1,len:4.2,own:e.id,dmg:t.dmg,rad:.55,hit:{},low:1});break;case"smash":this._smash(t);break;case"storm":if(t.i>=0){let n=this.towers[t.i];n.k&&(n.out=Bt(n.out,4),this.e("towerout",{i:t.i,t:4,why:"storm"}))}else this.boom(t.x,t.z,1.7,[55,80],"storm",{stun:1.2,down:2});this.e("storm",{x:t.x,z:t.z,i:t.i});break;case"tapfx":this.boom(t.x,t.z,t.r,t.dmg,t.type||"phys",t.o||{}),this.e("tapfx",{x:t.x,z:t.z,r:t.r,k:t.kk});break}}step(){if(this.over){this.t+=Ci,this.tick++;return}let t=Ci;this.t+=t,this.tick++;for(let e of["menCd","rainCd","tapCd"])this[e]=Bt(0,this[e]-t);this.wait>0&&(this.wait-=t,this.wait<=0&&this.wave());for(let e of this.q)for(e.d-=t;e.d<=0&&e.n>0;)e.n--,e.d+=e.gap,this.spawn(e.k,e.r);this.q.length&&(this.q=this.q.filter(e=>e.n>0),!this.q.length&&this.wn<this.waves.length-1&&this.wait<=0&&(this.wait=this.waitMax=this.restT(),this.e("soon",{t:this.wait}))),this.turned&&this.M.storm&&this._weather(t),this._enemies(t),this._units(t),this._towers(t),this._shots(t),this._zones(t),this.E=this.E.filter(e=>!e.gone),this.U=this.U.filter(e=>e.dead<1e8),this.lives<=0?(this.over="lost",this.e("lost",{})):this.mode!=="endless"&&this.wn>=this.waves.length-1&&!this.q.length&&!this.E.length?(this.over="won",this.e("won",{stars:this.stars()})):this.mode==="endless"&&!this.q.length&&this.wn>=this.waves.length-1&&this.waves.push(Dv(this,this.waves.length)),this.mode==="endless"&&!this.q.length&&this.wait<=0&&this.wn>=0&&(this.wait=this.waitMax=20,this.e("soon",{t:20}))}restT(){return this.waves[this.wn+1]?.some(t=>Ot[t[0]].boss)?34:26}stars(){let t=this.lives/this.max;return this.mode==="hard"?t>=1?3:t>=.6?2:1:this.lives>=18?3:this.lives>=8?2:1}call(){if(this.q.length||this.wn>=this.waves.length-1)return!1;let t=0;if(this.wait>0){t=gn(this.wait),this.gold+=t,this.earned+=t;let e=this.wait;for(let i of this.H)i.cs=i.cs.map(n=>Bt(0,n-e*.5));this.menCd=Bt(0,this.menCd-e*.5),this.rainCd=Bt(0,this.rainCd-e*.5),this.score+=t*5}return this.wait=0,this.wave(),this.e("early",{g:t}),!0}wave(){if(!(this.wn>=this.waves.length-1)&&(this.wn++,this.wait=0,this.q=this.waves[this.wn].map(([t,e,i,n,r])=>({k:t,n:Ot[t].boss||this.lesson?e:Math.ceil(e*(Ot[t].hp<110?1.35:1.1)*(this.mode==="hard"?1.12:1)),gap:Ot[t].hp<110&&!this.lesson?i*.82:i,r:n||"a",d:r||0})),this.e("wave",{n:this.wn}),!this.turned&&this.M.turnAt&&this.wn>=(this.mode==="hard"?1:this.M.turnAt)-1)){if(this.turned=!0,this.stT=9,this.M.rise)for(let t of this.rl)t.swim=t.swim.map(([e,i])=>[Bt(0,e-this.M.rise),i+this.M.rise]);this.e("turn",{})}}_enemies(t){for(let e of this.E)e.cov>0&&(e.cov-=t);for(let e of this.E)e.hasten=0;for(let e of this.E){let i=Ot[e.k];if(!(e.hp<=0)){if(i.cover)for(let n of this.E)n!==e&&n.r===e.r&&n.s<e.s&&e.s-n.s<i.cover&&(n.cov=.2);if(i.haste&&e.st<=0)for(let n of this.E)n!==e&&qt(e,n)<i.hasteR*i.hasteR&&(n.hasten=i.haste);if(i.dust)for(let n of this.towers)n.k&&qt(n,e)<i.dust*i.dust&&(n.dusty>0||this.e("dust",{i:n.i}),n.dusty=1.2)}}for(let e of this.E){if(e.hp<=0||e.gone)continue;let i=Ot[e.k],n=this.routes[e.r];e.age+=t,e.wary>0&&(e.wary=Bt(0,e.wary-t*.3));for(let h of["st","rt","slowT","down","weak","blind","dotT","rust","curse","hot","shell","open"])e[h]>0&&(e[h]-=t);if(e.dotT>0&&(this.hurt(e,e.dot*t,"true",{how:"dot"}),e.hp<=0))continue;if(e.drag){let h=oe(e.drag.left,e.drag.v*t);e.s=Bt(0,e.s-h),e.drag.left-=h,e.drag.left<=.001&&(e.drag=null,e.st=.5),n.at(e.s,e),e.x+=-e.dz*e.off,e.z+=e.dx*e.off;continue}if(e.kb>.01){let h=oe(e.kb,9*t);e.s=Bt(0,e.s-h),e.kb-=h}if(e.under=0,i.swim&&!e.boss)for(let[h,u]of n.swim)e.s>h&&e.s<u&&(e.under=1,e.by&&this.free(e));e.digT>0&&(e.digT-=t,e.under=1,e.digT<=0&&this.e("dug",{id:e.id,x:e.x,z:e.z}));let r=e.st>0||e.rt>0,o=e.st<=0,a=e.by&&this.U.find(h=>h.id===e.by);if(e.by&&(!a||a.dead>0||a.hid>0||qt(a,e)>9)&&(e.by=0),i.boss&&o&&this.boss(e,i,t)&&(r=!0,o=!1),e.k==="lantern"&&o&&(e.sx-=t,e.sx<=0)){e.sx=i.healCd;let h=this.E.filter(u=>u.hp>0&&u.hp<u.max&&qt(u,e)<i.healR*i.healR);if(h.length){for(let u of h)u.hp=oe(u.max,u.hp+i.heal*(u.max>600?2:1)*(this.mode==="hard"?1.3:1));this.e("heal",{id:e.id,ids:h.map(u=>u.id)})}}if(i.snare&&o&&(e.sx-=t,e.sx<=0)){let h=this.U.filter(u=>u.dead<=0&&!u.hid&&!(u.st>0)&&u.sp>0&&qt(u,e)<i.snareR*i.snareR)[0];h?(e.sx=i.snare,this.shot({k:"snare",x0:e.x,z0:e.z,x:h.x,z:h.z,tu:h.id,T:.5,from:e.id}),this.e("ecast",{id:e.id})):e.sx=.4}if(i.keg&&!e.used&&o){for(let h of this.towers)if(h.k&&h.out<=0&&qt(h,e)<i.kegR*i.kegR){e.used=1,this.shot({k:"keg",x0:e.x,z0:e.z,x:h.x,z:h.z,i:h.i,T:.8,out:i.kegT,from:e.id}),this.e("ecast",{id:e.id});break}}e.busy>0&&(e.busy-=t,r=!0);let l=!e.fly||e.down>0?this.walls.find(h=>h.r===e.r&&h.s-e.s<.75+e.rad&&h.s-e.s>-.3||h.r!==e.r&&Ae(h.x,h.z,e)<1.2):null;if(a&&e.by){if(r=!0,o&&!e.under){e.c-=t;let h=e.rad+a.r+.55;e.c<=0&&qt(a,e)<h*h*1.7&&(e.c=i.cd,this.e("eatk",{id:e.id,to:a.id}),e.sw=.32,e.swt=a.id)}}else l&&o&&(r=!0,e.c-=t,e.c<=0&&(e.c=i.cd,this.e("eatk",{id:e.id}),l.hp-=this.roll(i.dmg)*(e.weak>0?1-e.weakK:1),this.e("wallhit",{id:l.id})));if(e.sw>0&&(e.sw-=t,e.sw<=0)){let h=this.U.find(u=>u.id===e.swt);if(h&&h.dead<=0)if(i.sweep){for(let u of this.U)qt(u,e)<(i.sweep+.7)**2&&this.hitU(u,this.roll(i.dmg)*(u===h?1:.6),e);this.e("sweep",{x:e.x,z:e.z})}else i.gulp&&!h.hero&&!e.full&&this.rnd()<.55&&h.max<400?(e.full=1,e.busy=4.5,h.hp=0,this.fall(h),e.hp=oe(e.max,e.hp+120),this.free(e),this.e("gulp",{id:e.id,u:h.id})):this.hitU(h,this.roll(i.dmg),e)}if(i.boss&&!r&&e.off){let h=e.sp*t;e.off=rc(e.off)<=h?0:e.off-Math.sign(e.off)*h}if(r){this._pos(e,n);continue}let c=e.sp*(1-(e.slowT>0?e.slow:0))*(1+e.hasten)*(e.rush||1);if(this.wet&&n.wet?.some(([h,u])=>e.s>h&&e.s<u)&&!e.fly&&(c*=.72),e.flee?e.s-=c*1.15*t:e.s+=c*t,this._pos(e,n),e.flee&&e.s<=.5)e.gone=1,this.free(e),this.e("robbed",{id:e.id,g:e.loot});else if(e.s>=n.L-1.2&&!e.flee)if(i.steal){let h=oe(this.gold,i.steal);this.gold-=h,e.loot=h,e.flee=1,e.off=-e.off,this.e("steal",{id:e.id,g:h,x:e.x,z:e.z})}else e.gone=1,this.free(e),this.lives=Bt(0,this.lives-i.lives),this.e("leak",{id:e.id,k:e.k,n:i.lives,x:e.x,z:e.z})}for(let e of this.walls)e.t-=t,(e.hp<=0||e.t<=0)&&(e.gone=1,this.e("wallend",{id:e.id,broke:e.hp<=0}));this.walls=this.walls.filter(e=>!e.gone)}_pos(t,e){e.at(t.s,t),t.x+=-t.dz*t.off,t.z+=t.dx*t.off,t.flee&&(t.dx=-t.dx,t.dz=-t.dz)}_weather(t){if((this.stT-=t)>0)return;let e=this.towers.filter(a=>a.k&&!(a.out>0)&&!(a.dark>0));if(this.M.storm==="gust"){if(this.stT=17+this.rnd()*7,!e.length)return;let a=e[Vi(this.rnd()*e.length)];a.dark=11,this.e("gust",{x:a.x,z:a.z}),this.e("dark",{i:a.i});return}this.stT=10+this.rnd()*6;let i=this.best(1.8),n,r,o=-1;if(i&&(this.rnd()<.62||!e.length))n=i.x+i.dx*i.sp*.9,r=i.z+i.dz*i.sp*.9;else if(e.length){let a=e[Vi(this.rnd()*e.length)];n=a.x,r=a.z,o=a.i}else return;this.e("stormwarn",{x:n,z:r,r:1.7,t:1.3}),this.later(1.3,{k:"storm",x:n,z:r,i:o})}boss(t,e,i){if(t.sx-=i,t.busy>0)return!1;let n=o=>this.U.filter(a=>a.dead<=0&&!a.hid&&qt(a,t)<o*o&&a.sp>0),r=t.hp<t.max*.5;if(r&&!t.half&&(t.half=1,this.e("rage",{id:t.id}),t.k!=="snapper"&&(t.rush=1.25)),t.k==="juno"){if(n(2.1).length&&t.sx<=0)return t.sx=r?6:8.5,t.busy=1.25,this.e("bwarn",{id:t.id,k:"throw",x:t.x,z:t.z,r:2.3,t:.8}),this.later(.8,{k:"smash",b:t.id,kind:"throw",r:2.4,dmg:62}),!0;if(t.sx<=0){let a=n(6).filter(l=>qt(l,t)>5)[0];if(a)return t.sx=r?5:7,t.busy=.9,this.e("bwarn",{id:t.id,k:"jar",x:a.x,z:a.z,r:1.6,t:1.3}),this.shot({k:"jar",x0:t.x,z0:t.z,x:a.x,z:a.z,T:.8,delay:.5,r:1.6,d:55,from:t.id}),!0;t.sx=.5}}if(t.k==="snapper"){t.lost||(t.lost=0);let o=Vi((1-t.hp/t.max)*4);if(o>t.lost&&t.hp>0)return t.lost=o,t.shell=4.2,t.busy=4.2,this.free(t),this.e("shell",{id:t.id,t:4.2}),this.later(4.2,{k:"smash",b:t.id,kind:"burst",r:3.1,dmg:80}),!0;if(t.sx<=0){let a=n(2.6);if(a.length){t.sx=5.5,t.busy=1.3;let l=a[0];return this.e("bwarn",{id:t.id,k:"snap",x:l.x,z:l.z,r:1.3,t:.9}),this.later(.9,{k:"smash",b:t.id,kind:"snap",x:l.x,z:l.z,r:1.3,dmg:260}),!0}if(t.age>8)return t.sx=9,t.busy=1.6,this.e("bwarn",{id:t.id,k:"stomp",x:t.x,z:t.z,r:4.2,t:1.1}),this.later(1.1,{k:"smash",b:t.id,kind:"stomp",r:4.2,dmg:36}),!0;t.sx=.6}}if(t.k==="otto"&&t.sx<=0){let o=this.towers.filter(l=>l.k&&l.out<=0&&qt(l,t)<21.159999999999997).sort((l,c)=>qt(l,t)-qt(c,t))[0];if(o)return t.sx=r?6.5:9,t.busy=2.1,this.free(t),this.e("bwarn",{id:t.id,k:"hammer",i:o.i,x:o.x,z:o.z,r:1.4,t:1.6}),this.later(1.6,{k:"smash",b:t.id,kind:"hammer",i:o.i,x:o.x,z:o.z,r:1.8,dmg:70}),!0;if(n(2.2).length>1)return t.sx=6,t.busy=1.4,this.e("bwarn",{id:t.id,k:"ground",x:t.x,z:t.z,r:2.4,t:.9}),this.later(.9,{k:"smash",b:t.id,kind:"ground",r:2.4,dmg:90}),!0;t.sx=.5}if(t.k==="vesper"){if(t.sx<=0){t.sx=r?7:10;let o=this.lampsOn||={},a=this.towers.filter(l=>l.k&&!(l.dark>0)).sort((l,c)=>qt(l,t)-qt(c,t)).slice(0,r?3:2);if(a.length)return t.busy=1.2,this.e("bwarn",{id:t.id,k:"dark",is:a.map(l=>l.i),x:a[0].x,z:a[0].z,r:1.6,t:1}),this.later(1,{k:"smash",b:t.id,kind:"dark",is:a.map(l=>l.i)}),!0}if(t.mo=(t.mo??6)-i,t.mo<=0){t.mo=r?8:12;for(let o=0;o<(r?4:3);o++)this.spawn("moth",t.r,Bt(0,t.s-.5-o*.6),{off:(o-1)*.7});this.e("brood",{id:t.id})}}if(t.k==="boiler"){t.heat=(t.heat??0)+i;let o=r?11:14;if(t.heat>o)return t.heat=0,t.open=4.4,t.busy=4.4,this.e("overheat",{id:t.id,t:4.4}),!0;if(t.sc=(t.sc??0)-i,t.sc<=0){t.sc=.5;for(let a of n(1.9))this.hitU(a,14,null,{true:1})}if(t.sx<=0){if(n(3).length>1&&!t.alt)return t.alt=1,t.sx=5,t.busy=1.5,this.e("bwarn",{id:t.id,k:"grind",x:t.x+t.dx*1.6,z:t.z+t.dz*1.6,r:2.2,t:1}),this.later(1,{k:"smash",b:t.id,kind:"grind",r:2.6,dmg:130}),!0;t.alt=0;let l=this.towers.filter(c=>c.k&&c.out<=0&&qt(c,t)<36);if(l.length){t.sx=6,t.busy=.9;for(let c of l.slice(0,r?3:2))this.e("bwarn",{id:t.id,k:"coal",x:c.x,z:c.z,r:1.4,t:1.5,i:c.i}),this.shot({k:"coal",x0:t.x,z0:t.z,x:c.x,z:c.z,i:c.i,T:1,delay:.5,d:40,from:t.id});return!0}t.sx=.6}}return!1}_smash(t){let e=this.E.find(r=>r.id===t.b);if(!e||e.hp<=0)return;let i=t.x??e.x,n=t.z??e.z;if(this.e("smash",{id:e.id,k:t.kind,x:i,z:n,r:t.r}),t.kind==="dark"){for(let r of t.is)this.towers[r].dark=14,this.e("dark",{i:r});return}if(t.kind==="hammer"){let r=this.towers[t.i];r.out=Bt(r.out,9),this.e("towerout",{i:t.i,t:9,why:"hammer"})}if(t.kind==="stomp")for(let r of this.towers)r.k&&Ae(i,n,r)<5.2*5.2&&(r.out=Bt(r.out,2.5),this.e("towerout",{i:r.i,t:2.5,why:"stomp"}));for(let r of this.U)if(!(r.dead>0||r.hid>0||Ae(i,n,r)>t.r*t.r||!r.sp)&&(this.hitU(r,t.dmg*(.85+this.rnd()*.3),null),!(r.dead>0)&&(t.kind==="throw"||t.kind==="burst"||t.kind==="ground"))){let o=ii(Ae(i,n,r))||1;r.fx={x:(r.x-i)/o,z:(r.z-n)/o,v:t.kind==="throw"?9:6},r.st=Bt(r.st,1.9),this.free2(r),this.e("tossed",{id:r.id})}}_units(t){for(let e of this.walls)e.rise=Bt(0,e.rise-t);for(let e of this.U){if(e.hot>0&&(e.hot-=t),e.pow>0&&(e.pow-=t),e.busy>0&&(e.busy-=t),e.hid>0&&(e.hid-=t),e.born>0){e.born-=t;continue}if(e.cs&&(e.cs[0]=Bt(0,e.cs[0]-t),e.cs[1]=Bt(0,e.cs[1]-t)),e.dead>0){if(e.dead-=t,e.dead<=0){if(e.dead=0,e.hp=e.max,e.st=0,e.fx=null,e.hero){e.x=this.gate[0]-1.6,e.z=this.gate[1];let[i,n]=this.nav.snap(e.x,e.z);e.x=i,e.z=n,e.home=[i,n]}else{let i=this.towers[e.tw];e.x=i.x,e.z=i.z+.9,e.go=1}this.e("back2",{id:e.id,x:e.x,z:e.z})}continue}if(e.life!==void 0&&(e.life-=t,e.life<=0)){this.free2(e),e.dead=1e9,this.e("leave",{id:e.id,k:e.k,x:e.x,z:e.z});continue}if(e.calm=(e.calm||0)+t,e.calm>3.5&&e.hp<e.max&&!e.life&&(e.hp=oe(e.max,e.hp+e.max*(e.hero?.035:this.up("bar",4)?.09:.05)*t*(e.t&&!this.up("bar",4)?0:1))),e.fx){let i=e.fx.v*t,n=e.x+e.fx.x*i,r=e.z+e.fx.z*i,[o,a]=this.nav.cell(n,r);this.nav.ok[a*this.nav.w+o]&&(e.x=n,e.z=r),e.fx.v-=22*t,e.fx.v<=0&&(e.fx=null);continue}if(e.st>0){e.st-=t;continue}if(!(e.busy>0||e.hid>0)){if(e.run>0){let i=this.routes[e.rt],n=5.2*t;e.rs=Bt(0,e.rs-n),e.run-=n,i.at(e.rs,e),e.dx=-e.dx,e.dz=-e.dz;for(let r of[...this.E])this.can(r,0)&&!e.hit[r.id]&&qt(r,e)<1.25&&(e.hit[r.id]=1,this.push(r,.9),this.stun(r,.7),this.hurt(r,this.roll(e.runDmg),"phys",{how:"fly",src:e.own>0?e.own:0,big:1}),this.e("maul",{x:r.x,z:r.z}));(e.run<=0||e.rs<=.5)&&(e.run=0,e.stay?(e.life=e.stay,e.home=[e.x,e.z]):e.life=.01);continue}this._fight(e,t)}}}_fight(t,e){t.c-=e;let i=t.pow>0?1.35:1,n=t.t&&this.E.find(r=>r.id===t.t);if(n&&(!this.can(n,t.air||t.rng>2)||n.hp<=0)&&(n=null,t.t=0),t.rng>2&&!(t.path&&t.path.length)){let r=null,o=1e9;for(let a of this.E)if(this.can(a,t.air)&&qt(a,t)<t.rng*t.rng){let l=this.left(a);l<o&&(o=l,r=a)}if(r&&t.c<=0){t.c=t.cd/(t.pow>0?1.15:1);let a=ii(qt(r,t));t.dx=(r.x-t.x)/(a||1),t.dz=(r.z-t.z)/(a||1),t.lk=r.id,this.shot({k:"bolt",kind:t.k,u:t,e:r,T:.1+a*(t.k==="sniper"?.022:.05),delay:ep[t.k]??.3,dmg:t.dmg.map(l=>l*i),type:t.type}),this.e("atk",{id:t.id,to:r.id})}if(r&&(ii(qt(r,t))||1)<1.35&&!r.by&&!r.fly&&!Ot[r.k].unblock&&!Ot[r.k].boss&&(r.by=t.id),t.hero&&!t.path.length)return this._home(t,e);if(t.hero)return}if(t.fan&&(t.fc=(t.fc??1)-e,t.fc<=0&&!t.go)){let r=this.st(this.towers[t.tw]),o=null,a=1e9;for(let l of this.E)if(this.can(l,1)&&qt(l,t)<r.fanR*r.fanR){let c=this.left(l);c<a&&(a=c,o=l)}if(o){t.fc=r.fanCd;let l=ii(qt(o,t))||1,c=(o.x-t.x)/l,h=(o.z-t.z)/l,u=1+this.sk(this.towers[t.tw],"twin")*.4;this.later(.25,{k:"fan",u:t.id,dx:c,dz:h,dmg:r.fanDmg.map(d=>d*u*(this.up("bar",3)?1.2:1))}),this.e("atk",{id:t.id,to:o.id,fan:1})}else t.fc=.2}if(t.path&&t.path.length){this._walk(t,e);return}if(!n&&!t.still){let r=t.k==="risen"?t:t.dog||t.k==="bear"?{x:t.home[0],z:t.home[1]}:{x:t.home[0],z:t.home[1]},o=t.leash,a=null,l=-1e9;for(let c of this.E){if((!this.can(c,0)||Ot[c.k].unblock&&!t.dog&&!t.hero&&t.k!=="bear")&&!(Ot[c.k].unblock&&this.can(c,0)&&qt(c,r)<o*o)||qt(c,r)>o*o)continue;let u=c.by&&c.by!==t.id,d=-ii(qt(c,t))-(u?3:0)-(t.fast&&Ot[c.k].sp<1.4?5:0)-this.left(c)*(t.dog?.15:.02);d>l&&(l=d,a=c)}a&&(t.t=a.id,n=a,t.go=0,!a.by&&!Ot[a.k].unblock&&this.claim(a,t))}if(n){let r=t.k==="risen"?null:t.home;if(r&&Ae(r[0],r[1],n)>(t.leash+1.4)**2){t.t=0,n.by===t.id&&(n.by=0),t.go=1;return}!n.by&&!Ot[n.k].unblock&&qt(n,t)<9&&this.claim(n,t);let o=this.U.filter(w=>w.t===n.id&&w.dead<=0).sort((w,S)=>w.id-S.id),a=o.indexOf(t),l=n.rad+t.r+.2,[c,h]=[[l,0],[l*.55,.62],[l*.55,-.62],[-.1,.8],[-.1,-.8]][Bt(0,a)%5],u=n.x+n.dx*c-n.dz*h,d=n.z+n.dz*c+n.dx*h,f=u-t.x,p=d-t.z,x=ii(f*f+p*p);if(x>.12){let w=oe(x,t.sp*1.25*e);t.x+=f/x*w,t.z+=p/x*w,t.mv=w/e}let m=n.x-t.x,g=n.z-t.z,y=ii(m*m+g*g)||1;if(x<.7?(t.dx=m/y,t.dz=g/y):(t.dx=f/x,t.dz=p/x),t.sw>0&&(t.sw-=e,t.sw<=0&&y<l+1)){let w=this.roll(t.dmg)*i;if(t.hero&&t.k==="emman")for(let S of[...this.E])this.can(S,0)&&qt(S,t)<1.9&&this.hurt(S,w*(S===n?1:.5),"phys",{src:t.id});else this.hurt(n,w,t.type||"phys",{src:t.id,how:t.k==="shade"||t.k==="kalpe"||t.k==="mae"?"cut":0});this.e("hit",{id:t.id,to:n.id,k:t.k,x:n.x,z:n.z}),t.bash&&this.rnd()<t.bash&&(this.stun(n,1),this.e("bash",{id:n.id})),t.slowHit&&this.slow(n,t.slowHit,1.5)}t.c<=0&&y<l+.55&&(t.c=t.cd,t.sw=oe(t.cd*.6,ep[t.k]??.28),this.e("atk",{id:t.id,to:n.id}));return}if(t.k==="risen"){let r=this.routes[t.rt];t.rs=Bt(0,t.rs-t.sp*e);let o=r.at(t.rs),a=t.sp*e,l=o.x-t.x,c=o.z-t.z,h=ii(l*l+c*c)||1;t.x+=l/h*oe(h,a*1.4),t.z+=c/h*oe(h,a*1.4),t.dx=-o.dx,t.dz=-o.dz,t.mv=t.sp,t.rs<=1&&(t.life=.01);return}this._home(t,e)}claim(t,e){let i=Ot[t.k];if(i.charge&&!t.used){t.used=1,e.st=Bt(e.st,1.4),this.hitU(e,28,t),t.kb=0,e.t=0,t.rush=1.3;for(let n of this.U)n!==e&&n.dead<=0&&qt(n,t)<2.4&&n.sp>0&&(n.st=Bt(n.st,1.1),this.hitU(n,16,t));this.e("ram",{id:t.id,x:t.x,z:t.z});return}if(i.hop){e.t=0,(!t.hopT||this.t-t.hopT>1)&&(t.hopT=this.t,t.s+=.9,this.e("hop",{id:t.id}));return}if(i.dig&&!t.used){t.used=1,t.digT=2.6,e.t=0,this.e("dig",{id:t.id,x:t.x,z:t.z});return}t.k==="kennel"&&!t.let&&this.dogs(t),t.by=e.id}_home(t,e){let i=t.home[0]-t.x,n=t.home[1]-t.z,r=ii(i*i+n*n);if(r>.08&&!t.still){if(r>2.5&&!t.path?.length&&t.tw!==void 0)return t.path=this.nav.path(t.x,t.z,t.home[0],t.home[1]),this._walk(t,e);let o=oe(r,t.sp*e);t.x+=i/r*o,t.z+=n/r*o,t.dx=i/r,t.dz=n/r,t.mv=t.sp}else t.go=0,t.mv=0}_walk(t,e){let i=t.sp*(t.hero?1.25:1.1)*e;for(;i>0&&t.path.length;){let[n,r]=t.path[0],o=n-t.x,a=r-t.z,l=ii(o*o+a*a);l<=i?(t.x=n,t.z=r,i-=l,t.path.shift()):(t.x+=o/l*i,t.z+=a/l*i,t.dx=o/l,t.dz=a/l,i=0)}t.mv=t.sp*1.25,t.path.length||(t.go=0,t.ord=0)}pick(t,e,i,n=1,r=null){let o=this.E.filter(l=>this.can(l,i)&&qt(l,t)<e*e&&(!r||r(l))),a=t.aim;return o.sort(a==="strong"?(l,c)=>c.hp-l.hp||l.id-c.id:a==="fly"?(l,c)=>(c.fly&&c.down<=0?1:0)-(l.fly&&l.down<=0?1:0)||this.left(l)-this.left(c)||l.id-c.id:(l,c)=>this.left(l)-this.left(c)||l.id-c.id),n===1?o[0]:o.slice(0,n)}_towers(t){for(let e of this.towers){if(!e.k)continue;for(let c of["dark","dusty","buff"])e[c]>0&&(e[c]-=t);if(e.out>0){e.out-=t,e.out<=0&&this.e("towerup",{i:e.i});continue}let i=this.st(e),n=mn[e.k],r=this.range(e),o=(e.buff>0?1.8:1)*(e.dusty>0?.5:1);e.cd-=t*o,i.sk&&(e.cd2-=t*o);let a=c=>{e.n++,this.shot({tw:e.i,x0:e.x,z0:e.z,lv:e.lv+(e.f?1:0),...c})},l=c=>ii(qt(c,e));if(e.k==="net"){let c=this.up("net",3)?1.15:1;if(e.cd<=0){let h=this.pick(e,r,1);if(h){e.cd=i.cd;let u=this.up("net",4)&&this.rnd()<.2?2:1;for(let d=0;d<u;d++){let f=d&&this.pick(e,r,1,3)[1]||h,p=.42+l(f)*.035,x=this.lead(f,p+.3);a({k:"net",x:x.x,z:x.z,to2:f.id,T:p,delay:.3+d*.15,area:i.area,dmg:i.dmg.map(m=>m*c),slow:i.slow+(this.up("net",2)?.07:0),slowT:i.slowT,down:i.down,hi:f.fly&&f.down<=0?1:0})}}}if(e.f==="a"&&e.cd2<=0){let h=this.pick(e,r+1,0);if(h){let u=i.slideN+this.sk(e,"more"),d=this.sk(e,"heavy");e.cd2=i.slideCd;let f=oe(this.routes[h.r].L-2,h.s+3.2);for(let p=0;p<u;p++)this.S.push({k:"roll",kind:"rock",id:this.id++,r:h.r,s:f,off:(p%3-1)*.55,sp:4.6,len:10,t:-.6-p*.35,dmg:i.slideDmg.map(x=>x*(1+d*.35)),hit:{},stun:.2+d*.35,push:.35,rad:.62,tw:e.i,x0:e.x,z0:e.z});this.e("slide",{i:e.i})}}if(e.f==="b"&&e.cd2<=0){let h=this.E.filter(u=>this.can(u,1)&&qt(u,e)<r*r&&!(u.st>.5)&&u.hp>60&&!(Ot[u.k].slip>.6)).sort((u,d)=>d.hp-u.hp||u.id-d.id).slice(0,1+this.sk(e,"wide"));h.length&&(e.cd2=i.holdCd,h.forEach((u,d)=>a({k:"hold",e:u,T:.5,delay:.35+d*.1,hold:i.holdT,dps:i.holdDps+this.sk(e,"barb")*18})))}}else if(e.k==="trap"){let c=i.n+(this.up("trap",2)?1:0),h=this.Z.filter(u=>u.tw===e.i&&u.k==="trap").length;if(e.cd<=0&&h<c){let u=this.trapSpot(e,r);u?(e.cd=i.cd*(this.up("trap",1)?.85:1)*(this.wait>0?.5:1),this.Z.push({k:"trap",tw:e.i,id:this.id++,x:u.x,z:u.z,rk:u.rk,s:u.s,arm:.75,dmg:i.dmg.map(d=>d*(this.up("trap",3)?1.2:1)),hold:i.hold,r:.5,lv:e.lv}),this.e("settrap",{i:e.i,x:u.x,z:u.z})):e.cd=.5}if(e.f==="a"&&e.cd2<=0){let u=this.pick(e,r+1.5,0);if(u){e.cd2=i.bearCd*(this.sk(e,"far")?.8:1);let d=this.routes[u.r];this.bear(u.r,oe(d.L-1,Bt(u.s+2.5,d.near(e.x,e.z).s)),i.bearDmg.map(f=>f*(1+.4*this.sk(e,"old"))),i.bearRun*(this.sk(e,"far")?1.4:1),{tw:e.i})}}if(e.f==="b"&&e.cd2<=0){let u=this.pick(e,r,0);if(u){e.cd2=i.lineCd;let d=this.routes[u.r],f=oe(d.L-1,u.s+1.8),p=d.at(f),x=this.sk(e,"wire");Ae(p.x,p.z,e)<(r+1)**2&&(this.Z.push({k:"line",tw:e.i,id:this.id++,x:p.x,z:p.z,dx:p.dx,dz:p.dz,rk:u.r,s:f,t:i.lineT*(1+x*.25),dmg:i.lineDmg*(1+x*.6),hold:i.lineHold,whip:this.sk(e,"whip"),hit:{}}),this.e("line",{i:e.i,x:p.x,z:p.z,dx:p.dx,dz:p.dz}))}}}else if(e.k==="moss"){if(e.cd<=0){let c=this.pick(e,r,0);if(c){e.cd=i.cd;let h=.75+l(c)*.045,u=this.lead(c,h+.45),d=this.up("moss",1)?1.12:1;a({k:"stone",x:u.x,z:u.z,T:h,delay:.45,area:i.area*d,dmg:i.dmg.map(f=>f*(this.up("moss",2)?1.12:1)),shiver:this.up("moss",3),after:this.up("moss",4)&&this.rnd()<.25})}}if(e.f==="a"&&e.cd2<=0){let c=this.pick(e,r,0);if(c){e.cd2=i.babyCd;let h=i.babyN+this.sk(e,"third"),u=this.routes[c.r],d=oe(u.L-1,u.near(e.x,e.z).s+1);for(let f=0;f<h;f++)this.S.push({k:"roll",kind:"baby",id:this.id++,r:c.r,s:Bt(d,c.s+2),off:(f%2?.4:-.4)*(f>1?.2:1),sp:5.2,len:9,t:-.5-f*.45,dmg:i.babyDmg,hit:{},stun:this.sk(e,"head")?1.4:.7,push:.25,rad:.6,tw:e.i,x0:e.x,z0:e.z,max:6});this.e("babies",{i:e.i})}}if(e.f==="b"&&e.cd2<=0){let c=this.pick(e,r,0,i.rootN+this.sk(e,"deep")*2);if(c.length>1||c[0]&&c[0].hp>200){e.cd2=i.rootCd;for(let h of c)this.root(h,i.rootT),h.dot=Bt(h.dotT>0?h.dot:0,i.rootDps*(this.sk(e,"thorn")?2:1)),h.dotT=Bt(h.dotT,i.rootT),this.e("rooted",{id:h.id,t:i.rootT});this.e("roots",{i:e.i})}}}else if(e.k==="cog"){if(e.f==="a"){if(e.cd<=0){let c=this.pick(e,r,1);if(c){e.cd=i.cd*(this.up("cog",1)?.9:1),e.hits++;let h=this.sk(e,"over")&&e.hits%4===0,u=[c],d=i.n+this.sk(e,"reach")*2+(this.up("cog",2)?1:0);for(;u.length<d;){let p=u[u.length-1],x=this.E.filter(m=>this.can(m,1)&&!u.includes(m)&&qt(m,p)<9).sort((m,g)=>qt(m,p)-qt(g,p))[0];if(!x)break;u.push(x)}let f=h?2:1;for(let p of u)h&&this.stun(p,.8),this.hurt(p,this.roll(i.dmg)*f,"storm",{tw:e.i,how:"storm",pierce:this.up("cog",3)?.25:0}),f*=.86;this.e("zap",{i:e.i,pts:u.map(p=>[p.x,p.z,p.fly&&p.down<=0?1.6:.6]),ov:h?1:0})}}}else if(e.cd<=0){let c=this.pick(e,r,1);c&&(e.cd=i.cd*(this.up("cog",1)?.9:1),a({k:"cog",e:c,T:.16+l(c)*.04,delay:.22,dmg:i.dmg,n:i.n+(this.up("cog",2)?1:0),pierce:this.up("cog",3)?.25:0}))}}else if(e.k==="ink"){if(e.cd<=0){let c=this.pick(e,r,1);if(c){e.cd=i.cd,e.hits++;let h=this.up("ink",4)&&e.hits%6===0;a({k:"ink",e:c,T:.22+l(c)*.05,delay:.3,dmg:i.dmg.map(u=>u*(this.up("ink",2)?1.12:1)*(h?2:1)),stain:this.up("ink",3),curse:this.sk(e,"curse"),dbl:h?1:0})}}if(e.crows&&e.f==="b")for(let c=0;c<e.crows.length;c++){let h=e.crows[c];h.cd-=t*o;let u=h.e&&this.E.find(d=>d.id===h.e);if(!u||!this.can(u,1)||qt(u,e)>i.crowR*i.crowR){let d=e.crows.map(p=>p.e),f=this.E.filter(p=>this.can(p,1)&&qt(p,e)<i.crowR*i.crowR).sort((p,x)=>(x.fly?1:0)-(p.fly?1:0)||(d.includes(p.id)?1:0)-(d.includes(x.id)?1:0)||this.left(p)-this.left(x))[0];u=f||null,h.e=f?f.id:0}if(u&&h.cd<=0){h.cd=i.crowCd;let d=u.fly&&u.down<=0;this.later(.3,{k:"peck"}),this.sk(e,"blind")&&(u.blind=2),this.hurt(u,this.roll(i.crowDmg)*(d?1.5:.6),"phys",{tw:e.i,pierce:.3}),this.e("peck",{i:e.i,c,id:u.id,x:u.x,z:u.z})}}}}}trapSpot(t,e){let i=this.Z.filter(o=>o.k==="trap"),n=null,r=-1e9;for(let o of this.rl)if(!(o.k!=="a"&&!this.open(o.k)))for(let a=8;a<o.n-10;a+=2){let l=(o.X[a]-t.x)**2+(o.Z[a]-t.z)**2;if(l>e*e)continue;let c=o.at(a*.25),h=a*7919%13/13-.5,u=c.x-c.dz*h*1.1,d=c.z+c.dx*h*1.1;if(i.some(p=>Ae(u,d,p)<.8))continue;let f=-rc(ii(l)-e*.5)+a*31%17*.05;f>r&&(r=f,n={x:u,z:d,rk:o.k,s:a*.25})}return n}open(t){return this.waves.slice(0,this.wn+2).some(e=>e.some(i=>(i[3]||"a")===t))}_shots(t){for(let e of[...this.S]){if(e.t+=t,e.t<0){if(e.to&&e.k!=="later"){let i=this.E.find(n=>n.id===e.to);i&&(e.x=i.x,e.z=i.z)}continue}if(e.k==="later"){e.done=1,this._later(e);continue}if(e.k==="roll"||e.k==="wave"){let i=this.routes[e.r],n=e.sp*t;e.s=Bt(0,e.s-n),e.len-=n;let r=i.at(e.s);e.x=r.x-r.dz*(e.off||0),e.z=r.z+r.dx*(e.off||0),e.dx=-r.dx,e.dz=-r.dz;for(let o of[...this.E])!this.can(o,0)||e.hit[o.id]||Ae(e.x,e.z,o)>(e.rad+o.rad*.6)**2||(e.hit[o.id]=1,e.n=(e.n||0)+1,e.slow&&this.slow(o,e.slow,e.slowT||2.5),e.weak&&(o.weak=5,o.weakK=e.weak),e.stun&&this.stun(o,e.stun),e.push&&this.push(o,e.push),this.hurt(o,this.roll(e.dmg),e.type||"phys",{how:e.k==="roll"?"fly":"wash",src:e.src,tw:e.tw}),this.e("rollhit",{x:o.x,z:o.z,kind:e.kind}),e.max&&e.n>=e.max&&(e.len=0));e.pool&&(e.pt=(e.pt||0)+t)>.5&&(e.pt=0,this.Z.push({k:"inkroad",id:this.id++,x:r.x,z:r.z,r:1.2,t:.1,n:8,gap:.5,slow:.4})),(e.len<=0||e.s<=0)&&(e.done=1,this.e("rollend",{id:e.id,x:e.x,z:e.z,kind:e.kind}));continue}if(e.k==="boomer"){let i=e.t/e.T,n=this.U.find(d=>d.id===e.own),r=i<.5?1-(1-i*2)**2:1-(i*2-1)**2,o=i<.5||!n?0:(n.x-e.x)*(i*2-1),a=i<.5||!n?0:(n.z-e.z)*(i*2-1),l=(i<.5?1:-1)*4*(r-r*r)*.55,c=e.x+e.dx*e.len*r+o-e.dz*l,h=e.z+e.dz*e.len*r+a+e.dx*l;e.px=c,e.pz=h;let u=i<.5?1:2;for(let d of[...this.E])this.can(d,1)&&e.hit[d.id]!==u&&Ae(c,h,d)<(e.rad+d.rad*.6)**2&&(e.hit[d.id]=u,e.push&&u===1&&this.push(d,e.push),this.hurt(d,this.roll(e.dmg),"phys",{src:e.own,how:"cut"}));i>=1&&(e.done=1,this.e("caught",{id:e.own}));continue}if(e.to){let i=this.E.find(n=>n.id===e.to);i&&!i.gone&&(e.x=i.x,e.z=i.z)}if(e.tu){let i=this.U.find(n=>n.id===e.tu);i&&(e.x=i.x,e.z=i.z)}e.t>=e.T&&(e.done=1,this.land(e))}this.S=this.S.filter(e=>!e.done)}_zones(t){for(let e of this.Z){if(e.arm>0){e.arm-=t;continue}if(e.k==="trap"||e.k==="btrap"){for(let i of this.E)if(this.can(i,0)&&Ae(e.x,e.z,i)<(e.r+i.rad*.5)**2){if(i.smoke){i.smoke=0,this.e("dodge",{id:i.id,x:i.x,z:i.z});continue}e.done=1,this.root(i,e.hold),e.k==="btrap"&&this.stun(i,e.hold),this.up("trap",4)&&(i.rust=4),this.e("snap",{x:e.x,z:e.z,id:i.id,big:e.k==="btrap",zid:e.id,t:e.hold}),this.hurt(i,this.roll(e.dmg),"phys",{src:e.own,tw:e.tw,how:"trap"});break}continue}if(e.k==="line"){e.t-=t;for(let i of[...this.E])this.can(i,0)&&!e.hit[i.id]&&i.r===e.rk&&rc(i.s-e.s)<.35&&(e.hit[i.id]=1,this.root(i,e.hold),e.whip&&i.max<180&&(this.push(i,2.2),this.stun(i,.8)),this.hurt(i,e.dmg,"phys",{tw:e.tw,how:"trap"}),this.e("trip",{id:i.id,x:i.x,z:i.z,zid:e.id}));e.t<=0&&(e.done=1);continue}if(e.follow){let i=this.U.find(n=>n.id===e.follow);if(!i||i.dead>0){e.done=1;continue}e.x=i.x,e.z=i.z}if(e.t-=t,e.t<=0){if(e.t+=e.gap,e.n--,e.k==="rain")this.boom(e.x,e.z,e.r,e.dmg,"phys",{how:"shot",pierce:.15}),this.e("volley",{x:e.x,z:e.z,r:e.r});else for(let i of[...this.E])this.can(i,e.k==="crows")&&Ae(e.x,e.z,i)<e.r*e.r&&(e.slow&&this.slow(i,e.slow,.8),e.blind&&(i.blind=e.blind),e.dmg&&this.hurt(i,this.roll(e.dmg),e.type||"phys",{src:e.own}));e.n<=0&&(e.done=1)}}this.Z=this.Z.filter(e=>!e.done||(this.e("zend",{id:e.id,k:e.k}),0))}mapTap(t){if(this.tapCd>0)return!1;let e=this.o.world.tap||{},i=this.M.tap,n={bell:42,dam:45,cart:38,rocket:40,rod:40,lamp:0}[i]??40;if(i==="bell"){let r=0;for(let o of this.E)o.hp>0&&!o.under&&Ae(e.x,e.z,o)<8.5*8.5&&(this.stun(o,2.6),o.fly&&this.ground(o,1.5),r++);this.e("tap",{k:i,n:r,x:e.x,z:e.z,r:8.5})}else if(i==="dam"||i==="cart")(e.path||[]).forEach((o,a)=>this.later(.6+a*.13,{k:"tapfx",x:o[0],z:o[1],r:1.15,dmg:i==="dam"?[50,75]:[75,105],o:{ground:1,once:"tap"+this.tick,stun:1.2,how:"fly",push:.6},kk:i})),this.e("tap",{k:i});else if(i==="rocket"){let o=this.best(2.2)||{x:e.x,z:e.z};for(let a=0;a<5;a++){let l=[[0,0],[1.3,.3],[-1.1,.8],[.4,-1.2],[-.6,-.7]][a];this.later(.9+a*.22,{k:"tapfx",x:o.x+l[0],z:o.z+l[1],r:1.4,dmg:[28,42],type:"magic",o:{stun:.4,down:2},kk:i})}this.e("tap",{k:i,x:o.x,z:o.z})}else if(i==="rod"){let r=this.best(2.4);if(!r)return!1;this.later(.8,{k:"tapfx",x:r.x,z:r.z,r:2.4,dmg:[110,150],type:"storm",o:{stun:1.6,down:2},kk:i}),this.e("tap",{k:i,x:r.x,z:r.z})}return this.tapCd=this.tapMax=n*(this.turned&&this.M.tapTurn||1),!0}relight(t){let e=this.towers[t];return e&&e.dark>0?(e.dark=0,this.e("relit",{i:t}),!0):!1}hash(){let t=7,e=i=>{t=Math.imul(t,31)+gn(i*64)|0};e(this.gold),e(this.lives);for(let i of this.E)e(i.s),e(i.hp);for(let i of this.U)e(i.x),e(i.z),e(i.hp);return t}},ep={sniper:.28,ken:.45,harry:.4,william:.3,calli:.4,emman:.5,bourbon:.5,shade:.25,mae:.24,kalpe:.22,henry:.5,soldier:.3,shieldman:.3,fangirl:.25,villager:.32,towerdog:.22,greg:.22,bear:.35,risen:.3};function zv(s){let e=s.waves.slice(2).map(i=>i.map(n=>[...n]));return e.length>10?e.slice(-10):e}function Dv(s,t){let e=[...new Set(s.M.waves.flat().map(a=>a[0]).filter(a=>!Ot[a].boss))],i=[...new Set(s.M.waves.flat().map(a=>a[3]||"a"))],n=[],r=90+t*26+t*t*1.15;(t+1)%10===0&&(n.push([s.M.boss,1,1,"a"]),r*=.5);let o=0;for(;r>12&&o++<6;){let a=e[Vi(s.rnd()*e.length)],l=Ot[a].gold*1.25+1,c=Bt(1,oe(26,Vi(r*(.35+s.rnd()*.4)/l)));n.push([a,c,Bt(.35,oe(3,Ot[a].hp/90*(1.2-oe(.6,t*.02)))),i[Vi(s.rnd()*i.length)],n.length*3.5]),r-=c*l}return n}var{sin:Dt,cos:Ne,PI:is,min:Fe,max:wi,abs:oc,sqrt:ip,atan2:ai,random:gt,floor:Wi,hypot:xn,exp:ni}=Math,Q=(s,t)=>s+gt()*(t-s),Zs=is*2,Ir=(s,t,e)=>{let i=(t-s)%Zs;return i>is&&(i-=Zs),i<-is&&(i+=Zs),s+i*e},sp=s=>Ut[s]?s:s.replace(/[0-9]?[abc]?$/,""),nd={runner:.86,sword:.92,trapper:.92,kennel:.95,hound:.88,monkey:.84,croc:.92,swift:1.1,moth:1.05,goat:1.02,shield:.95,lantern:.94,brute:1.1,sapper:.92,drummer:.95,toad:.95,miner:.92,blot:1.25,blotlet:.8,juno:1.5,snapper:1.3,otto:1.52,vesper:1.4,boiler:1.28,soldier:.88,shieldman:.94,fangirl:.88,villager:.84,towerdog:.84,greg:1.12,bear:1.1,little:1.05,crew:.64},Uv=1.03,Nv={swift:1.55,moth:1.5,vesper:1.2},np={cape0:1,tail0:1,hair0:1,skb0:.5,fea:.5,beard0:.3,beard:.2};var zo=class{constructor(t,e,i,n={}){this.G=t,this.W=e,this.s=i,this.o=n,this.sfx=n.sfx||(()=>{}),this.say=n.say||(()=>{}),this.t=0,this.fx=new nc(t,e),this.b={},this.strips={},this.fig=new Map,this.corpses=[],this.air=[],this.bits=[],this.zs=new Map,this.tw=[],this.after=[],this.sel=-1,this.selHero=-1,this.shake=0,this.hitch=0,this.cam={x:0,z:0,d:30,tx:0,tz:0,td:30,p:.92},this.lod=t.q>=2?0:1,this.low=t.q<1,this._deck(),this._spots(),this._life();for(let r of i.U)this.add(r);for(let r of i.towers)r.k&&this.tower(r,0);this.o.start?.(this)}figure(t){return ke[t]?new ws(this,t,!0,nd[t]??1):null}_deck(){let t=this.deck={x:-24,z:-16,s:.5,w:100,h:66};t.d=new Float32Array(t.w*t.h);for(let e of this.s.rl)for(let i=0;i<e.n;i++){let n=this.W.y(e.X[i],e.Z[i]);if(e.Y[i]-n>.1){let r=Math.round((e.X[i]-t.x)/t.s),o=Math.round((e.Z[i]-t.z)/t.s);for(let a=-2;a<=2;a++)for(let l=-2;l<=2;l++){let c=(o+l)*t.w+r+a;c>=0&&c<t.d.length&&(t.d[c]=wi(t.d[c],e.Y[i]+100))}}}}y(t,e){let i=this.W.y(t,e),n=this.deck,r=Math.round((t-n.x)/n.s),o=Math.round((e-n.z)/n.s);if(r<0||o<0||r>=n.w||o>=n.h)return i;let a=n.d[o*n.w+r];return a?wi(i,a-100):i}batch(t,e=24,i={}){return this.b[t]??=Object.assign(this.G.batch(t,e,{skin:!0,order:1,lod:i.lod??0,shLod:9,noShadow:i.noShadow,flip:i.flip}),{frame:0})}put(t,...e){return t.frame!==this.frame&&(t.frame=this.frame,t.begin()),t.add(...e)}strip(t,e){let i=t+"/"+e;if(this.strips[i]!==void 0)return this.strips[i];let n=ke[t],r=Ut[sp(t)],o=r?.[e];if(!n||!o?.f)return this.strips[i]=null;let a=e==="walk",l=(c,h,u)=>{o.f(c,h,u);for(let d in np)if(c.has(d)){let f=h*Zs;c.t(d,(a?.42:.05)*np[d]+Dt(f*(a?2:1))*.06,0,Dt(f)*.05);let p=d.replace("0","1"),x=d.replace("0","2");p!==d&&(c.t(p,a?.2+Dt(f*2-1)*.1:.03,0,Dt(f-1)*.08),c.t(x,a?.1+Dt(f*2-2)*.12:.02))}};return this.strips[i]=Yf(n,l,o.d,a?26:o.loop?14:24,o.loop)}prewarm(t){for(let e of t)if(ke[e]){this.batch(e,this.cap(e));for(let i of["idle","walk","atk","atk2","d1","d2"])this.strip(e,i)}}cap(t){return/^(runner|swift|hound|sword)/.test(t)?60:/^(soldier|shieldman|fangirl)/.test(t)?12:30}modelOf(t){let e=t.as||t.k;return t.lv!==void 0&&t.k==="soldier"?`soldier${t.lv}${"abc"[t.slot%3]}`:t.k==="shieldman"||t.k==="fangirl"?t.k+"abc"[t.slot%3]:t.k==="villager"?"villager"+"abc"[t.v%3]:e==="runner"?"runner"+"ab"[t.id%2]:e==="blotlet"?"blot":t.k==="log"?"b_log":e}add(t){let e=this.modelOf(t);if(!ke[e])return console.warn("no model",e),null;let i=!!t.hero||!!Ot[t.k]?.boss,n=new ws(this,e,i,(t.hero?Uv:nd[t.as||t.k]??.8)*(t.hero||Ot[t.k]?.boss?1:.97+t.id%7*.01));return n.u=t,n.x=n.px=t.x,n.z=n.pz=t.z,n.y=this.y(t.x,t.z),n.yaw=ai(t.dx,t.dz),t.k==="risen"&&(n.ink=1,n.rise=0),this.fig.set(t.id,n),n}tower(t,e=1){let i=this.tw[t.i],n=t.k+(t.f||t.lv);if(!ke[n])return;i&&i.free();let r=this.tw[t.i]=new Do(this,t,n);r.born=e?0:9,this._spotsHide()}_spots(){let t=this.spotB=this.G.batch("b_spot",this.s.towers.length,{still:!1,order:2,lod:0,shLod:1});this._spotsHide()}_spotsHide(){let t=this.spotB;t.begin();for(let e of this.s.towers)e.k||t.add(e.x,e.y-.02,e.z,1,e.i*1.7%.8-.4,0,0,null,[1,1,1,1]);t.end()}_life(){let t=this.W;this.smokes=[],this.fires=[];for(let n of t.batches)for(let[r,o]of Object.entries(n.m.marks||{}))if(r.startsWith("smoke")||r.startsWith("torch")||r.startsWith("fire"))for(let[a,l,c,h,u]of n.list){let d=Ne(u),f=Dt(u),p=o.p;(r.startsWith("smoke")?this.smokes:this.fires).push([a+(p[0]*d+p[2]*f)*h,l+p[1]*h,c+(-p[0]*f+p[2]*d)*h])}if(this.birds=[],(ke.crow||ke.swift)&&!t.look.nobirds){let n=this.low?3:6;for(let r=0;r<n;r++)this.birds.push({a:gt()*6,r:Q(7,15),h:Q(8,11),s:Q(.12,.2),cx:Q(-6,6),cz:Q(-6,0)})}this.folk=[];let e=this.o.folk??t.batches.filter(n=>/^(house|shop|town|hut|shack|statue)/.test(n.m.name)).flatMap(n=>n.list).filter(([n,,r])=>oc(n)<18.5&&r>-11&&r<11.8);ke.villagera&&!this.low&&e.slice(0,5).forEach(([n,,r,o,a],l)=>{let c=new ws(this,"villager"+"abc"[l%3],!1,.7),h=1.75*o;c.hx=n+Dt(a)*h,c.hz=r+Ne(a)*h,c.x=c.px=c.hx,c.z=c.pz=c.hz,c.wait=Q(0,5),c.amb=1,c.nop=1,this.folk.push(c)}),this.amb=0,this.bellA=0,this.bellV=0;let i=t.prop("belltower");if(i&&ke.bell){let[n,r,o,a,l]=i.list[0],c=i.m.marks.bell.p;this.bellP=[n+(c[0]*Ne(l)+c[2]*Dt(l))*a,r+c[1]*a,o+(-c[0]*Dt(l)+c[2]*Ne(l))*a,a,l],this.bellRow=this.G.row()}}update(t,e){this.frame=(this.frame||0)+1,this.t+=t;let{s:i,G:n,fx:r}=this;n.U.uTime.value=this.t;for(let l of i.ev)this.event(l);i.ev.length=0;let o=!this.o.paused?.();for(let l=this.after.length-1;l>=0;l--){let c=this.after[l];(c.t-=t)<=0&&(this.after.splice(l,1),c.f())}for(let l of i.E){let c=this.fig.get(l.id);c||(c=this.add(l)),c&&(c.seen=this.frame,this.enemy(c,l,t,e))}for(let l of i.U){let c=this.fig.get(l.id);c||(c=this.add(l)),c&&(c.seen=this.frame,this.unit(c,l,t,e))}for(let[l,c]of this.fig)c.seen!==this.frame&&(this.fig.delete(l),c.dying===void 0&&c.free());for(let l=this.corpses.length-1;l>=0;l--){let c=this.corpses[l];this.corpse(c,t)&&(c.free(),this.corpses.splice(l,1))}this.extra?.(t);for(let l of this.tw)l?.update(t);this._air(t),this._rolls(t),this._zones(t),this._walls(t),this._amb(t),this.o.frame?.(this,t),this._cam(t);for(let l in this.b){let c=this.b[l];c.frame!==this.frame&&c.begin(),c.end()}r.update(t),this.W.light(this.t);let a=this.cam;n.render({x:a.x,z:a.z-.5,hw:Fe(21,a.d*.62),hd:Fe(15,a.d*.42)})}_pos(t,e,i,n){(t.tick!==this.s.tick||this.still)&&(t.ox=t.nx??e.x,t.oz=t.nz??e.z,t.nx=e.x,t.nz=e.z,xn(t.nx-t.ox,t.nz-t.oz)>2.5&&(t.ox=t.nx,t.oz=t.nz),t.tick=this.s.tick),t.px=t.x,t.pz=t.z,t.x=D(t.ox,t.nx,n),t.z=D(t.oz,t.nz,n),t.mv=xn(t.x-t.px,t.z-t.pz),t.spd=D(t.spd||0,i>0?t.mv/i:0,.3)}enemy(t,e,i,n){this._pos(t,e,i,n);let r=Ot[e.k],o=Nv[e.k],a=this.y(t.x,t.z);t.hp=e.hp/e.max,t.lag=wi(t.hp,(t.lag??1)-i*.5);let l=e.by&&this.fig.get(e.by),c=ai(e.dx,e.dz);l&&(c=ai(l.x-t.x,l.z-t.z)),e.drag&&(c=ai(e.dx,e.dz)),t.yaw=Ir(t.yaw,c,1-ni(-i*(r.boss?6:10)));let h="idle",u=1,d=t.spd>.12;if(e.drag?h="drag":o?h=e.down>0?"down":"walk":e.k==="croc"&&e.under?h="swim":e.k==="toad"&&e.busy>0&&e.full?h="full":e.digT>0?h="dig":d&&!(e.kb>.1)&&(h="walk"),o){let x=e.down>0?.12:o;t.h=D(t.h??o,x,1-ni(-i*(e.down>0?7:3))),t.y=a+t.h+Dt(this.t*2+e.id)*.08}else e.k==="croc"?(t.h=D(t.h??0,e.under?-.26:0,1-ni(-i*5)),t.y=a+t.h,e.under&&gt()<i*5&&Fv(this,t.x,t.z)):e.digT>0||t.h<-.01?(t.h=D(t.h||0,e.digT>.25?-1.3:0,1-ni(-i*6)),t.y=a+t.h,e.digT>0&&gt()<i*14&&this.fx.dust(t.x,t.z,2,.7,"#8a7458")):t.y=a;h==="drag"?(t.hold("d1",.5),t.yaw=ai(e.dx,e.dz),gt()<i*24&&this.fx.dust(t.x,t.z,2,.7)):t.go(h,i,u,t.mv),t.flash=wi(0,(t.flash||0)-i*7);let f=e.st>0&&!e.drag;t.draw(i,[t.flash,(e.smoke,0),0,0],e.weak>0?[.7,.72,.85,1]:e.curse>0?[.8,.8,.9,1]:null);let p=t.y+(r.boss?1.62:1.3)*t.s*(o?.75:1)*(e.k==="croc"||e.k==="hound"?.62:e.k==="snapper"?1.35:e.k==="boiler"?1.55:1);if(t.top=p,this.o.live!==0&&t.hp<.999&&!r.boss&&!e.under&&this.fx.bar(t.x,p,t.z,.22+Fe(.3,e.max/2600),t.hp,t.lag,0),f&&!e.held){for(let x=0;x<3;x++)if(gt()<i*9){let m=this.t*5+x*2.1;this.fx.puff(t.x+Ne(m)*.26,p-.06,t.z+Dt(m)*.26,{L:.3,s:.07,s1:.04,c:"#ffe08a",k:6,add:1,fi:0})}}if(e.k==="lantern"&&this.lampAt(t,"lamp",1.6,.55,.26,.07),e.k==="miner"&&!(e.digT>0)&&this.lampAt(t,"candle",1.3,.4,.22,.08),e.k==="boiler"&&(this.lampAt(t,"fire",2.6,.9+(e.open>0?1.4:0),.3,.05),gt()<i*(e.open>0?30:7))){let x=t.mark(gt()<.5?"stackL":"stackR");this.fx.puff(x[0],x[1],x[2],{vy:1.3,vx:Q(-.2,.2),L:1.8,s:.22,s1:.8,c:e.open>0?"#e8e4de":"#4a4440",a:.7,k:Wi(gt()*4),sp:.5,wind:1})}if(e.k==="otto"&&gt()<i*6){let x=t.mark("hammer");this.fx.sparks(x[0],x[1],x[2],1,"#ff9a3a",1.4)}if(e.k==="vesper"&&gt()<i*16&&this.fx.puff(t.x+Q(-.8,.8),t.y+Q(.4,1.4),t.z+Q(-.4,.4),{L:1.6,s:.05,s1:.02,c:"#ffdf9a",k:27,add:1,vy:-.4,sway:.4}),e.k==="moth"&&gt()<i*9&&this.fx.puff(t.x,t.y+.3,t.z,{L:1.1,s:.1,s1:.3,c:"#d8b878",a:.4,k:0,vy:-.5}),e.k==="snapper"&&d&&gt()<i*3&&this.fx.dust(t.x+Q(-.8,.8),t.z+Q(-.8,.8),2,1.2),e.slowT>0&&e.slow>.3&&gt()<i*3&&this.fx.puff(t.x+Q(-.2,.2),t.y+.1,t.z+Q(-.2,.2),{L:.5,s:.1,s1:.18,c:"#c9ae78",a:.4,k:3}),t.held>0){t.held-=i;let x=this.batch("b_hold",12);t.hr??=this.G.row(),this.mat(t.hr,0,0,1,0,0,0,1),this.put(x,t.x,t.y,t.z,t.s*(1+t.m.sz[0]*.1)*Fe(1,t.held*6),this.t*.4,0,t.hr,[0,0,0,0])}if(t.root>0){t.root-=i;let x=this.batch("b_roots",24);t.rr??=this.G.row(),this.mat(t.rr,0,0,1,0,0,0,1),this.put(x,t.x,a,t.z,(.8+t.s*.25)*Fe(1,t.root*5),e.id,0,t.rr,[0,0,0,0])}}lampAt(t,e,i,n,r,o){let a=t.mark(e);return this.G.lamp(a[0],a[1],a[2],i,n,r,o),a}unit(t,e,i,n){this._pos(t,e,i,n),t.y=this.y(t.x,t.z),t.hp=e.hp/e.max,t.lag=wi(t.hp,(t.lag??1)-i*.5);let r=t.spd>.12&&!e.fx,o=e.t&&this.fig.get(e.t);if(e.dead>0){t.down||(t.down=1,t.dt=0,t.once(t.fall||(gt()<.5?"d1":"d2"))),t.dt+=i,t.vis=t.dt<1.6?1:wi(0,1-(t.dt-1.6)*1.6),t.go("idle",i,1,0),t.vis>.01&&t.draw(i,[0,1-t.vis,t.ink||0,0]);return}if(t.down&&(t.down=0,t.vis=1,t.one=null,this.fx.burst(t.x,t.y+.5,t.z,6,{L:.6,s:.1,c:"#ffe6a8",k:5,add:.8,u0:.5,u1:1.4})),e.hid>0?(t.vis=wi(0,(t.vis??1)-i*9),e.k==="mae"&&(t.vis=1)):t.vis=Fe(1,(t.vis??1)+i*9),e.k==="mae"&&t.hop){let h=t.hop;h.t+=i;let u=Fe(1,h.t/h.T);t.x=D(h.x0,h.x,u),t.z=D(h.z0,h.z,u),t.y=D(this.y(h.x0,h.z0),this.y(h.x,h.z),u)+Dt(u*is)*3.2,u>=1&&(t.hop=null)}e.fx&&(t.y+=.45*Dt(Fe(1,e.fx.v/6)*is)+.1);let a=ai(e.dx,e.dz);if(o&&!r&&(a=ai(o.x-t.x,o.z-t.z)),t.face!==void 0&&t.one&&(a=t.face),t.yaw=Ir(t.yaw,a,1-ni(-i*12)),t.rise!==void 0&&t.rise<1&&(t.rise=Fe(1,t.rise+i/.9),t.y-=(1-J(t.rise))*1.1,gt()<i*20&&this.fx.ink(t.x,this.y(t.x,t.z)+.1,t.z,1,.7)),e.k==="log"){t.draw(i,[t.flash||0,0,0,0]);return}let l="idle";e.st>0&&e.fx?l="drag":r&&(l="walk"),l==="drag"?t.hold("d1",.45):t.go(l,i,1,t.mv),t.flash=wi(0,(t.flash||0)-i*7),t.draw(i,[t.flash,1-t.vis,t.ink||0,0],e.pow>0?[1.18,1.1,.85,1]:null,e.mv);let c=t.y+(e.hero?1.42:/dog|greg/.test(e.k)?.8:e.k==="bear"?1.05:1.22)*t.s;if(t.top=c,this.o.live!==0&&t.vis>.5&&(e.hero||t.hp<.999)&&this.fx.bar(t.x,c+(e.hero?.06:0),t.z,e.hero?.36:.22,t.hp,t.lag,e.hero?2:1),e.k==="harry"&&this.lampAt(t,"lamp",2.2,.5,.32,.1),e.k==="bourbon"&&this.lampAt(t,"stone",1.2,.06,.3,.18),e.k==="henry"&&this.lampAt(t,"water",1.2,.08,.26,.34),e.st>0&&!e.fx&&gt()<i*14){let h=this.t*5+gt()*6;this.fx.puff(t.x+Ne(h)*.26,c-.06,t.z+Dt(h)*.26,{L:.3,s:.07,s1:.04,c:"#ffe08a",k:6,add:1,fi:0})}if(e.k==="risen"&&gt()<i*5&&this.fx.puff(t.x+Q(-.2,.2),t.y+Q(.1,.6),t.z+Q(-.2,.2),{L:.6,s:.07,s1:.02,c:"#10131f",k:11,vy:-.4}),e.k==="bear"&&e.run>0&&gt()<i*26&&this.fx.dust(t.x,t.z,2,.9),t.netted>0){t.netted-=i;let h=this.batch("b_hold",12);t.hr??=this.G.row(),this.mat(t.hr,0,0,1,0,0,0,1),this.put(h,t.x,t.y,t.z,t.s*Fe(1,t.netted*6),0,0,t.hr,[0,0,0,0])}e.hero&&this.selHero===e.p&&(this.fx.mark(t.x,t.z,{k:3,s:.62,c:"#ffd873",a:.9,L:.04,hold:0,y:t.y}).t=.02)}corpse(t,e){t.dying+=e;let i=t.fly?.95:1.15,n=t.dying;t.kv>0&&(t.x+=t.kx*t.kv*e,t.z+=t.kz*t.kv*e,t.kv=wi(0,t.kv-9*e));let r=this.y(t.x,t.z);t.fly?(t.vy=(t.vy??1)-9*e,t.y=wi(r+.05,t.y+t.vy*e),t.y<=r+.06&&!t.hit&&(t.hit=1,this.fx.dust(t.x,t.z,4,.7),this.sfx("thud",t.x,t.z,.4))):t.y=r,t.go("idle",e,1,0);let o=ge((n-i)/.7);return o>=1?!0:(t.draw(e,[0,o,t.ink||0,0],t.burn?[.35,.32,.3,1]:null),!1)}mat(t,e,i,n,r,o,a,l=1,c=0,h=1){let u=this.G.bones,d=t*Ji*4;r===0&&o===0&&a===0&&(r=0,o=1,a=0);let f=xn(e,i,n)||1;e/=f,i/=f,n/=f,oc(e*r+i*o+n*a)>.98&&(r=1,o=0,a=0);let p=o*n-a*i,x=a*e-r*n,m=r*i-o*e;f=xn(p,x,m)||1,p/=f,x/=f,m/=f;let g=i*m-n*x,y=n*p-e*m,w=e*x-i*p;if(c){let E=Ne(c),M=Dt(c),v=p*E+g*M,T=x*E+y*M,L=m*E+w*M;g=g*E-p*M,y=y*E-x*M,w=w*E-m*M,p=v,x=T,m=L}let S=l*h;u[d]=p*S,u[d+1]=g*S,u[d+2]=e*l,u[d+3]=0,u[d+4]=x*S,u[d+5]=y*S,u[d+6]=i*l,u[d+7]=0,u[d+8]=m*S,u[d+9]=w*S,u[d+10]=n*l,u[d+11]=0}spin(t,e,i,n,r,o=1){let a=Ne(r),l=Dt(r),c=1-a,h=xn(e,i,n)||1;e/=h,i/=h,n/=h;let u=this.G.bones,d=t*Ji*4;u[d]=(a+e*e*c)*o,u[d+1]=(e*i*c-n*l)*o,u[d+2]=(e*n*c+i*l)*o,u[d+3]=0,u[d+4]=(i*e*c+n*l)*o,u[d+5]=(a+i*i*c)*o,u[d+6]=(i*n*c-e*l)*o,u[d+7]=0,u[d+8]=(n*e*c-i*l)*o,u[d+9]=(n*i*c+e*l)*o,u[d+10]=(a+n*n*c)*o,u[d+11]=0}shot(t){let e={bolt:{m:"b_bolt",arc:.1,tr:"#e8e2d4",w:.02},ricob:{m:"b_bolt",arc:0},rico:{m:"b_bolt",arc:0,tr:"#ffcf7a",w:.04},net:{m:"b_netball",arc:1.5,spin:7,open:1},bignet:{m:"b_netball",arc:1.6,spin:6,open:1,s:1.4},hold:{m:"b_netball",arc:.5,spin:9,s:1.4},stone:{m:"b_stone",arc:2.6,spin:5,s:1+.14*(t.lv||0)},cog:{m:"b_cog",arc:t.low?.35:.5,spin:26,ax:[0,1,0],tr:"#ffcf7a",w:.05},ink:{m:"b_ink",arc:.5,tr:"#1a2038",w:.09,dark:1},snare:{m:"b_netball",arc:1.2,spin:9,s:.7},keg:{m:"b_keg",arc:1.8,spin:6,fuse:1},jar:{m:"b_jar",arc:2.4,spin:7,fuse:1,s:1.4},coal:{m:"b_coal",arc:3.4,spin:6,fuse:2,s:1.5}}[t.k];if(!e)return;let i=t.kind,n={...e};t.k==="bolt"&&(i==="ken"&&Object.assign(n,{m:"b_stone",s:.42,spin:14,arc:.35,tr:"#d8ccb0",w:.02}),i==="harry"&&Object.assign(n,{m:"b_hook",arc:.7,line:1,tr:"#f2ead4",w:.012,s:1.2}),i==="william"&&Object.assign(n,{m:"b_cog",arc:.5,spin:24,ax:[0,1,0],s:.8}),i==="calli"&&Object.assign(n,{m:"b_ink",arc:.35,tr:"#1a2038",w:.08,dark:1}));let r={o:t,K:n,t:t.t,T:t.T,row:this.G.row(),r:gt()*6};this.air.push(r),t.t>=0&&this._launch(r)}_launch(t){let e=t.o,i=e.src!==void 0&&this.fig.get(e.src),n=e.tw!==void 0&&!e.low&&this.tw[e.tw],r=e.from&&this.fig.get(e.from),o;n?o=n.fire():i&&!e.low?o=i.hand():r?o=r.hand():o=[e.x0,this.y(e.x0,e.z0)+.55,e.z0],t.p=o,t.a=[...o];let a=e.k==="bolt"?"shot_"+e.kind:{net:"throw",bignet:"throw",hold:"throw",stone:"lob",cog:"cog",ink:"inkshot",keg:"throw",jar:"throw",coal:"boil",snare:"throw",rico:"shot_sniper"}[e.k];a&&!(e.low&&e.k!=="cog")&&this.sfx(a,o[0],o[2],e.low?.4:.7),(e.kind==="sniper"||e.k==="rico")&&this.fx.puff(o[0],o[1],o[2],{L:.12,s:.16,s1:.3,c:"#fff4d8",k:5,add:.7,fi:0}),e.k==="ink"&&this.fx.ink(o[0],o[1],o[2],3,.6),t.K.tr&&(t.trail=this.fx.ribbon([[...o]],t.K.w,t.K.tr,.3,{live:1,add:t.K.dark?0:.5,a:t.K.dark?.9:.8}))}_air(t){let e=this.fx;this.air=this.air.filter(i=>{let n=i.o,r=i.K,o=i.t;if(i.t+=t,i.t<0)return!0;i.p||this._launch(i);let a=Fe(1,i.t/i.T),l=n.to&&this.fig.get(n.to),c=n.tu&&this.fig.get(n.tu),h=l||c;if(h)i.tx=h.x,i.tz=h.z,i.ty=h.y+(Ot[h.u?.k]?.boss?.8:.55)*h.s;else if(i.tx===void 0){i.tx=n.x,i.tz=n.z;let S=n.i!==void 0&&this.s.towers[n.i];if(i.ty=S?S.y+1.2:this.y(n.x,n.z)+(n.hi?1.5:.12),n.to2){let E=this.fig.get(n.to2);E&&E.h>.5&&(i.ty=E.y+.3)}}let u=D(i.p[0],i.tx,a),d=D(i.p[2],i.tz,a),f=D(i.p[1],i.ty,a)+r.arc*4*a*(1-a)*Fe(1,.4+xn(i.tx-i.p[0],i.tz-i.p[2])*.12),p=u-i.a[0],x=f-i.a[1],m=d-i.a[2];xn(p,x,m)>.001&&(i.d=[p,x,m]),i.a=[u,f,d];let g=i.d||[0,0,1],y=r.m,w=r.s||1;if(r.open&&a>.45)y="b_net",w=D(.25,n.area||n.r||1,J((a-.45)/.55)),this.mat(i.row,0,0,1,0,1,0,w,0),this.spin(i.row,0,1,0,i.r+a*3,w);else if(r.spin){i.r+=r.spin*t;let S=r.ax||[g[2],.3,-g[0]];this.spin(i.row,S[0],S[1],S[2],i.r,w)}else this.mat(i.row,g[0],g[1],g[2],0,1,0,w,i.r);if(this.put(this.batch(y,40,{lod:1}),u,f,d,1,0,0,i.row,[0,0,0,0]),i.trail&&(i.trail.pts.push([u,f,d]),i.trail.pts.length>9&&i.trail.pts.shift()),r.line){let S=this.fig.get(n.src);if(S){let E=S.hand();e.ribbon([E,[(E[0]+u)/2,(E[1]+f)/2-.1,(E[2]+d)/2],[u,f+.2,d]],.01,"#f2ead4",.02,{taper:0,add:0})}}return r.fuse&&gt()<t*40&&(e.sparks(u,f+.15,d,1,"#ffb04a",1.5),e.puff(u,f+.1,d,{L:.5,s:.06,s1:.2,c:r.fuse>1?"#5a4a40":"#c8c0b4",a:.5,k:1}),r.fuse>1&&this.G.lamp(u,f,d,1.6,.8,.3,.08)),r.dark&&gt()<t*30&&e.puff(u,f,d,{L:.4,s:.06,s1:.02,c:"#10131f",k:11,g:4}),a>=1?(this.G.freeRow(i.row),i.trail&&(i.trail.live=0,i.trail.t=0,i.trail.L=.16),this._hit(i),!1):!0}),this.bits=this.bits.filter(i=>{if(i.t+=t,i.v){i.v[1]-=11*t,i.x+=i.v[0]*t,i.y+=i.v[1]*t,i.z+=i.v[2]*t,i.a+=i.w*t;let r=this.y(i.x,i.z)+i.gr;i.y<r&&(i.y=r,i.v[1]<-1.6?(i.v[1]*=-.35,i.v[0]*=.55,i.v[2]*=.55,i.w*=.4,this.fx.dust(i.x,i.z,1,.5)):i.v=null),this.spin(i.row,i.ax[0],i.ax[1],i.ax[2],i.a,i.s)}if(i.t>i.L)return this.G.freeRow(i.row),!1;let n=ge((i.t-i.L+.35)/.35);return this.put(this.batch(i.m,40,{lod:1}),i.x,i.y,i.z,i.pop?ys(ge(i.t*7)):1,i.yaw||0,0,i.row,[0,n,0,0]),!0})}drop(t,e,i,n,r={}){if(this.bits.length>90||this.G.free.length<24)return null;let o={m:t,x:e,y:i,z:n,t:0,L:r.L??1.4,s:r.s??1,row:this.G.row(),v:r.v,w:r.w??8,a:gt()*6,ax:r.ax||[Q(-1,1),Q(-1,1),Q(-1,1)],gr:r.gr??.06,yaw:r.yaw,pop:r.pop};return r.d?this.mat(o.row,r.d[0],r.d[1],r.d[2],0,1,0,o.s):o.v||this.mat(o.row,0,0,1,0,1,0,o.s),this.bits.push(o),o}debris(t,e,i,n,r="b_chip",o=1,a=1){n=this.fx.n(n);for(let l=0;l<n;l++){let c=gt()*Zs,h=Q(.6,2.2)*a;this.drop(r,t,e,i,{s:o*Q(.5,1.2),v:[Ne(c)*h,Q(1.6,4)*a,Dt(c)*h],w:Q(-14,14),L:Q(.9,1.6)})}}_hit(t){let[e,i,n]=t.a,r=t.o.k,o=this.fx;r==="bolt"&&t.o.kind!=="calli"&&(o.sparks(e,i,n,4,"#ffe2a8",2.6),o.puff(e,i,n,{L:.13,s:.12,s1:.3,c:"#ffffff",k:6,add:.8,fi:0}),this.sfx("hit_bolt",e,n,.4)),r==="rico"&&(o.sparks(e,i,n,8,"#ffcf7a",4),o.flash(e,i,n,.5,"#ffe0a0",.1),this.sfx("ping",e,n,.6)),r==="bolt"&&t.o.kind==="calli"&&(o.ink(e,i,n,7,.9),this.sfx("inkhit",e,n,.5)),r==="keg"&&(o.boom(e,i,n,.9),this.kick(.2),this.sfx("boom",e,n,.8)),r==="coal"&&(o.boom(e,i,n,.8),this.kick(.16),this.sfx("boom",e,n,.7))}_rolls(t){let e=this.fx,i=new Set;for(let n of this.s.S)if(n.k==="roll"){i.add(n.id);let r=(this.rolls??=new Map).get(n.id);r||(r={row:this.G.row(),a:0,m:n.kind==="rock"?"b_rock":"littlea"},this.rolls.set(n.id,r),n.kind==="baby"&&this.batch(r.m));let o=this.s.routes[n.r],a=o.at(n.s),l=a.x-a.dz*n.off,c=a.z+a.dx*n.off,h=n.x??l,u=n.z??c,d;if(n.t<0){let m=ge(1+n.t/.5);if(n.t<-.5)continue;let g=n.x0??l,y=n.z0??c;h=D(g,l,m),u=D(y,c,m),d=D(this.y(g,y)+(n.x0!==void 0?1.2:3),this.y(l,c),m)+Dt(m*is)*.7,r.a+=t*8}else r.x=D(r.x??h,h,1-ni(-t*20)),r.z=D(r.z??u,u,1-ni(-t*20)),h=r.x,u=r.z,d=this.y(h,u),r.a+=t*n.sp/(n.kind==="rock"?.5:.3),d+=oc(Dt(n.t*9))*.12,gt()<t*22&&e.dust(h,u,2,.8),r.on||(r.on=1,this.sfx("roll",h,u,.6),e.dust(h,u,6,1.1),this.kick(.08));let f=-a.dx,p=-a.dz;if(n.kind==="rock")this.spin(r.row,p,0,-f,r.a,1),this.put(this.batch("b_rock",24,{lod:1}),h,d+.42,u,n.push>.3&&n.t>=0?1:.9,0,0,r.row,[0,0,0,0]);else{this.spin(r.row,p,0,-f,r.a,1),this._rest(r.row,"littlea");let x=Ne(r.a),m=Dt(r.a);this.put(this.batch("littlea",20,{lod:1}),h-.3*m*f,d+.3-.3*x,u-.3*m*p,1,0,0,r.row,[0,0,0,0])}}else if(n.k==="wave"&&n.t>=0){let r=this.s.routes[n.r],o=r.at(n.s),a=n.kind==="ink",l=n.kind==="cataract";for(let c=0;c<(l?7:5)*this.fx.scale;c++){let h=Q(-1.15,1.15),u=Q(-.2,.8),d=o.x-o.dz*h+o.dx*u,f=o.z+o.dx*h+o.dz*u,p=this.y(d,f);a?e.puff(d,p+.1,f,{L:.8,s:.26,s1:.5,c:"#0e111c",c1:"#1f2c4c",a:.95,k:11,vy:Q(.6,2.2),g:5,vx:-o.dx*2,vz:-o.dz*2,sp:2}):(e.puff(d,p+Q(.1,l?1.3:.6),f,{L:.6,s:l?.42:.28,s1:l?.85:.55,c:"#dff2f6",a:.85,k:Wi(gt()*4),vy:Q(.3,1.8),g:5,vx:-o.dx*3.4,vz:-o.dz*3.4,sp:2}),e.puff(d,p+.3,f,{L:.5,s:.06,c:"#ffffff",k:9,vy:Q(2,4),g:11,vx:-o.dx*4+Q(-1,1),vz:-o.dz*4+Q(-1,1),dir:1}))}(n.mk=(n.mk||0)+t)>.09&&(n.mk=0,e.mark(o.x,o.z,{k:1,s:1.35,c:a?"#0d1019":"#2a4650",a:a?.85:.5,L:a?5:2.4}))}else if(n.k==="boomer"&&n.px!==void 0){i.add(n.id);let r=(this.rolls??=new Map).get(n.id);r||(r={row:this.G.row(),a:0},r.trail=e.ribbon([[n.px,this.y(n.px,n.pz)+.6,n.pz]],n.kind==="fan"?.1:.3,n.kind==="fan"?"#ffe2a8":"#ff9a8a",.3,{live:1,a:.45}),this.rolls.set(n.id,r)),r.x=D(r.x??n.px,n.px,1-ni(-t*26)),r.z=D(r.z??n.pz,n.pz,1-ni(-t*26)),r.a+=t*24;let o=this.y(r.x,r.z)+.62;this.spin(r.row,.12,1,.1,r.a,n.kind==="fan"?1.05:1.5),this.put(this.batch(n.kind==="fan"?"b_fan":"b_parasol",16),r.x,o,r.z,1,0,0,r.row,[0,0,0,0]),r.trail.pts.push([r.x,o,r.z]),r.trail.pts.length>12&&r.trail.pts.shift()}if(this.rolls)for(let[n,r]of this.rolls)i.has(n)||(this.G.freeRow(r.row),r.trail&&(r.trail.live=0,r.trail.t=0),this.rolls.delete(n))}_rest(t,e){let i=this.G.bones,n=t*Ji*4,r=ke[e].bones.length;for(let o=1;o<r;o++)for(let a=0;a<12;a++)i[n+o*12+a]=i[n+a]}_zones(t){let e=this.frame;for(let i of this.s.Z){let n=this.zs.get(i.id);if(!n){if(n={t:0,rows:[],z:i},this.zs.set(i.id,n),(i.k==="trap"||i.k==="btrap")&&(n.rows.push(this.G.row()),n.yaw=gt()*6,this.mat(n.rows[0],0,0,1,0,1,0,1)),i.k==="line"&&(n.rows.push(this.G.row()),this.mat(n.rows[0],0,0,1,0,1,0,1),n.yaw=ai(i.dx,i.dz)),i.k==="caltrop"){n.pts=[],n.rows.push(this.G.row()),this.mat(n.rows[0],0,0,1,0,1,0,1);for(let r=0;r<16;r++){let o=gt()*6.28,a=ip(gt())*i.r*.85;n.pts.push([i.x+Ne(o)*a,i.z+Dt(o)*a,gt()*6])}}(i.k==="pool"||i.k==="inkroad")&&this.fx.mark(i.x,i.z,{k:1,s:i.r*1.15,c:"#0d1019",a:.9,L:i.n*i.gap+.6})}if(n.seen=e,n.t+=t,i.k==="trap"||i.k==="btrap"){let r=this.y(i.x,i.z),o=ys(ge(n.t*3)),a=i.k==="btrap";this.put(this.batch(a?"b_trapbo":"b_trapo",50),i.x,r+Dt(ge(n.t*2.4)*is)*.7,i.z,(a?1.05:.78+.08*(i.lv||0))*o,n.yaw,0,n.rows[0],[0,0,0,0])}else if(i.k==="line")this.put(this.batch("b_line",12),i.x,this.y(i.x,i.z),i.z,ys(ge(n.t*4)),n.yaw,0,n.rows[0],[0,ge(1-i.t*3),0,0]);else if(i.k==="caltrop")n.pts.forEach(([r,o,a],l)=>this.put(this.batch("b_caltrop",40),r,this.y(r,o)+wi(0,.8-n.t*3+l*.02),o,1,a,0,n.rows[0],[0,0,0,0]));else if(i.k==="crows"){for(let r=0;r<2;r++)if(gt()<t*26*this.fx.scale){let o=this.t*4+gt()*6.28,a=Q(.6,i.r);this.fx.puff(i.x+Ne(o)*a,this.y(i.x,i.z)+Q(.3,1.7),i.z+Dt(o)*a,{L:.5,s:.24,s1:.24,c:"#121218",k:26,vx:-Dt(o)*5,vz:Ne(o)*5,an:Q(-.6,.6),a:.95})}}}for(let[i,n]of this.zs)if(n.seen!==e){for(let r of n.rows)this.G.freeRow(r);this.zs.delete(i)}}_walls(t){for(let e of this.s.walls){let i=(this.wv??=new Map).get(e.id);i||(i={row:this.G.row(),t:0},this.mat(i.row,0,0,1,0,1,0,1),this.wv.set(e.id,i)),i.seen=this.frame,i.t+=t;let n=ys(ge(i.t*3.2),1.2);i.h=wi(0,(i.h||0)-t*6),this.put(this.batch("b_wall",6),e.x+Dt(this.t*60)*.03*i.h,this.y(e.x,e.z)-1.25*(1-n),e.z,1,ai(e.dx,e.dz),0,i.row,[i.h*.5,0,0,0]),e.hp<e.max&&this.fx.bar(e.x,this.y(e.x,e.z)+1.35,e.z,.5,e.hp/e.max,e.hp/e.max,1)}if(this.wv)for(let[e,i]of this.wv)i.seen!==this.frame&&(this.G.freeRow(i.row),this.wv.delete(e))}_amb(t){let e=this.fx,i=this.W.look,n=(this.turned?i.ambTurn:0)||i.amb||{};if(this.G.q>0)for(let l of this.smokes)gt()<t*1.5&&e.puff(l[0],l[1],l[2],{vy:Q(.35,.6),L:4.2,s:.12,s1:.7,c:"#cfc8c0",a:.34,k:Wi(gt()*4),sp:.25,wind:1.6,fi:.15,fo:.7});for(let l of this.fires){gt()<t*11&&e.puff(l[0]+Q(-.04,.04),l[1],l[2]+Q(-.04,.04),{vy:Q(.4,.9),L:.5,s:.11,s1:.03,c:"#ffb04a",c1:"#d8400c",k:7+Wi(gt()*2),add:.9,an:Q(-.2,.2),sp:0,fi:.1});let c=1+Dt(this.t*13+l[0]*5)*.1;this.G.lamp(l[0],l[1],l[2],2.6,.85*c,.38*c,.1*c)}let r=this.cam,o=()=>[r.x+Q(-r.d*.5,r.d*.5),r.z+Q(-r.d*.4,r.d*.25)],a=this.fx.scale;if(n.leaf&&gt()<t*n.leaf*a){let[l,c]=o();e.puff(l,this.W.y(l,c)+Q(2,5),c,{vx:Q(.3,1),vy:Q(-.9,-.45),vz:Q(-.2,.4),L:5,s:.07,s1:.07,c:(n.lc||["#e8a83a","#d8822a","#f0c050"])[Wi(gt()*3)],k:13,sp:Q(-2,2),sway:.7,floor:1,wind:.5,fo:.2})}if(n.snow&&gt()<t*n.snow*a){let[l,c]=o();e.puff(l,this.W.y(l,c)+Q(3,6),c,{vx:.4,vy:-.7,L:6,s:.035,s1:.035,c:"#ffffff",k:27,sway:.5,wind:.5,a:.9})}if(n.petal&&gt()<t*n.petal*a){let[l,c]=o();e.puff(l,this.W.y(l,c)+Q(2,5),c,{vx:.5,vy:-.55,L:6,s:.06,c:"#f4b8bc",k:17,sp:2,sway:.8,floor:1,wind:.5,fo:.2})}if(n.rain)for(let l=this.fx.n(n.rain*t);l>0;l--){let[c,h]=o(),u=this.W.y(c,h);e.puff(c,u+Q(2,5),h,{vx:1.2,vy:-13,L:.34,s:.035,st:13,c:n.rc||"#cfe0e8",a:.5,k:25,an:-.09,fi:0,fo:.1}),gt()<.3&&e.puff(c,u+.06,h,{L:.24,s:.06,s1:.16,c:"#d8e6ec",a:.5,k:10,an:0,fi:0})}if(n.mote&&gt()<t*n.mote*a){let[l,c]=o();e.puff(l,this.W.y(l,c)+Q(.3,2.4),c,{vx:Q(-.2,.2),vy:Q(-.05,.2),L:5,s:.03,c:n.mc||"#ffe2a0",k:27,add:1,sway:.3,a:.8,fi:.3})}if(n.mist&&gt()<t*n.mist){let[l,c]=o();e.puff(l,this.W.y(l,c)+.4,c,{vx:.3,L:9,s:1.6,s1:3,c:n.mistc||"#dfe8ea",a:.16,k:Wi(gt()*4),sp:.05,fi:.4,fo:.5})}if(n.fw&&(this.fwT=(this.fwT??2)-t)<0&&(this.fwT=Q(1.6,5)/n.fw,this.firework(Q(-15,15),Q(7,10),Q(-19,-15),.9)),n.bolt&&(this.blT=(this.blT??5)-t)<0){this.blT=Q(6,15)/n.bolt,this.G.post.flash=[.16,.18,.24],this.after.push({t:.07,f:()=>this.G.post.flash=[.02,.02,.03]},{t:.14,f:()=>this.G.post.flash=[.12,.13,.18]},{t:.22,f:()=>this.G.post.flash=[0,0,0]}),this.after.push({t:Q(.3,1.4),f:()=>this.sfx("thunder",0,-10,.6)});let l=Q(-22,22);e.bolt([l,17,-26],[l+Q(-4,4),4,-24],"#dff0ff",.16)}if(this.birds.length){let l=ke.crow?"crow":"swift",c=this.batch(l,24),h=this.strip(l,"walk");for(let u of this.birds){u.row??=this.G.row(),u.a+=t*u.s*2;let d=u.cx+Ne(u.a)*u.r,f=u.cz+Dt(u.a)*u.r*.5,p=u.h+Dt(u.a*3)*.7;Yl(this.G,u.row,h,this.t*.8+u.r),this.put(c,d,p,f,1.1,ai(-Dt(u.a)*u.r,Ne(u.a)*u.r*.5),0,u.row,[0,0,0,0])}}for(let l of this.folk){if(l.px=l.x,l.pz=l.z,l.wait>0){if(l.wait-=t,l.go(l.cheer>0?"cheer":"idle",t,1,0),l.wait<=0){let c=gt()*6.28,h=Q(.3,1.3);l.gx=l.hx+Ne(c)*h,l.gz=l.hz+Dt(c)*h*.7,oc(this.W.y(l.gx,l.gz)-this.W.y(l.hx,l.hz))>.35&&(l.gx=l.hx,l.gz=l.hz)}}else{let c=l.gx-l.x,h=l.gz-l.z,u=xn(c,h);if(u<.06)l.wait=Q(2,8);else{let d=Fe(u,t*.62);l.x+=c/u*d,l.z+=h/u*d,l.yaw=Ir(l.yaw,ai(c,h),1-ni(-t*7)),l.go("walk",t,1,d)}}l.y=this.W.y(l.x,l.z),l.draw(t,[0,0,0,0])}if(this.bellP){this.bellV+=(-this.bellA*22-this.bellV*.55)*t,this.bellA+=this.bellV*t;let[l,c,h,u,d]=this.bellP;this.spin(this.bellRow,0,0,1,this.bellA),this.put(this.batch("bell",2),l,c,h,u,d,0,this.bellRow,[0,0,0,0])}}firework(t,e,i,n=1){let r=["#ff8a5a","#ffd86a","#8ae0a0","#7ac8f0","#ff9ab0"][Wi(gt()*5)],o=this.fx.n(34);this.sfx("firework",t,i,.5*n),this.fx.flash(t,e,i,1.4*n,r,.25);for(let a=0;a<o;a++){let l=gt()*Zs,c=Math.acos(Q(-1,1)),h=Q(3.4,4.2)*n;this.fx.puff(t,e,i,{vx:Ne(l)*Dt(c)*h,vy:Ne(c)*h,vz:Dt(l)*Dt(c)*h,g:2.2,d:1.5,L:Q(.9,1.5),s:.07*n,s1:.02,c:r,c1:"#fff2c8",k:27,add:1,fi:0,st:1})}this.G.lamp(t,1,wi(i,-9),9,.5,.4,.3)}kick(t){this.shake=Fe(.5,wi(this.shake,t))}proj(t,e,i){let n=this.G.cam.matrixWorldInverse.elements,r=this.G.cam.projectionMatrix.elements,o=n[0]*t+n[4]*e+n[8]*i+n[12],a=n[1]*t+n[5]*e+n[9]*i+n[13],l=n[2]*t+n[6]*e+n[10]*i+n[14];return l>-.5?null:[(r[0]*o/-l*.5+.5)*this.G.w,(.5-r[5]*a/-l*.5)*this.G.h,-l]}ground(t,e){let i=this.G.cam,n=i.matrixWorld.elements,r=i.projectionMatrix.elements,o=(t/this.G.w*2-1)/r[0],a=(1-e/this.G.h*2)/r[5],l=n[0]*o+n[4]*a-n[8],c=n[1]*o+n[5]*a-n[9],h=n[2]*o+n[6]*a-n[10];if(c>-.02)return null;let u=1,d,f;for(let x=0;x<7;x++){let m=(u-n[13])/c;d=n[12]+l*m,f=n[14]+h*m,u=u*.35+this.y(d,f)*.65}let p=this.W.h.bounds;return[ge(d,p[0],p[1]),ge(f,p[2],p[3])]}focus(t,e){this.foc={id:t,t:e,d:this.cam.td,x:this.cam.tx,z:this.cam.tz}}_cam(t){let e=this.cam,i=this.G.cam,n=1-ni(-t*9),r=this.W.h.bounds;this.shake*=ni(-t*6);let o=this.shake*(this.o.noShake?0:1);if(this.view){let m=this.view,g=m.snap?1:1-ni(-t*(m.k||2.2));m.snap=0;let y=this.ve??={p:[...m.p],l:[...m.l],f:m.f||30};for(let w=0;w<3;w++)y.p[w]=D(y.p[w],m.p[w],g),y.l[w]=D(y.l[w],m.l[w],g);y.f=D(y.f,m.f||30,g),i.fov=y.f,i.updateProjectionMatrix(),i.position.set(y.p[0]+Q(-o,o)*.3,y.p[1]+Q(-o,o)*.3,y.p[2]),i.lookAt(y.l[0],y.l[1],y.l[2]),e.x=y.l[0],e.z=y.l[2],e.d=xn(y.p[0]-y.l[0],y.p[1]-y.l[1],y.p[2]-y.l[2])+9;return}let a=this.foc;if(a){a.t-=t;let m=this.fig.get(a.id);a.t>0&&m?(e.tx=m.x,e.tz=m.z,e.td=Fe(a.d,17)):(this.foc=null,e.tx=a.x,e.tz=a.z,e.td=a.d)}let l=D(.7,.84,ge((e.td-11)/20)),c=.268*e.td*i.aspect-1.6,h=.268*e.td/Dt(l),u=r[0]+c,d=r[1]-c,f=r[2]+h*1.02-.8,p=r[3]-h*.86+1.4;e.tx=u>d?(r[0]+r[1])/2:ge(e.tx,u,d),e.tz=f>p?(f+p)/2:ge(e.tz,f,p),e.x=D(e.x,e.tx,n),e.z=D(e.z,e.tz,n),e.d=D(e.d,e.td,n),e.p=D(.7,.84,ge((e.d-11)/20));let x=1.4;i.fov!==30&&(i.fov=30,i.updateProjectionMatrix()),i.position.set(e.x+Q(-o,o)*.4,x+Dt(e.p)*e.d+Q(-o,o)*.4,e.z+Ne(e.p)*e.d),i.lookAt(e.x,x,e.z)}event(t){this.o.on?.(t,this);let e=this.fx,i=t.id&&this.fig.get(t.id),n=this.sfx.bind(this),r=(o,a)=>this.y(o,a);switch(t.ev){case"shot":this.shot(t);{let o=t.tw!==void 0&&!t.low&&this.tw[t.tw];o&&o.shoot(t),t.from&&this.fig.get(t.from)?.once(t.k==="jar"?"jar":t.k==="coal"?"coal":"cast")}break;case"atk":if(i){let o=this.fig.get(t.to);o&&(i.face=ai(o.x-i.x,o.z-i.z)),i.once(t.fan?"cast":i.alt&&i.has("atk2")?"atk2":"atk",i.u.cd),i.alt=!i.alt,t.fan&&n("fan",i.x,i.z,.4)}break;case"hit":{let o=this.fig.get(t.to),a=t.k;if(!o)break;let l=o.y+.55*o.s;/kalpe|shade|mae|fangirl/.test(a)?(e.slash(o.x,l,o.z,gt()*6,.55,"#fff6e0"),n("cut",o.x,o.z,.5)):/dog|greg|bear/.test(a)?(e.slash(o.x,l*.9,o.z,gt()*6,.4,"#ffe0c0"),n("bite",o.x,o.z,.4)):(e.sparks(o.x,l,o.z,3,"#ffe2a8",2.4),e.puff(o.x,l,o.z,{L:.12,s:.14,s1:.34,c:"#ffffff",k:6,add:.8,fi:0}),n(a==="emman"?"chop":a==="bourbon"||a==="henry"?"thump":"clash",o.x,o.z,i?.u.hero?.55:.3)),i?.u.hero&&this.kick(.03);break}case"eatk":i&&(i.once(i.alt&&i.has("atk2")?"atk2":"atk",Ot[i.u.k]?.cd),i.alt=!i.alt);break;case"uhurt":i&&(i.flash=1,n(i.u.hero?"hurt":"clang",i.x,i.z,.25),gt()<.5&&e.sparks(i.x,i.y+.6,i.z,2,"#fff0d0",2));break;case"miss":i&&e.dust(i.x,i.z,3,.6,"#d8d0c4");break;case"hurt":i&&(i.flash=1,t.big&&t.type==="phys"&&this.debris(i.x,i.y+.5,i.z,2,"b_splint",.5),t.type==="magic"&&e.ink(i.x,i.y+.5*i.s,i.z,2,.6));break;case"dodge":n("poof",t.x,t.z,.6),e.burst(t.x,r(t.x,t.z)+.5,t.z,12,{v0:.2,v1:1.1,u0:.1,u1:.8,L:.8,s:.3,s1:.6,c:"#cfcad4",a:.8,k:0,k2:4,d:3,sp:1,r:.2}),i&&i.once("dodge");break;case"kill":this._kill(t,i);break;case"spawn":break;case"split":break;case"boss":this.say(t),this.kick(.3);break;case"stormwarn":e.mark(t.x,t.z,{k:4,s:t.r,c:"#cfe4ff",a:.9,L:t.t});for(let o=0;o<9;o++)this.after.push({t:o*t.t/9,f:()=>e.sparks(t.x+Q(-.5,.5),this.y(t.x,t.z)+Q(.2,1),t.z+Q(-.5,.5),2,"#d8ecff",2.4)});n("zap",t.x,t.z,.4);break;case"storm":e.bolt([t.x+Q(-3,3),18,t.z-6],[t.x,this.y(t.x,t.z)+(t.i>=0?1.6:.1),t.z],"#eaf6ff",.24),Qh(this,t.x,t.z,.9);break;case"gust":n("blow",t.x,t.z,.8);for(let o=0;o<12;o++)e.puff(t.x+Q(-2,0),this.y(t.x,t.z)+Q(.4,1.8),t.z+Q(-1,1),{vx:Q(3,6),L:.7,s:.3,s1:.7,c:"#c8d4e0",a:.3,k:0});break;case"rage":i&&(i.once("roar"),n("roar_"+i.u.k,i.x,i.z,1),this.kick(.2),e.mark(i.x,i.z,{k:4,s:3.2,c:"#ffb070",a:.7,L:.7})),this.say(t);break;case"bwarn":{let o="#ff5a3a";if(t.is)for(let a of t.is){let l=this.s.towers[a];e.mark(l.x,l.z,{k:2,s:1.4,c:o,a:.9,L:t.t})}else e.mark(t.x,t.z,{k:2,s:t.r,c:o,a:.95,L:t.t});n("warn",t.x,t.z,.8),i&&(i.face=ai(t.x-i.x,t.z-i.z),(!t.i||t.k==="hammer")&&i.once({throw:"throw",jar:"jar",snap:"snap",stomp:"stomp",hammer:"hammer",ground:"hammer",dark:"dark",grind:"grind",coal:"coal"}[t.k]||"atk",0,1)),this.say(t);break}case"smash":this._smash(t);break;case"shell":i&&i.once("shell",0,1),n("shell",i.x,i.z,.9),this.say(t);break;case"overheat":i&&i.once("heat",0,1),n("steam",i.x,i.z,1),this.say(t),e.mark(i.x,i.z,{k:3,s:2,c:"#ffc45a",a:.9,L:4.2});break;case"brood":n("flutter",i.x,i.z,.8);break;case"jar":e.boom(t.x,r(t.x,t.z),t.z,.5+t.r*.4),this.kick(.22),n("boom",t.x,t.z,.8);break;case"gulp":i&&i.once("gulp"),n("gulp",i.x,i.z,.7);{let o=this.fig.get(t.u);o&&(o.vis=0)}break;case"tossed":i&&(i.once("d1"),e.dust(i.x,i.z,5,.9));break;case"ram":n("ram",t.x,t.z,.8),e.dust(t.x,t.z,9,1.2),this.kick(.12);break;case"hop":i&&i.once("hop"),n("monkey",i.x,i.z,.5);break;case"dig":n("dig",t.x,t.z,.6);break;case"dug":e.dust(t.x,t.z,10,1.1,"#8a7458"),this.debris(t.x,r(t.x,t.z),t.z,5),n("dig",t.x,t.z,.6);break;case"dogs":i&&i.once("cast"),n("whistle",i.x,i.z,.6);break;case"ecast":i&&i.once("cast");break;case"heal":i&&(i.once("cast"),n("heal",i.x,i.z,.5));for(let o of t.ids){let a=this.fig.get(o);if(a)for(let l=0;l<3;l++)e.puff(a.x+Q(-.25,.25),a.y+Q(.2,.7),a.z+Q(-.2,.2),{L:.8,s:.08,s1:.05,c:"#ffd27a",k:23,add:.9,vy:.8,an:0})}break;case"steal":n("coins",t.x,t.z,.8);for(let o=0;o<6;o++)e.puff(t.x,r(t.x,t.z)+.5,t.z,{L:.9,s:.1,c:"#ffffff",k:18,vx:Q(-1,1),vy:Q(2,3.4),vz:Q(-1,1),g:9,sp:6,floor:1});this.say(t);break;case"robbed":this.say(t);break;case"leak":this.kick(.18),n("leak",t.x,t.z,1),e.dust(t.x,t.z,8,1),this.say(t);break;case"net":n("net",t.x,t.z,.5),e.dust(t.x,t.z,4,.7),this.drop("b_net",t.x,r(t.x,t.z)+.03,t.z,{s:t.r*1.05,L:1.1,yaw:gt()*6});break;case"netbig":n("net",t.x,t.z,.9),e.dust(t.x,t.z,10,1.1),this.drop("b_net",t.x,r(t.x,t.z)+.1,t.z,{s:t.r*1.1,L:t.t,yaw:gt()*6});break;case"held":i&&(i.held=t.t),n("net",i?.x??0,i?.z??0,.8);break;case"rooted":i&&(i.root=t.t);break;case"roots":{let o=this.s.towers[t.i];n("roots",o.x,o.z,.7),this.tw[t.i]?.pulse?.();break}case"snared":i&&(i.netted=t.t),n("net",i?.x??0,i?.z??0,.6);break;case"down":i&&(n("flap",i.x,i.z,.4),e.burst(i.x,i.y+.2,i.z,5,{L:1,s:.07,c:"#e8e0cc",k:15,g:1.4,sp:3,v0:.3,v1:1,u0:0,u1:1}));break;case"crash":n("crash",t.x,t.z,.7),e.dust(t.x,t.z,9,1.1),e.chips(t.x,r(t.x,t.z)+.2,t.z,5,"#8a8274",.08),this.debris(t.x,r(t.x,t.z)+.2,t.z,5,"b_chip",1.1),e.mark(t.x,t.z,{k:4,s:t.r*1.1,c:"#e8dcc0",a:.5,L:.45}),e.mark(t.x,t.z,{k:1,s:.6,c:"#4a3c2c",a:.5,L:5}),this.kick(.05+.02*t.r);break;case"after":n("crash",t.x,t.z,.4),e.dust(t.x,t.z,9,1.2),this.debris(t.x,r(t.x,t.z)+.1,t.z,4);break;case"spike":{let o=this.drop("b_spike",t.x,r(t.x,t.z)-.1,t.z,{L:1.3,s:Q(.8,1.05),yaw:gt()*6,pop:1});n("crash",t.x,t.z,.35),e.dust(t.x,t.z,5,.9),this.kick(.06);break}case"boom":e.dust(t.x,t.z,9,t.r),n("thump",t.x,t.z,.6),this.kick(.1);break;case"cogh":n("cogh",t.x,t.z,.45),e.sparks(t.x,r(t.x,t.z)+.6,t.z,5,"#ffcf7a",3.4);break;case"cogdrop":this.drop("b_cog",t.x,r(t.x,t.z)+.4,t.z,{v:[Q(-1,1),2.4,Q(-1,1)],w:16,L:1.1,s:.9});break;case"inkh":n("inkhit",t.x,t.z,.5),e.ink(t.x,r(t.x,t.z)+.5,t.z,7,.9),e.mark(t.x,t.z,{k:1,s:.5,c:"#10131f",a:.7,L:3});break;case"zap":{let o=this.tw[t.i],a=o.fire(),l=a;o.shoot({}),t.pts.forEach(([c,h,u],d)=>{let f=[c,r(c,h)+u,h];e.bolt(l,f,t.ov?"#fff2c0":"#cfeaff",t.ov?.1:.07),e.puff(f[0],f[1],f[2],{L:.22,s:.3,s1:.5,c:"#bfe0ff",k:24,add:1,fi:0}),e.sparks(f[0],f[1],f[2],4,"#cfeaff",3),this.G.lamp(f[0],f[1],f[2],2.4,.4,.7,1.1),l=f}),this.G.lamp(a[0],a[1],a[2],5,.7,1.1,1.7),n("zap",a[0],a[2],t.ov?.9:.6);break}case"peck":{this.tw[t.i]?.peck(t),e.burst(t.x,(i?.y??r(t.x,t.z))+.5,t.z,2,{L:.8,s:.06,c:"#1a1a22",k:15,g:1.5,sp:3,v0:.3,v1:.9,u0:.2,u1:1}),gt()<.4&&n("crow",t.x,t.z,.35);break}case"settrap":n("set",t.x,t.z,.3),e.dust(t.x,t.z,3,.5),this.tw[t.i]?.shoot({});break;case"snap":n("snap",t.x,t.z,t.big?.9:.6),e.sparks(t.x,r(t.x,t.z)+.3,t.z,6,"#fff0d0",3),e.dust(t.x,t.z,5,.7),this.drop(t.big?"b_trapbs":"b_traps",t.x,r(t.x,t.z),t.z,{L:t.t,s:t.big?1.05:.82,yaw:gt()*6}),t.big&&this.kick(.08);break;case"line":n("rope",t.x,t.z,.5),this.tw[t.i]?.shoot({});break;case"trip":n("twang",t.x,t.z,.4),e.dust(t.x,t.z,4,.7);break;case"slide":this.tw[t.i]?.gate(),n("gate",this.s.towers[t.i].x,this.s.towers[t.i].z,.7);break;case"babies":n("little",this.s.towers[t.i].x,this.s.towers[t.i].z,.6);break;case"rollhit":n(t.kind==="baby"?"bonk":t.kind==="rock"?"crash":t.kind==="ink"?"inkhit":"splash",t.x,t.z,.45),t.kind==="rock"||t.kind==="baby"?e.dust(t.x,t.z,5,.9):t.kind==="ink"?e.ink(t.x,r(t.x,t.z)+.4,t.z,6):e.splash(t.x,r(t.x,t.z)+.1,t.z,7,"#dff2f6",1.2);break;case"rollend":if(t.x===void 0)break;t.kind==="rock"?(this.debris(t.x,r(t.x,t.z)+.4,t.z,9,"b_chip",1.7),e.dust(t.x,t.z,10,1.2),n("crash",t.x,t.z,.5)):t.kind==="baby"&&e.dust(t.x,t.z,7,.9);break;case"bear":n("bear",0,0,.8);break;case"maul":e.dust(t.x,t.z,6,1),e.slash(t.x,r(t.x,t.z)+.6,t.z,gt()*6,.8,"#ffe0c0"),n("maul",t.x,t.z,.6),this.kick(.08);break;case"rise":n("rise",t.x,t.z,.5),e.mark(t.x,t.z,{k:1,s:.7,c:"#0d1019",a:.9,L:1.6});break;case"fall":i&&(n(i.u.hero?"herofall":"fall",t.x,t.z,i.u.hero?.9:.35),i.fall=i.u.hero?"dieh":void 0,t.k==="log"&&this.debris(t.x,r(t.x,t.z)+.4,t.z,9,"b_splint",1)),i?.u.hero&&this.say(t);break;case"back2":i?.u.hero&&(this.say(t),n("heroback",t.x,t.z,.6));break;case"leave":i&&(t.k==="log"?(this.debris(t.x,r(t.x,t.z)+.4,t.z,7,"b_splint",1),n("chop",t.x,t.z,.5)):e.dust(t.x,t.z,7,1));break;case"level":i&&(n("level",t.x,t.z,.7),e.burst(t.x,i.y+.3,t.z,14,{L:1,s:.07,c:"#ffd873",k:6,add:1,u0:1,u1:3,v0:.2,v1:.8,g:1.4,r:.3}),e.mark(t.x,t.z,{k:4,s:1.3,c:"#ffd873",a:.9,L:.7})),this.say(t);break;case"go":e.mark(t.x,t.z,{k:4,s:.7,c:"#ffe08a",a:.9,L:.5}),e.mark(t.x,t.z,{k:3,s:.42,c:"#ffd873",a:.9,L:.8}),n("go",t.x,t.z,.5);break;case"rally":e.mark(t.x,t.z,{k:3,s:.6,c:"#ffd873",a:1,L:1}),n("go",t.x,t.z,.5);break;case"build":case"up":{let o=this.s.towers[t.i];this.tower(o),n("build",o.x,o.z,.8),e.dust(o.x,o.z,12,1.4);break}case"skill":{let o=this.s.towers[t.i];n("skill",o.x,o.z,.8),e.burst(o.x,o.y+1,o.z,14,{L:1,s:.07,c:"#ffd873",k:6,add:1,u0:1,u1:3,v0:.4,v1:1.2,g:1.4,r:.6});break}case"sell":{let o=this.tw[t.i];o&&(o.free(),this.tw[t.i]=null);let a=this.s.towers[t.i];e.dust(a.x,a.z,18,1.6),this.debris(a.x,a.y+.8,a.z,12,"b_splint",1.2,1.2),n("sell",a.x,a.z,.8),this._spotsHide();break}case"towerout":{let o=this.tw[t.i],a=this.s.towers[t.i];n("towerout",a.x,a.z,.8),e.dust(a.x,a.z,14,1.6),this.debris(a.x,a.y+1.2,a.z,8,"b_splint",1,1.1),e.sparks(a.x,a.y+1.4,a.z,12,"#ffb050",4),this.say(t);break}case"towerup":{let o=this.s.towers[t.i];n("fixed",o.x,o.z,.6);break}case"fix":{let o=this.s.towers[t.i];n("hammer",o.x,o.z,.6),e.sparks(o.x+Q(-.5,.5),o.y+Q(.5,1.5),o.z+.6,5,"#ffd27a",3);break}case"dark":{let o=this.s.towers[t.i];n("blow",o.x,o.z,.6),e.burst(o.x,o.y+1.6,o.z,10,{L:1.2,s:.2,s1:.5,c:"#3a3430",a:.7,k:0,k2:4,u0:.3,u1:1}),this.say(t);break}case"relit":{let o=this.s.towers[t.i];n("relight",o.x,o.z,.7),e.flash(o.x,o.y+1.6,o.z,1.6,"#ffd27a",.3);break}case"men":n("horn_s",t.x,t.z,.7);for(let o=0;o<2;o++)e.dust(t.x+Q(-.5,.5),t.z+Q(-.3,.3),5,.9);break;case"rain":n("bows",t.x,t.z,.8),e.mark(t.x,t.z,{k:2,s:t.r,c:"#ffd873",a:.8,L:.7+t.n*.32});break;case"volley":{n("arrows",t.x,t.z,.5);for(let o=this.fx.n(9)+2;o>0;o--){let a=gt()*Zs,l=ip(gt())*t.r,c=t.x+Ne(a)*l,h=t.z+Dt(a)*l,u=r(c,h),d=Q(0,.22);this.after.push({t:d,f:()=>{e.ribbon([[c-1.1,u+5,h-.5],[c-.5,u+2.4,h-.25],[c,u+.1,h]],.014,"#fff2d0",.14,{add:.4}),this.drop("b_arrow",c-.06,u+.22,h-.03,{d:[.24,-1,.12],L:Q(.8,1.4)}),gt()<.5&&e.dust(c,h,1,.4)}})}break}case"cast":this._cast(t,i);break;case"long":{let o=r(t.x,t.z)+.62,a=[];for(let c=0;c<=12;c++)a.push([t.x+t.dx*t.len*c/12,D(o,r(t.x+t.dx*t.len*c/12,t.z+t.dz*t.len*c/12)+.5,Fe(1,c/3)),t.z+t.dz*t.len*c/12]);let l=[...a].reverse();e.ribbon(l,.1,"#fff4d8",.4,{taper:0}),e.ribbon(l.map(c=>[...c]),.34,"#ffb85a",.26,{a:.5,taper:0}),e.flash(a[0][0]+t.dx*.8,o,a[0][2]+t.dz*.8,1.3);for(let c=1;c<12;c++)e.dust(a[c][0],a[c][2],2,.8);this.kick(.22),n("longshot",t.x,t.z,1),this.G.lamp(t.x,o,t.z,4,1.4,1.1,.6);break}case"reel":{this.reel={id:t.id,src:t.src,t:0},n("reel",i?.x??0,i?.z??0,.9);break}case"strike":i&&(i.x=i.nx=i.ox=t.x,i.z=i.nz=i.oz=t.z,i.vis=1),e.slash(t.x,r(t.x,t.z)+.7,t.z,.4,1.3,"#dff0ff"),e.slash(t.x,r(t.x,t.z)+.7,t.z,2.2,1.3,"#dff0ff"),e.burst(t.x,r(t.x,t.z)+.5,t.z,12,{L:1.2,s:.09,c:"#15151c",k:15,g:1.6,sp:4,v0:.8,v1:2.4,u0:.5,u1:2.4}),this.kick(.16),n("strike",t.x,t.z,1);break;case"mland":i&&(i.hop=null),e.dust(t.x,t.z,14,1.4),e.mark(t.x,t.z,{k:4,s:t.r*1.2,c:"#ffd0c0",a:.9,L:.5});for(let o=0;o<4;o++)e.slash(t.x+Ne(o*1.6)*.8,r(t.x,t.z)+.4,t.z+Dt(o*1.6)*.8,o*1.6,.8,"#ffe0d8");e.burst(t.x,r(t.x,t.z)+.4,t.z,12,{L:1.6,s:.07,c:"#f4a8ac",k:17,g:1.4,sp:4,v0:.8,v1:2.4,u0:.6,u1:2}),this.kick(.16),n("land",t.x,t.z,.9);break;case"cut":{e.slash(t.x,r(t.x,t.z)+.6,t.z,t.i*1.9,1,"#eef6ff"),e.burst(t.x,r(t.x,t.z)+.4,t.z,5,{L:.5,s:.2,s1:.4,c:"#c8c4d0",a:.6,k:0,k2:4}),i&&(i.vis=.6),n("cut",t.x,t.z,.8,1+t.i*.06);break}case"back":i&&(i.nx=i.ox=t.x,i.nz=i.oz=t.z),t.ink?(e.ink(t.x,r(t.x,t.z)+.2,t.z,14,1.2),n("inkhit",t.x,t.z,.8)):(e.burst(t.x,r(t.x,t.z)+.5,t.z,12,{v0:.3,v1:1.2,L:.8,s:.3,s1:.6,c:"#c8c4d0",a:.8,k:0,k2:4,d:3}),n("poof",t.x,t.z,.7));break;case"wall":n("wall",t.x,t.z,1),this.kick(.25),e.dust(t.x,t.z,20,1.8,"#9a8868"),this.debris(t.x,r(t.x,t.z)+.2,t.z,12,"b_chip",1.5,1.2);break;case"wallhit":{let o=this.wv?.get(t.id);o&&(o.h=1);let a=this.s.walls.find(l=>l.id===t.id);a&&(e.chips(a.x+Q(-.8,.8),r(a.x,a.z)+.6,a.z+Q(-.3,.3),2),n("chop",a.x,a.z,.3));break}case"wallend":{let o=this.wv?.get(t.id);break}case"wave":this.say(t),n("horn",0,0,.9);break;case"early":this.say(t);break;case"soon":this.say(t);break;case"turn":this._turn(),this.say(t);break;case"poor":this.say(t);break;case"bash":n("clang",i?.x??0,i?.z??0,.5);break;case"sweep":e.mark(t.x,t.z,{k:4,s:1.6,c:"#ffe0b0",a:.6,L:.35}),e.dust(t.x,t.z,7,1),this.kick(.08),n("thump",t.x,t.z,.7);break;case"dust":break;case"tap":this._tap(t);break;case"tapfx":this._tapfx(t);break;case"won":for(let o of this.fig.values())o.u?.hero&&o.once("win",0,0,1);for(let o of this.tw)o?.cheer();this.say(t);break;case"lost":this.say(t);break}}_kill(t,e){let i=this.fx,n=this.y(t.x,t.z);if(this.say(t),!e)return;e.dying=0,this.fig.delete(t.id),this.corpses.push(e),this.corpses.length>26&&this.corpses.shift().free(),e.fly=t.fly;let r=Ot[t.k].boss;e.once(t.how==="fly"&&e.has("dfly")?"dfly":gt()<.5?"d1":"d2",0,1,1),(t.k==="blot"||t.k==="blotlet")&&i.ink(t.x,n+.3,t.z,14,1.2),e.hop=null;let o=t.how==="fly"?5:t.how==="wash"?4:t.how==="cut"||t.how==="shot"?2.4:1.4;e.kx=-t.dx,e.kz=-t.dz,e.kv=r?0:o,t.type==="storm"&&(e.burn=1),t.type==="magic"&&(i.ink(t.x,n+.4,t.z,5,.7),e.ink=.55),i.dust(t.x,t.z,4,.8),this.after.push({t:.42,f:()=>{i.dust(e.x,e.z,5,.9),this.sfx("thud",e.x,e.z,.3)}}),this.sfx(r?"bossdie":"die_"+(Ot[t.k].fly||/hound|croc|goat|toad|monkey|blot/.test(t.k)?"beast":/brute|shield/.test(t.k)?"big":"man"),t.x,t.z,r?1:.35);for(let a=0;a<Fe(4,1+(t.g/12|0));a++)i.puff(t.x+Q(-.1,.1),n+.5,t.z,{L:.75,s:.1,s1:.08,c:"#ffffff",k:18,vx:Q(-.7,.7),vy:Q(2.2,3.4),vz:Q(-.5,.5),g:7,sp:5,fi:0,fo:.25});if(r){this.kick(.5);for(let a=0;a<6;a++)this.after.push({t:a*.24,f:()=>{i.boom(e.x+Q(-.8,.8),n+Q(.2,1),e.z+Q(-.8,.8),.8),this.kick(.2)}});this.debris(t.x,n+1,t.z,20,"b_chip",1.6,1.6)}}_smash(t){let e=this.fx,i=this.sfx,n=this.y(t.x,t.z);if(t.k==="dark"){e.burst(t.x,n+1.4,t.z,20,{L:1.4,s:.1,c:"#e8c888",k:27,add:1,v0:1,v1:4,u0:0,u1:2}),i("flutter",t.x,t.z,1);return}this.kick(.3),e.mark(t.x,t.z,{k:4,s:t.r*1.25,c:"#ffd0a0",a:.9,L:.5}),e.mark(t.x,t.z,{k:1,s:t.r*.7,c:"#2a2018",a:.6,L:6}),e.dust(t.x,t.z,22,1.2+t.r*.25),this.debris(t.x,n+.2,t.z,12,"b_chip",1.5,1.4),t.k==="hammer"&&(e.boom(t.x,n+.4,t.z,1),e.sparks(t.x,n+.6,t.z,22,"#ffa040",7)),i(t.k==="throw"?"throwbig":t.k==="snap"?"chomp":"slam",t.x,t.z,1)}_cast(t,e){if(!e)return;let i=this.fx,n=this.sfx;if(e.once(t.s?"cast2":"cast",0,1),t.dx!==void 0)e.face=ai(t.dx,t.dz);else if(t.to){let r=this.fig.get(t.to);r&&(e.face=ai(r.x-e.x,r.z-e.z))}else t.x!==void 0&&xn(t.x-e.x,t.z-e.z)>.3&&(e.face=ai(t.x-e.x,t.z-e.z));if(i.mark(e.x,e.z,{k:3,s:.8,c:"#ffd873",a:.8,L:.5}),n("cast_"+t.k,e.x,e.z,.9),this.say(t),t.k==="canopy"&&(e.hop={t:0,T:.95,x0:t.x0,z0:t.z0,x:t.x,z:t.z}),(t.k==="vanish"||t.k==="smoke")&&(i.burst(e.x,e.y+.5,e.z,16,{v0:.3,v1:1.4,u0:.1,u1:1,L:.9,s:.3,s1:.7,c:t.k==="vanish"?"#2a2832":"#c8c4d0",a:.85,k:0,k2:4,d:3,sp:1}),t.k==="vanish"&&i.burst(e.x,e.y+.6,e.z,10,{L:1.4,s:.09,c:"#15151c",k:15,g:1.2,sp:4,v0:.5,v1:1.8,u0:.4,u1:2})),t.k==="slip"&&i.ink(e.x,e.y+.3,e.z,16,1.2),t.k==="decree"){i.mark(e.x,e.z,{k:4,s:5,c:"#ffd873",a:.9,L:.9});for(let r of this.fig.values())r.u?.pow>0&&i.burst(r.x,r.y+.3,r.z,5,{L:.9,s:.07,c:"#ffd873",k:23,add:1,u0:.6,u1:1.6,v0:.1,v1:.4})}if(t.k==="over"){let r=this.s.towers[t.i];i.burst(r.x,r.y+1,r.z,18,{L:1,s:.07,c:"#ffc45a",k:6,add:1,u0:1,u1:3,v0:.5,v1:1.6,r:.5})}if(t.k==="wall"&&this.kick(.1),t.k==="cataract"){this.kick(.3);for(let r=0;r<24;r++)i.puff(e.x+Q(-1.6,1.6),e.y+Q(2,5),e.z+Q(-.6,.6),{L:.8,s:.3,s1:.7,c:"#dff2f6",a:.8,k:Wi(gt()*4),vy:-6})}}_turn(){this.turnT=0,this.turning=1,this.turned=1}turnStep(t){if(!this.turning)return;let e=this.W;this.turnT+=t/7;let i=J(this.turnT);if(this.turnT>=1){this.turning=0,e.apply(e.look.turn);return}(this.frame&3)===0&&e.blend(e.look.base,e.look.turn,i)}_tap(t){let e=this.fx,i=this.sfx;if(t.k==="bell"){this.bellV=6,i("bell",t.x,t.z,1);for(let n=0;n<3;n++)this.after.push({t:n*.5,f:()=>{e.mark(t.x,t.z,{k:4,s:t.r*(.6+.2*n),c:"#ffe0a0",a:.8,L:1}),this.bellV+=n?4:0}});this.kick(.1)}this.o.tap?.(t,this),this.say(t)}_tapfx(t){this.o.tapfx?.(t,this)}free(){if(this.o.stop?.(this),this.heap)for(let t of this.heap.list)this.G.drop(t);this.W.lampK=1;for(let t of this.fig.values())t.free();for(let t in this.b)this.G.drop(this.b[t]);this.G.drop(this.spotB),this.fx.dispose(),this.G.free.length=0;for(let t=wo-1;t>=0;t--)this.G.free.push(t)}},Fv=(s,t,e)=>{s.fx.mark(t,e,{k:4,s:.7,c:"#dff0f0",a:.4,L:.8})},ws=class{constructor(t,e,i,n){this.B=t,this.n=e,this.m=ke[e],this.b=sp(e),this.s=n,this.mo=Ut[this.b]||{},this.row=t.G.row(),this.live=i,this.bat=t.batch(e,t.cap(e),{lod:i?t.low?1:0:t.lod}),this.ph=gt(),this.t=gt()*9,this.cur="idle",this.mix=1,this.yaw=0,this.x=this.z=this.y=0,this.one=null,this.vis=1,i&&(this.R=new Er(this.m),this.out=new Float32Array(this.R.n*12),this.from=new Float32Array(this.R.n*12),this.loose=["cape","hair","tail","skb","beard"].map(r=>[0,1,2].map(o=>r+o).filter(o=>this.R.has(o))).filter(r=>r.length),this.R.has("fea")&&this.loose.push(["fea"]))}has(t){return!!this.mo[t]?.f}free(){this.dead||(this.dead=1,this.B.G.freeRow(this.row),this.hr!==void 0&&this.B.G.freeRow(this.hr),this.rr!==void 0&&this.B.G.freeRow(this.rr))}_switch(){this.mix=0,this.live?this.from.set(this.out):(this.pv=this.playing,this.pt=this.pT)}once(t,e=0,i=0,n=0){let r=this.mo[t];!r?.f||this.one?.force&&!i&&this.one.t<1||(this._switch(),this.one={k:t,t:0,d:e?Fe(r.d,e*.96):r.d,force:i,keep:n,loop:r.loop})}hold(t,e){(this.one?.k!==t||!this.one.fix)&&(this._switch(),this.one={k:t,t:e,fix:1,d:1}),this.one.t=e,this.go("idle",0,1,0,1),this.one.live=2}go(t,e,i,n,r){if(this.has(t)||(t=this.has("walk")&&t!=="idle"?"walk":"idle"),this.one&&!this.one.fix){this.one.t+=e/this.one.d;let a=this.one.keep?1e9:1;this.one.loop?!this.one.keep&&this.one.t>1&&(this.one=null):this.one.t>=a&&(this._switch(),this.one=null)}else this.one?.fix&&!r&&--this.one.live<0&&(this._switch(),this.one=null);!this.one&&t!==this.cur?(this._switch(),this.cur=t):t!==this.cur&&(this.cur=t);let o=this.mo[this.cur];this.t+=e*i,this.cur==="walk"&&o?.S>0?this.ph+=n/(o.S*this.s):this.ph+=e*i/(o?.d||1),this.mix=Fe(1,this.mix+e*(this.one?11:7)),this.dt=e}draw(t,e,i,n){let r=this.B.G,o=this.one?this.one.k:this.cur,a=this.mo[o],l=this.one?this.one.loop?this.one.t%1:Fe(1,this.one.t):this.ph%1;if(!a?.f)this.n==="b_log"&&this.B.mat(this.row,0,0,1,0,1,0,1);else if(this.live){let c=this.R;c.reset(),a.f(c,l,l*a.d);let h=Ne(this.yaw),u=Dt(this.yaw),d=t>0?(this.x-this.px)/t:0,f=t>0?(this.z-this.pz)/t:0,p=ge((d*u+f*h)*.55,-1.2,2),x=ge((d*h-f*u)*.55,-1.2,1.2);for(let w of this.loose)c.sway(w,Fe(.05,t||.016),x,p,{gain:w[0][0]==="b"?.15:w[0][0]==="s"?.3:.6,wind:.05+.04*Dt(this.B.t*1.7+this.x)});c.solve(this.out);let m=r.bones,g=this.row*Ji*4,y=this.out.length;if(this.mix<1){let w=this.mix*this.mix*(3-2*this.mix);for(let S=0;S<y;S++)m[g+S]=this.out[S]=this.from[S]+(this.out[S]-this.from[S])*w}else m.set(this.out,g)}else{let c=this.B.strip(this.n,o);c&&(Yl(r,this.row,c,l,this.mix<1?this.pv:null,this.pt,this.mix<1?1-this.mix*this.mix*(3-2*this.mix):0),this.playing=c,this.pT=l)}this.B.put(this.bat,this.x,this.y,this.z,this.s,this.yaw,0,this.row,e,i)}world(t){let e=Ne(this.yaw),i=Dt(this.yaw),n=t[0]*this.s,r=t[1]*this.s,o=t[2]*this.s;return[this.x+n*e+o*i,this.y+r,this.z-n*i+o*e]}mark(t){let e=this.m.marks[t];if(!e)return this.world([0,.8,0]);let i=this.B.G.bones,n=this.row*Ji*4+e.b*12,r=e.p;return this.world([i[n]*r[0]+i[n+1]*r[1]+i[n+2]*r[2]+i[n+3],i[n+4]*r[0]+i[n+5]*r[1]+i[n+6]*r[2]+i[n+7],i[n+8]*r[0]+i[n+9]*r[1]+i[n+10]*r[2]+i[n+11]])}bone(t,e=0){let i=this.m.bones.findIndex(h=>h.name===t);if(i<0)return this.world([0,.6,.3]);let n=this.m.bones[i].r,r=this.B.G.bones,o=this.row*Ji*4+i*12,a=n[0],l=n[1],c=n[2]+e;return this.world([r[o]*a+r[o+1]*l+r[o+2]*c+r[o+3],r[o+4]*a+r[o+5]*l+r[o+6]*c+r[o+7],r[o+8]*a+r[o+9]*l+r[o+10]*c+r[o+11]])}hand(){let t=this.b;return t==="sniper"?this.bone("propR",.72):t==="harry"?this.mark("tip"):t==="calli"?this.mark("brush"):t==="william"||t==="trapper"?this.bone("propL"):this.bone("propR")}},Do=class{constructor(t,e,i){this.B=t,this.T=e,this.n=i,this.m=ke[i],this.bat=t.batch(i,11,{lod:t.low?1:0}),this.row=t.G.row(),this.R=new Er(this.m),this.s=.92,this.aim=0,this.ft=9,this.w=0,this.t=gt()*9,this.gt=9,this.crew=[],this.pk=[],this.lamps=Object.entries(this.m.marks).filter(([r])=>/^lamp\d*$/.test(r)&&!(r==="lamp"&&this.m.marks.lamp0)),this.fires=Object.entries(this.m.marks).filter(([r])=>/^(fire_|torch)/.test(r)),this.hgt=this.m.sz[1]*this.s,this.scr=t.G.row(),t.mat(this.scr,0,0,1,0,1,0,1);let n={net:["netboya","netboyb"],trap:["trapboy","trapboy"],cog:["tinker"],ink:["scribe"]}[e.k];if(n&&ke[n[0]]&&!t.low)for(let r=0;r<2;r++){let o=this.m.marks["crew"+r];if(!o||!n[r])continue;let a=new ws(t,n[r],!1,nd.crew);a.at=o.p,a.x=e.x+o.p[0]*this.s,a.z=e.z+o.p[2]*this.s,a.y=e.y+o.p[1]*this.s,a.px=a.x,a.pz=a.z,a.yaw0=a.yaw=r?-.5:.5,a.idle=gt()<.5?"work":"idle",a.wt=Q(2,6),this.crew.push(a)}e.crows&&ke.crow&&(this.birds=[])}free(){this.B.G.freeRow(this.row),this.B.G.freeRow(this.scr);for(let t of this.crew)t.free();for(let t of this.birds||[])this.B.G.freeRow(t.row)}world(t){return[this.T.x+t[0]*this.s,this.T.y+t[1]*this.s,this.T.z+t[2]*this.s]}fire(){return this.m.marks.fire?(this.pose(0),this.world(this.R.mark("fire"))):this.world([0,1.2,.4])}shoot(t){this.ft=0,t.x!==void 0&&(this.aim=ai(t.x-this.T.x,t.z-this.T.z)),this.crew.forEach((e,i)=>{e.once("haul",.9),t.x!==void 0&&(e.yaw0=this.aim)})}gate(){this.gt=0}pulse(){this.gt=0}cheer(){for(let t of this.crew)t.once("cheer",0,0,1)}peck(t){let e=this.birds?.[t.c];e&&(e.go=0,e.id=t.id,e.tx=t.x,e.tz=t.z)}pose(t){let e=this.R,i=this.T,n=i.k,r=this.ft,o=this.t;e.reset();let a=(i.out>0?0:1)*(i.buff>0?3:1)*(i.dusty>0?.4:1);if(this.w+=t*(1.2+7*ni(-r*1.6))*a,e.t("wheel",0,0,this.w).t("wheel2",0,0,-this.w*1.45),(n==="net"||this.n==="cogb")&&(e.reset().t("wheel",this.w,0,0),this.n==="cogb"&&e.reset().t("wheel",0,0,this.w).t("wheel2",this.w,0,0),this.n==="net2"&&e.reset().t("wheel",0,0,this.w)),this.n==="cog2"&&e.t("a",0,0,this.w*1.3),this.yaw=Ir(this.yaw??0,this.aim,1-ni(-t*9)),e.t("turn",0,this.yaw,0),this.n==="cogb"&&e.t("flag",0,Dt(o*.5)*.6+this.yaw*.3,0),n==="net")if(i.f==="b"){let l=r<.35?1:r<.42?1-(r-.35)/.07:J((r-.7)/1);e.mv("arm",0,0,-.42*l+.16)}else{let l=r<.3?.9+.3*J(r/.3):r<.4?D(1.2,-.75,(r-.3)/.1):D(-.75,.9,J((r-.5)/1.1));e.t("arm",-l,0,0)}else if(n==="moss"){let l=r<.4?.35+.35*J(r/.4):r<.5?D(.7,-.95,(r-.4)/.1):D(-.95,.35,J((r-.6)/1.6));i.f==="b"?e.t("b",Dt(o*1.1)*.03-.22*fe(r,0,.3,.45,.8),0,Dt(o*.8)*.02).t("c",0,o*.5,0).mv("c",0,Dt(o*1.6)*.04,0).sc("c",1+.35*fe(this.gt,0,.1,.3,1)):e.t("arm",-l+Dt(o*1.3)*.03,Dt(o*.9)*.05,0)}else if(n==="cog")i.f==="a"?e.t("c",0,o*1.6+6*ni(-r*2),0).sc("c",1+.12*ni(-r*7)):e.mv("arm",0,0,r<.2?-.12*(r/.2):r<.26?D(-.12,.42,(r-.2)/.06):D(.42,0,J((r-.3)/.7)));else if(n==="ink"){let l=1+.14*fe(r,.05,.28,.32,.7);e.mv("c",0,Dt(o*1.4)*.035,0).sc("c",l).t("c",i.f==="a"?Dt(o*1.1)*.06:0,i.f==="a"?Dt(o*.5)*.3:o*.12,Dt(o*1.2)*.03).t("a",0,o*.6,0).t("b",0,-o*.9,0)}else if(n==="bar"){let l=fe(this.gt,0,.2,1,1.4);e.t("door",0,-1.7*l,0).t("c",0,0,Dt(o*1.2)*.03)}else if(n==="trap")for(let l of["a","b","c"])e.t(l,Dt(o*1.3+l.charCodeAt(0))*.025+.3*fe(r,0,.12,.16,.9),0,0);i.f==="a"&&n==="net"&&e.t("door",-1.25*fe(this.gt,0,.15,.9,1.4),0,0).t("a",0,Dt(o*.5)*.35,0),e.solve(this.B.G.bones,this.row*Ji*4)}update(t){let e=this.B,i=this.T,n=e.fx;this.t+=t,this.ft+=t,this.gt+=t;let r=this.born;this.born+=t,this.pose(t);let o=0;if(this.born<1.15){let c=this.born/1.15;o=-wi(.02,c*(this.m.sz[1]+.2));let h=Fe(1,this.born*6)*(this.born>.95?1-(this.born-.95)/.2:1);e.put(e.batch("b_scaf",11,{lod:1}),i.x,i.y-.05,i.z,wi(.01,.95*h),0,0,this.scr,[0,0,0,0]),Wi(this.born*7)!==Wi(r*7)&&(e.sfx("hammer",i.x,i.z,.45),n.dust(i.x+Q(-.8,.8),i.z+Q(-.8,.8),3,.8),n.chips(i.x+Q(-.6,.6),i.y+c*this.hgt,i.z+.7,2,"#b08a58",.06,20)),this.born>=1.15-t*1.5&&!this.dn&&(this.dn=1,n.dust(i.x,i.z,14,1.4),n.mark(i.x,i.z,{k:4,s:2,c:"#ffe0a0",a:.8,L:.6}),n.burst(i.x,i.y+1,i.z,10,{L:.9,s:.07,c:"#ffd873",k:6,add:1,u0:1,u1:2.6,v0:.4,v1:1.4,r:.6}),e.sfx("built",i.x,i.z,.8))}let a=i.out>0,l=this.born>1.15&&this.born<1.5?1+Dt((this.born-1.15)/.35*is)*.05:1;if(e.put(this.bat,i.x,i.y,i.z,this.s*l,0,0,this.row,[0,o,0,0],a?[.62,.58,.56,.1]:i.dark>0?[.72,.72,.78,.06]:null),a&&gt()<t*9&&n.puff(i.x+Q(-.4,.4),i.y+Q(.6,1.6),i.z+Q(-.2,.4),{vy:.7,L:1.6,s:.2,s1:.7,c:"#3a3430",a:.7,k:Wi(gt()*4),sp:.5,wind:1}),a&&gt()<t*4&&n.sparks(i.x+Q(-.4,.4),i.y+Q(.8,1.6),i.z+.4,3,"#ffb050",2),i.buff>0&&gt()<t*10&&n.puff(i.x+Q(-.8,.8),i.y+Q(.2,1.8),i.z+Q(-.8,.8),{vy:.9,L:.7,s:.06,c:"#ffc45a",k:6,add:1}),this.born>1&&!(i.dark>0)&&!a)for(let[c,h]of this.lamps){let u=this.world(h.b?this.R.mark(c):h.p),d=c==="lamp"?1.5:1;e.G.lamp(u[0],u[1],u[2],1.7*d,.5*d,.27*d,.09*d)}if(this.born>1)for(let[,c]of this.fires){let h=this.world(c.p);gt()<t*10&&n.puff(h[0]+Q(-.03,.03),h[1],h[2],{vy:Q(.3,.7),L:.45,s:.09,s1:.02,c:"#ffb04a",c1:"#d8400c",k:7+Wi(gt()*2),add:.9,an:Q(-.2,.2),fi:.1}),e.G.lamp(h[0],h[1],h[2],1.8,.6,.28,.07)}if(this.m.marks.smoke&&gt()<t*1.6&&this.born>1){let c=this.world(this.m.marks.smoke.p);n.puff(c[0],c[1],c[2],{vy:.5,L:3,s:.1,s1:.5,c:"#cfc8c0",a:.4,k:Wi(gt()*4),sp:.3,wind:1.4,fi:.1})}if(i.f==="a"&&i.k==="cog"&&!a&&gt()<t*5){let c=this.world([Q(-.2,.2),2.9,Q(-.2,.2)]);n.puff(c[0],c[1],c[2],{L:.14,s:.22,s1:.3,c:"#bfe0ff",k:24,add:1,fi:0})}if(i.k==="moss"&&i.f!=="b"&&this.ft>.9&&!a&&this.born>1.1){let c=this.world(this.R.mark("hold")),h=Fe(1,(this.ft-.9)*2);e.put(e.batch("b_stone",40,{lod:1}),c[0],c[1],c[2],.95*h,0,0,this.scr,[0,0,0,0])}if(this.born>.9)for(let c of this.crew)c.wt-=t,c.wt<0&&(c.wt=Q(2,7),c.idle=gt()<.55?"work":"idle",c.yaw0+=Q(-.8,.8)),c.yaw=Ir(c.yaw,c.yaw0,1-ni(-t*6)),c.go(a?"work":c.idle,t,1,0),c.draw(t,[0,0,0,0]);if(this.birds&&i.crows){for(;this.birds.length<i.crows.length;)this.birds.push({row:e.G.row(),go:9,ph:gt()*6,id:0});let c=e.strip("crow","walk"),h=e.strip("crow","idle"),u=e.batch("crow",24);this.birds.forEach((d,f)=>{let p=this.world(this.m.marks["perch"+f%5].p),x=i.crows[f];d.go+=t;let m=x?.e&&e.fig.get(x.e),g=m&&d.go<2.4,y=this.t*1.6+f*2.1,w,S,E;if(g){let L=d.go%1.3/1.3,R=Dt(L*is*2)*.5+.5;w=m.x+Ne(y*2)*(.3+R),E=m.z+Dt(y*2)*(.3+R),S=m.y+.6+R*1.1}else[w,S,E]=p;d.x??=p[0],d.y??=p[1],d.z??=p[2];let M=xn(w-d.x,S-d.y,E-d.z),v=Fe(M,t*7.5);M>.02&&(d.yaw=Ir(d.yaw||0,ai(w-d.x,E-d.z),1-ni(-t*10)),d.x+=(w-d.x)/M*v,d.y+=(S-d.y)/M*v,d.z+=(E-d.z)/M*v);let T=g||M>.1;Yl(e.G,d.row,T?c:h,T?this.t*1.4+f*.3:this.t*.3+f*.27),e.put(u,d.x,d.y,d.z,.95,d.yaw||0,0,d.row,[0,0,0,0])})}}};var rp="parcastle.v1",sd=()=>({maps:{},ups:{},seen:{},heroes:["sniper","ken"],set:{music:.7,sfx:.8,q:"auto",shake:!0},lesson:0,kills:0,battles:0}),mt=sd();try{let s=JSON.parse(localStorage.getItem(rp));if(s&&typeof s=="object"){let t=sd();mt={...t,...s,set:{...t.set,...s.set}}}}catch{}var Si=()=>{try{localStorage.setItem(rp,JSON.stringify(mt))}catch{}},op=()=>{let s=mt.set;for(let t in mt)delete mt[t];Object.assign(mt,sd(),{set:s}),Si()},ac=()=>fi.filter(s=>(mt.maps[s]?.normal||0)>0).length,zr=s=>{let t=fi.indexOf(s);return t<=0||(mt.maps[fi[t-1]]?.normal||0)>0},Ks=s=>ac()>=Ys[s],rd=s=>{let t=mt.maps[s]||{};return(t.normal||0)+(t.hard?1:0)+((t.endless||0)>=20?1:0)},lc=()=>fi.reduce((s,t)=>s+rd(t),0),od=()=>Object.entries(mt.ups).reduce((s,[t,e])=>s+Pr.slice(0,e).reduce((i,n)=>i+n,0)*(Po[t]?1:0),0);var Ov="wss://cvdyhnrdmsvydfilberz.supabase.co/realtime/v1/websocket",Bv="sb_publishable_S2GsBaezeATRw3AAZCmkvA_UPNByZZN",ap=1,lp=8,Hv=7,cp="BCDFGHJKLMNPQRSTVWXZ",{min:cc,max:ad}=Math,hp={get:s=>{try{return sessionStorage.getItem(s)}catch{return null}},set:(s,t)=>{try{sessionStorage.setItem(s,t)}catch{}}},ld=class{constructor(t,e){this.topic="realtime:"+t,this.on=e,this.ref=1,this.up=!1,this.tries=0,this.dead=!1}open(){return new Promise((t,e)=>{this.ok=t,this.no=e,this.dial(),this.t0=setTimeout(()=>{this.up||(e(new Error("No answer from the room server. Check your connection.")),this.close())},12e3)})}dial(){if(this.dead)return;let t;try{t=this.w=new WebSocket(`${Ov}?apikey=${Bv}&vsn=1.0.0`)}catch{return this.again()}t.onopen=()=>{this.jr=String(this.ref++),this.raw({topic:this.topic,event:"phx_join",payload:{config:{broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1}},ref:this.jr,join_ref:this.jr}),clearInterval(this.hb),this.hb=setInterval(()=>this.raw({topic:"phoenix",event:"heartbeat",payload:{},ref:String(this.ref++)}),22e3)},t.onmessage=e=>{let i;try{i=JSON.parse(e.data)}catch{return}i.topic===this.topic&&(i.event==="phx_reply"&&i.ref===this.jr?i.payload?.status==="ok"?(this.up=!0,this.tries=0,clearTimeout(this.t0),this.ok?.(),this.ok=null,this.back?.()):(this.no?.(new Error("The room server said no. Try again in a moment.")),this.no=null):i.event==="broadcast"&&i.payload?.event==="m"?this.on(i.payload.payload):(i.event==="phx_close"||i.event==="phx_error")&&t.close())},t.onclose=()=>{this.w===t&&(this.up=!1,clearInterval(this.hb),this.again())},t.onerror=()=>{}}again(){this.dead||setTimeout(()=>this.dial(),cc(8e3,400*2**this.tries++))}raw(t){this.w?.readyState===1&&this.w.send(JSON.stringify(t))}send(t){this.up&&this.raw({topic:this.topic,event:"broadcast",payload:{type:"broadcast",event:"m",payload:t},ref:String(this.ref++),join_ref:this.jr})}close(){this.dead=!0,clearInterval(this.hb),clearTimeout(this.t0);try{this.w?.close()}catch{}}},Gv=new Set(["build","up","sell","skill","turn","boss","won","lost","wave"]),Dr=class s{constructor(t){this.app=t;let e="pc.id"+(globalThis.location&&new URLSearchParams(location.search).get("p")||""),i=hp.get(e);i||hp.set(e,i=Math.random().toString(36).slice(2,9)),this.id=i,this.stage="lobby",this.lead=!1,this.epoch=0,this.reset(),this.map=mt.last||"larchfall",this.mode="normal"}reset(){this.hist=[],this.have=0,this.cur=0,this.q=[],this.out=[],this.acc=0,this.k=0,this.seen=0,this.gone=!1,this.rdy=!1,this.fr=!1,this.go=!1,this.hs={},this.stall=0,this.wentAt=0,this.sent=0}now(){return performance.now()/1e3}tell(t){this.w?.send({...t,f:this.id,e:this.epoch})}async wire(t){this.code=t,this.w=new s.Wire("parcastle-"+t.toLowerCase(),e=>this.get(e)),this.w.back=()=>{this.stage==="battle"&&!this.lead&&this.tell({k:"need",n:this.have})},await this.w.open()}async host(){this.lead=!0,this.me=0,await this.wire(Array.from({length:4},()=>cp[Math.random()*cp.length|0]).join("")),this.app.go("room",this)}async join(t){this.lead=!1,this.me=1,await this.wire(t),await new Promise((e,i)=>{this.ok=e;let n=()=>this.tell({k:"hi",v:ap});n();let r=0;this.jt=setInterval(()=>{++r>5?(clearInterval(this.jt),this.leave(!0),i(new Error("Nobody is in that room. Check the four letters."))):n()},1300),this.no=o=>{clearInterval(this.jt),this.leave(!0),i(new Error(o))}})}set(t,e){this.map=t,this.mode=e}begin(){this.stage="pick",this.picks={},this.app.go("heroes",{map:this.map,mode:this.mode,net:1})}pick(t){if(this.picks[1-this.me]===t)return this.note("Your friend already has "+Ve[t].name,"Choose someone else.");this.picks[this.me]=t,this.tell({k:"pick",h:t}),this.app.onPick?.(this.picks),this.start()}start(){if(!this.lead||!this.picks[0]||!this.picks[1])return;let t={...mt.ups};for(let e in this.fups||{})t[e]=ad(t[e]||0,this.fups[e]);this.args={map:this.map,mode:this.mode,heroes:[this.picks[0],this.picks[1]],seed:Math.random()*1e9|0,ups:t},this.tell({k:"go",a:this.args,you:1-this.me}),this.launch()}launch(){this.reset(),this.stage="battle",this.seen=this.now(),this.run()}run(){let t=this.args;this.app.battle(t.map,t.mode,t.heroes,{seed:t.seed,ups:t.ups,net:1,me:this.gone?-1:this.me})}note(t,e="",i){let n=this.app.hud;n?n.banner(t,e,1):this.app.say?.(t+(e?". "+e:"")),this.app.snd("horn_s")}get(t){if(!t||t.f===this.id)return;let e=this.now();if(this.fid&&t.f!==this.fid)if(t.k==="hi"&&this.lead)if(this.gone&&this.stage==="battle")this.fid=t.f;else return this.tell({k:"full",to:t.f});else return;if(!(t.to&&t.to!==this.id))switch(t.e>this.epoch&&this.stage==="battle"&&this.yield_(t.e),this.seen=e,this.gone&&t.k!=="bye"&&this.stage==="battle"&&t.k!=="hi"&&this.back(),t.k){case"hi":if(!this.lead)return;if(t.v!==ap)return this.tell({k:"old",to:t.f});if(this.fid=t.f,this.stage==="battle"&&this.args){this.tell({k:"go",a:this.args,you:1-this.me});return}this.tell({k:"room",map:this.map,mode:this.mode,ups:mt.ups}),this.stage==="lobby"?this.begin():this.picks?.[this.me]&&this.tell({k:"pick",h:this.picks[this.me]});break;case"room":clearInterval(this.jt),this.fid=t.f,this.ok?.(),this.ok=null,this.map=t.map,this.mode=t.mode,this.stage==="lobby"&&(this.tell({k:"ups",u:mt.ups}),this.begin());break;case"ups":this.fups=t.u;break;case"full":this.no?.("That room already has two players.");break;case"old":this.no?.("One of you has an older version. Refresh the page on both sides.");break;case"pick":if(!this.picks)return;if(this.lead&&this.picks[this.me]===t.h){this.tell({k:"taken",h:t.h});return}this.picks[1-this.me]=t.h,this.app.onPick?.(this.picks),this.start();break;case"taken":this.picks&&(delete this.picks[this.me],this.app.onPick?.(this.picks),this.note("Your friend already has "+Ve[t.h].name,"Choose someone else."));break;case"go":if(this.lead||(clearInterval(this.jt),this.ok?.(),this.ok=null,this.fid=t.f,this.epoch=ad(this.epoch,t.e||0),this.me=t.you??1,this.stage==="battle"&&this.args?.seed===t.a.seed))return;this.args=t.a,this.launch();break;case"rdy":this.lead&&(this.fr=!0,this.cur>0&&this.replay(t.n||0));break;case"c":if(this.lead)for(let i of t.c)this.q.push([1-this.me,i]);break;case"t":if(this.lead)return;this.take(t.n,t.c),this.go=!0;break;case"r":if(this.lead)return;if(t.all&&this.differs(t)){this.hist=[],this.have=0,this.load(t),this.cur=0,this.go=!0,this.run();return}this.load(t),this.go=!0;break;case"need":this.lead&&this.replay(t.n,t.all);break;case"a":this.lead&&(this.fn=t.n,t.h!==void 0&&this.hs[t.n]!==void 0&&this.hs[t.n]!==t.h&&(this.fixes=(this.fixes||0)+1)<4&&(console.warn("out of step at",t.n),this.replay(0,2)));break;case"say":this.app.hud?.friendSays?.(t.i);break;case"bye":this.stage==="battle"?this.lost("Your friend left"):(this.note("Your friend left the room"),this.leave(!0),this.app.go("coop"));break}}take(t,e){if(!(t<this.have)){if(t>this.have){(this.early??={})[t]=e,this.now()-this.sent>.6&&(this.sent=this.now(),this.tell({k:"need",n:this.have}));return}for(this.hist[t]=e,this.have++;this.early?.[this.have];)this.hist[this.have]=this.early[this.have],delete this.early[this.have],this.have++}}replay(t,e=0){let i=[];for(let n=t;n<this.cur;n++)this.hist[n]?.length&&i.push([n,this.hist[n]]);this.tell({k:"r",n:t,to_:this.cur,l:i,all:e})}load(t){for(let e=this.have;e<t.to_;e++)this.hist[e]=[];for(let[e,i]of t.l)e>=this.have&&(this.hist[e]=i);for(this.have=ad(this.have,t.to_);this.early?.[this.have];)this.hist[this.have]=this.early[this.have],delete this.early[this.have],this.have++}differs(t){if(t.all>1||t.to_<this.cur)return!0;let e=Object.fromEntries(t.l);for(let i=0;i<this.cur;i++)if(JSON.stringify(this.hist[i]||[])!==JSON.stringify(e[i]||[]))return!0;return!1}lost(t){if(this.gone||this.app.sim?.over)return;this.gone=!0,this.lead||(this.lead=!0,this.epoch++,this.me=this.me??1,this.cur=cc(this.cur,this.have));let e=this.app.hud;e&&(e.me=-1),this.note(t,`Both heroes are yours. Room ${this.code} stays open.`),this.app.hud?.netUi?.(this)}back(){this.gone=!1,this.fr=!0;let t=this.app.hud;t&&(t.me=this.me),this.note("Your friend is back","One hero each again."),this.app.hud?.netUi?.(this)}yield_(t){if(this.epoch=t,!this.lead)return;this.lead=!1,this.gone=!1,this.q=[],this.hist.length=this.cur,this.have=this.cur,this.early=null;let e=this.app.hud;e&&(e.me=this.me),this.app.hud?.netUi?.(this),this.tell({k:"need",n:0,all:1})}send(t){return this.lead?this.q.push([this.me,t]):this.out.push(t),!0}say(t){this.tell({k:"say",i:t})}apply(t){let e=this.app.sim;for(let[i,n]of t)(n.c==="hero"||n.c==="cast")&&n.h!==i&&!n.x2||e.cmd(n)}pump(t){let e=this.app,i=e.sim,n=this.now();if(this.rdy||(this.rdy=!0,this.t0=n,this.last=0),this.lead||(this.out.length&&n-this.sent>.16&&(this.tell({k:"c",c:this.out}),this.out=[],this.sent=n),!this.go&&n-this.last>1.2&&(this.last=n,this.tell({k:"rdy",n:this.have}))),n-this.seen>Hv&&!this.gone&&(this.go||this.cur>0)&&this.lost("Your friend dropped out"),this.lead&&!this.go)if(this.fr||this.gone||n-this.t0>25)this.go=!0,e.hud?.netUi?.(this);else{e.hud?.wait_?.("Waiting for your friend"),e.acc=0;return}let r=this.have-this.cur,o=1;if(!this.lead){if(r>6){let l=performance.now()+24;for(;this.cur<this.have-1&&performance.now()<l&&!i.over;)this.turn(i,1);e.acc=0,e.hud?.wait_?.("Catching up");return}o=r>3?1.3:r>1?1.06:1}e.acc+=cc(t,.1)*o;let a=0;for(;e.acc>=Ci&&a++<9;){if(this.k===0&&!this.open(i)){e.acc=cc(e.acc,Ci),this.stall+=t,this.stall>.9&&e.hud?.wait_?.("Waiting for your friend");return}this.stall=0,i.step(),e.acc-=Ci,++this.k>=lp&&(this.k=0,this.cur++)}e.acc>Ci&&(e.acc=Ci),this.stall===0&&e.hud?.wait_?.("")}open(t){let e=this.cur;if(this.lead){let i=this.q.map(([n,r])=>[n,this.gone&&(r.c==="hero"||r.c==="cast")?{...r,x2:1}:r]);this.q=[],this.hist[e]=i,this.have=e+1,e%8===0&&(this.hs[e]=t.hash()),(!this.gone||e%16===0)&&this.tell({k:"t",n:e,c:i})}else{if(e>=this.have)return this.now()-this.sent>1.4&&(this.sent=this.now(),this.tell({k:"need",n:this.have})),!1;e%8===0&&this.tell({k:"a",n:e,h:t.hash()})}return this.apply(this.hist[e]),!0}turn(t,e){for(this.k===0&&this.apply(this.hist[this.cur]);this.k<lp;)t.step(),this.k++;this.k=0,this.cur++,e&&(t.ev=t.ev.filter(i=>Gv.has(i.ev)))}done(){this.stage="over",setTimeout(()=>this.shut(),4e3)}shut(){this.w?.close(),this.w=null,this.app.net===this&&(this.app.net=null)}leave(t){clearInterval(this.jt),this.stage!=="over"&&this.tell({k:"bye"});let e=this.w;this.w=null,setTimeout(()=>e?.close(),300),this.app.net===this&&(this.app.net=null),t||this.app.go("coop")}};Dr.Wire=ld;var cd=["Over here","Well done","Hold on","Save the gold"];var{min:No,max:Js,abs:hd,hypot:hc,round:zn,sin:dd,cos:Vv,PI:Wv,floor:N2,ceil:Uo}=Math,vn=(s,t,e)=>Js(t,No(e,s)),qv={long:"b_bolt",rico:"b_arrow",net:"b_net",slide:"b_rock",btrap:"b_trapbo",bear:"i_bear",wall:"b_wall",spike:"b_spike",reel:"b_hook",flood:"*wave",vanish:"*eye",crows:"i_crow",dog:"i_greg",over:"b_cog",canopy:"b_parasol",parasol:"b_fan",smoke:"b_log",caltrop:"b_caltrop",tide:"*drop",slip:"b_ink",cataract:"*wave",decree:"*crown",men:"i_villager",rain:"*rain"},Xv={more:"b_rock",heavy:"b_stone",barb:"b_hold",wide:"b_net",old:"i_bear",far:"*boot",whip:"b_roots",wire:"b_line",bash:"*shield",lock:"i_shield",twin:"b_fan",petal:"*magic",third:"i_little",head:"*skull2",deep:"b_roots",thorn:"b_spike",over:"*magic",reach:"*skull2",pack:"i_dog",jaw:"b_traps",curse:"*drop",murder:"i_crow",blind:"*eye"},Fo=(s,t,e=qv)=>{let i=e[s]||"*star";return i[0]==="*"?ue(i.slice(1),t*.72):Ri(i,t*.92)},Li=(s,t,e)=>C("span.st",ue(s,4.6),t,e!==void 0&&e!==t?C("span",{style:"color:#3f7a1e"},"\u203A "+e):null),dc=s=>s?`${zn(s[0])}-${zn(s[1])}`:"",uc=class{constructor(t,e,i,n){this.app=t,this.B=e,this.s=i,this.o=n,this.t=0,this.root=C("div.hud"),t.ui.append(this.root),this.sel=-1,this.hero=-1,this.aim=null,this.pops=[],this.seenNow=new Set,this.queue=[],this.build(),this.input(),this.fit(1),this.me=n.me??-1}netUi(t){if(t&&(this.hs.forEach((e,i)=>e.box.classList.toggle("theirs",!this.hx(i))),!this.sayB)){let e=C("div.says");this.sayB=_i(ue("two",6.4),()=>{if(e.childElementCount)return void Se(e);e.append(...cd.map((i,n)=>ne(i,()=>{t.say(n),Se(e),this.app.snd("ui_pick")})))},{s:11.6,cls:".i",title:"Tell your friend"}),this.root.querySelector(".tr").prepend(this.sayB),this.root.append(e)}}friendSays(t){this.banner(cd[t]||"","Your friend",0),this.app.snd("horn_s")}wait_(t){this._w!==t&&(this._w=t,this.wE?.remove(),this.wE=null,t&&(this.wE=C("div.waitn",C("span",t)),this.root.append(this.wE)))}hx(t){return this.me<0||this.me===t}build(){let{s:t,app:e}=this,i=this.root;this.eL=C("span",ue("heart",5.4),C("b.num","")),this.eG=C("span",ue("coin",5.4),C("b.num","")),this.eW=C("span",ue("strong",5.4),C("b.num","")),this.hurtE=C("div.hurt"),i.append(this.hurtE,C("div.top",C("div.card.stat",this.eL,this.eG,this.eW))),this.bSpeed=_i(ue("play",6.4),()=>e.speed(),{s:11.6,cls:".i",title:"Speed (F)"}),i.append(C("div.tr",!this.o.net&&this.bSpeed,_i(ue("pause",6.4),()=>e.pause(),{s:11.6,cls:".i",title:"Pause (Esc)"}))),this.hs=t.H.map((r,o)=>{let a=Ve[r.k],l=C("span.lvl","1"),c=C("i"),h=C("span.cool",C("i")),u=_i([Ri("h_"+r.k,16),h,l,C("span.hp",c),C("span.key",o+1)],()=>this.pickHero(o),{title:a.name}),d=[a.s1,a.s2].map((p,x)=>{let m=C("span.cool",C("i"));return{b:_i([Fo(p.id,11),m,C("span.key","QWER"[o*2+x])],()=>this.cast(o,x),{cls:".i.sk",title:p.name+": "+p.text}),c:m,q:p}}),f=C("div.hero",u,d.map(p=>p.b));return this.hx(o)||(f.style.opacity=.7),{box:f,face:u,lv:l,hp:c,cd:h,sk:d,last:""}}),i.append(C("div.bl",this.hs.map(r=>r.box)));let n=(r,o)=>{let a=C("span.cool",C("i"));return{b:_i([Fo(r,14),a,C("span.key",o)],()=>this.setAim(this.aim?.k===r?null:{k:r}),{s:15.6,title:es[r].name+": "+es[r].text}),c:a,k:r}};this.calls=[n("men","A"),n("rain","S")],i.append(C("div.br",this.calls.map(r=>r.b))),this.note=C("div.note"),i.append(this.note),this.horns=C("div"),i.append(this.horns),this.menuE=null,this.infoE=C("div.info"),i.append(this.infoE),this.ban=C("div.call"),i.append(this.ban),this.bossE=null,this.waveUi()}fit(t){let e=this.B.cam,i=this.B.G.w/this.B.G.h,n=this.B.W.h.bounds;this.dMax=vn((n[1]-n[0]-1)/(.536*i),22,35),this.dMin=11,t?(e.td=e.d=this.dMax,e.tx=e.x=0,e.tz=e.z=.6):e.td=No(e.td,this.dMax)}input(){let t=this.app.canvas,e=new Map,i=this.B,n=0,r=0,o=0,a=(h,u,d)=>{t.addEventListener(h,u,d),(this.offs??=[]).push(()=>t.removeEventListener(h,u,d))};a("pointerdown",h=>{if(e.set(h.pointerId,[h.clientX,h.clientY]),e.size===1)n=0,o=performance.now();else{n=99;let[u,d]=[...e.values()];r=hc(u[0]-d[0],u[1]-d[1])}document.body.classList.toggle("touch",h.pointerType!=="mouse"),this.mouse=h.pointerType==="mouse";try{t.setPointerCapture(h.pointerId)}catch{}}),a("pointermove",h=>{this.mx=h.clientX,this.my=h.clientY;let u=e.get(h.pointerId);if(!u){h.pointerType==="mouse"&&this.hover(h.clientX,h.clientY);return}let d=h.clientX-u[0],f=h.clientY-u[1];if(e.size===1&&(n+=hd(d)+hd(f),n>9)){let p=this.wpp();i.cam.tx-=d*p,i.cam.tz-=f*p/dd(i.cam.p),i.cam.x=i.cam.x*.3+i.cam.tx*.7,i.cam.z=i.cam.z*.3+i.cam.tz*.7,this.menuE&&this.close()}if(u[0]=h.clientX,u[1]=h.clientY,e.size===2){let[p,x]=[...e.values()],m=hc(p[0]-x[0],p[1]-x[1]);r>0&&this.zoom(r/Js(20,m),(p[0]+x[0])/2,(p[1]+x[1])/2),r=m;let g=this.wpp()*.5;i.cam.tx-=d*g,i.cam.tz-=f*g}});let l=h=>{e.delete(h.pointerId)&&e.size===0&&n<=9&&h.type==="pointerup"&&performance.now()-o<900&&this.tap(h.clientX,h.clientY)};a("pointerup",l),a("pointercancel",l),a("wheel",h=>{h.preventDefault(),this.zoom(Math.exp(vn(h.deltaY,-120,120)*.0016),h.clientX,h.clientY)},{passive:!1});let c=h=>{if(h.target.tagName==="INPUT"||this.app.screen!=="battle")return;let u=h.key.toLowerCase();if(u==="escape")this.aim||this.menuE||this.hero>=0?(this.close(),this.setAim(null),this.pickHero(-1)):this.app.pause();else if(u===" ")h.preventDefault(),this.next();else if(u==="f")this.app.speed();else if(u==="1"||u==="2")this.pickHero(+u-1);else if("qwer".includes(u)&&u.length===1){let d="qwer".indexOf(u);this.cast(d>>1,d&1)}else u==="a"?this.setAim({k:"men"}):u==="s"?this.setAim({k:"rain"}):u==="arrowleft"?i.cam.tx-=3:u==="arrowright"?i.cam.tx+=3:u==="arrowup"?i.cam.tz-=2.4:u==="arrowdown"&&(i.cam.tz+=2.4)};addEventListener("keydown",c),this.offs.push(()=>removeEventListener("keydown",c))}wpp(){return .536*this.B.cam.d/this.B.G.h}zoom(t,e,i){let n=this.B.cam,r=vn(n.td*t,this.dMin,this.dMax),o=this.B.ground(e,i),a=1-r/n.td;o&&(n.tx+=(o[0]-n.tx)*a,n.tz+=(o[1]-n.tz)*a),n.td=r,this.menuE&&this.close()}hover(t,e){let i=this.at(t,e);this.app.canvas.style.cursor=this.aim?"crosshair":i?"pointer":"",this.hot=i?.t==="spot"||i?.t==="tower"?i.i:-1}at(t,e){let i=this.s,n=this.B,r=null,o=1,a=(c,h,u,d,f)=>{let p=n.proj(h,u,d);if(!p)return;let x=hc(p[0]-t,p[1]-e)/Js(f,26);x<o&&(o=x,r=c)},l=1/this.wpp();for(let c of i.towers)a({t:c.k?"tower":"spot",i:c.i},c.x,c.y+(c.k?.8:.1),c.z,l*(c.k?1.15:.95));if(i.M.tap&&i.o.world.tap){let c=i.o.world.tap;a({t:"tap"},c.x,n.y(c.x,c.z)+(c.h??1.6),c.z,l*(c.r??1.3))}i.H.forEach((c,h)=>{!(c.dead>0)&&this.hx(h)&&a({t:"hero",i:h},c.x,n.y(c.x,c.z)+.6,c.z,l*.7)});for(let c of i.E){let h=n.fig.get(c.id);h&&!c.under&&a({t:"foe",e:c},h.x,h.y+.6,h.z,l*(Ot[c.k].boss?1.3:.55))}return r}tap(t,e){let i=this.s,n=this.B,r=this.aim,o=this.at(t,e),a=n.ground(t,e);if(this.tapN=(this.tapN||0)+1,r){a&&(r.k==="rally"?this.app.cmd({c:"rally",i:r.i,x:a[0],z:a[1]}):r.k==="cast"?this.app.cmd({c:"cast",h:r.h,s:r.s,x:a[0],z:a[1]}):this.app.cmd({c:r.k,x:a[0],z:a[1]})),this.setAim(null);return}if(this.menuE){let l=this.sel;if(this.close(),!o||o.i===l&&o.t!=="hero")return}if(o?.t==="spot")return this.buildMenu(o.i);if(o?.t==="tower"){let l=i.towers[o.i];if(l.out>0)return this.app.cmd({c:"fix",i:o.i});if(l.dark>0){this.app.cmd({c:"relight",i:o.i});return}return this.towerMenu(o.i)}if(o?.t==="hero")return this.pickHero(o.i);if(o?.t==="tap")return this.app.cmd({c:"tap"});if(this.hero>=0&&a){this.app.cmd({c:"hero",h:this.hero,x:a[0],z:a[1]}),this.mouse||this.pickHero(-1);return}if(o?.t==="foe")return this.foeInfo(o.e);this.close()}pickHero(t){if(!(t>=0&&(!this.hx(t)||this.s.H[t].dead>0))&&(this.close(),this.setAim(null),this.hero=t===this.hero?-1:t,this.B.selHero=this.hero,this.hs.forEach((e,i)=>e.box.classList.toggle("sel",i===this.hero)),this.hero>=0)){let e=Ve[this.s.H[this.hero].k],i=this.s.H[this.hero];this.app.snd("ui_pick"),this.info(e.name,e.title,[Li("sword",dc(i.dmg)),Li("heart",zn(i.max)),Li("clock",e.cd+" s"),i.arm>0&&Li("shield",zn(i.arm*100)+"%")],"Tap the ground and "+e.name+" goes there.")}}setAim(t){this.close(),t?.k==="men"&&this.s.menCd>0&&(t=null),t?.k==="rain"&&this.s.rainCd>0&&(t=null),t&&(this.hero=-1,this.B.selHero=-1,this.hs.forEach(e=>e.box.classList.remove("sel")),this.app.snd("ui_pick")),this.aim=t,this.calls.forEach(e=>e.b.classList.toggle("armed",t?.k===e.k)),this.aimE?.remove(),this.aimE=null,t?(this.aimE=C("div.aim.card.fade",{style:"padding:0 1em"},t.k==="rally"?"Tap the road where they should stand":t.k==="men"?"Tap where they should stand":t.k==="rain"?"Tap where the arrows should fall":"Tap where to land"),this.root.append(this.aimE)):this.app.canvas.style.cursor=""}cast(t,e){if(!this.hx(t))return;let i=this.s.H[t],n=e?Ve[i.k].s2:Ve[i.k].s1;if(i.dead>0||i.cs[e]>0)return this.app.snd("ui_no");if(n.aim)return this.setAim(this.aim?.k==="cast"&&this.aim.h===t?null:{k:"cast",h:t,s:e});this.app.cmd({c:"cast",h:t,s:e})}next(){this.app.cmd({c:"next"})!==!1&&(this.pvE?.remove(),this.pvE=null)}close(){this.root.classList.remove("menu"),this.menuE?.remove(),this.menuE=null,this.sel=-1,this.B.W.ring(0,0,0,1,0),this.B.W.ring(1,0,0,1,0),Se(this.infoE),this.infoE.className="info"}info(t,e,i,n){Se(this.infoE),this.infoE.className="info paper fade",this.infoE.append(C("div.row.sp",C("h3",t),C("span.sm.dim",e)),C("div.row",{style:"flex-wrap:wrap;margin:.25em 0"},i),n&&C("div.sm",n))}ringAt(t,e,i=0,n){let r=this.s.towers[t];this.B.W.ring(i,r.x,r.z,e,i?.55:1,n)}menu(t,e){this.close(),this.sel=t,this.pickHeroOff();let i=this.menuE=C("div.ringm",C("div.rope"));i._i=t;let n=parseFloat(getComputedStyle(this.root).getPropertyValue("--u"))||0;for(let r of e){if(!r)continue;let o=_i([r.icon,r.lk],()=>{if(r.off){r.show?.(),this.app.snd("ui_no");return}if(r.show&&!this.mouse&&this.armed!==o){i.querySelectorAll(".armed").forEach(c=>c.classList.remove("armed")),o.classList.add("armed"),this.armed=o,r.show(),this.app.snd("ui_pick");return}this.armed=null,r.go()},{tag:r.tag,title:r.title,cls:(r.sml?".sml.i":"")+(r.no?".no":"")});o.addEventListener("pointerdown",c=>{this.mouse=c.pointerType==="mouse"}),o.addEventListener("pointerenter",c=>{c.pointerType==="mouse"&&r.show?.()});let a=r.a*Wv/180,l=r.r??18.6;o.style.left=`calc(var(--u) * ${(Vv(a)*l).toFixed(2)})`,o.style.top=`calc(var(--u) * ${(dd(a)*l).toFixed(2)})`,r.cost&&(o._cost=r.cost),i.append(o)}this.armed=null,this.root.append(i),this.root.classList.add("menu"),this.place(1),this.app.snd("ui_open")}pickHeroOff(){this.hero=-1,this.B.selHero=-1,this.hs.forEach(t=>t.box.classList.remove("sel"))}place(t){let e=this.menuE;if(!e)return;let i=this.s.towers[e._i],n=this.B.proj(i.x,i.y+(i.k?.9:.1),i.z);if(!n)return this.close();let r=this.B.G,o=this.app.u,a=vn(n[0],o*29,r.w-o*29),l=vn(n[1],o*27,Js(o*27.1,r.h-o*54));if(t&&hc(a-n[0],l-n[1])>o*3){let c=this.B.cam,h=this.wpp();c.tx-=(a-n[0])*h,c.tz-=(l-n[1])*h/dd(c.p)}e.style.transform=`translate(${a}px, ${l}px)`;for(let c of e.children)c._cost&&c.classList.toggle("no",this.s.gold<c._cost)}stats(t,e,i){let n=e,r=[],o=i||{};return n.hp&&r.push(Li("heart",n.hp,o.hp)),n.dmg&&r.push(Li("sword",dc(n.dmg),i&&dc(o.dmg))),n.cd&&r.push(Li("clock",n.cd+" s",i&&o.cd+" s")),n.r&&r.push(Li("bow",n.r.toFixed(1),i&&o.r?.toFixed(1))),n.arm&&r.push(Li("shield",zn(n.arm*100)+"%",i&&zn(o.arm*100)+"%")),r}buildMenu(t){let e=this.s,i=e.M.towers||Lo,n=e.towers[t];this.menu(t,Lo.map((r,o)=>{let a=mn[r],l=e.price(r,0),c=i.includes(r)&&(!this.only||this.only===r);return{a:-90+o*60,icon:c?Ri("t_"+r+"0",13.4):ue("lock",7),tag:c?l:void 0,cost:c?l:0,title:a.name,off:!c,show:()=>{if(!c)return this.info(a.name,"Not yet",[],this.only?"Follow the ring first.":"You will learn this one on the road ahead.");this.info(a.name,a.role,this.stats(r,a.lv[0]),(a.air?"Reaches flyers. ":"Ground only. ")+"By "+a.who+"."),this.ringAt(t,a.lv[0].r)},go:()=>{this.app.cmd({c:"build",i:t,k:r}),(e.gold>=l||this.o.net)&&this.close()}}})),this.B.W.ring(0,n.x,n.z,1.1,1)}towerMenu(t){let e=this.s,i=e.towers[t],n=mn[i.k],r=e.st(i),o=[],a=(h,u)=>{let d=e.nextUp(i,h);d&&o.push({a:u,icon:Ri("t_"+i.k+(h||i.lv+1),13.4),tag:d.cost,cost:d.cost,title:d.name||n.name,lk:C("span",{style:"position:absolute;right:-6%;top:-6%;z-index:3"},ue("up",5)),show:()=>{this.info(d.name||`${n.name} ${i.lv+2}`,d.role||n.role,this.stats(i.k,r,d),d.sk?d.sk.map(f=>f.name).join(", ")+" to learn later.":""),this.ringAt(t,d.r,1,[.6,1,.5])},go:()=>{this.app.cmd({c:"up",i:t,b:h}),(e.gold>=d.cost||this.o.net)&&this.close()}})};i.lv<2?a(void 0,-90):i.f?r.sk.forEach((h,u)=>{let d=i.sk[h.id]||0,f=d>=h.max,p=h.cost[d];o.push({a:u?-52:-128,icon:Fo(h.id,13,Xv),tag:f?C("span",ue("check",3.6)):p,cost:f?0:p,off:f,title:h.name,show:()=>this.info(h.name,f?"Learned":h.max>1?`Step ${d+1} of ${h.max}`:"One step",[],h.text+"."),go:()=>{this.app.cmd({c:"skill",i:t,k:h.id}),e.gold>=p&&this.towerMenu(t)}})}):(a("a",-128),a("b",-52));let l=e.refund(i);o.push({a:90,sml:1,icon:ue("sell",7),tag:"+"+l,title:"Sell",show:()=>this.info("Sell",n.name,[],`Take it down and get ${l} gold back.`),go:()=>{this.app.cmd({c:"sell",i:t}),this.close()}});let c=i.k==="cog"&&i.f==="b";if((i.k==="bar"||c)&&o.push({a:28,sml:1,icon:ue("flag",7),title:"Where they stand",show:()=>this.info("Rally",n.name,[],"Choose where on the road they stand."),go:()=>{this.setAim({k:"rally",i:t}),this.ringAt(t,r.r)}}),["net","ink","cog","moss"].includes(i.k)){let h=["first","strong","fly"].filter(d=>d!=="fly"||n.air),u={first:"Who is furthest",strong:"Who is strongest",fly:"Flyers first"};o.push({a:152,sml:1,icon:ue(i.aim||"first",7),title:"Aim",show:()=>this.info("Aim: "+u[i.aim||"first"].toLowerCase(),n.name,[],"Tap again to change who it goes for."),go:()=>{this.app.cmd({c:"aim",i:t,m:h[(h.indexOf(i.aim||"first")+1)%h.length]}),this.towerMenu(t),this.info("Aim: "+u[i.aim].toLowerCase(),n.name,[],"Tap again to change who it goes for.")}})}this.menu(t,o),this.info(r.name||`${n.name} ${i.lv+1}`,r.role||n.role,this.stats(i.k,r)),this.ringAt(t,r.r)}foeInfo(t){let e=Ot[t.k];this.info(e.name,e.boss?e.title:e.fly?"Flies":"",[Li("heart",`${Uo(t.hp)}`),e.dmg[1]>0&&Li("sword",dc(e.dmg)),e.arm>0&&Li("shield",zn(t.arm*100)+"%"),e.mr>0&&Li("magic",zn(t.mr*100)+"%"),Li("boot",e.sp<.8?"slow":e.sp<1.4?"steady":"fast")],e.text),this.foe=t.id}roads(){let t=this.s.waves[this.s.wn+1];return t?[...new Set(t.map(e=>e[3]||"a"))]:[]}waveUi(){Se(this.horns),this.hn=[];let t=this.s;if(!(t.q.length||t.wn>=t.waves.length-1||t.over))for(let e of this.roads()){let i=t.routes[e],n=i.at(No(2.6,i.L)),o=_i([ue(this.bossNext()?"strong":"horn",7.6),C("span",{html:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" stroke-dasharray="289" stroke-dashoffset="0"/></svg>',style:"position:absolute;inset:0"})],()=>{this.mouse||this.pvR===e?this.next():this.preview(e)},{cls:".wv.pop",title:"Next wave (Space)"});o.addEventListener("pointerdown",a=>{this.mouse=a.pointerType==="mouse"}),o.addEventListener("pointerenter",a=>{a.pointerType==="mouse"&&this.preview(e)}),o.addEventListener("pointerleave",a=>{a.pointerType==="mouse"&&(this.pvE?.remove(),this.pvE=null,this.pvR=null)}),o.style.position="absolute",this.horns.append(o),this.hn.push({el:o,p:n,c:o.querySelector("circle")})}}bossNext(){return this.s.waves[this.s.wn+1]?.some(t=>Ot[t[0]].boss)}preview(t){this.pvE?.remove();let e=this.s.waves[this.s.wn+1];if(!e)return;this.pvR=t;let i={};for(let r of e)(r[3]||"a")===t&&(i[r[0]]=(i[r[0]]||0)+r[1]);let n=this.hn.find(r=>r.el);this.pvE=C("div.pv.paper.pop",C("div.row",Object.entries(i).map(([r,o])=>C("span.row",{style:"gap:.1em"},Ri("e_"+r,10),C("b.num",o)))),C("div.sm.dim",{style:"text-align:center"},this.s.wait>0?`Tap again to call now for ${zn(this.s.wait)} gold`:"Tap again to start")),this.pvE.style.pointerEvents="none",this.root.append(this.pvE),this.pvN=this.hn[this.roads().indexOf(t)]}say(t){let e=this.s,i=this.app;switch(t.ev){case"poor":this.eG.classList.remove("bad"),this.eG.offsetWidth,this.eG.classList.add("bad"),i.snd("ui_no");break;case"kill":if(t.g){let n=this.B.proj(t.x,this.B.y(t.x,t.z)+1.1,t.z);n&&this.pop(n[0],n[1],"+"+t.g)}mt.kills++,this.foe===t.id&&this.close();break;case"leak":this.hurtE.classList.remove("go"),this.hurtE.offsetWidth,this.hurtE.classList.add("go"),this.eL.classList.remove("bump"),this.eL.offsetWidth,this.eL.classList.add("bump");break;case"steal":this.toast("e_monkey","Your gold!","Catch the monkey before it gets home.");break;case"robbed":this.toast("e_monkey","Gone","The monkey got away with it.");break;case"wave":{this.pvE?.remove(),this.pvE=null,this.pvR=null,this.waveUi();let n=e.waves[t.n].some(r=>Ot[r[0]].boss);n||this.banner(`Wave ${t.n+1}`,t.n===e.waves.length-1&&e.mode!=="endless"?"The last one":"",1);for(let r of e.waves[t.n])this.meet(r[0]);i.music?.(t.n/Js(1,e.waves.length-1),n);break}case"early":t.g&&this.pop(i.canvas.clientWidth/2,i.canvas.clientHeight*.3,"+"+t.g);break;case"soon":this.waveUi();break;case"boss":{let n=Ot[t.k];this.banner(n.name,n.title,2),this.bossId=t.id,this.bossUi(t),this.B.focus?.(t.id,2.6),i.snd("boss_in"),i.music?.(1,!0),this.meet(t.k);break}case"rage":case"shell":case"overheat":{let n={rage:["Now he is angry",""],shell:["Into the shell","Nothing gets through. Wait for the neck."],overheat:["Overheating","Plates open. Hit it now!"]}[t.ev];this.banner(...n,0);break}case"turn":{let n=ei[e.o.map].turn;n&&this.banner(n[0],n[1],1);break}case"level":{let n=e.H.findIndex(r=>r.id===t.id);n>=0&&this.hs[n].face.animate([{transform:"scale(1.25)"},{transform:"none"}],{duration:400});break}case"fall":break;case"towerout":mt.seen.out||(mt.seen.out=1,this.toast("b_keg","A tower is down","Tap it again and again to get it working."));break;case"dark":mt.seen.dark||(mt.seen.dark=1,this.toast("t_ink0","The light is out","A dark tower sees half as far. Tap it to light the lamp."));break;case"bwarn":break;case"tap":break;case"won":case"lost":this.close(),this.setAim(null),setTimeout(()=>i.finish(t.ev==="won",e),t.ev==="won"?2600:1500);break}}bossUi(t){this.bossE?.remove();let e=C("i");this.bossE=C("div.boss.fade",C("div.ti.gold",Ot[t.k].name),C("div.bb",e)),this.bossE._i=e,this.root.append(this.bossE)}banner(t,e,i){Se(this.ban).append(C("h2.gold",t),C("p",e||"")),i!==void 0&&clearTimeout(this.bt),this.bt=setTimeout(()=>Se(this.ban),2700)}meet(t){if(this.seenNow.has(t)||(this.seenNow.add(t),mt.seen[t]||this.o.lesson))return;mt.seen[t]=1,Si();let e=Ot[t];e.boss||this.toast("e_"+t,e.name,e.text)}toast(t,e,i){if(this.note.childElementCount>(this.B.G.h<this.app.u*125?0:1)){this.queue.push([t,e,i]);return}let n=C("button.new.paper",{tap:()=>r()},Ri(t,13),C("span",C("b",e),C("br"),C("span.sm",i))),r=()=>{n._x||(n._x=1,n.classList.add("bye"),setTimeout(()=>{n.remove(),this.queue.length&&this.toast(...this.queue.shift())},420))};this.note.append(n),this.app.snd("ui_paper"),setTimeout(r,6500)}pop(t,e,i){if(this.pops.length>14)return;let n=C("div.pf",i);this.root.append(n),this.pops.push({e:n,x:t,y:e,t:0})}pins(){let t=this.s,e=this.B,i=t.o.world.tap,n=(r,o,a,l)=>{let c=e.proj(o,a,l);if(!c){r.style.opacity=0;return}r.style.opacity="";let h=this.app.u;c[1]>e.G.h-h*27&&(c[0]<h*112||c[0]>e.G.w-h*52)&&(c[1]=e.G.h-h*31),r.style.transform=`translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px)`};if(i&&t.M.tap&&!this.o.lesson){if(!this.tapE){let r=t.M.tap;this.tapC=C("div.cool",C("i")),this.tapE=C("div.pinw",_i([ue({bell:"bell",dam:"wave",cart:"cart",rocket:"rocket",rod:"bolt"}[r]||"star",6.2),this.tapC],()=>this.app.cmd({c:"tap"}),{s:11,title:{bell:"Ring the bell",dam:"Open the dam",cart:"Send the cart",rocket:"Light the rockets",rod:"Call the lightning"}[r]})),this.root.append(this.tapE)}n(this.tapE,i.x,e.W.y(i.x,i.z)+(i.h??2.6)+.5,i.z),this.cool(this.tapC,t.tapCd/(t.tapMax||1),Uo(t.tapCd)),this.tapE.classList.toggle("ready",!(t.tapCd>0)&&t.wn>=0)}this.fixE??={};for(let r of t.towers){let o=r.k&&r.out>0?"hammer":r.k&&r.dark>0?"lantern":"",a=this.fixE[r.i];a&&a._k!==o&&(a.remove(),a=this.fixE[r.i]=null),o&&(a||(a=this.fixE[r.i]=C("div.pinw.fix.ready",_i(ue(o,5.2),()=>this.app.cmd({c:o==="hammer"?"fix":"relight",i:r.i}),{s:9.4,title:o==="hammer"?"Tap to mend":"Tap to light"})),a._k=o,this.root.append(a)),n(a,r.x,r.y+2.3,r.z))}}update(t){let e=this.s,i=this.B;this.t+=t;let n=(a,l)=>{let c=a.lastChild;c.textContent!==l&&(c.textContent=l)};n(this.eL,String(Js(0,e.lives)));let r=this.gs===void 0?e.gold:this.gs+(e.gold-this.gs)*No(1,t*12);this.gs=hd(r-e.gold)<1?e.gold:r,n(this.eG,String(zn(this.gs))),n(this.eW,e.mode==="endless"?String(e.wn+1):`${Js(0,e.wn+1)}/${e.waves.length}`),e.H.forEach((a,l)=>{let c=this.hs[l],h=a.dead>0?0:vn(a.hp/a.max,0,1);c.hp.style.transform=`scaleX(${h.toFixed(3)})`,c.lv.textContent!==String(a.lv)&&(c.lv.textContent=a.lv);let u=a.dead>0,d=u?a.dead/(a.deadMax||Ve[a.k].back):0;this.cool(c.cd,d,u?Uo(a.dead):0),c.sk.forEach((f,p)=>{let x=f.q.cd,m=a.cs[p];this.cool(f.c,u?1:vn(m/x,0,1),u?0:Uo(m)),f.b.classList.toggle("ready",!u&&m<=0)})});let o=[e.menCd/(e.menMax||es.men.cd),e.rainCd/(e.rainMax||es.rain.cd)];this.calls.forEach((a,l)=>{this.cool(a.c,o[l],Uo(l?e.rainCd:e.menCd)),a.b.classList.toggle("ready",o[l]<=0&&this.aim?.k!==a.k)});for(let a of this.hn){let l=i.proj(a.p.x,i.y(a.p.x,a.p.z)+.6,a.p.z),c=this.app.u,h=vn(l?.[0]??0,c*11,i.G.w-c*11),u=vn(l?.[1]??0,c*22,i.G.h-c*28);a.el.style.left=h+"px",a.el.style.top=u+"px",a.c.style.strokeDashoffset=e.wait>0?289*(1-e.wait/e.waitMax):0,a.x=h,a.y=u,a.c.style.opacity=e.wait>0?1:0}if(this.pvE&&this.pvN){let a=this.pvE.offsetWidth,l=this.app.u;this.pvE.style.left=vn(this.pvN.x-a/2,6,i.G.w-a-6)+"px",this.pvE.style.top=this.pvN.y+(this.pvN.y>i.G.h*.5?-l*9-this.pvE.offsetHeight:l*9)+"px"}if(this.pins(),this.menuE&&this.place(),this.bossE){let a=e.E.find(l=>l.id===this.bossId);this.bossE._i.style.transform=`scaleX(${a?vn(a.hp/a.max,0,1):0})`,!a&&!this.bossE._x&&(this.bossE._x=1,setTimeout(()=>{this.bossE?.remove(),this.bossE=null},1500))}if(this.pops=this.pops.filter(a=>(a.t+=t,a.t>.9?(a.e.remove(),!1):(a.e.style.transform=`translate(${a.x-10}px, ${a.y-a.t*34}px)`,a.e.style.opacity=No(1,(.9-a.t)*3),!0))),this.aim&&this.mx!==void 0&&this.mouse){let a=i.ground(this.mx,this.my);a&&i.W.ring(2,a[0],a[1],this.aim.k==="rain"?es.rain.r:.8,1)}else i.W.ring(2,0,0,1,0);if(this.o.lesson?.update?.(this,t),this.hot>=0&&!this.menuE&&this.mouse){let a=e.towers[this.hot];i.W.ring(0,a.x,a.z,a.k?e.st(a).r:1.1,.7),this.hotOn=1}else this.hotOn&&!this.menuE&&(this.hotOn=0,i.W.ring(0,0,0,1,0))}cool(t,e,i){let n=e>0?(e*100).toFixed(1)+"%":"0%";t._v!==n&&(t._v=n,t.style.setProperty("--a",n));let r=i>0?String(i):"";t.firstChild.textContent!==r&&(t.firstChild.textContent=r)}free(){this.offs?.forEach(t=>t()),this.root.remove()}};var{round:Ss,min:Yv,max:$v}=Math,fc=s=>`${Ss(s[0])}-${Ss(s[1])}`,li=(s,t)=>C("span.row",{style:"gap:.25em;font-weight:700"},ue(s,5),t),Zv=(s,t,e)=>C("div.row.sp",{style:"width:100%"},C("div.row",t&&ne("",t,{sq:1,sign:"back",title:"Back"}),C("h2.gold",{style:"font-size:calc(var(--u)*9)"},s)),C("div.row",e)),dp=()=>C("span.card.row",{style:"padding:0 .5em;gap:.3em;font-weight:700"},ue("star",5.4),`${lc()-od()}`),pc={home(s){let t=fi.find(i=>!(mt.maps[i]?.normal>0))||"larchfall",e=C("div.full",C("div.vig",{style:"position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,6,4,.74),rgba(8,6,4,.12) 52%,transparent)"}),C("div.col.rise",{style:"position:absolute;left:calc(var(--u)*9 + var(--sl));top:50%;translate:0 -50%;gap:calc(var(--u)*3.4)"},C("div",C("h1.logo.gold","Parcastle"),C("p.dim",{style:"margin-top:.3em;color:#d8c9a4;text-shadow:0 1px 4px #000"},"Eleven heroes. One road. Hold the gate.")),C("div.row",{style:"margin-top:calc(var(--u)*2)"},ne(mt.lesson?"Play":"Start",()=>mt.lesson?s.go("map"):s.lesson(),{g:1,big:1,sign:"play"}),ne("Two players",()=>s.go("coop"),{big:1,sign:"two"})),C("div.row",ne("Upgrades",()=>s.go("ups"),{sign:"hammer"}),ne("The book",()=>s.go("book"),{sign:"book"}),ne("",()=>s.go("set","home"),{sq:1,sign:"gear",title:"Settings"}))),C("div.sm.dim",{style:"position:absolute;right:calc(var(--u)*5 + var(--sr));bottom:calc(var(--u)*4 + var(--sb));text-align:right"},C("span.row",Bl(1,1,5),`${lc()} of ${fi.length*5}`)));return s.view("home"),e},map(s,t){let e=t||mt.last||fi.filter(zr).pop(),i=C("div.full.shade.fade.sea",{style:"padding:0"}),n=C("div.realm");i.append(n);let r=C("div"),o=fi.map(c=>{let h=ei[c],u=h&&zr(c);return C("button.pin"+(u?"":".off"),{tap:()=>u?a(c):null,css:{left:ud[c][0]+"%",top:ud[c][1]+"%"},"aria-label":h?.name||c},C("span.pinr",C("i.pimg",{style:`background-image:url(assets/place_${c}.webp)`})),u?Bl(mt.maps[c]?.normal||0,3,4.6):ue("lock",6),C("span.pinn",h?.name||""))});n.append(...o);let a=c=>{mt.last=c,o.forEach((h,u)=>h.classList.toggle("sel",fi[u]===c)),Se(r).append(Kv(s,c)),l()},l=()=>{let c=s.u,h=innerWidth,u=innerHeight,d=Math.max(h+34*c,u*16/9+4*c),f=d*9/16,[p,x]=ud[mt.last],m=(g,y,w)=>$v(y,Yv(w,g));n.style.width=d+"px",n.style.height=f+"px",n.style.transform=`translate(${Ss(m(h*.33-d*p/100,h*.82-d,0))}px, ${Ss(m(u*.5-f*x/100,u-f,0))}px)`};return i._size=l,i.append(C("div",{style:"position:absolute;left:calc(var(--u)*4 + var(--sl));top:calc(var(--u)*3 + var(--st))"},C("div.row",ne("",()=>s.go("home"),{sq:1,sign:"back",title:"Back"}),C("h2.gold",{style:"font-size:calc(var(--u)*9)"},"The road"))),C("div.row",{style:"position:absolute;left:calc(var(--u)*4 + var(--sl));bottom:calc(var(--u)*3 + var(--sb))"},dp(),ne("Upgrades",()=>s.go("ups"),{sign:"hammer"})),r),a(zr(e)?e:"larchfall"),s.view("home"),i},heroes(s,t){let e=(mt.heroes||[]).filter(Ks).slice(0,t.net?1:2);t.net&&(e=[Ks(mt.heroes[0])?mt.heroes[0]:"sniper"]),e.length||(e=["sniper"]);let i=e[e.length-1],n=t.net?1:2,r=C("div"),o=C("div.scroll",{style:"display:flex;gap:calc(var(--u)*4.4);overflow-x:auto;overflow-y:hidden;touch-action:pan-x;padding:calc(var(--u)*6) calc(var(--u)*5) calc(var(--u)*3)"}),a=ne(t.net?"Ready":"To the road",()=>{mt.heroes=t.net?[e[0],...mt.heroes.filter(u=>u!==e[0])].slice(0,2):e,Si(),t.net?s.net.pick(e[0]):s.battle(t.map,t.mode,e)},{g:1,big:1,sign:"flag"}),l=C("p.row",{style:"color:var(--gold);justify-content:flex-end;margin-bottom:.5em;min-height:1.4em"});t.net&&(s.onPick=u=>{let d=s.net;if(!d)return;let f=u[1-d.me],p=u[d.me];Se(l).append(...f?[Ri("h_"+f,9),C("span",`Your friend takes ${Ve[f].name}`)]:[C("span",p?"Waiting for your friend to choose":"Your friend is choosing")]),a.lastChild.textContent=p?"Ready!":"Ready"},s.onPick(s.net.picks||{}));let c=()=>{let u=Ve[i],d=Ks(i);Se(r).append(C("h2.gold",{style:"font-size:calc(var(--u)*11)"},u.name),C("p.dim",{style:"color:#d8c9a4;margin:.2em 0 .6em"},u.title+". "+u.look+"."),C("div.row",{style:"flex-wrap:wrap;margin-bottom:.7em"},li("heart",u.hp),li("sword",fc(u.dmg)),li("clock",u.cd+" s"),li("bow",u.r>2?u.r.toFixed(1):"close")),[u.s1,u.s2].map((p,x)=>C("div.row",{style:"margin:.35em 0;align-items:flex-start"},_i(Fo(p.id,10),null,{s:11,cls:".i"}),C("span",{style:"max-width:calc(var(--u)*62)"},C("b",p.name),C("span.dim.sm","  "+p.cd+" s"),C("br"),C("span.sm",p.text)))),!d&&C("p.row",{style:"color:var(--gold);margin-top:.5em"},ue("lock",5),Ys[i]===5?"Joins when all five places are held":`Joins after ${ei[fi[Ys[i]-1]]?.name||"the road"}`)),a.disabled=e.length<n,s.stage(i,"h_"+i),Se(o).append(...td.map(p=>{let x=_i(Ri("h_"+p,15),()=>{i=p,Ks(p)&&(e.includes(p)?e.length>1&&i===p&&c._l===p&&(e=e.filter(m=>m!==p)):(e.length>=n&&e.shift(),e.push(p))),c._l=p,s.snd("hello_"+p),c()},{s:16,cls:(Ks(p)?"":".off")+".pick"+(i===p?".armed":""),title:Ve[p].name});return e.includes(p)&&x.append(C("span.in",ue("check",6.4))),Ks(p)||x.append(C("span.in",ue("lock",5.6))),x}));let f=o.querySelector(".armed");f&&setTimeout(()=>f.scrollIntoView({inline:"nearest",block:"nearest"}),0)};c();let h=ei[t.map];return C("div.full.fade",C("div.vig",{style:"position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,6,4,.8),rgba(8,6,4,.1) 55%,transparent),linear-gradient(0deg,rgba(8,6,4,.8),transparent 34%)"}),C("div",{style:"position:absolute;left:calc(var(--u)*5 + var(--sl));top:calc(var(--u)*4 + var(--st))"},C("div.row",ne("",()=>t.net?s.net.leave():s.go("map",t.map),{sq:1,sign:"back",title:"Back"}),C("span.dim",t.net?"Choose your hero":"Choose two heroes"),h&&C("b",{style:"color:var(--gold)"},h.name+(t.mode==="hard"?", hard":t.mode==="endless"?", endless":""))),C("div",{style:"margin-top:calc(var(--u)*3)"},r)),C("div",{style:"position:absolute;left:calc(var(--u)*2 + var(--sl));right:calc(var(--u)*60 + var(--sr));bottom:calc(var(--u)*1.5 + var(--sb))"},o),C("div",{style:"position:absolute;right:calc(var(--u)*5 + var(--sr));bottom:calc(var(--u)*5 + var(--sb));display:flex;flex-direction:column;align-items:flex-end"},t.net&&l,a))},ups(s){let t=C("div.grid",{style:"grid-template-columns:repeat(8,1fr);gap:calc(var(--u)*1.4);flex:1"}),e=C("div.paper",{style:"width:calc(var(--u)*56);align-self:center;padding:calc(var(--u)*6) calc(var(--u)*5)"}),i=C("div.full.shade.fade.col",{style:"background:rgba(8,6,4,.78)"}),n={net:"t_net2",trap:"t_trap2",bar:"t_bar2",moss:"t_moss2",cog:"t_cog2",ink:"t_ink2",call:"i_villager",hero:"h_henry"},r=null,o=C("span"),a=C("span"),l=()=>{Se(o).append(dp()),Se(t).append(...Object.entries(Po).map(([h,u])=>C("div.col.ctr",{style:"align-items:center;gap:calc(var(--u)*2.7)"},u.it.map((d,f)=>3-f).map(d=>{let f=mt.ups[h]||0,p=d<f,x=d===f;return _i(ue(u.it[d][2],7.4),()=>{r=[h,d],s.snd("ui_pick"),l()},{s:12.6,cls:(p?"":".i")+(r?.[0]===h&&r[1]===d?".armed":"")+(p||x?"":".pick.off"),title:u.it[d][0],tag:p?void 0:Pr[d]},p&&C("span.in",ue("check",6)))}),Ri(n[h],13),C("b.sm",{style:"margin-top:calc(var(--u)*-2.4);text-shadow:0 1px 3px #000"},u.name))));let c=lc()-od();if(Se(e),Se(a),r){let[h,u]=r,d=Po[h],f=mt.ups[h]||0;e.append(C("div.col",{style:"gap:calc(var(--u)*3)"},C("div",C("h3",{style:"font-size:calc(var(--u)*5.6)"},d.it[u][0]),C("p",d.it[u][1]+".")),u<f?C("b","Learned"):u>f?C("span.dim","Learn the one below first"):ne(`Learn for ${Pr[u]}`,()=>{mt.ups[h]=f+1,Si(),s.snd("ui_buy"),l()},{g:1,sign:"star",off:c<Pr[u]})))}else e.append(C("p",c>0?"Tap one to see what it does. You can take everything back at any time.":"Stars come from the road: three for a clean win, one for the hard challenge, one for twenty endless waves."))};return l(),i.append(Zv("Upgrades",()=>s.go(s.prev==="home"?"home":"map"),[o,ne("Take back",()=>{mt.ups={},Si(),r=null,s.snd("ui_paper"),l()},{sign:"retry"})]),C("div.row",{style:"flex:1;gap:calc(var(--u)*4);align-items:center"},t,e)),i},book(s,t="towers"){let e=null,i=["towers","enemies","heroes"],n=d=>mt.seen[d],r={towers:Lo.flatMap(d=>["0","1","2","a","b"].map(f=>[d+f,"t_"+d+f,"t_"+d])),enemies:Object.keys(Ot).filter(d=>d!=="blotlet").map(d=>[d,"e_"+d,"f_"+d]),heroes:td.map(d=>[d,"h_"+d,"h_"+d])},o=C("div.scroll.grid",{style:"grid-template-columns:repeat(5,1fr);gap:calc(var(--u)*4.2) calc(var(--u)*3.4);padding:calc(var(--u)*3);align-content:start;height:100%"}),a=C("div.paper",{style:"position:absolute;right:calc(var(--u)*4 + var(--sr));bottom:calc(var(--u)*4 + var(--sb));width:min(calc(var(--u)*104),46vw)"}),l=C("div.tabs"),c=d=>{if(t==="towers"){let p=d.slice(0,-1),x=d.slice(-1),m=mn[p],g=x<"3"?m.lv[+x]:m[x];return[g.name||`${m.name} ${+x+1}`,g.role||m.role,[g.hp&&li("heart",g.hp),g.dmg&&li("sword",fc(g.dmg)),g.cd&&li("clock",g.cd+" s"),li("bow",g.r.toFixed(1)),li("coin",g.cost)],(m.dmgType==="magic"?"Ink is magic, and armour cannot stop it. ":"")+(g.sk?g.sk.map(y=>`${y.name}: ${y.text}.`).join(" "):`Kept by ${m.who}. ${m.air?"Reaches flyers.":"Ground only."}`)]}if(t==="heroes"){let p=Ve[d];return[p.name,p.title,[li("heart",p.hp),li("sword",fc(p.dmg)),li("clock",p.cd+" s"),p.arm>0&&li("shield",Ss(p.arm*100)+"%")],`${p.s1.name}: ${p.s1.text} ${p.s2.name}: ${p.s2.text}`]}let f=Ot[d];return n(d)?[f.name,f.boss?f.title:f.fly?"Flies":"",[li("heart",f.hp),f.dmg[1]>0&&li("sword",fc(f.dmg)),f.arm>0&&li("shield",Ss(f.arm*100)+"%"),f.mr>0&&li("magic",Ss(f.mr*100)+"%"),li("coin",f.gold)],f.text]:["Not met yet","",[],"Walk further down the road."]},h=d=>{e=d[0];let[f,p,x,m]=c(d[0]);Se(a).append(C("div.row.sp",C("h3",{style:"font-size:calc(var(--u)*6.4)"},f),C("span.dim.sm",p)),C("div.row",{style:"flex-wrap:wrap;margin:.35em 0;gap:calc(var(--u)*3)"},x),C("div.sm",m)),t!=="enemies"||n(d[0])?s.stage(d[0],d[2],t):s.stage(null)},u=()=>{Se(l).append(...i.map(d=>ne(d[0].toUpperCase()+d.slice(1),()=>{t=d,e=null,u()},{g:d===t}))),Se(o).append(...r[t].map(d=>{let f=t!=="enemies"||n(d[0]),p=_i(f?Ri(d[1],13.6):ue("lock",6),()=>{o.querySelectorAll(".armed").forEach(x=>x.classList.remove("armed")),p.classList.add("armed"),h(d)},{s:15,cls:(f?"":".pick.off")+(e===d[0]?".armed":""),title:f?void 0:"Not met yet"});return p})),e||(o.firstChild.classList.add("armed"),h(r[t][0]))};return u(),C("div.full.fade",C("div.vig",{style:"position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,6,4,.86) 40%,rgba(8,6,4,.1) 62%)"}),C("div.col",{style:"position:absolute;left:calc(var(--u)*5 + var(--sl));top:calc(var(--u)*3 + var(--st));bottom:calc(var(--u)*2 + var(--sb));width:46vw"},C("div.row",ne("",()=>s.go("home"),{sq:1,sign:"back",title:"Back"}),C("h2.gold",{style:"font-size:calc(var(--u)*9)"},"The book"),l),C("div",{style:"flex:1;min-height:0"},o)),a)},set(s,t){let e=h=>{let u=C("button.sw"+(mt.set[h]?".y":""),{role:"switch","aria-label":h,tap:()=>{mt.set[h]=!mt.set[h],u.classList.toggle("y",mt.set[h]),Si(),s.applySet()}});return u},i=h=>{let u=C("input",{type:"range",min:0,max:100,value:Ss(mt.set[h]*100),"aria-label":h,css:{"--v":mt.set[h]*100+"%"}});return u.addEventListener("input",()=>{mt.set[h]=u.value/100,u.style.setProperty("--v",u.value+"%"),s.applySet()}),u.addEventListener("change",()=>{Si(),h==="sfx"&&s.snd("ui_buy")}),u},n=(h,u,d)=>C("div.row.sp",{style:"min-height:calc(var(--u)*12)"},C("span.row",ue(h,6),u),d),r=C("div.tabs"),o=[["auto","Auto"],[0,"Low"],[1,"Medium"],[2,"High"]],a=()=>Se(r).append(...o.map(([h,u])=>ne(u,()=>{mt.set.q=h,Si(),s.applySet(!0),a()},{g:mt.set.q===h})));a();let l=0,c=ne("Erase my progress",()=>{if(!l){l=1,c.lastChild.textContent="Tap again to erase everything",setTimeout(()=>{l=0,c.lastChild.textContent="Erase my progress"},3e3);return}op(),s.go("home")},{});return C("div.full.shade.fade",{style:"display:grid;place-items:center"},C("div.panel.rise",{style:"width:min(calc(var(--u)*130),92vw)"},C("div.row.sp",C("h2.gold",{style:"font-size:calc(var(--u)*8)"},"Settings"),ne("",()=>t==="battle"?s.pause():s.go(t||"home"),{sq:1,sign:"close",title:"Close"})),n("music","Music",i("music")),n("sound","Sounds",i("sfx")),n("quality","Picture",r),n("shake","Screen shake",e("shake")),t!=="battle"&&C("div.row.sp",{style:"margin-top:.5em"},c,ne("Play the lesson again",()=>s.lesson(),{sign:"info"}))))},pause(s){return C("div.full.shade.fade",{style:"display:grid;place-items:center"},C("div.panel.rise.col.ctr",{style:"min-width:calc(var(--u)*78)"},C("h2.gold",{style:"font-size:calc(var(--u)*9)"},"Paused"),ne("Go on",()=>s.resume(),{g:1,big:1,sign:"play"}),!s.net&&ne("Start again",()=>s.again(),{sign:"retry"}),ne("Settings",()=>s.overlay("set","battle"),{sign:"gear"}),ne("Leave the battle",()=>s.leave(),{sign:"home"})))},result(s,t){let e=ei[t.map],i=(o,a,l)=>C("div.row.sp",{style:"min-width:calc(var(--u)*62)"},C("span.row",ue(o,5),a),C("b.num",String(l))),n=C("div.row.ctr",{style:"gap:calc(var(--u)*2);height:calc(var(--u)*22)"});if(t.won&&t.mode!=="endless")for(let o=0;o<3;o++){let a=ue("star",o===1?22:18);o>=t.stars?a.style.filter="grayscale(1) brightness(.3)":(a.style.animation=`pop .5s ${.5+o*.35}s cubic-bezier(.2,.9,.3,1.5) both`,setTimeout(()=>s.snd("star"),550+o*350)),n.append(a)}let r=fi[fi.indexOf(t.map)+1];return C("div.full.shade.fade",{style:"display:grid;place-items:center"},C("div.col.rise",{style:"align-items:center"},C("div.rib",C("h2.gold",t.won?"The gate holds":t.mode==="endless"?`Wave ${t.wave}`:"They got through")),C("div.panel.col",{style:"align-items:center;margin-top:calc(var(--u)*-4);padding-top:calc(var(--u)*3)"},t.won&&t.mode!=="endless"?n:C("p",{style:"padding:.4em 0"},t.mode==="endless"?t.best?"Your best on this road.":`Your best is ${t.top}.`:t.tip),i("heart","Lives left",t.lives),i("strong","Beaten",t.kills),i("coin","Gold earned",t.gold),t.news?.map(o=>C("div.row",{style:"color:var(--gold)"},Ri(o[0],10),o[1])),C("div.row.ctr",{style:"margin-top:.4em"},!s.net&&ne("Again",()=>s.again(),{sign:"retry",g:!t.won}),ne("The road",()=>s.go("map",t.won&&r&&zr(r)&&t.first?r:t.map),{g:t.won,sign:"map"}),!t.won&&ne("Upgrades",()=>s.go("ups"),{sign:"hammer"})))))},room(s,t){let e=C("div.code",...t.code.split("").map(l=>C("span",l))),i=fi.filter(l=>ei[l]&&zr(l));i.includes(t.map)||(t.map=i[0]);let n=C("div.row.ctr",{style:"gap:calc(var(--u)*3)"}),r=C("div.tabs"),o=()=>{Se(n).append(...i.map(c=>C("button.mpick"+(t.map===c?".on":""),{tap:()=>{t.set(c,t.mode),o()},"aria-label":ei[c].name},C("i.pimg",{style:`background-image:url(assets/place_${c}.webp)`}),C("span",ei[c].name))));let l=rd(t.map)>0;l||(t.mode="normal"),Se(r).append(...[["normal","Normal"],["hard","Hard"],["endless","Endless"]].map(([c,h])=>{let u=ne(h,()=>{t.set(t.map,c),o()},{g:t.mode===c});return u.disabled=c!=="normal"&&!l,u}))};o();let a=ne("Copy",()=>{navigator.clipboard?.writeText(t.code).then(()=>a.lastChild.textContent="Copied").catch(()=>{})},{sign:"copy"});return C("div.full.shade.fade",{style:"display:grid;place-items:center"},C("div.panel.rise.col",{style:"width:min(calc(var(--u)*134),94vw);align-items:center"},C("div.row.sp",{style:"width:100%"},C("h2.gold",{style:"font-size:calc(var(--u)*7)"},"Your room"),ne("",()=>t.leave(),{sq:1,sign:"close",title:"Close the room"})),C("div.row.ctr",e,a),C("p.dim","Give your friend these four letters. The battle starts when they arrive."),n,r,C("p.wt","Waiting for your friend")))},coop(s){let t=C("input.inp",{maxlength:4,placeholder:"CODE",autocomplete:"off",autocapitalize:"characters",spellcheck:"false","aria-label":"Room code"}),e=C("p.sm",{style:"min-height:1.4em;color:var(--gold)"}),i=()=>{let n=t.value.trim().toUpperCase();if(n.length<4){e.textContent="The code has four letters.";return}e.textContent="Looking for the room...",s.net_join(n).catch(r=>e.textContent=r.message)};return t.addEventListener("keydown",n=>{n.key==="Enter"&&i()}),C("div.full.shade.fade",{style:"display:grid;place-items:center"},C("div.panel.rise.col",{style:"width:min(calc(var(--u)*134),94vw)"},C("div.row.sp",C("h2.gold",{style:"font-size:calc(var(--u)*8)"},"Two players"),ne("",()=>s.go("home"),{sq:1,sign:"close",title:"Close"})),C("p","One hero each, one purse between you. If one of you drops out, the other fights on with both."),C("div.row.sp",{style:"align-items:stretch"},C("div.col.ctr",{style:"flex:1;align-items:center"},C("b","Open a room"),ne("New room",()=>{e.textContent="Opening a room...",s.net_host().catch(n=>e.textContent=n.message)},{g:1,big:1,sign:"two"})),C("div.col.ctr",{style:"flex:1;align-items:center"},C("b","Join a friend"),C("div.row",t,ne("Join",i,{sign:"next"})))),e))}},ud={larchfall:[14,46],rootwater:[33,67],mine:[41,51],row:[50,76],keep:[73,46]};function Kv(s,t){let e=ei[t],i=mt.maps[t]||{},n="normal",r=C("div"),o=C("div.tabs",{style:"margin:.5em 0"}),a={normal:["The road",`Hold for ${e.waves.length} waves.`,"Lose no more than two lives for three stars."],hard:["Hard","10 harder waves, five lives.","Worth one more star."],endless:["Endless","They keep coming.","Twenty waves are worth one more star."]},l=()=>{Se(o).append(...Object.keys(a).map(c=>ne(a[c][0],()=>{if(c!=="normal"&&!(i.normal>0))return s.snd("ui_no");n=c,l()},{g:c===n,sign:c!=="normal"&&!(i.normal>0)?"lock":void 0,ss:4.4}))),Se(r).append(C("p",a[n][1]),C("p.sm.dim",n==="endless"&&i.endless?`Your best: ${i.endless} waves.`:n==="hard"&&i.hard?"Done.":(!(i.normal>0)&&n==="normal",a[n][2])))};return l(),C("div.panel.rise",{style:"position:absolute;right:calc(var(--u)*4 + var(--sr));top:50%;translate:0 -50%;width:calc(var(--u)*82)"},C("div.row.sp",C("h2.gold",{style:"font-size:calc(var(--u)*7.6);white-space:nowrap"},e.name),Bl(i.normal||0,3,4.4)),C("p",{style:"margin:.5em 0"},e.line),C("div.row",{style:"gap:calc(var(--u)*1)"},[...new Set(e.waves.flat().map(c=>c[0]))].filter(c=>!Ot[c].boss).slice(0,7).map(c=>{let h=Ri("e_"+c,9);return mt.seen[c]||(h.style.filter="brightness(0) opacity(.6)"),h}),C("span",{style:"margin-left:auto"},(()=>{let c=Ri("e_"+e.boss,14);return mt.seen[e.boss]||(c.style.filter="brightness(.12) sepia(1)"),c})())),o,r,C("div",{style:"margin-top:.6em;text-align:right"},ne("Choose heroes",()=>s.go("heroes",{map:t,mode:n}),{g:1,big:1,sign:"next"})))}var up={shot_sniper:[[.1,.26],[.43,.26],[.7599,.26]],shot_ken:[[1.0899,.236],[1.3956,.236]],shot_harry:[[1.7012,.31],[2.0811,.31]],shot_william:[[2.4611,.415],[2.9458,.394]],shot_calli:[[3.4099,.27],[3.7498,.27]],throw:[[4.0897,.253],[4.4127,.251],[4.7335,.26]],lob:[[5.0635,.462],[5.5953,.459]],cog:[[6.1245,.4],[6.5945,.4],[7.0645,.4]],inkshot:[[7.5345,.31],[7.9141,.31],[8.294,.31]],boil:[[8.674,.583]],hit_bolt:[[9.3269,.209],[9.6062,.208],[9.8844,.208]],ping:[[10.1621,.7],[10.9321,.7],[11.7021,.7]],inkhit:[[12.4721,.276],[12.8178,.273],[13.1611,.274]],boom:[[13.5047,1.404],[14.9791,1.418],[16.4673,1.358]],cut:[[17.8957,.169],[18.1348,.165],[18.3693,.167]],bite:[[18.6066,.21],[18.8868,.212],[19.1687,.212]],chop:[[19.4505,.286],[19.8069,.298],[20.1752,.308]],thump:[[20.5534,.5],[21.1234,.5],[21.6934,.5]],clash:[[22.2634,.48],[22.813,.488],[23.3708,.483],[23.9234,.483]],clang:[[24.476,.548],[25.0942,.558],[25.7226,.594]],fan:[[26.3867,.336],[26.7922,.334]],hurt:[[27.1966,.26],[27.5266,.26],[27.8565,.26]],poof:[[28.1865,.778],[29.0348,.773]],warn:[[29.8781,1.516]],roar_juno:[[31.4641,2.004]],roar_snapper:[[33.538,2.838]],roar_otto:[[36.4464,2]],roar_vesper:[[38.5164,2.715]],roar_boiler:[[41.3009,2.3]],steam:[[43.6709,2.069]],shell:[[45.8102,1.65]],flutter:[[47.5304,.766],[48.3667,.767]],flap:[[49.2035,.356],[49.6296,.357]],gulp:[[50.0562,.53]],ram:[[50.656,.66],[51.386,.659]],monkey:[[52.1152,.4],[52.5851,.4]],dig:[[53.0549,.759],[53.8837,.752]],whistle:[[54.7054,.497]],crow:[[55.2729,.27],[55.6129,.27],[55.9528,.27]],bear:[[56.2928,2.143],[58.5053,2.118]],maul:[[60.6934,.7],[61.4634,.7]],little:[[62.2334,.46],[62.7634,.46]],die_man:[[63.2933,.339],[63.7019,.353],[64.1249,.336],[64.5306,.342],[64.9426,.329]],die_big:[[65.3416,1],[66.4116,1]],die_beast:[[67.4816,.299],[67.8509,.299],[68.2204,.298],[68.5884,.296]],thud:[[68.9543,.4],[69.4243,.4],[69.8943,.4]],fall:[[70.3643,.668],[71.1027,.67]],herofall:[[71.8427,2.466]],bossdie:[[74.3785,3.63]],coins:[[78.0788,.545],[78.6937,.62]],leak:[[79.3835,1.757]],net:[[81.2107,.29],[81.5707,.289],[81.9297,.289]],roots:[[82.2887,.632],[82.9904,.666]],crash:[[83.7264,.706],[84.5026,.71],[85.2825,.699],[86.051,.707]],cogh:[[86.8279,.314],[87.2123,.318],[87.6,.319],[87.9886,.313]],zap:[[88.3717,.41],[88.8517,.41],[89.3317,.409]],thunder:[[89.8106,3.46],[93.3406,3.458]],set:[[96.869,.375],[97.3142,.385]],snap:[[97.7692,.461],[98.3002,.456],[98.8263,.424]],rope:[[99.3208,.399]],twang:[[99.7902,.51],[100.3702,.51]],gate:[[100.9501,.941]],roll:[[101.9612,1.81],[103.8412,1.81]],bonk:[[105.7212,.258],[106.0491,.26],[106.379,.255]],splash:[[106.7037,.712],[107.4852,.683],[108.2383,.68]],rise:[[108.9884,.71],[109.7682,.709]],level:[[110.5467,1.704]],heroback:[[112.3212,1.4]],go:[[113.7912,.184],[114.0452,.184]],heal:[[114.2996,1.808],[116.1778,1.634]],star:[[117.882,2.042]],build:[[119.9942,.513],[120.5775,.519]],hammer:[[121.1662,.181],[121.4174,.188],[121.6753,.184],[121.929,.184]],built:[[122.1831,1.17]],skill:[[123.4229,1.596]],sell:[[125.0886,.83]],towerout:[[125.9885,1.378]],fixed:[[127.4364,1.292]],blow:[[128.7989,.377]],relight:[[129.2461,1]],horn_s:[[130.3161,1.716]],horn:[[132.1018,2.692]],boss_in:[[134.8633,4.835]],bows:[[139.7681,.481]],arrows:[[140.3193,.405],[140.7947,.431],[141.2959,.42]],longshot:[[141.7861,1.236]],reel:[[143.0924,1.195]],strike:[[144.3578,1.209]],land:[[145.6372,.608]],wall:[[146.3148,1.601]],throwbig:[[147.9859,1]],chomp:[[149.0559,.503]],slam:[[149.6292,1.733],[151.4326,1.553]],bell:[[153.0558,5.766]],firework:[[158.8918,2.251],[161.2129,2.303],[163.5863,2.357]],dam:[[166.0131,3.622]],cart:[[169.7051,2.855]],rocket:[[172.6302,1.093]],cast_long:[[173.7935,.456]],cast_rico:[[174.3193,.619]],cast_net:[[175.0083,.9]],cast_slide:[[175.9783,1.065]],cast_btrap:[[177.113,.7]],cast_bear:[[177.883,1.989]],cast_wall:[[179.9416,.8]],cast_spike:[[180.8116,.63]],cast_reel:[[181.5115,.505]],cast_flood:[[182.0864,1.493]],cast_vanish:[[183.6496,.41]],cast_crows:[[184.13,1.159]],cast_dog:[[185.3595,.375]],cast_over:[[185.8044,1.1]],cast_canopy:[[186.9744,.76]],cast_parasol:[[187.8039,.713]],cast_smoke:[[188.5868,.685]],cast_caltrop:[[189.3415,.56]],cast_tide:[[189.9715,1.593]],cast_slip:[[191.6344,.38]],cast_cataract:[[192.0843,2.084]],cast_decree:[[194.2383,2.275]],hello_sniper:[[196.583,.321]],hello_ken:[[196.9737,.357]],hello_emman:[[197.4007,.436]],hello_bourbon:[[197.9066,.582]],hello_harry:[[198.559,.401]],hello_shade:[[199.0304,.402]],hello_william:[[199.5019,.363]],hello_mae:[[199.9346,.341]],hello_kalpe:[[200.346,.242]],hello_calli:[[200.6585,.419]],hello_henry:[[201.1475,.555]],ui_tap:[[201.773,.109],[201.9524,.11]],ui_no:[[202.1324,.277]],ui_pick:[[202.4792,.223],[202.7723,.21]],ui_open:[[203.0528,.176],[203.2988,.168]],ui_paper:[[203.5368,.36],[203.9668,.36]],ui_buy:[[204.3967,.874]],win:[[205.3405,5.154]],lose:[[210.5644,5.444]]};var{min:mc,max:fd,random:pd}=Math,fp={home:[80,1],larchfall:[68.5714,4],rootwater:[70.4348,4],mine:[61.5385,4],row:[64.6154,4],keep:[65.4545,4]},Jv={hit_bolt:3,clash:4,clang:3,thud:3,die_man:4,inkhit:3,cogh:3,crash:3,net:3,hammer:2,ui_tap:2,fall:2,hurt:2,bite:3,cut:3},gc=class{constructor(t){this.v={...t},this.live={},this.n=0,this.last={},this.tr=null,this.lv=0,this.boss=0,this.buf={},this.t=0}wake(){if(this.c){this.c.state!=="running"&&!this.asleep&&this.c.resume().catch(()=>{});return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return;try{this.c=new t({sampleRate:32e3,latencyHint:"interactive"})}catch{this.c=new t}let e=this.c;this.out=e.createDynamicsCompressor(),Object.assign(this.out.threshold,{value:-15}),this.out.ratio.value=5,this.out.attack.value=.004,this.out.release.value=.18,this.out.connect(e.destination),this.sg=e.createGain(),this.mg=e.createGain(),this.mf=e.createBiquadFilter(),this.mf.type="lowpass",this.mf.frequency.value=15e3,this.sg.connect(this.out),this.mg.connect(this.mf),this.mf.connect(this.out),this.set(this.v),e.resume?.().catch(()=>{}),this.get("sfx.mp3").then(i=>this.sheet=i).catch(()=>{}),this.want&&this.music(this.want,this.lv)}async get(t){return this.buf[t]??=ti.bytes(t).then(e=>new Promise((i,n)=>this.c.decodeAudioData(e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength),i,n)))}set(t){if(this.v={...t},!this.c)return;let e=this.c.currentTime;this.sg.gain.setTargetAtTime(t.sfx*t.sfx*1.1,e,.05),this.mg.gain.setTargetAtTime(t.music*t.music*(this.dk?.4:.85),e,.1)}play(t,e=1,i=1,n=0){let r=up[t];if(!r||!this.sheet||this.c.state!=="running"||this.v.sfx<=0||e<.02)return;let o=this.c.currentTime,a=this.live[t]??=[];for(;a.length&&a[0]<o;)a.shift();let l=Jv[t]??4;if(a.length>=l||(this.last[t]||0)>o-.035||this.n>30&&e<.5)return;this.last[t]=o;let c=pd()*r.length|0;r.length>1&&c===a._i&&(c=(c+1)%r.length),a._i=c;let[h,u]=r[c],d=i*(.95+pd()*.1),f=this.c.createBufferSource(),p=this.c.createGain();if(f.buffer=this.sheet,f.playbackRate.value=d,p.gain.value=mc(1.2,e)*(.88+pd()*.2)*(1/(1+a.length*.35)),f.connect(p),n&&this.c.createStereoPanner){let x=this.c.createStereoPanner();x.pan.value=fd(-1,mc(1,n)),p.connect(x),x.connect(this.sg)}else p.connect(this.sg);f.start(o,h+(this.lead||0),u+.05),a.push(o+u/d),this.n++,f.onended=()=>{this.n--,p.disconnect()}}async music(t,e=0){if(this.want=t,this.lv=e,this.boss=0,!this.c||!fp[t])return;if(this.tr?.name===t){this.mix(1.5);return}let[i,n]=fp[t],r=this.tr,o=this.tr={name:t,g:[],s:[]},a=this.c;r&&this.end(r,1.8);try{let l=await this.get(`m_${t}_0.mp3`);if(this.tr!==o)return;let c=a.currentTime+.08;o.t0=c,o.len=i;let h=(u,d,f)=>{let p=a.createBufferSource(),x=a.createGain();p.buffer=u,p.loop=!0,p.loopStart=.25,p.loopEnd=.25+i,x.gain.value=0,p.connect(x),x.connect(this.mg),p.start(f.t,.25+f.o),o.g[d]=x,o.s[d]=p};h(l,0,{t:c,o:0}),this.mix(1.2);for(let u=1;u<n;u++){let d=await this.get(`m_${t}_${u}.mp3`);if(this.tr!==o)return;let f=a.currentTime+.1;h(d,u,{t:f,o:(f-c)%i}),this.mix(1.5)}for(let u of Object.keys(this.buf))u.startsWith("m_")&&!u.startsWith("m_"+t)&&!u.startsWith("m_home")&&delete this.buf[u]}catch{}}end(t,e){let i=this.c.currentTime;t.g.forEach(n=>{n.gain.cancelScheduledValues(i),n.gain.setTargetAtTime(0,i,e/3)}),setTimeout(()=>t.s.forEach(n=>{try{n.stop()}catch{}}),e*1500)}level(t,e){this.lv=t,this.boss=e?1:0,this.mix(e?.8:3)}mix(t){let e=this.tr;if(!e||!this.c)return;let i=this.c.currentTime,n=this.lv,r=this.boss&&e.g[3],o=[r?.15:1,r?0:e.name==="home"?1:mc(1,fd(0,n-.02)*5),r?0:mc(1,fd(0,n-.42)*3),r?1:0];e.g.forEach((a,l)=>{a.gain.cancelScheduledValues(i),a.gain.setTargetAtTime(o[l],i,t/2)})}sting(t){this.play(t,1),this.tr&&(this.lv=0,this.boss=0,this.tr.g.forEach((i,n)=>i.gain.setTargetAtTime(n?0:.35,this.c.currentTime,.5)))}duck(t){this.dk=t,this.set(this.v),this.c&&this.mf.frequency.setTargetAtTime(t?700:15e3,this.c.currentTime,.12)}sleep(t){this.asleep=t,this.c&&(t?this.c.suspend().catch(()=>{}):this.c.resume().catch(()=>{}))}tick(){}async need(){}};var pp=[{at:s=>s.spot(5),text:"This ring of stones is an empty plot. Tap it.",ok:s=>s.hud.menuE&&s.hud.sel===5},{only:"bar",at:s=>s.item("Barracks"),text:"Choose the Barracks. Three soldiers will hold the road.",ok:s=>s.s.towers[5].k,back:s=>!s.hud.menuE},{only:"net",at:s=>s.hud.menuE&&s.hud.sel===3?s.item("Net Post"):s.spot(3),text:"Now a Net Post up here. Nets slow a whole group.",ok:s=>s.s.towers[3].k},{at:s=>s.horn(),text:"Ready? Sound the horn and the first ones come.",ok:s=>s.s.wn>=0},{at:s=>s.hero(0),text:"This is the Sniper. Tap him, then tap the road near your soldiers.",ok:s=>s.s.H[0].ord},{at:s=>s.skill(0),text:"When a skill glows it is ready. Long Shot goes through everyone on the road.",ok:s=>s.cast,wait:s=>s.s.E.length>1},{at:s=>s.call(0),text:"Two villagers will help whenever you ask. Tap this, then the road.",ok:s=>s.men},{at:s=>s.hud.menuE?s.item("up"):s.spot(3),text:"Gold comes from everyone you beat. Tap your Net Post and make it stronger.",ok:s=>s.s.towers[3].lv>0,wait:s=>s.s.gold>=100},{text:"That is all there is to know. Beat the last wave and the road is yours.",ok:()=>!1}],xc=class{constructor(t,e,i){this.app=t,this.hud=e,this.s=i,this.i=-1,this.box=C("div.tut.paper.rise",{style:"left:50%;translate:-50% 0;top:calc(var(--u)*3 + var(--st))"}),this.sp=C("div.spot"),e.root.append(this.sp,this.box),this.next();let n=t.cmd.bind(t);t.cmd=o=>{let a=n(o);return a!==!1&&(o.c==="cast"&&(this.cast=1),o.c==="men"&&(this.men=1)),a},this.undo=()=>t.cmd=r.bind(t);let r=Object.getPrototypeOf(t).cmd}next(){this.i++;let t=pp[this.i];Se(this.box).append(C("div.row.sp",C("span",t.text),ne("Skip",()=>this.end(),{title:"Skip the lesson"}))),this.hud.only=t.only,this.box.classList.remove("rise"),this.box.offsetWidth,this.box.classList.add("rise")}spot(t){let e=this.s.towers[t];return this.hud.B.proj(e.x,e.y+.3,e.z)}mid(t){if(!t)return null;let e=t.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2]}item(t){let e=this.hud.menuE;return e?this.mid(t==="up"?e.querySelector("button"):e.querySelector(`[title="${t}"]`)):null}horn(){return this.mid(this.hud.hn[0]?.el)}hero(t){return this.mid(this.hud.hs[t].face)}skill(t){return this.mid(this.hud.hs[t].sk[0].b)}call(t){return this.mid(this.hud.calls[t].b)}update(){let t=pp[this.i];if(!t||this.done)return;if(t.back?.(this)&&this.i>0&&!t.ok(this)){this.i-=2,this.next();return}let e=t.wait&&!t.wait(this);this.box.style.opacity=e?0:1;let i=!e&&t.at?.(this);this.sp.style.display=i?"":"none",i&&(this.sp.style.left=i[0]+"px",this.sp.style.top=i[1]+"px"),!e&&t.ok(this)&&(this.app.snd("ui_buy"),this.next())}end(){this.done||(this.done=1,mt.lesson=1,Si(),this.undo(),this.app.go("map","larchfall"))}};var Ur=s=>document.querySelector(s),{min:Ms,max:js,round:gS,sin:md,cos:xS}=Math,mp={},Oo=s=>mp[s]??=Gl(s+".pc").catch(t=>{throw delete mp[s],t}),gp=["net","trap","bar","moss","cog","ink"].map(s=>"t_"+s),xp=["f_crew","f_villager","f_soldier","f_shieldman","f_fangirl","f_crow","f_little","f_bear","f_towerdog","bits"],vc=class{constructor(){this.canvas=Ur("#c"),this.ui=Ur("#ui"),this.screen="",this.sp=1,this.snds=new gc(mt.set),C.click=t=>this.snd(t||"ui_tap"),this.u=4,this.err=0}snd(t,e=1){this.snds.play(t,e)}async boot(){let t=matchMedia("(pointer: coarse)").matches,e=navigator.deviceMemory||8;this.mobile=t;let i=mt.set.q==="auto"?mt.autoQ??(t?e<=3?0:1:2):mt.set.q;this.q=i;let n=Ur(".lb i"),r=x=>n.style.transform=`scaleX(${x})`;r(.06);let o;if(window.app&&!document.createElement("canvas").getContext("webgl2")){let x="nogl.js";o=(await import(new URL("tools/"+x,location.href.split("?")[0]).href)).fake(this.canvas),this.flat=1,this.canvas.style.background="url(docs/pictures/battle.jpg) center / cover"}try{this.G=new Vl(this.canvas,{context:o,quality:i,width:innerWidth,height:innerHeight,ratio:this.maxRatio()})}catch(x){throw Ur(".load p").textContent="This browser cannot draw in 3D (WebGL 2). Try another one.",x}this.canvas.addEventListener("webglcontextlost",x=>{x.preventDefault(),location.reload()});let a=0,l=["f_crew","f_villager","f_crow","bits","h_"+mt.heroes[0],"h_"+mt.heroes[1],...gp],c=l.length+4,h=x=>x.then(m=>(r(.06+.9*++a/c),m)),u=h(Vh(i>1?512:256)),d=h(ti.rgba("puff.webp")),f=h(new So(this.G).load("larchfall"));await Promise.all([...l.map(x=>h(Oo(x))),u,d,f]),this.G.U.tM.value=await u;{let x=await d,m=new vi(x);m.minFilter=dn,m.magFilter=we,m.flipY=!1,m.premultiplyAlpha=!1,m.needsUpdate=!0,this.G.U.tP.value=m}this.W=await f,this.resize(),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{this.snds.sleep(document.hidden),document.hidden&&this.screen==="battle"&&!this.net&&this.pause()}),r(1),this.menuWorld(),this.go("home"),Ur(".load").classList.add("bye"),setTimeout(()=>Ur(".load").remove(),800),this.last=performance.now(),requestAnimationFrame(x=>this.frame(x)),addEventListener("pointerdown",()=>this.snds.wake(),{capture:!0}),addEventListener("keydown",()=>this.snds.wake(),{capture:!0});let p=[...xp];for(let x of p)await Oo(x).catch(()=>{})}maxRatio(){let t=devicePixelRatio||1,e=[1,1.35,1.6,2][this.q];return Ms(t,e)*(mt.set.q==="auto"?this.rk??1:1)}resize(){let t=innerWidth,e=innerHeight;!t||!e||(setTimeout(()=>this.cur?._size?.(),0),this.G.resize(t,e,this.maxRatio()),this.u=parseFloat(getComputedStyle(this.ui).fontSize)/3.3||4,this.hud&&this.hud.fit())}applySet(t){if(this.snds.set(mt.set),this.B&&(this.B.o.noShake=!mt.set.shake),t){let e=mt.set.q==="auto"?mt.autoQ??(this.mobile?1:2):mt.set.q;e!==this.q&&(this.reQ=e),this.rk=1,this.resize()}}async world(t){if(this.W?.name===t&&!this.reQ)return this.W;let e=this.reQ;if(this.B?.free(),this.B=null,this.W?.dispose(),this.W=null,e!=null){this.q=e,this.reQ=null,this.G.setQuality(e),this.G.resize(innerWidth,innerHeight,this.maxRatio());let i=await Vh(e>1?512:256);this.G.U.tM.value.dispose(),this.G.U.tM.value=i}return this.W=await new So(this.G).load(t),this.W}worldFor(t){let e=t.h;return{roads:e.roads,routes:e.routes,spots:e.spots,gate:e.gate,bounds:e.bounds,swims:e.swims,wets:e.wets,tap:e.tap||(t.name==="larchfall"?{x:-8.6,z:-1.9}:null)}}menuWorld(){this.B?.free();let t=this.W,e=t.name,i=new Io({map:e,world:this.worldFor(t),mode:"normal",heroes:mt.heroes,seed:3,gold:99999}),n=["bar","net","moss","ink","cog","trap"];i.towers.forEach((r,o)=>{let a=n[(o*5+2)%6];i.cmd({c:"build",i:o,k:a});for(let l=0;l<o*7%4;l++)i.cmd({c:"up",i:o,b:o%2?"a":"b"})}),i.U=i.U.filter(r=>r.hero),i.ev.length=0,i.H.forEach((r,o)=>{let a=Dn[e]?.heroes[o]||Dn.larchfall.heroes[o];r.x=a[0],r.z=a[1],r.dx=a[2],r.dz=a[3]}),this.idle=i,this.B=new zo(this.G,t,i,{noShake:!0,live:0,sfx:()=>{}}),this.B.still=1,this.B.extra=r=>this.stageStep(r);for(let r of this.B.tw)r&&(r.born=9);t.apply(t.look.base),this.stg=null,this.view(this.vw||"home")}view(t){this.vw=t;let e=this.B;if(!e)return;let i=Dn[this.W.name]||Dn.larchfall,n=t==="home"?i.home:i.stage;e.view={...n,p:[...n.p],l:[...n.l],snap:!e.view||e.viewK!==t?1:0,k:2.4},e.viewK=t,this.idle.H.forEach((r,o)=>{let a=i.heroes[o];r.x=a[0]-(t==="home"?0:60)}),t==="home"&&this.stage(null)}async stage(t,e,i="heroes"){let n=this.stgN=(this.stgN||0)+1;if(!t){this.stg?.free?.(),this.stg=null;return}if(this.vw!=="stage"&&this.view("stage"),await Oo(e),await Oo("bits"),n!==this.stgN||!this.B||this.B.viewK!=="stage")return;this.stg?.free?.();let r=this.B,o=(Dn[this.W.name]||Dn.larchfall).at,a=r.y(o[0],o[1])+.02,l,c=1;if(i==="towers"){let h=t.slice(0,-1),u=t.slice(-1),d={i:99,k:h,lv:u<"3"?+u:2,f:u<"3"?null:u,x:o[0],y:a+.33,z:o[1],sk:{},out:0,dark:0,buff:0,dusty:0,crows:u==="b"&&h==="ink"?[{},{},{}]:null};l=new Do(r,d,h+u),l.born=9,l.tower=1,l.s=.74}else l=new ws(r,t==="runner"?"runnera":t,!0,1.25*(i==="heroes"?1.06:Ms(1.05,1.35/js(ke[t==="runner"?"runnera":t].sz[1],ke[t==="runner"?"runnera":t].sz[0]*.8)))),l.x=l.px=o[0],l.z=l.pz=o[1],l.y=a+.36;l.yaw=.5,l.spin=0,l.next=2.5,l.tab=i,this.stg=l,r.fx.burst(o[0],a+.5,o[1],10,{L:.9,s:.07,c:"#ffd873",k:6,add:1,u0:.6,u1:2,v0:.4,v1:1,g:1.2,r:.5})}stageStep(t){let e=this.stg,i=this.B;if(!i)return;let n=Dn[this.W.name]||Dn.larchfall,r=n.at;if(this.vw==="stage"&&ke.b_plinth){this.plRow??=0;let o=i.batch("b_plinth",1);e&&(this.plA=(this.plA||0)+t*.35),i.spin(i.G.free[0]??0,0,1,0,0),i.put(o,r[0],i.y(r[0],r[1])+0,r[1],1.02,this.plA||0,0,i.G.free[0]??0,[0,0,0,0])}if(e){if(e.tower){e.aim=0,e.update(t),(e.next-=t)<0&&(e.next=2.6,e.shoot({}),e.gate());return}if(e.yaw+=t*.35,e.px=e.x,e.pz=e.z,(e.next-=t)<0){let o=["atk","cast","atk2","cast2","roar","win"].filter(a=>e.has(a));e.next=4,e.once(o[(e.i=(e.i??-1)+1)%o.length])}e.go(i.wantWalk?"walk":"idle",t,1,0),e.draw(t,[0,0,0,0]),e.b==="harry"&&i.lampAt(e,"lamp",2,.5,.32,.1),e.b==="boiler"&&i.lampAt(e,"fire",2,.8,.3,.06),e.b==="lantern"&&i.lampAt(e,"lamp",1.6,.55,.26,.07)}}async go(t,e){if(this.prev=this.screen,this.hud&&(this.hud.free(),this.hud=null,this.sim=null,this.les=null),this.over?.remove(),this.over=null,this.cur?.remove(),this.cur=null,t!=="result"&&(this.W?.name!=="larchfall"||!this.B||this.B.o.live||this.reQ)){let i=this.wait();await this.world("larchfall"),this.menuWorld(),i()}this.screen=t,this.paused=!1,this.vw=null,this.cur=pc[t](this,e),t!=="heroes"&&t!=="book"&&this.view("home"),this.ui.append(this.cur),this.snds.music("home",.4)}overlay(t,e){this.over?.remove(),this.over=pc[t](this,e),this.ui.append(this.over)}wait(t=""){let e=C("div.load",C("div.col.ctr",{style:"align-items:center"},C("h2.gold",{style:"font-size:calc(var(--u)*10)"},t||"Parcastle"),C("div.lb",C("i")),C("p.dim.sm",vp[Math.random()*vp.length|0]))),i=e.querySelector("i");document.body.append(e);let n=.1,r=setInterval(()=>{n+=(.95-n)*.12,i.style.transform=`scaleX(${n})`},120);return()=>{clearInterval(r),i.style.transform="scaleX(1)",e.classList.add("bye"),setTimeout(()=>e.remove(),650)}}async battle(t,e,i,n={}){this.args=[t,e,i,n],this.cur?.remove(),this.cur=null,this.over?.remove(),this.over=null,this.hud?.free(),this.hud=null,this.screen="loading";let r=this.wait(ei[t].name);this.snds.wake();try{let o=ei[t],a=new Set([...xp,...gp,...i.map(h=>"h_"+h)]);i.includes("william")&&a.add("f_greg");for(let h of o.waves)for(let u of h)a.add("f_"+(u[0]==="blotlet"?"blot":u[0])),u[0]==="kennel"&&a.add("f_hound");for(let h of o.also||[])a.add(h);this.stg=null;let l=await Promise.all([this.world(t),this.snds.need(t),...[...a].map(Oo)]).then(h=>h[0]);this.B?.free(),l.apply(l.look.base);let c=this.sim=new Io({map:t,world:this.worldFor(l),mode:e,heroes:i,ups:{...n.ups||mt.ups},seed:n.seed||Math.random()*1e9|0,...n.sim});(e==="hard"||e==="endless")&&(c.waitMax=1),this.B=new zo(this.G,l,c,{live:1,noShake:!mt.set.shake,sfx:(h,u,d,f=1,p=1)=>this.at(h,u,d,f,p),say:h=>this.hud?.say(h),paused:()=>this.paused,...Qf[t]||{}}),this.B.prewarm([...new Set(c.waves.flat().map(h=>h[0]))].filter(h=>!Ot[h].boss).flatMap(h=>h==="runner"?["runnera","runnerb"]:h==="blotlet"?[]:[h])),this.hud=new uc(this,this.B,c,{mode:e,...n}),this.acc=0,this.paused=!1,this.screen="battle",this.net&&this.hud.netUi(this.net),this.finishd=0,this.sp=this.net?1:this.sp,this.setSp(),this.snds.music(t,0),this.B.update(0,1),n.lesson?this.les=this.hud.o.lesson=new xc(this,this.hud,c):this.hud.banner(o.name,o.line.split(". ")[0].replace(/\.$/,"")+".",1)}catch(o){console.error(o),r(),this.go("home");return}r(),this.last=performance.now(),!this.net&&this.mobile&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}lesson(){this.battle("larchfall","normal",["sniper","ken"],{lesson:1,sim:{lesson:1}})}cmd(t){return this.net?this.net.send(t):this.sim.cmd(t)}at(t,e,i,n,r){let o=this.B;if(!o)return;let a=o.proj(e,1,i),l=0,c=1;a&&(l=a[0]/o.G.w*2-1,c=1/(1+js(0,Math.abs(l)-1)*2+js(0,Math.abs(a[1]/o.G.h-.5)-.6)*2)*Ms(1.15,24/(o.cam.d+4))),this.snds.play(t,n*c,r,l*.7)}music(t,e){this.snds.level(t,e)}speed(){this.sp=this.sp===1?2:1,this.setSp(),this.snd("ui_tap")}setSp(){let t=this.hud?.bSpeed;t&&(t.firstChild.remove(),t.prepend(ue(this.sp===2?"fast":"play",6.4)))}pause(){this.screen!=="battle"||this.finishd||(this.paused=!this.net,this.overlay("pause"),this.snds.duck(1))}resume(){this.over?.remove(),this.over=null,this.paused=!1,this.snds.duck(0),this.last=performance.now()}again(){this.snds.duck(0);let[t,e,i,n]=this.args;this.battle(t,e,i,{...n,seed:0})}leave(){this.snds.duck(0),this.net?.leave(!0),this.go(this.args[3]?.lesson?"home":"map",this.args[0])}finish(t,e){if(this.finishd||this.sim!==e)return;this.finishd=1;let[i,n,r,o]=this.args,a=mt.maps[i]??={},l={map:i,mode:n,won:t||n==="endless",stars:e.stars(),lives:js(0,e.lives),kills:e.kills,gold:e.earned,wave:e.wn+1,news:[]},c=ac();if(mt.battles++,o.lesson){mt.lesson=1,Si(),this.les?.end();return}if(n==="endless")l.top=js(a.endless||0,e.wn),l.best=e.wn>(a.endless||0),a.endless=l.top;else if(t){n==="normal"?(l.first=!a.normal,a.normal=js(a.normal||0,l.stars)):a.hard=1;let h=ac();if(h>c){for(let d in Ve)Ys[d]===h&&l.news.push(["h_"+d,`${Ve[d].name} joins you.`]);let u=fi[h];u&&ei[u]&&l.news.push(["e_"+ei[u].boss,`The road to ${ei[u].name} is open.`])}}else l.tip=yp[Math.random()*yp.length|0];Si(),this.snds.sting(l.won?"win":"lose"),this.over?.remove(),this.over=null,this.hud.root.classList.add("fade"),this.hud.root.style.display="none",this.cur=pc.result(this,l),this.ui.append(this.cur),this.net?.done()}frame(t){requestAnimationFrame(n=>this.frame(n));let e=Ms(.1,(t-this.last)/1e3);if(this.last=t,!(e>0)||document.hidden)return;this.adapt(e);let i=this.B;if(i)try{if(this.sim&&this.screen==="battle"){if(this.paused)i.update(0,this.acc/Ci);else{let n=this.net?1:this.sp;if(this.net)this.net.pump(e);else{this.acc+=Ms(e,.07)*n;let r=0;for(;this.acc>=Ci&&r++<6;)this.sim.step(),this.acc-=Ci,this.les?.step?.();this.acc>Ci&&(this.acc=Ci)}i.turnStep(e*n),i.update(Ms(e,.07)*n,Ms(1,this.acc/Ci)),this.hud?.update(e)}this.snds.tick(e)}else{let n=i.view;if(n&&this.vw==="home"){let r=t/1e3,o=(Dn[this.W.name]||Dn.larchfall).home;n.p[0]=o.p[0]+md(r*.11)*1.1,n.p[1]=o.p[1]+md(r*.17)*.25,n.l[0]=o.l[0]+md(r*.09)*.5}i.update(e,1),this.snds.tick(e)}}catch(n){this.err++<5&&console.error(n)}}adapt(t){let e=this.ad??={t:0,n:0,bad:0,good:0};if(mt.set.q!=="auto"||this.screen==="loading"||t>.09||(e.t+=t,e.n++,e.t<2))return;let i=e.n/e.t;if(e.t=e.n=0,this.fps=i,i<48){if(e.good=0,++e.bad>=2){e.bad=0;let n=this.rk??1;n>.62?(this.rk=js(.6,n*(i<34?.8:.88)),this.resize()):this.q>0&&i<40&&(mt.autoQ=this.q-1,Si(),this.screen!=="battle"?(this.reQ=this.q-1,this.rk=.9,this.go(this.screen==="result"?"map":this.screen)):this.lite||(this.lite=1,this.G.noMsaa=1,this.resize()))}}else e.bad=0,i>57&&++e.good>6&&(this.rk??1)<1&&(e.good=0,this.rk=Ms(1,(this.rk??1)*1.08),this.resize())}say(t){let e=C("div.waitn.top",C("span",t));this.ui.append(e),setTimeout(()=>e.remove(),3200)}async net_host(){this.net=new Dr(this),await this.net.host()}async net_join(t){this.net=new Dr(this),await this.net.join(t)}},Dn={larchfall:{home:{p:[1.2,2.7,7.9],l:[-1.9,1.9,-2],f:38},stage:{p:[-.4,3.1,8.6],l:[-1.5,2.7,0],f:34},at:[.2,1.9],heroes:[[.2,2.2,.1,1],[1.5,1.7,-.1,1]]}};var vp=["Nets do little harm, but a slowed crowd is a crowd in range.","Ink goes through armour as if it were not there.","Call a wave early and the horn pays you for the time.","Soldiers hold the road. Everything else kills on it.","Brutes hit everyone in front of them. Send one man, not three.","Set where your soldiers stand: just past a bend is best.","Flyers pass every soldier. Nets pull them down.","Heroes heal when nobody is hitting them.","Each place has something you can use. Look for what glints.","A tower sold in the first seconds gives back all of its gold.","Traps wait. Fill the road before the horn."],yp=["Hold them longer in one place, and more towers get to hit them.","Ink for armour, nets for flyers, boulders for crowds.","Two strong towers beat four weak ones.","Spend your stars on the bench before you try again.","Your heroes can stand where the road is thin."];ti.v="?"+(document.documentElement.dataset.v||"0");var _p=new vc;new URLSearchParams(location.search).has("dev")&&(window.app=_p,window.S=mt);_p.boot().catch(s=>{console.error(s);let t=document.querySelector(".load p");t&&(t.textContent=(/webgl/i.test(s.message||"")?"This browser has 3D drawing switched off. Turn on hardware acceleration, or open the page in Chrome, Edge, Firefox or Safari.":"Something did not load. Check your connection and open the page again.")+(window.app?" "+s.message+" "+(s.stack||"").slice(0,600):""))});

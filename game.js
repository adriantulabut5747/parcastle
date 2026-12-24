var tu=0,th=1,eu=2;var ra=1,iu=2,_r=3,cn=0,pi=1,ci=2,Hs=0,wr=1,eh=2,ih=3,nh=4,qn=5;var hn=100,nu=101,su=102,ru=103,Yo=104,Vs=200,dn=201,au=202,ou=203,aa=204,Cn=205,lu=206,cu=207,hu=208,du=209,uu=210,fu=211,pu=212,mu=213,gu=214,xo=0,vo=1,yo=2,hs=3,_o=4,wo=5,So=6,Mo=7,sh=0,bu=1,xu=2,Ln=0,rh=1,ah=2,oh=3,lh=4,ch=5,hh=6,dh=7;var uh=300,Xn=301,xs=302,oa=303,la=304,mr=1e3,wn=1001,Eo=1002,Te=1003,Jo=1004;var fh=1005;var Se=1006,vu=1007;var un=1008;var Ai=1009,ph=1010,mh=1011,Sr=1012,Zo=1013,Fi=1014,Ci=1015,Ni=1016,$o=1017,Qo=1018,Ws=1020,gh=35902,bh=35899,xh=1021,vh=1022,Oi=1023,Mn=1026,Pn=1027,yh=1028,tl=1029,vs=1030,el=1031;var il=1033,ca=33776,ha=33777,da=33778,ua=33779,nl=35840,sl=35841,rl=35842,al=35843,ol=36196,ll=37492,cl=37496,hl=37488,dl=37489,fa=37490,ul=37491,fl=37808,pl=37809,ml=37810,gl=37811,bl=37812,xl=37813,vl=37814,yl=37815,_l=37816,wl=37817,Sl=37818,Ml=37819,El=37820,Tl=37821,Al=36492,kl=36494,Rl=36495,Cl=36283,Ll=36284,pa=36285,Pl=36286;var Wr=2300,To=2301,go=2302,Kc=2303,Yc=2400,Jc=2401,Zc=2402;var yu=3200;var _h=0,_u=1,jn="",Di="srgb",qr="srgb-linear",Xr="linear",xe="srgb";var bo=7680;var wu=519,Su=512,Mu=513,Eu=514,ma=515,Tu=516,Au=517,wh=518,Sh=519,Il=35044,Kn=35048;var ga="300 es",Zi=2e3,jr=2001;function Pp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ip.Float16Array=Float16Array);function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Kr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ku(){let s=Kr("canvas");return s.style.display="block",s}var Cd={},gr=null;function Mh(...s){let t="THREE."+s.shift();gr?gr("log",t,...s):console.log(t,...s)}function Ru(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function jt(...s){s=Ru(s);let t="THREE."+s.shift();if(gr)gr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=Ru(s);let t="THREE."+s.shift();if(gr)gr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Sn(...s){let t=s.join(" ");t in Cd||(Cd[t]=!0,jt(...s))}function Cu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Lu={[xo]:xo,[yo]:So,[_o]:_o,[hs]:wo,[vo]:vo,[So]:yo,[Mo]:Mo,[wo]:hs},En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ec=Math.PI/180,Ao=180/Math.PI;function ba(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xi[s&255]+xi[s>>8&255]+xi[s>>16&255]+xi[s>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]).toLowerCase()}function ue(s,t,e){return Math.max(t,Math.min(e,s))}function Dp(s,t){return(s%t+t)%t}function Tc(s,t,e){return(1-e)*s+e*t}function zl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Eh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Up(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Fp(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Eh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var ae=Ch,Tn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(d!==b||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*b;m<0&&(u=-u,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,o=Math.sin(o*v)/_,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+b*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ac.copy(this).projectOnVector(t),this.sub(Ac)}reflect(t){return this.sub(Ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var W=Lh,Ac=new W,Ld=new Tn,Ph=class Ph{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],b=n[0],m=n[3],g=n[6],v=n[1],_=n[4],y=n[7],T=n[2],w=n[5],x=n[8];return r[0]=a*b+o*v+l*T,r[3]=a*m+o*_+l*w,r[6]=a*g+o*y+l*x,r[1]=c*b+h*v+d*T,r[4]=c*m+h*_+d*w,r[7]=c*g+h*y+d*x,r[2]=u*b+f*v+p*T,r[5]=u*m+f*_+p*w,r[8]=u*g+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return t[0]=d*b,t[1]=(n*c-h*i)*b,t[2]=(o*i-n*a)*b,t[3]=u*b,t[4]=(h*e-n*l)*b,t[5]=(n*r-o*e)*b,t[6]=f*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Sn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return Sn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return Sn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var Kt=Ph,kc=new Kt,Pd=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Id=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let s={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(n.r=Vn(n.r),n.g=Vn(n.g),n.b=Vn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(n.r=pr(n.r),n.g=pr(n.g),n.b=pr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===jn?Xr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[qr]:{primaries:t,whitePoint:i,transfer:Xr,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Di},outputColorSpaceConfig:{drawingBufferColorSpace:Di}},[Di]:{primaries:t,whitePoint:i,transfer:xe,toXYZ:Pd,fromXYZ:Id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Di}}}),s}var de=Np();function Vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var er,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=Kr("canvas")),er.width=t.width,er.height=t.height;let n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vn(e[i]/255)*255):e[i]=Vn(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=ba(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Rc(n[a].image)):r.push(Rc(n[a]))}else r=Rc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Rc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ko.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Bp=0,Cc=new W,yi=class s extends En{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=wn,n=wn,r=Se,a=un,o=Oi,l=Ai,c=s.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ba(),this.name="",this.source=new br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mr:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mr:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=uh;yi.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],b=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(f+1)/2,T=(g+1)/2,w=(h+u)/4,x=(d+b)/4,E=(p+m)/4;return _>y&&_>T?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=w/i,r=x/i):y>T?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=w/n,r=E/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=x/r,n=E/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-b)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var ie=Ih,Ro=class extends En{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new yi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Se,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new br(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ro{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fs=class extends yi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends yi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ko=class Ko{constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,b,m)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,b,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,b=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,b=c*d;e[0]=u+b*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,b=c*d;e[0]=u-b*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,b=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+b,e[1]=l*d,e[5]=b*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,b=o*c;e[0]=l*h,e[4]=b-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-b*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,b=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+b,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=b*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Hp)}lookAt(t,e,i){let n=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),as.crossVectors(i,Ii),as.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),as.crossVectors(i,Ii)),as.normalize(),Wa.crossVectors(Ii,as),n[0]=as.x,n[4]=Wa.x,n[8]=Ii.x,n[1]=as.y,n[5]=Wa.y,n[9]=Ii.y,n[2]=as.z,n[6]=Wa.z,n[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],b=i[6],m=i[10],g=i[14],v=i[3],_=i[7],y=i[11],T=i[15],w=n[0],x=n[4],E=n[8],C=n[12],k=n[1],I=n[5],D=n[9],P=n[13],N=n[2],H=n[6],X=n[10],G=n[14],it=n[3],K=n[7],nt=n[11],St=n[15];return r[0]=a*w+o*k+l*N+c*it,r[4]=a*x+o*I+l*H+c*K,r[8]=a*E+o*D+l*X+c*nt,r[12]=a*C+o*P+l*G+c*St,r[1]=h*w+d*k+u*N+f*it,r[5]=h*x+d*I+u*H+f*K,r[9]=h*E+d*D+u*X+f*nt,r[13]=h*C+d*P+u*G+f*St,r[2]=p*w+b*k+m*N+g*it,r[6]=p*x+b*I+m*H+g*K,r[10]=p*E+b*D+m*X+g*nt,r[14]=p*C+b*P+m*G+g*St,r[3]=v*w+_*k+y*N+T*it,r[7]=v*x+_*I+y*H+T*K,r[11]=v*E+_*D+y*X+T*nt,r[15]=v*C+_*P+y*G+T*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],b=t[7],m=t[11],g=t[15],v=l*f-c*u,_=o*f-c*d,y=o*u-l*d,T=a*f-c*h,w=a*u-l*h,x=a*d-o*h;return e*(b*v-m*_+g*y)-i*(p*v-m*T+g*w)+n*(p*_-b*T+g*x)-r*(p*y-b*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],b=t[13],m=t[14],g=t[15],v=e*o-i*a,_=e*l-n*a,y=e*c-r*a,T=i*l-n*o,w=i*c-r*o,x=n*c-r*l,E=h*b-d*p,C=h*m-u*p,k=h*g-f*p,I=d*m-u*b,D=d*g-f*b,P=u*g-f*m,N=v*P-_*D+y*I+T*k-w*C+x*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/N;return t[0]=(o*P-l*D+c*I)*H,t[1]=(n*D-i*P-r*I)*H,t[2]=(b*x-m*w+g*T)*H,t[3]=(u*w-d*x-f*T)*H,t[4]=(l*k-a*P-c*C)*H,t[5]=(e*P-n*k+r*C)*H,t[6]=(m*y-p*x-g*_)*H,t[7]=(h*x-u*y+f*_)*H,t[8]=(a*D-o*k+c*E)*H,t[9]=(i*k-e*D-r*E)*H,t[10]=(p*w-b*y+g*v)*H,t[11]=(d*y-h*w-f*v)*H,t[12]=(o*C-a*I-l*E)*H,t[13]=(e*I-i*C+n*E)*H,t[14]=(b*_-p*T-m*v)*H,t[15]=(h*T-d*_+u*v)*H,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,b=a*h,m=a*d,g=o*d,v=l*c,_=l*h,y=l*d,T=i.x,w=i.y,x=i.z;return n[0]=(1-(b+g))*T,n[1]=(f+y)*T,n[2]=(p-_)*T,n[3]=0,n[4]=(f-y)*w,n[5]=(1-(u+g))*w,n[6]=(m+v)*w,n[7]=0,n[8]=(p+_)*x,n[9]=(m-v)*x,n[10]=(1-(u+b))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ir.set(n[0],n[1],n[2]).length(),o=ir.set(n[4],n[5],n[6]).length(),l=ir.set(n[8],n[9],n[10]).length();r<0&&(a=-a),nn.copy(this);let c=1/a,h=1/o,d=1/l;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=h,nn.elements[5]*=h,nn.elements[6]*=h,nn.elements[8]*=d,nn.elements[9]*=d,nn.elements[10]*=d,e.setFromRotationMatrix(nn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Zi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,b;if(l)p=r/(a-r),b=a*r/(a-r);else if(o===Zi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===jr)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Zi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,b;if(l)p=1/(a-r),b=a/(a-r);else if(o===Zi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===jr)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ko.prototype.isMatrix4=!0;var Fe=Ko,ir=new W,nn=new Fe,Gp=new W(0,0,0),Hp=new W(1,1,1),as=new W,Wa=new W,Ii=new W,zd=new Fe,Dd=new Tn,ds=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ds.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,Ud=new W,nr=new Tn,Nn=new Fe,qa=new W,Br=new W,Wp=new W,qp=new Tn,Fd=new W(1,0,0),Nd=new W(0,1,0),Od=new W(0,0,1),Bd={type:"added"},Xp={type:"removed"},sr={type:"childadded",child:null},Lc={type:"childremoved",child:null},Pc=!0,Ic=!0,An=class s extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ba(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new W,e=new ds,i=new Tn,n=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Kt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Ud.copy(t).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qa.copy(t):qa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Br,qa,this.up):Nn.lookAt(qa,Br,this.up),this.quaternion.setFromRotationMatrix(Nn),n&&(Nn.extractRotation(n.matrixWorld),nr.setFromRotationMatrix(Nn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bd),sr.child=t,this.dispatchEvent(sr),sr.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xp),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bd),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,Wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Sn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Sn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=t}};An.DEFAULT_UP=new W(0,1,0);var Us=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Us,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Us,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Us,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),g=this._getHandJoint(c,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Us;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sn={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function zc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var me=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=de.workingColorSpace){if(t=Dp(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return de.colorSpaceToWorking(this,n),this}setStyle(t,e=Di){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Di){let i=Pu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Di){return de.workingToColorSpace(vi.copy(this),t),Math.round(ue(vi.r*255,0,255))*65536+Math.round(ue(vi.g*255,0,255))*256+Math.round(ue(vi.b*255,0,255))}getHexString(t=Di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(vi.copy(this),e);let i=vi.r,n=vi.g,r=vi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=Di){de.workingToColorSpace(vi.copy(this),t);let e=vi.r,i=vi.g,n=vi.b;return t!==Di?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(sn),this.setHSL(sn.h+t,sn.s+e,sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(sn),t.getHSL(Ls),sn.s===0&&(sn.h=Ls.h),Ls.s===0&&(Ls.h=sn.h);let i=Tc(sn.h,Ls.h,e),n=Tc(sn.s,Ls.s,e),r=Tc(sn.l,Ls.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new me;me.NAMES=Pu;var Wn=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ds,this.environmentIntensity=1,this.environmentRotation=new ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rn=new W,On=new W,Dc=new W,Bn=new W,rr=new W,ar=new W,Gd=new W,Uc=new W,Fc=new W,Nc=new W,Oc=new ie,Bc=new ie,Gc=new ie,Jr=class s{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),rn.subVectors(t,e),n.cross(rn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){rn.subVectors(n,e),On.subVectors(i,e),Dc.subVectors(t,e);let a=rn.dot(rn),o=rn.dot(On),l=rn.dot(Dc),c=On.dot(On),h=On.dot(Dc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Oc.setScalar(0),Bc.setScalar(0),Gc.setScalar(0),Oc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,i),Gc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(Bc,r.y),a.addScaledVector(Gc,r.z),a}static isFrontFacing(t,e,i,n){return rn.subVectors(i,e),On.subVectors(t,e),rn.cross(On).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),rn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;rr.subVectors(n,i),ar.subVectors(r,i),Uc.subVectors(t,i);let l=rr.dot(Uc),c=ar.dot(Uc);if(l<=0&&c<=0)return e.copy(i);Fc.subVectors(t,n);let h=rr.dot(Fc),d=ar.dot(Fc);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(rr,a);Nc.subVectors(t,r);let f=rr.dot(Nc),p=ar.dot(Nc);if(p>=0&&f<=p)return e.copy(r);let b=f*c-l*p;if(b<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ar,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return Gd.subVectors(r,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(Gd,o);let g=1/(m+b+u);return a=b*g,o=u*g,e.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},us=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(an.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(an.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=an.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,an):an.fromBufferAttribute(r,a),an.applyMatrix4(t.matrixWorld),this.expandByPoint(an);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,an),an.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),ja.subVectors(this.max,Gr),or.subVectors(t.a,Gr),lr.subVectors(t.b,Gr),cr.subVectors(t.c,Gr),!Hc(Kp,or,lr,cr,ja)))return!1;os.subVectors(lr,or),ls.subVectors(cr,lr),Ps.subVectors(or,cr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Ps.z,Ps.y,os.z,0,-os.x,ls.z,0,-ls.x,Ps.z,0,-Ps.x,-os.y,os.x,0,-ls.y,ls.x,0,-Ps.y,Ps.x,0];return Hc(e,or,lr,cr,ja)?(Ka.crossVectors(os,ls),e=[Ka.x,Ka.y,Ka.z],Hc(e,or,lr,cr,ja)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,an).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(an).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gn=[new W,new W,new W,new W,new W,new W,new W,new W],an=new W,Xa=new us,or=new W,lr=new W,cr=new W,os=new W,ls=new W,Ps=new W,Gr=new W,ja=new W,Ka=new W,Is=new W,Kp=[1,0,0,0,1,0,0,0,1];function Hc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Is.fromArray(s,r);let o=n.x*Math.abs(Is.x)+n.y*Math.abs(Is.y)+n.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new W,Ya=new ae,Yp=0,$t=class extends En{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Il,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?Eh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Up(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.array)}};var Zr=class extends $t{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends $t{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ti=class extends $t{constructor(t,e,i){super(new Float32Array(t),e,i)}},Jp=new us,Hr=new W,Vc=new W,li=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Hr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(Vc)),this.expandByPoint(Hr.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zp=0,Ji=new Fe,Wc=new An,hr=new W,zi=new us,Vr=new us,yn=new W,Ja=new W,Za=new W,We=class s extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=ba(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?$r:Zr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,e,i){return Ji.makeTranslation(t,e,i),this.applyMatrix4(Ji),this}scale(t,e,i){return Ji.makeScale(t,e,i),this.applyMatrix4(Ji),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ti(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];zi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,zi.min),Za.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(Za)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ja.addVectors(zi.min,Vr.min),Za.addVectors(zi.max,Vr.max),zi.expandByPoint(Ja),zi.expandByPoint(Za)):(zi.expandByPoint(Vr.min),zi.expandByPoint(Vr.max))}zi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)yn.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(yn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yn.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),yn.add(hr)),n=Math.max(n,i.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new W,l[C]=new W;let h=new W,d=new W,u=new W,f=new ae,p=new ae,b=new ae,m=new W,g=new W;function v(C,k,I){c[C]=c[k]=c[I]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,k),u.fromBufferAttribute(i,I),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,k),b.fromBufferAttribute(r,I),d.sub(h),u.sub(h),p.sub(f),b.sub(f);let D=1/(p.x*b.y-b.x*p.y);isFinite(D)&&(m.copy(d).multiplyScalar(b.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(D),o[C].add(m),o[k].add(m),o[I].add(m),l[C].add(g),l[k].add(g),l[I].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,k=_.length;C<k;++C){let I=_[C],D=I.start,P=I.count;for(let N=D,H=Math.min(t.count,D+P);N<H;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new W,T=new W,w=new W,x=new W;function E(C){w.fromBufferAttribute(n,C),x.copy(w);let k=o[C];y.copy(k),y.sub(w.multiplyScalar(w.dot(k))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),T.crossVectors(x,k);let D=T.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,D)}for(let C=0,k=i.count;C<k;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,d=new W;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new $t(u,h,d)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qc=new W,$p=new W,Qp=new Kt,on=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=qc.subVectors(i,e).cross($p.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(qc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Qp.getNormalMatrix(t),n=this.coplanarPoint(qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},tm=0,Ns=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=ba(),this.name="",this.type="Material",this.blending=wr,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=aa,this.blendDst=Cn,this.blendEquation=hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new on().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hn=new W,Xc=new W,$a=new W,Qa=new W,Lo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Xc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Qa.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Qa.dot(this.direction),l=-Qa.dot($a),c=Qa.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Xc).addScaledVector($a,u),f}intersectSphere(t,e){if(t.radius<0)return null;Hn.subVectors(t.center,this.origin);let i=Hn.dot(this.direction),n=Hn.dot(Hn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,b=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,_=i.z-a.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(h),x,E,C,k,I,D,P,N,H,X,G,it;if(y>=T&&y>=w?(C=l,D=d,H=p,it=g,l>=0?(x=c,E=h,k=u,I=f,P=b,N=m,X=v,G=_):(x=h,E=c,k=f,I=u,P=m,N=b,X=_,G=v)):T>=w?(C=c,D=u,H=b,it=v,c>=0?(x=h,E=l,k=f,I=d,P=m,N=p,X=_,G=g):(x=l,E=h,k=d,I=f,P=p,N=m,X=g,G=_)):(C=h,D=f,H=m,it=_,h>=0?(x=l,E=c,k=d,I=u,P=p,N=b,X=g,G=v):(x=c,E=l,k=u,I=d,P=b,N=p,X=v,G=g)),C===0)return null;let K=x/C,nt=E/C,St=1/C,At=k-K*D,re=I-nt*D,tt=P-K*H,yt=N-nt*H,Rt=X-K*it,Ot=G-nt*it,_t=Rt*yt-Ot*tt,Zt=At*Ot-re*Rt,je=tt*re-yt*At;if(n){if(_t<0||Zt<0||je<0)return null}else if((_t<0||Zt<0||je<0)&&(_t>0||Zt>0||je>0))return null;let Gt=_t+Zt+je;if(Gt===0)return null;let ye=St*(_t*D+Zt*H+je*it);return(Gt>0?ye<0:ye>0)?null:this.at(ye/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Po=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ds,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Hd=new Fe,zs=new Lo,to=new li,Vd=new W,eo=new W,io=new W,no=new W,Wd=new W,qd=new W,Xd=new W,so=new ae,ro=new ae,ao=new ae,jc=new ie,oo=new ie,jd=new W,lo=new W,He=class extends An{constructor(t=new We,e=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){oo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(jc.fromBufferAttribute(a[c],e),o?oo.addScaledVector(jc,d):oo.addScaledVector(jc.sub(i),d))}i.add(oo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(to.containsPoint(zs.origin)===!1&&(zs.intersectSphere(to,Vd)===null||zs.origin.distanceToSquared(Vd)>(t.far-t.near)**2))&&(Hd.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Hd),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=_;y<T;y+=3){let w=o.getX(y),x=o.getX(y+1),E=o.getX(y+2);n=co(this,g,t,i,c,h,d,w,x,E),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);n=co(this,a,t,i,c,h,d,v,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,b=u.length;p<b;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=_;y<T;y+=3){let w=y,x=y+1,E=y+2;n=co(this,g,t,i,c,h,d,w,x,E),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=m,_=m+1,y=m+2;n=co(this,a,t,i,c,h,d,v,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function em(s,t,e,i,n,r,a,o){let l;if(t.side===pi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===cn,o),l===null)return null;lo.copy(o),lo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(lo);return c<e.near||c>e.far?null:{distance:c,point:lo.clone(),object:s}}function co(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,eo),s.getVertexAttribute("position",l,io),s.getVertexAttribute("position",c,no);let h=em(s,t,e,i,eo,io,no,jd);if(h){let d=new W;Jr.getBarycoord(jd,eo,io,no,d),n&&(s.getVertexAttribute("uv",o,so),s.getVertexAttribute("uv",l,ro),s.getVertexAttribute("uv",c,ao),h.uv=new ae().addScaledVector(so,d.x).addScaledVector(ro,d.y).addScaledVector(ao,d.z)),r&&(s.getVertexAttribute("uv1",o,so),s.getVertexAttribute("uv1",l,ro),s.getVertexAttribute("uv1",c,ao),h.uv1=new ae().addScaledVector(so,d.x).addScaledVector(ro,d.y).addScaledVector(ao,d.z)),a&&(s.getVertexAttribute("normal",o,Wd),s.getVertexAttribute("normal",l,qd),s.getVertexAttribute("normal",c,Xd),h.normal=new W().addScaledVector(Wd,d.x).addScaledVector(qd,d.y).addScaledVector(Xd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};Jr.getNormal(eo,io,no,u.normal),h.face=u,h.barycoord=d}return h}var Os=class extends yi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Te,h=Te,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class extends $t{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Ds=new li,im=new ae(.5,.5),ho=new W,Bs=class{constructor(t=new on,e=new on,i=new on,n=new on,r=new on,a=new on){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],v=r[12],_=r[13],y=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-p,T-v).normalize(),n[1].setComponents(c+a,f+h,g+p,T+v).normalize(),n[2].setComponents(c+o,f+d,g+b,T+_).normalize(),n[3].setComponents(c-o,f-d,g-b,T-_).normalize(),i)n[4].setComponents(l,u,m,y).normalize(),n[5].setComponents(c-l,f-u,g-m,T-y).normalize();else if(n[4].setComponents(c-l,f-u,g-m,T-y).normalize(),e===Zi)n[5].setComponents(c+l,f+u,g+m,T+y).normalize();else if(e===jr)n[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=im.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ho.x=n.normal.x>0?t.max.x:t.min.x,ho.y=n.normal.y>0?t.max.y:t.min.y,ho.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kd=new Fe,Io=class s{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Kd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Bs),i[n].setFromProjectionMatrix(Kd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Bs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Qr=class extends yi{constructor(t=[],e=Xn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ln=class extends yi{constructor(t,e,i=Fi,n,r,a,o=Te,l=Te,c,h=Mn,d=1){if(h!==Mn&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ta=class extends ln{constructor(t,e=Fi,i=Xn,n,r,a=Te,o=Te,l,c=Mn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ea=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},vr=class s extends We{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ti(c,3)),this.setAttribute("normal",new Ti(h,3)),this.setAttribute("uv",new Ti(d,2));function p(b,m,g,v,_,y,T,w,x,E,C){let k=y/x,I=T/E,D=y/2,P=T/2,N=w/2,H=x+1,X=E+1,G=0,it=0,K=new W;for(let nt=0;nt<X;nt++){let St=nt*I-P;for(let At=0;At<H;At++){let re=At*k-D;K[b]=re*v,K[m]=St*_,K[g]=N,c.push(K.x,K.y,K.z),K[b]=0,K[m]=0,K[g]=w>0?1:-1,h.push(K.x,K.y,K.z),d.push(At/x),d.push(1-nt/E),G+=1}}for(let nt=0;nt<E;nt++)for(let St=0;St<x;St++){let At=u+St+H*nt,re=u+St+H*(nt+1),tt=u+(St+1)+H*(nt+1),yt=u+(St+1)+H*nt;l.push(At,re,yt),l.push(re,tt,yt),it+=6}o.addGroup(f,it,C),f+=it,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ia=class s extends We{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],b=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let _=0;_<c;_++){let y=_*d-r;p.push(y,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let _=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),w=v+1+c*g;f.push(_,y,w),f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(b,3)),this.setAttribute("uv",new Ti(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var na=class s extends We{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new W,u=new W,f=[],p=[],b=[],m=[];for(let g=0;g<=i;g++){let v=[],_=g/i,y=a+_*o,T=t*Math.cos(y),w=Math.sqrt(t*t-T*T),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let C=E/e,k=n+C*r;d.x=-w*Math.cos(k),d.y=T,d.z=w*Math.sin(k),p.push(d.x,d.y,d.z),u.copy(d).normalize(),b.push(u.x,u.y,u.z),m.push(C+x,1-_),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let _=h[g][v+1],y=h[g][v],T=h[g+1][v],w=h[g+1][v+1];(g!==0||a>0)&&f.push(_,y,w),(g!==i-1||l<Math.PI)&&f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Ti(p,3)),this.setAttribute("normal",new Ti(b,3)),this.setAttribute("uv",new Ti(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function qs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Yd(n))n.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Yd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function _i(s){let t={};for(let e=0;e<s.length;e++){let i=qs(s[e]);for(let n in i)t[n]=i[n]}return t}function Yd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function nm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Th(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var Iu={clone:qs,merge:_i},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new me().setHex(n.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(n.value);break;case"v3":this.uniforms[i].value=new W().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fs=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zo=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Do=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function dr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function uo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ps=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends ps{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jc:r=t,o=2*e-i;break;case Zc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jc:a=t,l=2*i-e;break;case Zc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),b=p*p,m=b*p,g=-u*m+2*u*b-u*p,v=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*p+1,_=(-1-f)*m+(1.5+f)*b+.5*p,y=f*m-f*b;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+_*a[l+T]+y*a[d+T];return r}},Fo=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},No=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Oo=class extends ps{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),b=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let b=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],_=d[g+1],y=t*u+p*2,T=h[y],w=h[y+1],x=om(i,e,v,T,n);r[p]=zu(x,b,_,w,m)}return r}};function zu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function am(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function om(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=zu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=am(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),uo(t.settings)&&(i.settings={inTangents:dr(t.settings.inTangents,Array),outTangents:dr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Wr:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case Kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;uo(this.settings)&&(Jd(this.settings.inTangents,t),Jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;uo(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Wt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&zp(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let b=e[d+p];if(b!==e[u+p]||b!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,uo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Jd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Zd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=To;var ms=class extends Ui{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Wr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Bo.prototype.ValueTypeName="color";var Go=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Go.prototype.ValueTypeName="number";var Ho=class extends ps{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Ui{constructor(t,e,i){super(t,e,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Wr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends Ui{constructor(t,e,i,n){super(t,e,i,n)}};Vo.prototype.ValueTypeName="vector";var Wo=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Du=new Wo,qo=class{constructor(t){this.manager=t!==void 0?t:Du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=new W,po=new Tn,_n=new W,Gs=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fo,po,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,_n.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(fo,po,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,_n.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},cs=new W,$d=new ae,Qd=new ae,Ei=class extends Gs{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ec*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,$d,Qd),e.subVectors(Qd,$d)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ec*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xo=class extends Gs{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var bs=class extends We{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ur=-90,fr=1,yr=class extends An{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ei(ur,fr,t,e);n.layers=this.layers,this.add(n);let r=new Ei(ur,fr,t,e);r.layers=this.layers,this.add(r);let a=new Ei(ur,fr,t,e);a.layers=this.layers,this.add(a);let o=new Ei(ur,fr,t,e);o.layers=this.layers,this.add(o);let l=new Ei(ur,fr,t,e);l.layers=this.layers,this.add(l);let c=new Ei(ur,fr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},jo=class extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",lm=new RegExp("["+Ah+"]","g"),kh="[^"+Ah+"]",cm="[^"+Ah.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",kh),dm=/(WCOD+)?/.source.replace("WCOD",cm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),pm=new RegExp("^"+hm+dm+um+fm+"$"),mm=["material","materials","bones","map"],mo=["__proto__","constructor","prototype"],$c=class{constructor(t,e,i){let n=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(t){let e=pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);mm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(mo.includes(i)||mo.includes(e.objectIndex)||mo.includes(n)||mo.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=$c;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var zh=class zh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};zh.prototype.isMatrix2=!0;var Qc=zh;function Rh(s,t,e,i){let n=gm(i);switch(e){case xh:return s*t;case yh:return s*t/n.components*n.byteLength;case tl:return s*t/n.components*n.byteLength;case vs:return s*t*2/n.components*n.byteLength;case el:return s*t*2/n.components*n.byteLength;case vh:return s*t*3/n.components*n.byteLength;case Oi:return s*t*4/n.components*n.byteLength;case il:return s*t*4/n.components*n.byteLength;case ca:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case da:case ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sl:case al:return Math.max(s,16)*Math.max(t,8)/4;case nl:case rl:return Math.max(s,8)*Math.max(t,8)/2;case ol:case ll:case hl:case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cl:case fa:case ul:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Al:case kl:case Rl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Cl:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*8;case pa:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(s){switch(s){case Ai:case ph:return{byteLength:1,components:1};case Sr:case mh:case Ni:return{byteLength:2,components:1};case $o:case Qo:return{byteLength:2,components:4};case Fi:case Zo:case Ci:return{byteLength:4,components:1};case gh:case bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function xm(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,d);else{u.sort(n);let f=0;for(let p=1;p<u.length;p++){let b=u[f],m=u[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,b=u.length;p<b;p++){let m=u[p];s.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ym=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hm=`#define PI 3.141592653589793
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ANISOTROPY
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
#endif`,d0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
}`,b0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k0=`#if defined( USE_POINTS_UV )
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
#endif`,R0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,sg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,lg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,zg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Wg=`#define TOON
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
}`,qg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:vm,alphahash_pars_fragment:ym,alphamap_fragment:_m,alphamap_pars_fragment:wm,alphatest_fragment:Sm,alphatest_pars_fragment:Mm,aomap_fragment:Em,aomap_pars_fragment:Tm,batching_pars_vertex:Am,batching_vertex:km,begin_vertex:Rm,beginnormal_vertex:Cm,bsdfs:Lm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Fm,color_fragment:Nm,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:Gm,common:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Wm,displacementmap_vertex:qm,emissivemap_fragment:Xm,emissivemap_pars_fragment:jm,colorspace_fragment:Km,colorspace_pars_fragment:Ym,envmap_fragment:Jm,envmap_common_pars_fragment:Zm,envmap_pars_fragment:$m,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:i0,fog_fragment:n0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:d0,lights_toon_pars_fragment:u0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:b0,lights_fragment_maps:x0,lights_fragment_end:v0,lightprobes_pars_fragment:y0,logdepthbuf_fragment:_0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:M0,map_fragment:E0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:k0,metalnessmap_fragment:R0,metalnessmap_pars_fragment:C0,morphinstance_vertex:L0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:z0,morphtarget_vertex:D0,normal_fragment_begin:U0,normal_fragment_maps:F0,normal_pars_fragment:N0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:q0,opaque_fragment:X0,packing:j0,premultiplied_alpha_fragment:K0,project_vertex:Y0,dithering_fragment:J0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:tg,shadowmap_pars_vertex:eg,shadowmap_vertex:ig,shadowmask_pars_fragment:ng,skinbase_vertex:sg,skinning_pars_vertex:rg,skinning_vertex:ag,skinnormal_vertex:og,specularmap_fragment:lg,specularmap_pars_fragment:cg,tonemapping_fragment:hg,tonemapping_pars_fragment:dg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:pg,uv_pars_vertex:mg,uv_vertex:gg,worldpos_vertex:bg,background_vert:xg,background_frag:vg,backgroundCube_vert:yg,backgroundCube_frag:_g,cube_vert:wg,cube_frag:Sg,depth_vert:Mg,depth_frag:Eg,distance_vert:Tg,distance_frag:Ag,equirect_vert:kg,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Lg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:zg,meshlambert_frag:Dg,meshmatcap_vert:Ug,meshmatcap_frag:Fg,meshnormal_vert:Ng,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:Gg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:Wg,meshtoon_frag:qg,points_vert:Xg,points_frag:jg,shadow_vert:Kg,shadow_frag:Yg,sprite_vert:Jg,sprite_frag:Zg},ya=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Qr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new vr(5,5,5),r=new Rn({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:Hs});r.uniforms.tEquirect.value=e;let a=new He(n,r),o=e.minFilter;return e.minFilter===un&&(e.minFilter=Se),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new He(new vr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Xn||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nl(s,t,e){return new ya(s,{minFilter:un,generateMipmaps:t,type:Ni,colorSpace:qr,depthBuffer:e})}function Er(s,t,e){return new Rn({name:s,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:pi,blending:Hs,depthTest:!1,depthWrite:!1})}function Uu(s){return Er(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fu(s){return Er(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $g=256,Nu=256,Qg=512,Fh=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(zl(6/r),16),$g),o=Math.min(2*a,Nu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Nl(a,!1,!1),i.texture.minFilter=Se);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=t1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Xn||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(zl(n),Nu),Qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function t1(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},zn={basic:{uniforms:_i([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:_i([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new me(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:_i([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:_i([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:_i([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new me(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:_i([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:_i([vt.points,vt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:_i([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:_i([vt.common,vt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:_i([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:_i([vt.sprite,vt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:_i([vt.common,vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:_i([vt.lights,vt.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};zn.physical={uniforms:_i([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Dl={r:0,b:0,g:0},e1=new Fe,rf=new Kt;rf.set(-1,0,0,0,1,0,0,0,1);function i1(s,t,e,i,n,r){let a=new me(0),o=n===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function b(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Xn||x===xs||x===oa||x===la)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=t.get(w)}return w}function m(T){let w=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let E=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==E){let C=w.image;if(!(C&&(w.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new Fh(s)),x.renderTarget=p.fromTexture(w,E,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(T){let w=!1,x=b(T);x===null?_(a,o):x&&x.isColor&&(_(x,1),w=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(T,w){let x=b(w);x&&x.isCubeTexture?(c===void 0&&(c=new He(new vr(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:qs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rf),c.material.toneMapped=de.getTransfer(x.colorSpace)!==xe,(h!==x||d!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new He(new ia(2,2),new Rn({name:"BackgroundMaterial",uniforms:qs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=de.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function _(T,w){T.getRGB(Dl,Th(s)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,w,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,_(a,o)},render:g,addToRenderList:v,dispose:y}}function n1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(I,D,P,N,H){let X=!1,G=d(I,N,P,D);r!==G&&(r=G,c(r.object)),X=f(I,N,P,H),X&&p(I,N,P,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(I,D,P,N),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,D,P,N){let H=N.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let G=I.isInstancedMesh===!0?I.id:0,it=X[G];it===void 0&&(it={},X[G]=it);let K=it[P.id];K===void 0&&(K={},it[P.id]=K);let nt=K[H];return nt===void 0&&(nt=u(l()),K[H]=nt),nt}function u(I){let D=[],P=[],N=[];for(let H=0;H<e;H++)D[H]=0,P[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:P,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,D,P,N){let H=r.attributes,X=D.attributes,G=0,it=P.getAttributes();for(let K in it)if(it[K].location>=0){let St=H[K],At=X[K];if(At===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(At=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(At=I.instanceColor)),St===void 0||St.attribute!==At||At&&St.data!==At.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function p(I,D,P,N){let H={},X=D.attributes,G=0,it=P.getAttributes();for(let K in it)if(it[K].location>=0){let St=X[K];St===void 0&&(K==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),K==="instanceColor"&&I.instanceColor&&(St=I.instanceColor));let At={};At.attribute=St,St&&St.data&&(At.data=St.data),H[K]=At,G++}r.attributes=H,r.attributesNum=G,r.index=N}function b(){let I=r.newAttributes;for(let D=0,P=I.length;D<P;D++)I[D]=0}function m(I){g(I,0)}function g(I,D){let P=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;P[I]=1,N[I]===0&&(s.enableVertexAttribArray(I),N[I]=1),H[I]!==D&&(s.vertexAttribDivisor(I,D),H[I]=D)}function v(){let I=r.newAttributes,D=r.enabledAttributes;for(let P=0,N=D.length;P<N;P++)D[P]!==I[P]&&(s.disableVertexAttribArray(P),D[P]=0)}function _(I,D,P,N,H,X,G){G===!0?s.vertexAttribIPointer(I,D,P,H,X):s.vertexAttribPointer(I,D,P,N,H,X)}function y(I,D,P,N){b();let H=N.attributes,X=P.getAttributes(),G=D.defaultAttributeValues;for(let it in X){let K=X[it];if(K.location>=0){let nt=H[it];if(nt===void 0&&(it==="instanceMatrix"&&I.instanceMatrix&&(nt=I.instanceMatrix),it==="instanceColor"&&I.instanceColor&&(nt=I.instanceColor)),nt!==void 0){let St=nt.normalized,At=nt.itemSize,re=t.get(nt);if(re===void 0)continue;let tt=re.buffer,yt=re.type,Rt=re.bytesPerElement,Ot=yt===s.INT||yt===s.UNSIGNED_INT||nt.gpuType===Zo;if(nt.isInterleavedBufferAttribute){let _t=nt.data,Zt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,je=nt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Gt=0;Gt<K.locationSize;Gt++)g(K.location+Gt,_t.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Gt=0;Gt<K.locationSize;Gt++)m(K.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Gt=0;Gt<K.locationSize;Gt++)_(K.location+Gt,At/K.locationSize,yt,St,Zt*Rt,(je+At/K.locationSize*Gt)*Rt,Ot)}else{if(nt.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)g(K.location+_t,nt.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let _t=0;_t<K.locationSize;_t++)m(K.location+_t);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let _t=0;_t<K.locationSize;_t++)_(K.location+_t,At/K.locationSize,yt,St,At*Rt,At/K.locationSize*_t*Rt,Ot)}}else if(G!==void 0){let St=G[it];if(St!==void 0)switch(St.length){case 2:s.vertexAttrib2fv(K.location,St);break;case 3:s.vertexAttrib3fv(K.location,St);break;case 4:s.vertexAttrib4fv(K.location,St);break;default:s.vertexAttrib1fv(K.location,St)}}}}v()}function T(){C();for(let I in i){let D=i[I];for(let P in D){let N=D[P];for(let H in N){let X=N[H];for(let G in X)h(X[G].object),delete X[G];delete N[H]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let P in D){let N=D[P];for(let H in N){let X=N[H];for(let G in X)h(X[G].object),delete X[G];delete N[H]}}delete i[I.id]}function x(I){for(let D in i){let P=i[D];for(let N in P){let H=P[N];if(H[I.id]===void 0)continue;let X=H[I.id];for(let G in X)h(X[G].object),delete X[G];delete H[I.id]}}}function E(I){for(let D in i){let P=i[D],N=I.isInstancedMesh===!0?I.id:0,H=P[N];if(H!==void 0){for(let X in H){let G=H[X];for(let it in G)h(G[it].object),delete G[it];delete H[X]}delete P[N],Object.keys(P).length===0&&delete i[D]}}}function C(){k(),a=!0,r!==n&&(r=n,c(r.object))}function k(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:k,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function s1(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r1(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Oi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ai&&x!==Ci&&!E&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:T,samples:w}}function a1(s){let t=this,e=null,i=0,n=!1,r=!1,a=new on,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,_,f);for(let T=0;T!==_;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=l.value,p!==!0||m===null){let g=f+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=f;_!==b;++_,y+=4)a.copy(d[_]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var Ou=256,o1=3,l1=20,af=256,of=16,c1=3,h1=new W,d1=new me,Ol=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=h1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(d1));let m=new yr(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ou,zl(t))}_fromTexture(t,e){t.mapping===Xn||t.mapping===xs?this._setSize(t.image.length===0?Ou:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nl(t,!1,!1),i=Math.log2(t)-o1;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=u1(),this._integrationMaterial=f1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/of);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-c1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(af*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=p1());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function u1(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function f1(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function p1(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l1}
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
	`)}function m1(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===oa||f===la)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let b=new ya(p.height);return b.fromEquirectangularTexture(s,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===oa||f===la,b=f===Xn||f===xs;if(p||b){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ol(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new Ol(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===oa?u.mapping=Xn:f===la&&(u.mapping=xs),u}function l(u){let f=0,p=6;for(let b=0;b<p;b++)u[b]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function g1(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Sn("WebGLRenderer: "+i+" extension not supported."),n}}}function b1(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let b=r.get(p);b&&(t.remove(b),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,b){return n[b.id]!==void 0||(b.addEventListener("dispose",o),n[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(p){let b=p.attributes;for(let m in b)t.update(b[m],s.ARRAY_BUFFER)}function d(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,_=m.count>=65535?$r:Zr,y=new _(Math.ceil(v/3)*6,1),T=y.array;if(b!==null){let x=b.array;g=b.version;for(let E=0,C=0;E<v;E+=3){let k=x[E+0],I=x[E+1],D=x[E+2];T[C++]=k,T[C++]=I,T[C++]=I,T[C++]=D,T[C++]=D,T[C++]=k}}else{g=m.version;for(let x=0,E=0;x<v;x+=3){let C=x+0,k=x+1,I=x+2;T[E++]=C,T[E++]=k,T[E++]=k,T[E++]=I,T[E++]=I,T[E++]=C}}y.version=g;let w=r.get(p);w&&t.remove(w),r.set(p,y)}function u(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in n){let b=n[p].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function x1(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let b=0;for(let m=0;m<f;m++)b+=u[m];e.update(b,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function v1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Wt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function y1(s,t,e){let i=new WeakMap,n=new ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let C=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*T*4*d),x=new Fs(w,y,T,d);x.type=Ci,x.needsUpdate=!0;let E=_*4;for(let k=0;k<d;k++){let I=m[k],D=g[k],P=v[k],N=y*T*4*k;for(let H=0;H<I.count;H++){let X=H*E;f===!0&&(n.fromBufferAttribute(I,H),w[N+X+0]=n.x,w[N+X+1]=n.y,w[N+X+2]=n.z,w[N+X+3]=0),p===!0&&(n.fromBufferAttribute(D,H),w[N+X+4]=n.x,w[N+X+5]=n.y,w[N+X+6]=n.z,w[N+X+7]=0),b===!0&&(n.fromBufferAttribute(P,H),w[N+X+8]=n.x,w[N+X+9]=n.y,w[N+X+10]=n.z,w[N+X+11]=P.itemSize===4?n.w:1)}}u={count:d,texture:x,size:new ae(y,T)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function _1(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var w1={[rh]:"LINEAR_TONE_MAPPING",[ah]:"REINHARD_TONE_MAPPING",[oh]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function S1(s,t,e,i,n,r){let a=new oi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new Ti([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ti([0,2,0,0,2,0],2));let d=new fs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new Xo(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,v=null,_=[],y=!1,T=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let E=0;E<_.length;E++){let C=_[E];C.setSize&&C.setSize(w,x)}},this.setEffects=function(w){_=w,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,E=a.height;_.length>0&&o===null&&(o=new oi(x,E,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new oi(x,E,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let C=n===!0&&_.some(k=>k.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new ln(x,E),r===!0&&(c.format=Pn,c.type=Ws)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let k=0;k<_.length;k++){let I=_[k];I.setSize&&I.setSize(x,E),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===Ln&&_.length===0)return!1;if(v=x,x!==null){let E=x.width,C=x.height;(a.width!==E||a.height!==C)&&this.setSize(E,C)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ln,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),E=(x-T)/1e3;T=x;let C=a,k=o;for(let I=0;I<_.length;I++){let D=_[I];D.enabled!==!1&&(D.render(w,k,C,E),D.needsSwap!==!1&&(C=k,k=k===o?l:o))}if(p!==w.outputColorSpace||b!==w.toneMapping){p=w.outputColorSpace,b=w.toneMapping,d.defines={},de.getTransfer(p)===xe&&(d.defines.SRGB_TRANSFER="");let I=w1[b];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(v),w.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var lf=new yi,cf=new ln(1,1),hf=new ta(1),df=new Fs,uf=new Co,ff=new Qr,Bu=[],Gu=[],Hu=new Float32Array(16),Vu=new Float32Array(9),Wu=new Float32Array(4);function Tr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Bu[n];if(r===void 0&&(r=new Float32Array(n),Bu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ei(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ii(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Gl(s,t){let e=Gu[t];e===void 0&&(e=new Int32Array(t),Gu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function M1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function E1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2fv(this.addr,t),ii(e,t)}}function T1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ei(e,t))return;s.uniform3fv(this.addr,t),ii(e,t)}}function A1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4fv(this.addr,t),ii(e,t)}}function k1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Wu.set(i),s.uniformMatrix2fv(this.addr,!1,Wu),ii(e,i)}}function R1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Vu.set(i),s.uniformMatrix3fv(this.addr,!1,Vu),ii(e,i)}}function C1(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ei(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ii(e,t)}else{if(ei(e,i))return;Hu.set(i),s.uniformMatrix4fv(this.addr,!1,Hu),ii(e,i)}}function L1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function P1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2iv(this.addr,t),ii(e,t)}}function I1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;s.uniform3iv(this.addr,t),ii(e,t)}}function z1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4iv(this.addr,t),ii(e,t)}}function D1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function U1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ei(e,t))return;s.uniform2uiv(this.addr,t),ii(e,t)}}function F1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ei(e,t))return;s.uniform3uiv(this.addr,t),ii(e,t)}}function N1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ei(e,t))return;s.uniform4uiv(this.addr,t),ii(e,t)}}function Hl(s){return s.version===0&&(s.compareFunction=Sh,s.needsUpdate=!0),s}function O1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Hl(cf):r=lf,e.setTexture2D(t||r,n)}function B1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||uf,n)}function G1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Hl(hf):r=ff,e.setTextureCube(t||r,n)}function H1(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||df,n)}function V1(s){switch(s){case 5126:return M1;case 35664:return E1;case 35665:return T1;case 35666:return A1;case 35674:return k1;case 35675:return R1;case 35676:return C1;case 5124:case 35670:return L1;case 35667:case 35671:return P1;case 35668:case 35672:return I1;case 35669:case 35673:return z1;case 5125:return D1;case 36294:return U1;case 36295:return F1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return H1}}function W1(s,t){s.uniform1fv(this.addr,t)}function q1(s,t){let e=Tr(t,this.size,2);s.uniform2fv(this.addr,e)}function X1(s,t){let e=Tr(t,this.size,3);s.uniform3fv(this.addr,e)}function j1(s,t){let e=Tr(t,this.size,4);s.uniform4fv(this.addr,e)}function K1(s,t){let e=Tr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Y1(s,t){let e=Tr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function J1(s,t){let e=Tr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Z1(s,t){s.uniform1iv(this.addr,t)}function $1(s,t){s.uniform2iv(this.addr,t)}function Q1(s,t){s.uniform3iv(this.addr,t)}function tb(s,t){s.uniform4iv(this.addr,t)}function eb(s,t){s.uniform1uiv(this.addr,t)}function ib(s,t){s.uniform2uiv(this.addr,t)}function nb(s,t){s.uniform3uiv(this.addr,t)}function sb(s,t){s.uniform4uiv(this.addr,t)}function rb(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Hl(cf):a=lf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function ab(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||uf,r[a])}function ob(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Hl(hf):a=ff;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function lb(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);ei(i,r)||(s.uniform1iv(this.addr,r),ii(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||df,r[a])}function cb(s){switch(s){case 5126:return W1;case 35664:return q1;case 35665:return X1;case 35666:return j1;case 35674:return K1;case 35675:return Y1;case 35676:return J1;case 5124:case 35670:return Z1;case 35667:case 35671:return $1;case 35668:case 35672:return Q1;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return ib;case 36295:return nb;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}var Nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=V1(e.type)}},Oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cb(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function qu(s,t){s.seq.push(t),s.map[t.id]=t}function hb(s,t,e){let i=s.name,n=i.length;for(Dh.lastIndex=0;;){let r=Dh.exec(i),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){qu(e,c===void 0?new Nh(o,s,t):new Oh(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Bh(o),qu(e,d)),e=d}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);hb(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Xu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var db=37297,ub=0;function fb(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ju=new Kt;function pb(s){de._getMatrix(ju,de.workingColorSpace,s);let t=`mat3( ${ju.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(s)){case Xr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ku(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fb(s.getShaderSource(t),o)}else return r}function mb(s,t){let e=pb(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gb={[rh]:"Linear",[ah]:"Reinhard",[oh]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[dh]:"Neutral",[ch]:"Custom"};function bb(s,t){let e=gb[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ul=new W;function xb(){de.getLuminanceCoefficients(Ul);let s=Ul.x.toFixed(4),t=Ul.y.toFixed(4),e=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vb(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function yb(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function _b(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function va(s){return s!==""}function Yu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ju(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(s){return s.replace(wb,Sb)}function Sb(s,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gh(e)}var Mb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(s){return s.replace(Mb,Eb)}function Eb(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function $u(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Tb={[ra]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function Ab(s){return Tb[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kb={[xs]:"ENVMAP_MODE_REFRACTION"};function Rb(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":kb[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cb={[sh]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[xu]:"ENVMAP_BLENDING_ADD"};function Lb(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Cb[s.combine]||"ENVMAP_BLENDING_NONE"}function Pb(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ab(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rb(e),d=Lb(e),u=vb(e),f=yb(r),p=n.createProgram(),b,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(va).join(`
`),m.length>0&&(m+=`
`)):(b=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),m=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?ee.tonemapping_pars_fragment:"",e.toneMapping!==Ln?bb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,mb("linearToOutputTexel",e.outputColorSpace),xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=Gh(a),a=Yu(a,e),a=Ju(a,e),o=Gh(o),o=Yu(o,e),o=Ju(o,e),a=Zu(a),o=Zu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+b+a,_=g+m+o,y=Xu(n,n.VERTEX_SHADER,v),T=Xu(n,n.FRAGMENT_SHADER,_);n.attachShader(p,y),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function w(k){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",D=n.getShaderInfoLog(y)||"",P=n.getShaderInfoLog(T)||"",N=I.trim(),H=D.trim(),X=P.trim(),G=!0,it=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,T);else{let K=Ku(n,y,"vertex"),nt=Ku(n,T,"fragment");Wt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+N+`
`+K+`
`+nt)}else N!==""?jt("WebGLProgram: Program Info Log:",N):(H===""||X==="")&&(it=!1);it&&(k.diagnostics={runnable:G,programLog:N,vertexShader:{log:H,prefix:b},fragmentShader:{log:X,prefix:m}})}n.deleteShader(y),n.deleteShader(T),x=new Mr(n,p),E=_b(n,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,db)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ub++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var Ib=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vh(t),e.set(t,i)),i}},Vh=class{constructor(t){this.id=Ib++,this.code=t,this.usedTimes=0}};function zb(s){return s===vs||s===fa||s===pa}function Db(s,t,e,i,n,r){let a=new Yr,o=new Hh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,C,k,I,D){let P=k.fog,N=I.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||H,X),it=u[x.type],K=i.precision;x.precision!==null&&(K=i.getMaxPrecision(x.precision),K!==x.precision&&jt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,St=nt!==void 0?nt.length:0,At=0;N.morphAttributes.position!==void 0&&(At=1),N.morphAttributes.normal!==void 0&&(At=2),N.morphAttributes.color!==void 0&&(At=3);let re,tt,yt,Rt;if(it){let xt=zn[it];re=xt.vertexShader,tt=xt.fragmentShader}else{re=x.vertexShader,tt=x.fragmentShader;let xt=o.getVertexShaderStage(x),te=o.getFragmentShaderStage(x);o.update(x,xt,te),yt=xt.id,Rt=te.id}let Ot=s.getRenderTarget(),_t=s.state.buffers.depth.getReversed(),Zt=I.isInstancedMesh===!0,je=I.isBatchedMesh===!0,Gt=!!x.map,ye=!!x.matcap,Ie=!!G,ce=Ie&&G.isPMREMTexture===!0,ui=!!x.aoMap,Be=!!x.lightMap,Xi=!!x.bumpMap&&x.wireframe===!1,ze=!!x.normalMap,Qi=!!x.displacementMap,fi=!!x.emissiveMap,Pi=!!x.metalnessMap,ji=!!x.roughnessMap,Ki=x.anisotropy>0,U=x.clearcoat>0,Yi=x.diffuseRoughness>0,De=x.dispersion>0,Ue=x.retroreflectivity>0,dt=x.iridescence>0,Qe=x.sheen>0,Ht=x.transmission>0,Jt=Ki&&!!x.anisotropyMap,A=U&&!!x.clearcoatMap,S=U&&!!x.clearcoatNormalMap,O=U&&!!x.clearcoatRoughnessMap,st=Yi&&!!x.diffuseRoughnessMap,et=dt&&!!x.iridescenceMap,ct=dt&&!!x.iridescenceThicknessMap,ut=Qe&&!!x.sheenColorMap,J=Qe&&!!x.sheenRoughnessMap,Z=!!x.specularMap,ht=!!x.specularColorMap,kt=!!x.specularIntensityMap,L=Ht&&!!x.transmissionMap,Y=Ht&&!!x.thicknessMap,rt=!!x.gradientMap,lt=!!x.alphaMap,mt=x.alphaTest>0,bt=!!x.alphaHash,Vt=!!x.extensions,at=Ln;x.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(at=s.toneMapping);let Qt=ce?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,It={shaderID:it,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:tt,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:je,batchingColor:je&&I._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&I.instanceColor!==null,instancingMorph:Zt&&I.morphTexture!==null,outputColorSpace:Ot===null?s.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:ye,envMap:Ie,envMapMode:Ie&&G.mapping,envMapPMREM:ce,envMapMaxLod:ce?Qt.length-1:null,envMapSize:ce?Qt[0].width:null,aoMap:ui,lightMap:Be,bumpMap:Xi,normalMap:ze,displacementMap:Qi,emissiveMap:fi,normalMapObjectSpace:ze&&x.normalMapType===_u,normalMapTangentSpace:ze&&x.normalMapType===_h,packedNormalMap:ze&&x.normalMapType===_h&&zb(x.normalMap.format),metalnessMap:Pi,roughnessMap:ji,anisotropy:Ki,anisotropyMap:Jt,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:O,diffuseRoughness:Yi,diffuseRoughnessMap:st,dispersion:De,retroreflection:Ue,iridescence:dt,iridescenceMap:et,iridescenceThicknessMap:ct,sheen:Qe,sheenColorMap:ut,sheenRoughnessMap:J,specularMap:Z,specularColorMap:ht,specularIntensityMap:kt,transmission:Ht,transmissionMap:L,thicknessMap:Y,gradientMap:rt,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:bt,combine:x.combine,mapUv:Gt&&f(x.map.channel),aoMapUv:ui&&f(x.aoMap.channel),lightMapUv:Be&&f(x.lightMap.channel),bumpMapUv:Xi&&f(x.bumpMap.channel),normalMapUv:ze&&f(x.normalMap.channel),displacementMapUv:Qi&&f(x.displacementMap.channel),emissiveMapUv:fi&&f(x.emissiveMap.channel),metalnessMapUv:Pi&&f(x.metalnessMap.channel),roughnessMapUv:ji&&f(x.roughnessMap.channel),anisotropyMapUv:Jt&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:Z&&f(x.specularMap.channel),specularColorMapUv:ht&&f(x.specularColorMap.channel),specularIntensityMapUv:kt&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:lt&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ze||Ki),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Gt||lt),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&ze===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:At,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:fi&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ci,flipSided:x.side===pi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||je)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function b(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)E.push(C),E.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let E=u[x.type],C;if(E){let k=zn[E];C=Iu.clone(k.uniforms)}else C=x.uniforms;return C}function _(x,E){let C=h.get(E);return C!==void 0?++C.usedTimes:(C=new Pb(s,E,x,n),c.push(C),h.set(E,C)),C}function y(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function Ub(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Fb(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Qu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,b,m,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:m,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,b,m,g,v){v.reversedDepth===!0&&(m=-m);let _=o(u,f,p,b,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function c(u,f,p,b,m,g){let v=o(u,f,p,b,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Fb),i.length>1&&i.sort(f||Qu),n.length>1&&n.sort(f||Qu)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function Nb(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new tf,s.set(i,[a])):n>=r.length?(a=new tf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ob(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new me};break;case"SpotLight":e={position:new W,direction:new W,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new me,groundColor:new me};break;case"RectAreaLight":e={color:new me,position:new W,halfWidth:new W,halfHeight:new W};break}return s[t.id]=e,e}}}function Bb(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Gb=0;function Hb(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vb(s){let t=new Ob,e=Bb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new W,r=new Fe,a=new Fe;function o(c){let h=0,d=0,u=0,f=0,p=0,b=0,m=0,g=0,v=0,_=0,y=0,T=0,w=0,x=0,E=0,C=0;c.sort(Hb);for(let I=0,D=c.length;I<D;I++){let P=c[I],N=P.color,H=P.intensity,X=P.distance,G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===vs?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*H,d+=N.g*H,u+=N.b*H;else if(P.isSunLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,nt=e.get(P);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=G;let St=K.getViewportCount();for(let At=0;At<St;At++)i.sunShadowMatrix[b+At]=K.getMatrix(At),i.sunShadowCascade[b+At]=K._cascadeData[At];b+=St,p++}i.sun[f]=it,f++}else if(P.isDirectionalLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,nt=e.get(P);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=P.shadow.matrix,T++}i.directional[m]=it,m++}else if(P.isSpotLight){let it=t.get(P);it.position.setFromMatrixPosition(P.matrixWorld),it.color.copy(N).multiplyScalar(H),it.distance=X,it.coneCos=Math.cos(P.angle),it.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),it.decay=P.decay,i.spot[v]=it;let K=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,K.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[v]=K.matrix,P.castShadow){let nt=e.get(P);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,i.spotShadow[v]=nt,i.spotShadowMap[v]=G,x++}v++}else if(P.isRectAreaLight){let it=t.get(P);it.color.copy(N).multiplyScalar(H),it.halfWidth.set(P.width*.5,0,0),it.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=it,_++}else if(P.isPointLight){let it=t.get(P);if(it.color.copy(P.color).multiplyScalar(P.intensity),it.distance=P.distance,it.decay=P.decay,P.castShadow){let K=P.shadow,nt=e.get(P);nt.shadowIntensity=K.intensity,nt.shadowBias=K.bias,nt.shadowNormalBias=K.normalBias,nt.shadowRadius=K.radius,nt.shadowMapSize=K.mapSize,nt.shadowCameraNear=K.camera.near,nt.shadowCameraFar=K.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=P.shadow.matrix,w++}i.point[g]=it,g++}else if(P.isHemisphereLight){let it=t.get(P);it.skyColor.copy(P.color).multiplyScalar(H),it.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[y]=it,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let k=i.hash;(k.sunLength!==f||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==v||k.rectAreaLength!==_||k.hemiLength!==y||k.numSunShadows!==p||k.numDirectionalShadows!==T||k.numPointShadows!==w||k.numSpotShadows!==x||k.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,k.sunLength=f,k.directionalLength=m,k.pointLength=g,k.spotLength=v,k.rectAreaLength=_,k.hemiLength=y,k.numSunShadows=p,k.numDirectionalShadows=T,k.numPointShadows=w,k.numSpotShadows=x,k.numSpotMaps=E,i.version=Gb++)}function l(c,h){let d=0,u=0,f=0,p=0,b=0,m=0,g=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let y=c[v];if(y.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function ef(s){let t=new Vb(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wb(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new ef(s),t.set(n,[o])):r>=a.length?(o=new ef(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var qb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xb=`uniform sampler2D shadow_pass;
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
}`,jb=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Kb=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],nf=new Fe,xa=new W,Uh=new W;function Yb(s,t,e){let i=new Bs,n=new ae,r=new ae,a=new ie,o=new zo,l=new Do,c={},h=e.maxTextureSize,d={[cn]:pi,[pi]:cn,[ci]:ci},u=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:qb,fragmentShader:Xb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new We;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new He(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ra;let g=this.type;this.render=function(w,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===iu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ra);let C=s.getRenderTarget(),k=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Hs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(H=>H.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,H=w.length;N<H;N++){let X=w[N],G=X.shadow;if(G===void 0){jt("WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let it=G.getFrameExtents();n.multiply(it),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/it.x),n.x=r.x*it.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/it.y),n.y=r.y*it.y,G.mapSize.y=r.y));let K=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=K,G.map===null||P===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===_r){if(X.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new oi(n.x,n.y,{format:vs,type:Ni,minFilter:Se,magFilter:Se,generateMipmaps:!1}),G.map.texture.name=X.name+".shadowMap",G.map.depthTexture=new ln(n.x,n.y,Ci),G.map.depthTexture.name=X.name+".shadowMapDepth",G.map.depthTexture.format=Mn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Te,G.map.depthTexture.magFilter=Te}else X.isPointLight?(G.map=new ya(n.x),G.map.depthTexture=new ta(n.x,Fi)):(G.map=new oi(n.x,n.y),G.map.depthTexture=new ln(n.x,n.y,Fi)),G.map.depthTexture.name=X.name+".shadowMap",G.map.depthTexture.format=Mn,this.type===ra?(G.map.depthTexture.compareFunction=K?wh:ma,G.map.depthTexture.minFilter=Se,G.map.depthTexture.magFilter=Se):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Te,G.map.depthTexture.magFilter=Te);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let nt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();X.isPointLight!==!0&&G.updateMatrices(X,E);let St=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let At=0;At<nt;At++){let re=G.getCamera(At);if(X.isPointLight){let tt=G.camera,yt=G.matrix,Rt=X.distance||tt.far;Rt!==tt.far&&(tt.far=Rt,tt.updateProjectionMatrix()),xa.setFromMatrixPosition(X.matrixWorld),tt.position.copy(xa),Uh.copy(tt.position),Uh.add(jb[At]),tt.up.copy(Kb[At]),tt.lookAt(Uh),tt.updateMatrixWorld(),yt.makeTranslation(-xa.x,-xa.y,-xa.z),nf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(nf,tt.coordinateSystem,tt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,At),s.clear();else{At===0&&(s.setRenderTarget(G.map),s.clear());let tt=G.getViewport(At);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),D.viewport(a)}i=G.getFrustum(At),y(x,E,re,X,St,this.type)}G.isPointLightShadow!==!0&&this.type===_r&&v(G,E),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(C,k,I)};function v(w,x){let E=t.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new oi(n.x,n.y,{format:vs,type:Ni}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,E,u,b,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,E,f,b,null)}function _(w,x,E,C){let k=null,I=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)k=I;else if(k=E.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=k.uuid,P=x.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let H=N[P];H===void 0&&(H=k.clone(),N[P]=H,x.addEventListener("dispose",T)),k=H}if(k.visible=x.visible,k.wireframe=x.wireframe,C===_r?k.side=x.shadowSide!==null?x.shadowSide:x.side:k.side=x.shadowSide!==null?x.shadowSide:d[x.side],k.alphaMap=x.alphaMap,k.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,k.map=x.map,k.clipShadows=x.clipShadows,k.clippingPlanes=x.clippingPlanes,k.clipIntersection=x.clipIntersection,k.displacementMap=x.displacementMap,k.displacementScale=x.displacementScale,k.displacementBias=x.displacementBias,k.wireframeLinewidth=x.wireframeLinewidth,k.linewidth=x.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let D=s.properties.get(k);D.light=E}return k}function y(w,x,E,C,k,I){if(w.visible===!1)return;if(w.layers.test(k)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===_r)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let N=t.update(w),H=w.material;if(Array.isArray(H)){let X=N.groups;for(let G=0,it=X.length;G<it;G++){let K=X[G],nt=H[K.materialIndex];if(nt&&nt.visible){let St=_(w,nt,C,I);w.onBeforeShadow(s,w,x,E,N,St,K),s.renderBufferDirect(E,null,N,St,w,K),w.onAfterShadow(s,w,x,E,N,St,K)}}}else if(H.visible){let X=_(w,H,C,I);w.onBeforeShadow(s,w,x,E,N,X,null),s.renderBufferDirect(E,null,N,X,w,null),w.onAfterShadow(s,w,x,E,N,X,null)}}let P=w.children;for(let N=0,H=P.length;N<H;N++)y(P[N],x,E,C,k,I)}function T(w){w.target.removeEventListener("dispose",T);for(let E in c){let C=c[E],k=w.target.uuid;k in C&&(C[k].dispose(),delete C[k])}}}function Jb(s,t){function e(){let L=!1,Y=new ie,rt=null,lt=new ie(0,0,0,0);return{setMask:function(mt){rt!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),rt=mt)},setLocked:function(mt){L=mt},setClear:function(mt,bt,Vt,at,Qt){Qt===!0&&(mt*=at,bt*=at,Vt*=at),Y.set(mt,bt,Vt,at),lt.equals(Y)===!1&&(s.clearColor(mt,bt,Vt,at),lt.copy(Y))},reset:function(){L=!1,rt=null,lt.set(-1,0,0,0)}}}function i(){let L=!1,Y=!1,rt=null,lt=null,mt=null;return{setReversed:function(bt){if(Y!==bt){let Vt=t.get("EXT_clip_control");bt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),Y=bt;let at=mt;mt=null,this.setClear(at)}},getReversed:function(){return Y},setTest:function(bt){bt?_t(s.DEPTH_TEST):Zt(s.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!L&&(s.depthMask(bt),rt=bt)},setFunc:function(bt){if(Y&&(bt=Lu[bt]),lt!==bt){switch(bt){case xo:s.depthFunc(s.NEVER);break;case vo:s.depthFunc(s.ALWAYS);break;case yo:s.depthFunc(s.LESS);break;case hs:s.depthFunc(s.LEQUAL);break;case _o:s.depthFunc(s.EQUAL);break;case wo:s.depthFunc(s.GEQUAL);break;case So:s.depthFunc(s.GREATER);break;case Mo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=bt}},setLocked:function(bt){L=bt},setClear:function(bt){mt!==bt&&(mt=bt,Y&&(bt=1-bt),s.clearDepth(bt))},reset:function(){L=!1,rt=null,lt=null,mt=null,Y=!1}}}function n(){let L=!1,Y=null,rt=null,lt=null,mt=null,bt=null,Vt=null,at=null,Qt=null;return{setTest:function(It){L||(It?_t(s.STENCIL_TEST):Zt(s.STENCIL_TEST))},setMask:function(It){Y!==It&&!L&&(s.stencilMask(It),Y=It)},setFunc:function(It,xt,te){(rt!==It||lt!==xt||mt!==te)&&(s.stencilFunc(It,xt,te),rt=It,lt=xt,mt=te)},setOp:function(It,xt,te){(bt!==It||Vt!==xt||at!==te)&&(s.stencilOp(It,xt,te),bt=It,Vt=xt,at=te)},setLocked:function(It){L=It},setClear:function(It){Qt!==It&&(s.clearStencil(It),Qt=It)},reset:function(){L=!1,Y=null,rt=null,lt=null,mt=null,bt=null,Vt=null,at=null,Qt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,y=null,T=null,w=null,x=null,E=new me(0,0,0),C=0,k=!1,I=null,D=null,P=null,N=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,it=0,K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(K)[1]),G=it>=1):K.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),G=it>=2);let nt=null,St={},At=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),tt=new ie().fromArray(At),yt=new ie().fromArray(re);function Rt(L,Y,rt,lt){let mt=new Uint8Array(4),bt=s.createTexture();s.bindTexture(L,bt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<rt;Vt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Y,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(Y+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return bt}let Ot={};Ot[s.TEXTURE_2D]=Rt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ot[s.TEXTURE_CUBE_MAP]=Rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[s.TEXTURE_2D_ARRAY]=Rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ot[s.TEXTURE_3D]=Rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(s.DEPTH_TEST),a.setFunc(hs),ze(!1),Qi(th),_t(s.CULL_FACE),Be(Hs);function _t(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Zt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function je(L,Y){return L===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===Y&&u[s.READ_FRAMEBUFFER]===Y?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Y),u[s.DRAW_FRAMEBUFFER]=Y,u[s.READ_FRAMEBUFFER]=Y,!0):u[L]===Y?!1:(s.bindFramebuffer(L,Y),u[L]=Y,!0)}function Gt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),u[L]||null}function ye(L,Y){let rt=p,lt=!1;if(L){rt=f.get(Y),rt===void 0&&(rt=[],f.set(Y,rt));let mt=L.textures;if(rt.length!==mt.length||rt[0]!==s.COLOR_ATTACHMENT0){for(let bt=0,Vt=mt.length;bt<Vt;bt++)rt[bt]=s.COLOR_ATTACHMENT0+bt;rt.length=mt.length,lt=!0}}else rt[0]!==s.BACK&&(rt[0]=s.BACK,lt=!0);lt&&s.drawBuffers(rt)}function Ie(L){return b!==L?(s.useProgram(L),b=L,!0):!1}let ce={[hn]:s.FUNC_ADD,[nu]:s.FUNC_SUBTRACT,[su]:s.FUNC_REVERSE_SUBTRACT};ce[ru]=s.MIN,ce[Yo]=s.MAX;let ui={[Vs]:s.ZERO,[dn]:s.ONE,[au]:s.SRC_COLOR,[aa]:s.SRC_ALPHA,[uu]:s.SRC_ALPHA_SATURATE,[hu]:s.DST_COLOR,[lu]:s.DST_ALPHA,[ou]:s.ONE_MINUS_SRC_COLOR,[Cn]:s.ONE_MINUS_SRC_ALPHA,[du]:s.ONE_MINUS_DST_COLOR,[cu]:s.ONE_MINUS_DST_ALPHA,[fu]:s.CONSTANT_COLOR,[pu]:s.ONE_MINUS_CONSTANT_COLOR,[mu]:s.CONSTANT_ALPHA,[gu]:s.ONE_MINUS_CONSTANT_ALPHA};function Be(L,Y,rt,lt,mt,bt,Vt,at,Qt,It){if(L===Hs){m===!0&&(Zt(s.BLEND),m=!1);return}if(m===!1&&(_t(s.BLEND),m=!0),L!==qn){if(L!==g||It!==k){if((v!==hn||T!==hn)&&(s.blendEquation(s.FUNC_ADD),v=hn,T=hn),It)switch(L){case wr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eh:s.blendFunc(s.ONE,s.ONE);break;case ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case wr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ih:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}_=null,y=null,w=null,x=null,E.set(0,0,0),C=0,g=L,k=It}return}mt=mt||Y,bt=bt||rt,Vt=Vt||lt,(Y!==v||mt!==T)&&(s.blendEquationSeparate(ce[Y],ce[mt]),v=Y,T=mt),(rt!==_||lt!==y||bt!==w||Vt!==x)&&(s.blendFuncSeparate(ui[rt],ui[lt],ui[bt],ui[Vt]),_=rt,y=lt,w=bt,x=Vt),(at.equals(E)===!1||Qt!==C)&&(s.blendColor(at.r,at.g,at.b,Qt),E.copy(at),C=Qt),g=L,k=!1}function Xi(L,Y){L.side===ci?Zt(s.CULL_FACE):_t(s.CULL_FACE);let rt=L.side===pi;Y&&(rt=!rt),ze(rt),L.blending===wr&&L.transparent===!1?Be(Hs):Be(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let lt=L.stencilWrite;o.setTest(lt),lt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Pi(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_t(s.SAMPLE_ALPHA_TO_COVERAGE):Zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ze(L){I!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),I=L)}function Qi(L){L!==tu?(_t(s.CULL_FACE),L!==D&&(L===th?s.cullFace(s.BACK):L===eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Zt(s.CULL_FACE),D=L}function fi(L){L!==P&&(G&&s.lineWidth(L),P=L)}function Pi(L,Y,rt){L?(_t(s.POLYGON_OFFSET_FILL),(N!==Y||H!==rt)&&(N=Y,H=rt,a.getReversed()&&(Y=-Y,rt=-rt),s.polygonOffset(Y,rt))):Zt(s.POLYGON_OFFSET_FILL)}function ji(L){L?_t(s.SCISSOR_TEST):Zt(s.SCISSOR_TEST)}function Ki(L){L===void 0&&(L=s.TEXTURE0+X-1),nt!==L&&(s.activeTexture(L),nt=L)}function U(L,Y,rt){rt===void 0&&(nt===null?rt=s.TEXTURE0+X-1:rt=nt);let lt=St[rt];lt===void 0&&(lt={type:void 0,texture:void 0},St[rt]=lt),(lt.type!==L||lt.texture!==Y)&&(nt!==rt&&(s.activeTexture(rt),nt=rt),s.bindTexture(L,Y||Ot[L]),lt.type=L,lt.texture=Y)}function Yi(){let L=St[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function De(){try{s.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Ue(){try{s.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function dt(){try{s.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Qe(){try{s.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Ht(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Jt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function A(){try{s.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function S(){try{s.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function O(){try{s.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function st(){try{s.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function et(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function ct(L,Y){d[L]!==Y&&(s.pixelStorei(L,Y),d[L]=Y)}function ut(L){tt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),tt.copy(L))}function J(L){yt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),yt.copy(L))}function Z(L,Y){let rt=c.get(Y);rt===void 0&&(rt=new WeakMap,c.set(Y,rt));let lt=rt.get(L);lt===void 0&&(lt=s.getUniformBlockIndex(Y,L.name),s.uniformBlockBinding(Y,lt,lt),rt.set(L,lt))}function ht(L,Y,rt){let mt=c.get(Y).get(L);l[mt]!==rt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,rt),l[mt]=rt)}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,St={},u={},l={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,y=null,T=null,w=null,x=null,E=new me(0,0,0),C=0,k=!1,I=null,D=null,P=null,N=null,H=null,tt.set(0,0,s.canvas.width,s.canvas.height),yt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Zt,bindFramebuffer:je,getBoundFramebuffer:Gt,drawBuffers:ye,useProgram:Ie,setBlending:Be,setMaterial:Xi,setFlipSided:ze,setCullFace:Qi,setLineWidth:fi,setPolygonOffset:Pi,setScissorTest:ji,activeTexture:Ki,bindTexture:U,unbindTexture:Yi,compressedTexImage2D:De,compressedTexImage3D:Ue,texImage2D:O,texImage3D:st,pixelStorei:ct,getParameter:et,updateUBOMapping:Z,uniformBlockBinding:ht,texStorage2D:A,texStorage3D:S,texSubImage2D:dt,texSubImage3D:Qe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Jt,scissor:ut,viewport:J,reset:kt}}function Zb(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,b=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):Kr("canvas")}function v(A,S,O){let st=1,et=Jt(A);if((et.width>O||et.height>O)&&(st=O/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ct=Math.floor(st*et.width),ut=Math.floor(st*et.height);u===void 0&&(u=g(ct,ut));let J=S?g(ct,ut):u;return J.width=ct,J.height=ut,J.getContext("2d").drawImage(A,0,0,ct,ut),jt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ct+"x"+ut+")."),J}else return"data"in A&&jt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function _(A){return A.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,S,O,st,et,ct=!1){if(A!==null){if(s[A]!==void 0)return s[A];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ut;st&&(ut=t.get("EXT_texture_norm16"),ut||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===s.RED&&(O===s.FLOAT&&(J=s.R32F),O===s.HALF_FLOAT&&(J=s.R16F),O===s.UNSIGNED_BYTE&&(J=s.R8),O===s.UNSIGNED_SHORT&&ut&&(J=ut.R16_EXT),O===s.SHORT&&ut&&(J=ut.R16_SNORM_EXT)),S===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.R8UI),O===s.UNSIGNED_SHORT&&(J=s.R16UI),O===s.UNSIGNED_INT&&(J=s.R32UI),O===s.BYTE&&(J=s.R8I),O===s.SHORT&&(J=s.R16I),O===s.INT&&(J=s.R32I)),S===s.RG&&(O===s.FLOAT&&(J=s.RG32F),O===s.HALF_FLOAT&&(J=s.RG16F),O===s.UNSIGNED_BYTE&&(J=s.RG8),O===s.UNSIGNED_SHORT&&ut&&(J=ut.RG16_EXT),O===s.SHORT&&ut&&(J=ut.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RG8UI),O===s.UNSIGNED_SHORT&&(J=s.RG16UI),O===s.UNSIGNED_INT&&(J=s.RG32UI),O===s.BYTE&&(J=s.RG8I),O===s.SHORT&&(J=s.RG16I),O===s.INT&&(J=s.RG32I)),S===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RGB8UI),O===s.UNSIGNED_SHORT&&(J=s.RGB16UI),O===s.UNSIGNED_INT&&(J=s.RGB32UI),O===s.BYTE&&(J=s.RGB8I),O===s.SHORT&&(J=s.RGB16I),O===s.INT&&(J=s.RGB32I)),S===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),O===s.UNSIGNED_INT&&(J=s.RGBA32UI),O===s.BYTE&&(J=s.RGBA8I),O===s.SHORT&&(J=s.RGBA16I),O===s.INT&&(J=s.RGBA32I)),S===s.RGB&&(O===s.UNSIGNED_SHORT&&ut&&(J=ut.RGB16_EXT),O===s.SHORT&&ut&&(J=ut.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),S===s.RGBA){let Z=ct?Xr:de.getTransfer(et);O===s.FLOAT&&(J=s.RGBA32F),O===s.HALF_FLOAT&&(J=s.RGBA16F),O===s.UNSIGNED_BYTE&&(J=Z===xe?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&ut&&(J=ut.RGBA16_EXT),O===s.SHORT&&ut&&(J=ut.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(A,S){let O;return A?S===null||S===Fi||S===Ws?O=s.DEPTH24_STENCIL8:S===Ci?O=s.DEPTH32F_STENCIL8:S===Sr&&(O=s.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Fi||S===Ws?O=s.DEPTH_COMPONENT24:S===Ci?O=s.DEPTH_COMPONENT32F:S===Sr&&(O=s.DEPTH_COMPONENT16),O}function E(A,S){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Te&&A.minFilter!==Se?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){let S=new WeakRef(A);i.get(A).__ref=S,p.add(S),b.register(A,S,S)}function k(A){let S=i.get(A).__ref;S!==void 0&&(p.delete(S),b.unregister(S))}function I(A){P(A.target)}function D(A){N(A.target)}function P(A){A.removeEventListener("dispose",I),k(A),X(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function N(A){A.removeEventListener("dispose",D),k(A),it(A)}function H(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):P(S))}p.clear(),d.clear()}function X(A){let S=i.get(A);if(S.__webglInit===void 0)return;let O=A.source,st=f.get(O);if(st){let et=st[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&G(A),Object.keys(st).length===0&&f.delete(O)}i.remove(A)}function G(A){let S=i.get(A);s.deleteTexture(S.__webglTexture);let O=A.source,st=f.get(O);delete st[S.__cacheKey],a.memory.textures--}function it(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let O=A.depthTexture;if(O&&O.renderTarget===A&&P(O),A.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let ct=0;ct<S.__webglFramebuffer[et].length;ct++)s.deleteFramebuffer(S.__webglFramebuffer[et][ct]);else s.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)s.deleteFramebuffer(S.__webglFramebuffer[et]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=A.textures;for(let et=0,ct=st.length;et<ct;et++){let ut=i.get(st[et]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(st[et])}i.remove(A)}let K=0;function nt(){K=0}function St(){return K}function At(A){K=A}function re(){let A=K;return A>=n.maxTextures&&jt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),K+=1,A}function tt(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function yt(A,S){let O=i.get(A);if(A.isVideoTexture&&Qe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&O.__version!==A.version){let st=A.image;if(st===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(O,A,S);return}}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+S)}function Rt(A,S){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Be(O,A,S);return}else A.isExternalTexture&&(O.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+S)}function Ot(A,S){let O=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){Be(O,A,S);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+S)}function _t(A,S){let O=i.get(A);if(A.version>0&&O.__version!==A.version){Xi(O,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+S)}let Zt={[mr]:s.REPEAT,[wn]:s.CLAMP_TO_EDGE,[Eo]:s.MIRRORED_REPEAT},je={[Te]:s.NEAREST,[Jo]:s.NEAREST_MIPMAP_NEAREST,[fh]:s.NEAREST_MIPMAP_LINEAR,[Se]:s.LINEAR,[vu]:s.LINEAR_MIPMAP_NEAREST,[un]:s.LINEAR_MIPMAP_LINEAR},Gt={[Su]:s.NEVER,[Sh]:s.ALWAYS,[Mu]:s.LESS,[ma]:s.LEQUAL,[Eu]:s.EQUAL,[wh]:s.GEQUAL,[Tu]:s.GREATER,[Au]:s.NOTEQUAL};function ye(A,S){let O=S.magFilter,st=S.minFilter;if(S.type===Ci&&S.format!==Mn&&S.format!==Pn&&t.has("OES_texture_float_linear")===!1&&((O!==Te||st!==Te&&st!==Jo)&&Sn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Te,st=st!==Te&&st!==Se&&S.mipmaps.length>0?Jo:Te),s.texParameteri(A,s.TEXTURE_WRAP_S,Zt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Zt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Zt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,je[O]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,je[st]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Gt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==fh&&S.minFilter!==un||S.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ie(A,S){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",I),C(S));let st=S.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let ct=tt(S);if(ct!==A.__cacheKey){et[ct]===void 0&&(et[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[ct].usedTimes++;let ut=et[A.__cacheKey];ut!==void 0&&(et[A.__cacheKey].usedTimes--,ut.usedTimes===0&&G(S)),A.__cacheKey=ct,A.__webglTexture=et[ct].texture}return O}function ce(A,S,O){return Math.floor(Math.floor(A/O)/S)}function ui(A,S,O,st){let ct=A.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,O,st,S.data);else{ct.sort((kt,L)=>kt.start-L.start);let ut=0;for(let kt=1;kt<ct.length;kt++){let L=ct[ut],Y=ct[kt],rt=L.start+L.count,lt=ce(Y.start,S.width,4),mt=ce(L.start,S.width,4);Y.start<=rt+1&&lt===mt&&ce(Y.start+Y.count-1,S.width,4)===lt?L.count=Math.max(L.count,Y.start+Y.count-L.start):(++ut,ct[ut]=Y)}ct.length=ut+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let kt=0,L=ct.length;kt<L;kt++){let Y=ct[kt],rt=Math.floor(Y.start/4),lt=Math.ceil(Y.count/4),mt=rt%S.width,bt=Math.floor(rt/S.width),Vt=lt,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(s.TEXTURE_2D,0,mt,bt,Vt,at,O,st,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function Be(A,S,O){let st=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=s.TEXTURE_3D);let et=Ie(A,S),ct=S.source;e.bindTexture(st,A.__webglTexture,s.TEXTURE0+O);let ut=i.get(ct);if(ct.version!==ut.__version||et===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=de.getPrimaries(de.workingColorSpace),Qt=S.colorSpace===jn?null:de.getPrimaries(S.colorSpace),It=S.colorSpace===jn||at===Qt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=v(S.image,!1,n.maxTextureSize);Z=Ht(S,Z);let ht=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),L=w(S.internalFormat,ht,kt,S.normalized,S.colorSpace,S.isVideoTexture);ye(st,S);let Y,rt=S.mipmaps,lt=S.isVideoTexture!==!0,mt=ut.__version===void 0||et===!0,bt=ct.dataReady,Vt=E(S,Z);if(S.isDepthTexture)L=x(S.format===Pn,S.type),mt&&(lt?e.texStorage2D(s.TEXTURE_2D,1,L,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,L,Z.width,Z.height,0,ht,kt,null));else if(S.isDataTexture)if(rt.length>0){lt&&mt&&e.texStorage2D(s.TEXTURE_2D,Vt,L,rt[0].width,rt[0].height);for(let at=0,Qt=rt.length;at<Qt;at++)Y=rt[at],lt?bt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,kt,Y.data):e.texImage2D(s.TEXTURE_2D,at,L,Y.width,Y.height,0,ht,kt,Y.data);S.generateMipmaps=!1}else lt?(mt&&e.texStorage2D(s.TEXTURE_2D,Vt,L,Z.width,Z.height),bt&&ui(S,Z,ht,kt)):e.texImage2D(s.TEXTURE_2D,0,L,Z.width,Z.height,0,ht,kt,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){lt&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,L,rt[0].width,rt[0].height,Z.depth);for(let at=0,Qt=rt.length;at<Qt;at++)if(Y=rt[at],S.format!==Oi)if(ht!==null)if(lt){if(bt)if(S.layerUpdates.size>0){let It=Rh(Y.width,Y.height,S.format,S.type);for(let xt of S.layerUpdates){let te=Y.data.subarray(xt*It/Y.data.BYTES_PER_ELEMENT,(xt+1)*It/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,xt,Y.width,Y.height,1,ht,te)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,Z.depth,ht,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,L,Y.width,Y.height,Z.depth,0,Y.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,Y.width,Y.height,Z.depth,ht,kt,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,L,Y.width,Y.height,Z.depth,0,ht,kt,Y.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{lt&&mt&&e.texStorage2D(s.TEXTURE_2D,Vt,L,rt[0].width,rt[0].height);for(let at=0,Qt=rt.length;at<Qt;at++)Y=rt[at],S.format!==Oi?ht!==null?lt?bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,at,L,Y.width,Y.height,0,Y.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?bt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,Y.width,Y.height,ht,kt,Y.data):e.texImage2D(s.TEXTURE_2D,at,L,Y.width,Y.height,0,ht,kt,Y.data)}else if(S.isDataArrayTexture)if(lt){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,L,Z.width,Z.height,Z.depth),bt)if(S.layerUpdates.size>0){let at=Rh(Z.width,Z.height,S.format,S.type);for(let Qt of S.layerUpdates){let It=Z.data.subarray(Qt*at/Z.data.BYTES_PER_ELEMENT,(Qt+1)*at/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Qt,Z.width,Z.height,1,ht,kt,It)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ht,kt,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,Z.width,Z.height,Z.depth,0,ht,kt,Z.data);else if(S.isData3DTexture)lt?(mt&&e.texStorage3D(s.TEXTURE_3D,Vt,L,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ht,kt,Z.data)):e.texImage3D(s.TEXTURE_3D,0,L,Z.width,Z.height,Z.depth,0,ht,kt,Z.data);else if(S.isFramebufferTexture){if(mt)if(lt)e.texStorage2D(s.TEXTURE_2D,Vt,L,Z.width,Z.height);else{let at=Z.width,Qt=Z.height;for(let It=0;It<Vt;It++)e.texImage2D(s.TEXTURE_2D,It,L,at,Qt,0,ht,kt,null),at>>=1,Qt>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let at=s.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==at){at.appendChild(Z),d.add(S),at.onpaint=te=>{let Ke=te.changedElements;for(let tn of d)Ke.includes(tn.image)&&(tn.needsUpdate=!0)},at.requestPaint();return}let Qt;try{Qt=at.getElementImageDefaultSize(Z)}catch(te){if(te.name!=="InvalidStateError")throw te;at.requestPaint();return}let It=Math.ceil(Qt.width),xt=Math.ceil(Qt.height);if(It===0||xt===0)return;(mt||A.__width!==It||A.__height!==xt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,xt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=It,A.__height=xt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Z,{width:It,height:xt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(lt&&mt){let at=Jt(rt[0]);e.texStorage2D(s.TEXTURE_2D,Vt,L,at.width,at.height)}for(let at=0,Qt=rt.length;at<Qt;at++)Y=rt[at],lt?bt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ht,kt,Y):e.texImage2D(s.TEXTURE_2D,at,L,ht,kt,Y);S.generateMipmaps=!1}else if(lt){if(mt){let at=Jt(Z);e.texStorage2D(s.TEXTURE_2D,Vt,L,at.width,at.height)}bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,kt,Z)}else e.texImage2D(s.TEXTURE_2D,0,L,ht,kt,Z);_(S)&&S.mipmapsAutoUpdate===!0&&y(st),ut.__version=ct.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Xi(A,S,O){if(S.image.length!==6)return;let st=Ie(A,S),et=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+O);let ct=i.get(et);if(et.version!==ct.__version||st===!0){e.activeTexture(s.TEXTURE0+O);let ut=de.getPrimaries(de.workingColorSpace),J=S.colorSpace===jn?null:de.getPrimaries(S.colorSpace),Z=S.colorSpace===jn||ut===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ht=S.isCompressedTexture||S.image[0].isCompressedTexture,kt=S.image[0]&&S.image[0].isDataTexture,L=[];for(let xt=0;xt<6;xt++)!ht&&!kt?L[xt]=v(S.image[xt],!0,n.maxCubemapSize):L[xt]=kt?S.image[xt].image:S.image[xt],L[xt]=Ht(S,L[xt]);let Y=L[0],rt=r.convert(S.format,S.colorSpace),lt=r.convert(S.type),mt=w(S.internalFormat,rt,lt,S.normalized,S.colorSpace),bt=S.isVideoTexture!==!0,Vt=ct.__version===void 0||st===!0,at=et.dataReady,Qt=E(S,Y);ye(s.TEXTURE_CUBE_MAP,S);let It;if(S.isDepthTexture){if(mt=x(S.format===Pn,S.type),Vt)if(bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,Y.width,Y.height,0,rt,lt,null)}else if(ht){bt&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,mt,Y.width,Y.height);for(let xt=0;xt<6;xt++){It=L[xt].mipmaps;for(let te=0;te<It.length;te++){let Ke=It[te];S.format!==Oi?rt!==null?bt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,0,0,Ke.width,Ke.height,rt,Ke.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,mt,Ke.width,Ke.height,0,Ke.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,0,0,Ke.width,Ke.height,rt,lt,Ke.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te,mt,Ke.width,Ke.height,0,rt,lt,Ke.data)}}}else{if(It=S.mipmaps,bt&&Vt){It.length>0&&Qt++;let xt=Jt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Qt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(kt){bt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,L[xt].width,L[xt].height,rt,lt,L[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,L[xt].width,L[xt].height,0,rt,lt,L[xt].data);for(let te=0;te<It.length;te++){let tn=It[te].image[xt].image;bt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,0,0,tn.width,tn.height,rt,lt,tn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,mt,tn.width,tn.height,0,rt,lt,tn.data)}}else{bt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,rt,lt,L[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,rt,lt,L[xt]);for(let te=0;te<It.length;te++){let Ke=It[te];bt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,0,0,rt,lt,Ke.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,te+1,mt,rt,lt,Ke.image[xt])}}}_(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ct.__version=et.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ze(A,S,O,st,et,ct){let ut=r.convert(O.format,O.colorSpace),J=r.convert(O.type),Z=w(O.internalFormat,ut,J,O.normalized,O.colorSpace),ht=i.get(S),kt=i.get(O);if(kt.__renderTarget=S,!ht.__hasExternalTextures){let L=Math.max(1,S.width>>ct),Y=Math.max(1,S.height>>ct);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ct,Z,L,Y,S.depth,0,ut,J,null):e.texImage2D(et,ct,Z,L,Y,0,ut,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),dt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,et,kt.__webglTexture,0,Ue(S)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,et,kt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qi(A,S,O){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let st=S.depthTexture,et=st&&st.isDepthTexture?st.type:null,ct=x(S.stencilBuffer,et),ut=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(S),ct,S.width,S.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(S),ct,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ct,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,A)}else{let st=S.textures;for(let et=0;et<st.length;et++){let ct=st[et],ut=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),Z=w(ct.internalFormat,ut,J,ct.normalized,ct.colorSpace);dt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue(S),Z,S.width,S.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue(S),Z,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Z,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function fi(A,S,O){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(S.depthTexture);et.__renderTarget=S;let ct=st?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),st?_t(S.depthTexture,0):yt(S.depthTexture,0);let ut=et.__webglTexture,J=Ue(S),Z=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,ht=S.depthTexture.format===Pn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Mn)dt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Z,ut,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Z,ut,0);else if(S.depthTexture.format===Pn)dt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,Z,ut,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ht,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pi(A){let S=i.get(A),O=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=st}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(O)for(let st=0;st<6;st++)fi(S.__webglFramebuffer[st],A,st);else A.texture.mipmaps.length>0?fi(S.__webglFramebuffer[0],A,0):fi(S.__webglFramebuffer,A,0);else if(O){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=s.createRenderbuffer(),Qi(S.__webglDepthbuffer[st],A,!1);else{let et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ct)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),Qi(S.__webglDepthbuffer,A,!1);else{let et=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ji(A,S,O){let st=i.get(A);S!==void 0&&ze(st.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Pi(A)}function Ki(A){let S=A.texture,O=i.get(A),st=i.get(S);A.addEventListener("dispose",D),C(A);let et=A.textures,ct=A.isWebGLCubeRenderTarget===!0,ut=et.length>1;if(ut||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=S.version,a.memory.textures++),ct){O.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){O.__webglFramebuffer[J]=[];for(let Z=0;Z<S.mipmaps.length;Z++)O.__webglFramebuffer[J][Z]=s.createFramebuffer()}else O.__webglFramebuffer[J]=s.createFramebuffer()}else{if(S.mipmaps.length>0){O.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)O.__webglFramebuffer[J]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ut)for(let J=0,Z=et.length;J<Z;J++){let ht=i.get(et[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&dt(A)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let J=0;J<et.length;J++){let Z=et[J];O.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[J]);let ht=r.convert(Z.format,Z.colorSpace),kt=r.convert(Z.type),L=w(Z.internalFormat,ht,kt,Z.normalized,Z.colorSpace,A.isXRRenderTarget===!0),Y=Ue(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,L,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,O.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Qi(O.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),ye(s.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ze(O.__webglFramebuffer[J][Z],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,Z);else ze(O.__webglFramebuffer[J],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);_(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let J=0,Z=et.length;J<Z;J++){let ht=et[J],kt=i.get(ht),L=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,kt.__webglTexture),ye(L,ht),ze(O.__webglFramebuffer,A,ht,s.COLOR_ATTACHMENT0+J,L,0),_(ht)&&y(L)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,st.__webglTexture),ye(J,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)ze(O.__webglFramebuffer[Z],A,S,s.COLOR_ATTACHMENT0,J,Z);else ze(O.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,J,0);_(S)?y(J):S.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Pi(A)}function U(A){let S=A.textures;for(let O=0,st=S.length;O<st;O++){let et=S[O];if(_(et)&&et.mipmapsAutoUpdate===!0){let ct=T(A),ut=i.get(et).__webglTexture;e.bindTexture(ct,ut),y(ct),e.unbindTexture()}}}let Yi=[];function De(A){if(A.samples>0){if(dt(A)===!1){let S=A.textures,O=A.width,st=A.height,et=s.COLOR_BUFFER_BIT,ct=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(A),J=S.length>1;if(J)for(let ht=0;ht<S.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<S.length;ht++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let kt=i.get(S[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,O,st,0,0,O,st,et,s.NEAREST),l===!0&&(Yi.length=0,Yi.push(s.COLOR_ATTACHMENT0+ht),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Yi.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Yi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<S.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);let kt=i.get(S[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Ue(A){return Math.min(n.maxSamples,A.samples)}function dt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Qe(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Ht(A,S){let O=A.colorSpace,st=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==qr&&O!==jn&&(de.getTransfer(O)===xe?(st!==Oi||et!==Ai)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",O)),S}function Jt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=nt,this.getTextureUnits=St,this.setTextureUnits=At,this.setTexture2D=yt,this.setTexture2DArray=Rt,this.setTexture3D=Ot,this.setTextureCube=_t,this.rebindTextures=ji,this.setupRenderTarget=Ki,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Pi,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=dt,this.dispose=H}function $b(s,t){function e(i,n=jn){let r,a=de.getTransfer(n);if(i===Ai)return s.UNSIGNED_BYTE;if(i===$o)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===gh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===bh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ph)return s.BYTE;if(i===mh)return s.SHORT;if(i===Sr)return s.UNSIGNED_SHORT;if(i===Zo)return s.INT;if(i===Fi)return s.UNSIGNED_INT;if(i===Ci)return s.FLOAT;if(i===Ni)return s.HALF_FLOAT;if(i===xh)return s.ALPHA;if(i===vh)return s.RGB;if(i===Oi)return s.RGBA;if(i===Mn)return s.DEPTH_COMPONENT;if(i===Pn)return s.DEPTH_STENCIL;if(i===yh)return s.RED;if(i===tl)return s.RED_INTEGER;if(i===vs)return s.RG;if(i===el)return s.RG_INTEGER;if(i===il)return s.RGBA_INTEGER;if(i===ca||i===ha||i===da||i===ua)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nl||i===sl||i===rl||i===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ol||i===ll||i===cl||i===hl||i===dl||i===fa||i===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ol||i===ll)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===fa)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fl||i===pl||i===ml||i===gl||i===bl||i===xl||i===vl||i===yl||i===_l||i===wl||i===Sl||i===Ml||i===El||i===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Sl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ml)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===El)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Al||i===kl||i===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Al)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Ll||i===pa||i===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Rn({vertexShader:Qb,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new ia(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends En{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new Wh,g={},v=e.getContextAttributes(),_=null,y=null,T=[],w=[],x=new ae,E=null,C=null,k=new Ei;k.viewport=new ie;let I=new Ei;I.viewport=new ie;let D=[k,I],P=new jo,N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let yt=T[tt];return yt===void 0&&(yt=new xr,T[tt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(tt){let yt=T[tt];return yt===void 0&&(yt=new xr,T[tt]=yt),yt.getGripSpace()},this.getHand=function(tt){let yt=T[tt];return yt===void 0&&(yt=new xr,T[tt]=yt),yt.getHandSpace()};function X(tt){let yt=w.indexOf(tt.inputSource);if(yt===-1)return;let Rt=T[yt];Rt!==void 0&&(Rt.update(tt.inputSource,tt.frame,c||a),Rt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function G(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",it);for(let tt=0;tt<T.length;tt++){let yt=w[tt];yt!==null&&(w[tt]=null,T[tt].disconnect(yt))}N=null,H=null,m.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(_),f=null,u=null,d=null,n=null,y=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),C!==null){let tt=C.camera;tt.fov=C.fov,tt.zoom=C.zoom,tt.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(tt){if(n=tt,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",G),n.addEventListener("inputsourceschange",it),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ot=null,_t=null;v.depth&&(_t=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=v.stencil?Pn:Mn,Ot=v.stencil?Ws:Fi);let Zt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Zt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new oi(u.textureWidth,u.textureHeight,{format:Oi,type:Ai,depthTexture:new ln(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Rt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),re.setContext(n),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(tt){for(let yt=0;yt<tt.removed.length;yt++){let Rt=tt.removed[yt],Ot=w.indexOf(Rt);Ot>=0&&(w[Ot]=null,T[Ot].disconnect(Rt))}for(let yt=0;yt<tt.added.length;yt++){let Rt=tt.added[yt],Ot=w.indexOf(Rt);if(Ot===-1){for(let Zt=0;Zt<T.length;Zt++)if(Zt>=w.length){w.push(Rt),Ot=Zt;break}else if(w[Zt]===null){w[Zt]=Rt,Ot=Zt;break}if(Ot===-1)break}let _t=T[Ot];_t&&_t.connect(Rt)}}function K(tt,yt){yt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(yt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(n===null)return;let yt=tt.near,Rt=tt.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),P.near=I.near=k.near=yt,P.far=I.far=k.far=Rt,(N!==P.near||H!==P.far)&&(n.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,H=P.far),P.layers.mask=tt.layers.mask|6,k.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Ot=tt.parent,_t=P.cameras;K(P,Ot);for(let Zt=0;Zt<_t.length;Zt++)K(_t[Zt],Ot);P.projectionMatrix.copy(k.projectionMatrix),P.projectionMatrixInverse.copy(k.projectionMatrixInverse),C===null&&tt.isPerspectiveCamera&&(C={camera:tt,fov:tt.fov,zoom:tt.zoom}),nt(tt,P,Ot)};function nt(tt,yt,Rt){Rt===null?tt.matrix.copy(yt.matrixWorld):(tt.matrix.copy(Rt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(yt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(yt.projectionMatrix),tt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ao*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(tt){return g[tt]};let St=null;function At(tt,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ot=!1;Rt.length!==P.cameras.length&&(P.cameras.length=0,Ot=!0);for(let Gt=0;Gt<Rt.length;Gt++){let ye=Rt[Gt],Ie=null;if(f!==null)Ie=f.getViewport(ye);else{let ui=d.getViewSubImage(u,ye);Ie=ui.viewport,Gt===0&&(t.setRenderTargetTextures(y,ui.colorTexture,ui.depthStencilTexture),t.setRenderTarget(y))}let ce=D[Gt];ce===void 0&&(ce=new Ei,ce.layers.enable(Gt),ce.viewport=new ie,D[Gt]=ce),ce.matrix.fromArray(ye.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(ye.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Gt===0&&(P.matrix.copy(ce.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ot===!0&&P.cameras.push(ce)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){d=i.getBinding();let Gt=d.getDepthInformation(Rt[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(Gt,n.renderState)}if(_t&&_t.includes("camera-access")&&b){t.state.unbindTexture(),d=i.getBinding();for(let Gt=0;Gt<Rt.length;Gt++){let ye=Rt[Gt].camera;if(ye){let Ie=g[ye];Ie||(Ie=new ea,g[ye]=Ie);let ce=d.getCameraImage(ye);Ie.sourceTexture=ce}}}}for(let Rt=0;Rt<T.length;Rt++){let Ot=w[Rt],_t=T[Rt];Ot!==null&&_t!==void 0&&_t.update(Ot,yt,c||a)}St&&St(tt,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),p=null}let re=new sf;re.setAnimationLoop(At),this.setAnimationLoop=function(tt){St=tt},this.dispose=function(){}}},ex=new Fe,pf=new Kt;pf.set(-1,0,0,0,1,0,0,0,1);function ix(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Th(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,_):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===pi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===pi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function nx(s,t,e,i){let n={},r={};function a(v,_){let y=_.program;i.uniformBlockBinding(v,y,n[v.id])}function o(v,_){let y=n[v.id];y===void 0&&(p(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(v,T);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let _=s.createBuffer(),y=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(v){let _=n[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,x=y.length;w<x;w++){let E=y[w];if(Array.isArray(E))for(let C=0,k=E.length;C<k;C++)h(E[C],w,C,T);else h(E,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,y,T){if(u(v,_,y,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let C=0;C<x.length;C++){let k=x[C],I=b(k,!0);d(k,v.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function d(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function u(v,_,y,T){let w=v.value,x=_+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let E=T[x],C=!1;for(let k=0;k<w.length;k++)f(w[k],E,k)===!0&&(C=!0);return C}return f(w,T,x)}function f(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let T=_[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let _=v.uniforms,y=0,T=16;for(let x=0,E=_.length;x<E;x++){let C=Array.isArray(_[x])?_[x]:[_[x]];for(let k=0,I=C.length;k<I;k++){let D=C[k],P=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(_[x])||Array.isArray(D.value),H=y;for(let G=0,it=P.length;G<it;G++){let K=P[G],nt=b(K,N),St=y%T,At=St%nt.boundary,re=St+At;y+=At,re!==0&&T-re<nt.storage&&(y+=T-re),G===0&&(H=y),y+=nt.storage}let X=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new X((y-H)/Float32Array.BYTES_PER_ELEMENT),D.__offset=H}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function b(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let _=v.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:g}}var sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function rx(){return In===null&&(In=new Os(sx,16,16,vs,Ni),In.name="DFG_LUT",In.minFilter=Se,In.magFilter=Se,In.wrapS=wn,In.wrapT=wn,In.generateMipmaps=!1,In.needsUpdate=!0),In}var Bl=class{constructor(t={}){let{canvas:e=ku(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let b=f,m=new Set([il,el,tl]),g=new Set([Ai,Fi,Sr,Ws,$o,Qo]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,x=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,I=!1,D=null,P=null,N=null,H=null;this._outputColorSpace=Di;let X=0,G=0,it=null,K=-1,nt=null,St=new ie,At=new ie,re=null,tt=new me(0),yt=0,Rt=e.width,Ot=e.height,_t=1,Zt=null,je=null,Gt=new ie(0,0,Rt,Ot),ye=new ie(0,0,Rt,Ot),Ie=!1,ce=new Bs,ui=new Io,Be=!1,Xi=!1,ze=new Fe,Qi=new W,fi=new ie,Pi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ji=!1;function Ki(){return it===null?_t:1}let U=i;function Yi(M,z){return e.getContext(M,z)}let De,Ue,dt,Qe,Ht,Jt,A,S,O,st,et,ct,ut,J,Z,ht,kt,L,Y,rt,lt,mt,bt;try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let z="webgl2";if(U=Yi(z,M),U===null)throw Yi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(M){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Wt("WebGLRenderer: "+M.message),M}function Vt(){De=new g1(U),De.init(),lt=new $b(U,De),Ue=new r1(U,De,t,lt),dt=new Jb(U,De),Ue.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),P=U.createFramebuffer(),N=U.createFramebuffer(),H=U.createFramebuffer(),Qe=new v1(U),Ht=new Ub,Jt=new Zb(U,De,dt,Ht,Ue,lt,Qe),A=new m1(k),S=new xm(U),mt=new n1(U,S),O=new b1(U,S,Qe,mt),st=new _1(U,O,S,mt,Qe),L=new y1(U,Ue,Jt),Z=new a1(Ht),et=new Db(k,A,De,Ue,mt,Z),ct=new ix(k,Ht),ut=new Nb,J=new Wb(De),kt=new i1(k,A,dt,st,p,l),ht=new Yb(k,st,Ue),bt=new nx(U,Qe,Ue,dt),Y=new s1(U,De,Qe),rt=new x1(U,De,Qe),Qe.programs=et.programs,k.capabilities=Ue,k.extensions=De,k.properties=Ht,k.renderLists=ut,k.shadowMap=ht,k.state=dt,k.info=Qe}b!==Ai&&(C=new S1(b,e.width,e.height,o,n,r));let at=new qh(k,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=De.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=De.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(M){M===void 0||M===_t||(_t=M,this.setSize(Rt,Ot,!1))},this.getSize=function(M){return M.set(Rt,Ot)},this.setSize=function(M,z,q=!0){if(at.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=M,Ot=z,e.width=Math.floor(M*_t),e.height=Math.floor(z*_t),q===!0&&(e.style.width=M+"px",e.style.height=z+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.getDrawingBufferSize=function(M){return M.set(Rt*_t,Ot*_t).floor()},this.setDrawingBufferSize=function(M,z,q){Rt=M,Ot=z,_t=q,e.width=Math.floor(M*q),e.height=Math.floor(z*q),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,M,z)},this.setEffects=function(M){if(b===Ai){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let z=0;z<M.length;z++)if(M[z].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(St)},this.getViewport=function(M){return M.copy(Gt)},this.setViewport=function(M,z,q,B){M.isVector4?Gt.set(M.x,M.y,M.z,M.w):Gt.set(M,z,q,B),dt.viewport(St.copy(Gt).multiplyScalar(Ki()).round())},this.getScissor=function(M){return M.copy(ye)},this.setScissor=function(M,z,q,B){M.isVector4?ye.set(M.x,M.y,M.z,M.w):ye.set(M,z,q,B),dt.scissor(At.copy(ye).multiplyScalar(Ki()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(M){dt.setScissorTest(Ie=M)},this.setOpaqueSort=function(M){Zt=M},this.setTransparentSort=function(M){je=M},this.getClearColor=function(M){return M.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(M=!0,z=!0,q=!0){let B=0;if(M){let V=!1;if(it!==null){let ft=it.texture.format;V=m.has(ft)}if(V){let ft=it.texture.type,Ct=g.has(ft),pt=kt.getClearColor(),wt=kt.getClearAlpha(),Ft=pt.r,Xt=pt.g,he=pt.b;Ct?(v[0]=Ft,v[1]=Xt,v[2]=he,v[3]=wt,U.clearBufferuiv(U.COLOR,0,v)):(_[0]=Ft,_[1]=Xt,_[2]=he,_[3]=wt,U.clearBufferiv(U.COLOR,0,_))}else B|=U.COLOR_BUFFER_BIT}z&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),D=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),C!==null&&C.dispose(),kt.dispose(),ut.dispose(),J.dispose(),Jt.dispose(),Ht.dispose(),A.dispose(),st.dispose(),O.dispose(),mt.dispose(),bt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",yd),at.removeEventListener("sessionend",_d),ks.stop()};function Qt(M){M.preventDefault(),Mh("WebGLRenderer: Context Lost."),I=!0}function It(){Mh("WebGLRenderer: Context Restored."),I=!1;let M=Qe.autoReset,z=ht.enabled,q=ht.autoUpdate,B=ht.needsUpdate,V=ht.type;Vt(),Qe.autoReset=M,ht.enabled=z,ht.autoUpdate=q,ht.needsUpdate=B,ht.type=V}function xt(M){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function te(M){let z=M.target;z.removeEventListener("dispose",te),Ke(z)}function Ke(M){tn(M),Ht.remove(M)}function tn(M){let z=Ht.get(M).programs;z!==void 0&&(z.forEach(function(q){et.releaseProgram(q)}),(M.isShaderMaterial||M.isNodeMaterial)&&et.releaseShaderCache(M))}this.renderBufferDirect=function(M,z,q,B,V,ft){z===null&&(z=Pi);let Ct=V.isMesh&&V.matrixWorld.determinantAffine()<0,pt=Rp(M,z,q,B,V);dt.setMaterial(B,Ct);let wt=q.index,Ft=1;if(B.wireframe===!0){if(wt=O.getWireframeAttribute(q),wt===void 0)return;Ft=2}let Xt=q.drawRange,he=q.attributes.position,Pt=Xt.start*Ft,ne=(Xt.start+Xt.count)*Ft;ft!==null&&(Pt=Math.max(Pt,ft.start*Ft),ne=Math.min(ne,(ft.start+ft.count)*Ft)),wt!==null?(Pt=Math.max(Pt,0),ne=Math.min(ne,wt.count)):he!=null&&(Pt=Math.max(Pt,0),ne=Math.min(ne,he.count));let Ge=ne-Pt;if(Ge<0||Ge===1/0)return;mt.setup(V,B,pt,q,wt);let Ee,we=Y;if(wt!==null&&(Ee=S.get(wt),we=rt,we.setIndex(Ee)),V.isMesh)B.wireframe===!0?(dt.setLineWidth(B.wireframeLinewidth*Ki()),we.setMode(U.LINES)):we.setMode(U.TRIANGLES);else if(V.isLine){let gi=B.linewidth;gi===void 0&&(gi=1),dt.setLineWidth(gi*Ki()),V.isLineSegments?we.setMode(U.LINES):V.isLineLoop?we.setMode(U.LINE_LOOP):we.setMode(U.LINE_STRIP)}else V.isPoints?we.setMode(U.POINTS):V.isSprite&&we.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(De.get("WEBGL_multi_draw"))we.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let gi=V._multiDrawStarts,Lt=V._multiDrawCounts,Mi=V._multiDrawCount,be=wt?S.get(wt).bytesPerElement:1,Rs=Ht.get(B).currentProgram.getUniforms();for(let bi=0;bi<Mi;bi++)Rs.setValue(U,"_gl_DrawID",bi),we.render(gi[bi]/be,Lt[bi])}else if(V.isInstancedMesh)we.renderInstances(Pt,Ge,V.count);else if(q.isInstancedBufferGeometry){let gi=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Lt=Math.min(q.instanceCount,gi);we.renderInstances(Pt,Ge,Lt)}else we.render(Pt,Ge)};function vd(M,z,q,B){D!==null&&M.isNodeMaterial&&D.setObject(B,M),Be===!0&&Z.setState(M,q,!1),M.transparent===!0&&M.side===ci&&M.forceSinglePass===!1?(M.side=pi,M.needsUpdate=!0,Or(M,z,B),M.side=cn,M.needsUpdate=!0,Or(M,z,B),M.side=ci):Or(M,z,B)}this.compile=function(M,z,q=null){q===null&&(q=M),D!==null&&D.renderStart(M,z,q),w=J.get(q),w.init(z),E.push(w),q.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),M!==q&&M.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),D!==null&&D.updateLights(w.state.lightsArray),Xi=this.localClippingEnabled,Be=Z.init(this.clippingPlanes,Xi),Be===!0&&Z.setGlobalState(this.clippingPlanes,z),D!==null&&ht.render(w.state.shadowsArray,q,z);let B=new Set;return M.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ft=V.material;if(ft)if(Array.isArray(ft))for(let Ct=0;Ct<ft.length;Ct++){let pt=ft[Ct];vd(pt,q,z,V),B.add(pt)}else vd(ft,q,z,V),B.add(ft)}),w=E.pop(),D!==null&&D.renderEnd(),B},this.compileAsync=function(M,z,q=null){let B=this.compile(M,z,q);return new Promise(V=>{function ft(){if(B.forEach(function(Ct){let wt=Ht.get(Ct).currentProgram;(wt===void 0||wt.isReady())&&B.delete(Ct)}),B.size===0){V(M);return}setTimeout(ft,10)}De.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Sc=null;function Ap(M){Sc&&Sc(M)}function yd(){ks.stop()}function _d(){ks.start()}let ks=new sf;ks.setAnimationLoop(Ap),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(M){Sc=M,at.setAnimationLoop(M),M===null?ks.stop():ks.start()},at.addEventListener("sessionstart",yd),at.addEventListener("sessionend",_d),this.render=function(M,z){if(z!==void 0&&z.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(M,z);let q=at.enabled===!0&&at.isPresenting===!0,B=C!==null&&(it===null||q)&&C.begin(k,it);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(z),z=at.getCamera()),M.isScene===!0&&M.onBeforeRender(k,M,z,it),w=J.get(M,E.length),w.init(z),w.state.textureUnits=Jt.getTextureUnits(),E.push(w),ze.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ui.setFromArrayCamera(z):ce.setFromProjectionMatrix(ze,Zi,z.reversedDepth),Xi=this.localClippingEnabled,Be=Z.init(this.clippingPlanes,Xi),T=ut.get(M,x.length),T.init(),x.push(T),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ct=k.xr.getDepthSensingMesh();Ct!==null&&Mc(Ct,z,-1/0,k.sortObjects)}Mc(M,z,0,k.sortObjects),T.finish(),D!==null&&D.updateLights(w.state.lightsArray),k.sortObjects===!0&&T.sort(Zt,je),ji=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ji&&kt.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Be===!0&&Z.beginShadows();let V=w.state.shadowsArray;if(ht.render(V,M,z),Be===!0&&Z.endShadows(),(B&&C.hasRenderPass())===!1){let Ct=T.opaque,pt=T.transmissive;if(w.setupLights(),z.isArrayCamera){let wt=z.cameras;if(pt.length>0)for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let he=wt[Ft];Sd(Ct,pt,M,he)}ji&&kt.render(M);for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let he=wt[Ft];wd(T,M,he,he.viewport)}}else pt.length>0&&Sd(Ct,pt,M,z),ji&&kt.render(M),wd(T,M,z)}it!==null&&G===0&&(Jt.updateMultisampleRenderTarget(it),Jt.updateRenderTargetMipmap(it)),B&&C.end(k),M.isScene===!0&&M.onAfterRender(k,M,z),mt.resetDefaultState(),K=-1,nt=null,E.pop(),E.length>0?(w=E[E.length-1],Jt.setTextureUnits(w.state.textureUnits),Be===!0&&Z.setGlobalState(k.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,D!==null&&D.renderEnd()};function Mc(M,z,q,B){if(M.visible===!1)return;if(M.layers.test(z.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(z);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let Ct=z.isArrayCamera?ui:ce;if(!M.frustumCulled||M.intersectsFrustum(Ct)){B&&fi.setFromMatrixPosition(M.matrixWorld).applyMatrix4(ze);let pt=st.update(M),wt=M.material;wt.visible&&T.push(M,pt,wt,q,fi.z,null,z)}}else if(M.isMesh||M.isLine||M.isPoints){let Ct=z.isArrayCamera?ui:ce;if(!M.frustumCulled||M.intersectsFrustum(Ct)){let pt=st.update(M),wt=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),fi.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),fi.copy(pt.boundingSphere.center)),fi.applyMatrix4(M.matrixWorld).applyMatrix4(ze)),Array.isArray(wt)){let Ft=pt.groups;for(let Xt=0,he=Ft.length;Xt<he;Xt++){let Pt=Ft[Xt],ne=wt[Pt.materialIndex];ne&&ne.visible&&T.push(M,pt,ne,q,fi.z,Pt,z)}}else wt.visible&&T.push(M,pt,wt,q,fi.z,null,z)}}}let ft=M.children;for(let Ct=0,pt=ft.length;Ct<pt;Ct++)Mc(ft[Ct],z,q,B)}function wd(M,z,q,B){let{opaque:V,transmissive:ft,transparent:Ct}=M;w.setupLightsView(q),Be===!0&&Z.setGlobalState(k.clippingPlanes,q),B&&dt.viewport(St.copy(B)),V.length>0&&Ha(V,z,q),ft.length>0&&Ha(ft,z,q),Ct.length>0&&Ha(Ct,z,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function Sd(M,z,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Pt=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new oi(1,1,{generateMipmaps:!0,type:Pt?Ni:Ai,minFilter:un,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let ft=w.state.transmissionRenderTarget[B.id],Ct=B.viewport||St;ft.setSize(Ct.z*k.transmissionResolutionScale,Ct.w*k.transmissionResolutionScale);let pt=k.getRenderTarget(),wt=k.getActiveCubeFace(),Ft=k.getActiveMipmapLevel();k.setRenderTarget(ft),k.getClearColor(tt),yt=k.getClearAlpha(),yt<1&&k.setClearColor(16777215,.5),k.clear(),ji&&kt.render(q);let Xt=k.toneMapping;k.toneMapping=Ln;let he=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Be===!0&&Z.setGlobalState(k.clippingPlanes,B),Ha(M,q,B),Jt.updateMultisampleRenderTarget(ft),Jt.updateRenderTargetMipmap(ft),De.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ne=0,Ge=z.length;ne<Ge;ne++){let Ee=z[ne],{object:we,geometry:gi,material:Lt,group:Mi}=Ee;if(Lt.side===ci&&we.layers.test(B.layers)){let be=Lt.side;Lt.side=pi,Lt.needsUpdate=!0,Md(we,q,B,gi,Lt,Mi),Lt.side=be,Lt.needsUpdate=!0,Pt=!0}}Pt===!0&&(Jt.updateMultisampleRenderTarget(ft),Jt.updateRenderTargetMipmap(ft))}k.setRenderTarget(pt,wt,Ft),k.setClearColor(tt,yt),he!==void 0&&(B.viewport=he),k.toneMapping=Xt}function Ha(M,z,q){let B=z.isScene===!0?z.overrideMaterial:null;for(let V=0,ft=M.length;V<ft;V++){let Ct=M[V],{object:pt,geometry:wt,group:Ft}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&B!==null&&(Xt=B),pt.layers.test(q.layers)&&Md(pt,z,q,wt,Xt,Ft)}}function Md(M,z,q,B,V,ft){D!==null&&V.isNodeMaterial&&D.setObject(M,V),M.onBeforeRender(k,z,q,B,V,ft),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),V.onBeforeRender(k,z,q,B,M,ft),V.transparent===!0&&V.side===ci&&V.forceSinglePass===!1?(V.side=pi,V.needsUpdate=!0,k.renderBufferDirect(q,z,B,V,M,ft),V.side=cn,V.needsUpdate=!0,k.renderBufferDirect(q,z,B,V,M,ft),V.side=ci):k.renderBufferDirect(q,z,B,V,M,ft),M.onAfterRender(k,z,q,B,V,ft)}function Ed(M){let z=0;for(let q of M)q.texture!==null&&z++;return z}function Or(M,z,q){z.isScene!==!0&&(z=Pi);let B=Ht.get(M),V=w.state.lights,ft=w.state.shadowsArray,Ct=V.state.version,pt=et.getParameters(M,V.state,ft,z,q,w.state.lightProbeGridArray),wt=et.getProgramCacheKey(pt),Ft=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,B.fog=z.fog;let Xt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=A.get(M.envMap||B.environment,Xt),B.envMapRotation=B.environment!==null&&M.envMap===null?z.environmentRotation:M.envMapRotation,Ft===void 0&&(M.addEventListener("dispose",te),Ft=new Map,B.programs=Ft,B.programVariants=new Map);let he=Ft.get(wt);if(he!==void 0){if(B.currentProgram===he&&B.lightsStateVersion===Ct)return Ad(M,pt),he}else pt.uniforms=et.getUniforms(M),D!==null&&M.isNodeMaterial&&D.build(M,q,pt),M.onBeforeCompile(pt,k),he=et.acquireProgram(pt,wt),Ft.set(wt,he),B.uniforms=pt.uniforms;let Pt=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Pt.clippingPlanes=Z.uniform),Ad(M,pt),B.needsLights=Lp(M),B.lightsStateVersion=Ct,B.needsLights&&(Pt.ambientLightColor.value=V.state.ambient,Pt.sunLights.value=V.state.sun,Pt.sunLightShadows.value=V.state.sunShadow,Pt.directionalLights.value=V.state.directional,Pt.directionalLightShadows.value=V.state.directionalShadow,Pt.spotLights.value=V.state.spot,Pt.spotLightShadows.value=V.state.spotShadow,Pt.rectAreaLights.value=V.state.rectArea,Pt.ltc_1.value=V.state.rectAreaLTC1,Pt.ltc_2.value=V.state.rectAreaLTC2,Pt.pointLights.value=V.state.point,Pt.pointLightShadows.value=V.state.pointShadow,Pt.hemisphereLights.value=V.state.hemi,Pt.sunShadowMatrix.value=V.state.sunShadowMatrix,Pt.sunShadowCascade.value=V.state.sunShadowCascade,Pt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pt.spotLightMatrix.value=V.state.spotLightMatrix,Pt.spotLightMap.value=V.state.spotLightMap,Pt.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=Ed(w.state.lightProbeGridArray),B.currentProgram=he,B.uniformsList=null,he}function kp(M,z,q,B,V){let ft=Ht.get(M),Ct=ft.currentProgram.id+","+B+","+V,pt=ft.programVariants.get(Ct);return pt===void 0?(pt=Or(M,z,q),ft.programVariants.set(Ct,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=V),pt}function Td(M){if(M.uniformsList===null){let z=M.currentProgram.getUniforms();M.uniformsList=Mr.seqWithValue(z.seq,M.uniforms)}return M.uniformsList}function Ad(M,z){let q=Ht.get(M);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Rp(M,z,q,B,V){z.isScene!==!0&&(z=Pi),Jt.resetTextureUnits();let ft=z.fog,Ct=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?z.environment:null,pt=it===null?k.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:de.workingColorSpace,wt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ft=A.get(B.envMap||Ct,wt),Xt=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,he=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,Ge=!!q.morphAttributes.color,Ee=Ln;B.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ee=k.toneMapping);let we=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,gi=we!==void 0?we.length:0,Lt=Ht.get(B),Mi=w.state.lights;if(Be===!0&&(Xi===!0||M!==nt)){let Ce=M===nt&&B.id===K;Z.setState(B,M,Ce)}let be=!1,Rs=!1;B.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Mi.state.version||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==Ft||B.fog===!0&&Lt.fog!==ft||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Z.numPlanes||Lt.numIntersection!==Z.numIntersection)||Lt.vertexAlphas!==Xt||Lt.vertexTangents!==he||Lt.morphTargets!==Pt||Lt.morphNormals!==ne||Lt.morphColors!==Ge||Lt.morphTargetsCount!==gi||Lt.numLightProbeGrids!==Ed(w.state.lightProbeGridArray)?be=!0:(Lt.outputColorSpace!==pt||Lt.toneMapping!==Ee)&&(Rs=!0):(be=!0,Lt.__version=B.version);let bi=Lt.currentProgram;(be===!0||Rs===!0)&&(bi=Rs===!0?kp(B,z,V,pt,Ee):Or(B,z,V),D&&B.isNodeMaterial&&D.onUpdateProgram(B,bi,Lt));let Va=!1,rs=!1,Cs=!1,pe=bi.getUniforms(),ai=Lt.uniforms;if(dt.useProgram(bi.program)&&(Va=!0,rs=!0,Cs=!0),B.id!==K&&(K=B.id,rs=!0),Va||nt!==M){dt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),pe.setValue(U,"projectionMatrix",M.projectionMatrix),pe.setValue(U,"viewMatrix",M.matrixWorldInverse);let ti=pe.map.cameraPosition;ti!==void 0&&ti.setValue(U,Qi.setFromMatrixPosition(M.matrixWorld)),Ue.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pe.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),nt!==M&&(nt=M,rs=!0,Cs=!0)}if(Lt.needsLights&&(Mi.state.sunShadowMap.length>0&&pe.setValue(U,"sunShadowMap",Mi.state.sunShadowMap,Jt),Mi.state.directionalShadowMap.length>0&&pe.setValue(U,"directionalShadowMap",Mi.state.directionalShadowMap,Jt),Mi.state.spotShadowMap.length>0&&pe.setValue(U,"spotShadowMap",Mi.state.spotShadowMap,Jt),Mi.state.pointShadowMap.length>0&&pe.setValue(U,"pointShadowMap",Mi.state.pointShadowMap,Jt)),V.isSkinnedMesh){pe.setOptional(U,V,"bindMatrix"),pe.setOptional(U,V,"bindMatrixInverse");let Ce=V.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),pe.setValue(U,"boneTexture",Ce.boneTexture,Jt))}V.isBatchedMesh&&(pe.setOptional(U,V,"batchingTexture"),pe.setValue(U,"batchingTexture",V._matricesTexture,Jt),pe.setOptional(U,V,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",V._indirectTexture,Jt),pe.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",V._colorsTexture,Jt));let en=q.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&L.update(V,q,bi),(rs||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,pe.setValue(U,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&z.environment!==null&&(ai.envMapIntensity.value=z.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=rx()),rs){if(pe.setValue(U,"toneMappingExposure",k.toneMappingExposure),Lt.needsLights&&Cp(ai,Cs),ft&&B.fog===!0&&ct.refreshFogUniforms(ai,ft),ct.refreshMaterialUniforms(ai,B,_t,Ot,w.state.transmissionRenderTarget[M.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ce=y,ti=0;for(let vn of w.state.lightProbeGridArray)vn.texture!==null&&(Ce.textures[ti]=vn.texture,Ce.min[ti]=vn.boundingBox.min,Ce.max[ti]=vn.boundingBox.max,Ce.resolution[ti]=vn.resolution,Ce.intensity[ti]=vn.intensity,ti++);for(let vn in Ce)Ce[vn].length=ti;ai.probesSH.value=Ce.textures,ai.probesMin.value=Ce.min,ai.probesMax.value=Ce.max,ai.probesResolution.value=Ce.resolution,ai.probesIntensity.value=Ce.intensity}Mr.upload(U,Td(Lt),ai,Jt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Mr.upload(U,Td(Lt),ai,Jt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pe.setValue(U,"center",V.center),pe.setValue(U,"modelViewMatrix",V.modelViewMatrix),pe.setValue(U,"normalMatrix",V.normalMatrix),pe.setValue(U,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){let Ce=B.uniformsGroups;for(let ti=0,vn=Ce.length;ti<vn;ti++){let Rd=Ce[ti];bt.update(Rd,bi),bt.bind(Rd,bi)}}return bi}function Cp(M,z){M.ambientLightColor.needsUpdate=z,M.sunLights.needsUpdate=z,M.sunLightShadows.needsUpdate=z,M.directionalLights.needsUpdate=z,M.directionalLightShadows.needsUpdate=z,M.pointLights.needsUpdate=z,M.pointLightShadows.needsUpdate=z,M.spotLights.needsUpdate=z,M.spotLightShadows.needsUpdate=z,M.rectAreaLights.needsUpdate=z,M.hemisphereLights.needsUpdate=z}function Lp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(M,z,q){let B=Ht.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ht.get(M.texture).__webglTexture=z,Ht.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,z){let q=Ht.get(M);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(M,z=0,q=0){it=M,X=z,G=q;let B=null,V=!1,ft=!1;if(M){let pt=Ht.get(M);if(pt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(U.FRAMEBUFFER,pt.__webglFramebuffer),St.copy(M.viewport),At.copy(M.scissor),re=M.scissorTest,dt.viewport(St),dt.scissor(At),dt.setScissorTest(re),K=-1;return}else if(pt.__webglFramebuffer===void 0)Jt.setupRenderTarget(M);else if(pt.__hasExternalTextures)Jt.rebindTextures(M,Ht.get(M.texture).__webglTexture,Ht.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xt=M.depthTexture;if(pt.__boundDepthTexture!==Xt){if(Xt!==null&&Ht.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(M)}}let wt=M.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ft=!0);let Ft=Ht.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ft[z])?B=Ft[z][q]:B=Ft[z],V=!0):M.samples>0&&Jt.useMultisampledRTT(M)===!1?B=Ht.get(M).__webglMultisampledFramebuffer:Array.isArray(Ft)?B=Ft[q]:B=Ft,St.copy(M.viewport),At.copy(M.scissor),re=M.scissorTest}else St.copy(Gt).multiplyScalar(_t).round(),At.copy(ye).multiplyScalar(_t).round(),re=Ie;if(q!==0&&(B=P),dt.bindFramebuffer(U.FRAMEBUFFER,B)&&dt.drawBuffers(M,B),dt.viewport(St),dt.scissor(At),dt.setScissorTest(re),V){let pt=Ht.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,pt.__webglTexture,q)}else if(ft){let pt=z;for(let wt=0;wt<M.textures.length;wt++){let Ft=Ht.get(M.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Ft.__webglTexture,q,pt)}}else if(M!==null&&q!==0){let pt=Ht.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pt.__webglTexture,q)}K=-1};function kd(M){let z=Ht.get(M);return(z.__readFormat!==M.format||z.__readType!==M.type)&&(z.__readFormat=M.format,z.__readType=M.type,z.__formatReadable=Ue.textureFormatReadable(M.format),z.__typeReadable=Ue.textureTypeReadable(M.type)),z}this.readRenderTargetPixels=function(M,z,q,B,V,ft,Ct,pt=0){if(!(M&&M.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ft=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let Xt=M.textures[pt],he=Xt.format,Pt=Xt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let ne=kd(Xt);if(ne.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=M.width-B&&q>=0&&q<=M.height-V&&U.readPixels(z,q,B,V,lt.convert(he),lt.convert(Pt),ft)}finally{dt.bindFramebuffer(U.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(M,z,q,B,V,ft,Ct,pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(wt=wt[Ct]),Array.isArray(wt)&&(wt=wt[0]),wt)if(z>=0&&z<=M.width-B&&q>=0&&q<=M.height-V){let Ft=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let Xt=M.textures[pt],he=Xt.format,Pt=Xt.type;M.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+pt);let ne=kd(Xt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.bufferData(U.PIXEL_PACK_BUFFER,ft.byteLength,U.STREAM_READ),U.readPixels(z,q,B,V,lt.convert(he),lt.convert(Pt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(U.READ_FRAMEBUFFER,Ft);let Ee=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Cu(U,Ee,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ge),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ft),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ge),U.deleteSync(Ee),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,z=null,q=0){let B=Math.pow(2,-q),V=Math.floor(M.image.width*B),ft=Math.floor(M.image.height*B),Ct=z!==null?z.x:0,pt=z!==null?z.y:0;Jt.setTexture2D(M,0),dt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ct,pt,V,ft),dt.unbindTexture()},this.copyTextureToTexture=function(M,z,q=null,B=null,V=0,ft=0){let Ct,pt,wt,Ft,Xt,he,Pt,ne,Ge,Ee=M.isCompressedTexture?M.mipmaps[ft]:M.image;if(q!==null)Ct=q.max.x-q.min.x,pt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Xt=q.min.y,he=q.isBox3?q.min.z:0;else{let pe=Math.pow(2,-V);Ct=Math.floor(M.width*pe),pt=Math.floor(M.height*pe),M.isDataArrayTexture?wt=Ee.depth:M.isData3DTexture?wt=Math.floor(Ee.depth*pe):wt=1,Ft=0,Xt=0,he=0}B!==null?(Pt=B.x,ne=B.y,Ge=B.z):(Pt=0,ne=0,Ge=0);let we=lt.convert(z.format),gi=lt.convert(z.type),Lt;z.isData3DTexture?(Jt.setTexture3D(z,0),Lt=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Jt.setTexture2DArray(z,0),Lt=U.TEXTURE_2D_ARRAY):(Jt.setTexture2D(z,0),Lt=U.TEXTURE_2D),dt.activeTexture(U.TEXTURE0),dt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),dt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),dt.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Mi=dt.getParameter(U.UNPACK_ROW_LENGTH),be=dt.getParameter(U.UNPACK_IMAGE_HEIGHT),Rs=dt.getParameter(U.UNPACK_SKIP_PIXELS),bi=dt.getParameter(U.UNPACK_SKIP_ROWS),Va=dt.getParameter(U.UNPACK_SKIP_IMAGES);dt.pixelStorei(U.UNPACK_ROW_LENGTH,Ee.width),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ee.height),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),dt.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,he);let rs=M.isDataArrayTexture||M.isData3DTexture,Cs=z.isDataArrayTexture||z.isData3DTexture;if(M.isDepthTexture){let pe=Ht.get(M),ai=Ht.get(z),en=Ht.get(pe.__renderTarget),Ce=Ht.get(ai.__renderTarget);dt.bindFramebuffer(U.READ_FRAMEBUFFER,en.__webglFramebuffer),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ti=0;ti<wt;ti++)rs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(M).__webglTexture,V,he+ti),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(z).__webglTexture,ft,Ge+ti)),U.blitFramebuffer(Ft,Xt,Ft+Ct,Xt+pt,Pt,ne,Pt+Ct,ne+pt,U.DEPTH_BUFFER_BIT,U.NEAREST);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||M.isRenderTargetTexture||Ht.has(M)){let pe=Ht.get(M),ai=Ht.get(z);dt.bindFramebuffer(U.READ_FRAMEBUFFER,N),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let en=0;en<wt;en++)rs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.__webglTexture,V,he+en):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pe.__webglTexture,V),Cs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ai.__webglTexture,ft,Ge+en):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ai.__webglTexture,ft),V!==0?U.blitFramebuffer(Ft,Xt,Ft+Ct,Xt+pt,Pt,ne,Pt+Ct,ne+pt,U.COLOR_BUFFER_BIT,U.NEAREST):Cs?U.copyTexSubImage3D(Lt,ft,Pt,ne,Ge+en,Ft,Xt,Ct,pt):U.copyTexSubImage2D(Lt,ft,Pt,ne,Ft,Xt,Ct,pt);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Cs?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Lt,ft,Pt,ne,Ge,Ct,pt,wt,we,gi,Ee.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Lt,ft,Pt,ne,Ge,Ee.width,Ee.height,wt,we,Ee.data):U.texSubImage3D(Lt,ft,Pt,ne,Ge,Ct,pt,wt,we,gi,Ee):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ft,Pt,ne,Ct,pt,we,gi,Ee.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ft,Pt,ne,Ee.width,Ee.height,we,Ee.data):U.texSubImage2D(U.TEXTURE_2D,ft,Pt,ne,Ct,pt,we,gi,Ee);dt.pixelStorei(U.UNPACK_ROW_LENGTH,Mi),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,be),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,Rs),dt.pixelStorei(U.UNPACK_SKIP_ROWS,bi),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,Va),ft===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Lt),dt.unbindTexture()},this.initRenderTarget=function(M){Ht.get(M).__webglFramebuffer===void 0&&Jt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Jt.setTextureCube(M,0):M.isData3DTexture?Jt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Jt.setTexture2DArray(M,0):Jt.setTexture2D(M,0),dt.unbindTexture()},this.resetState=function(){X=0,G=0,it=null,dt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var mf={h_sniper:0,h_ken:1,h_emman:2,h_bourbon:3,h_harry:4,h_shade:5,h_william:6,h_mae:7,h_kalpe:8,h_calli:9,h_henry:10,t_net0:11,t_net1:12,t_net2:13,t_neta:14,t_netb:15,t_trap0:16,t_trap1:17,t_trap2:18,t_trapa:19,t_trapb:20,t_bar0:21,t_bar1:22,t_bar2:23,t_bara:24,t_barb:25,t_moss0:26,t_moss1:27,t_moss2:28,t_mossa:29,t_mossb:30,t_cog0:31,t_cog1:32,t_cog2:33,t_coga:34,t_cogb:35,t_ink0:36,t_ink1:37,t_ink2:38,t_inka:39,t_inkb:40,e_runner:41,e_sword:42,e_trapper:43,e_kennel:44,e_hound:45,e_monkey:46,e_croc:47,e_swift:48,e_moth:49,e_goat:50,e_shield:51,e_lantern:52,e_brute:53,e_sapper:54,e_drummer:55,e_toad:56,e_miner:57,e_blot:58,e_blotlet:59,e_juno:60,e_snapper:61,e_otto:62,e_vesper:63,e_boiler:64,i_soldier:65,i_shield:66,i_fan:67,i_villager:68,i_bear:69,i_greg:70,i_dog:71,i_crow:72,i_little:73,b_bolt:74,b_arrow:75,b_stone:76,b_rock:77,b_netball:78,b_net:79,b_cog:80,b_cog2:81,b_jar:82,b_keg:83,b_coal:84,b_ink:85,b_fan:86,b_parasol:87,b_log:88,b_trapo:89,b_traps:90,b_trapbo:91,b_trapbs:92,b_line:93,b_wall:94,b_spike:95,b_roots:96,b_caltrop:97,b_hook:98,b_coin:99,b_hold:100};var gf={pause:0,play:1,fast:2,close:3,check:4,back:5,next:6,gear:7,home:8,book:9,star:10,heart:11,coin:12,lock:13,sound:14,mute:15,music:16,two:17,retry:18,flag:19,sell:20,up:21,down:22,first:23,strong:24,fly:25,hammer:26,sword:27,shield:28,magic:29,bow:30,clock:31,boot:32,crown:33,horn:34,rain:35,net:36,trap:37,helmet:38,rock:39,drop:40,cog:41,map:42,info:43,endless:44,flame:45,cart:46,rocket:47,bolt:48,wave:49,bell:50,tent:51,lantern:52,moss:53,hand:54,swap:55,skull2:56,eye:57,phone:58,copy:59,save:60,quality:61,shake:62,gate:63,reach:64,rope:65,weight:66,twonets:67,spring:68,traps:69,teeth:70,rust:71,bread:72,line:73,burst:74,shiver:75,after:76,bounce:77,oil:78,parts:79,glass:80,stain:81,page:82,fork:83,third:84,ration:85,whet:86,wing:87};var R=(s,t,...e)=>{let[i,...n]=s.split("."),r=document.createElement(i||"div");n.length&&(r.className=n.join(" ")),t&&(t.nodeType||typeof t!="object"||Array.isArray(t))&&(e.unshift(t),t=null);for(let a in t||{}){let o=t[a];if(!(o==null||o===!1))if(a==="tap")r.addEventListener("click",l=>{l.stopPropagation(),R.click?.(t.snd),o(l)});else if(a.startsWith("on"))r.addEventListener(a.slice(2),o);else if(a==="style")r.style.cssText=o;else if(a==="css")for(let l in o)r.style.setProperty(l,o[l]);else a==="html"?r.innerHTML=o:r.setAttribute(a,o===!0?"":o)}for(let a of e.flat(3))a!=null&&a!==!1&&r.append(a.nodeType?a:String(a));return r},bf=(s,t,e,i,n)=>{let r=typeof n=="number"?`calc(var(--u) * ${n})`:n;return R("i."+s,{style:`width:${r};height:${r};background-size:${e*100}% ${i*100}%;background-position:${t%e/(e-1)*100}% ${Math.floor(t/e)/(i-1)*100}%`})},ki=(s,t=12)=>bf("pc",mf[s]??0,11,10,t),oe=(s,t=6)=>bf("sg",gf[s]??0,10,9,t),se=(s,t,e={})=>R("button.btn"+(e.g?".g":"")+(e.big?".big":"")+(e.sq?".sq":""),{tap:t,disabled:e.off,title:e.title,"aria-label":e.title||(typeof s=="string"?s:void 0),snd:e.snd},e.sign&&oe(e.sign,e.ss||(e.big?7:6)),s),wi=(s,t,e={})=>R("button.rnd"+(e.cls||""),{tap:t,"aria-label":e.title,title:e.title,css:e.s?{"--s":typeof e.s=="number"?`calc(var(--u) * ${e.s})`:e.s}:null,snd:e.snd},s,e.tag!==void 0&&R("span.tag",e.tag),e.key&&R("span.key",e.key)),Vl=(s,t=3,e=6)=>R("span.stars",Array.from({length:t},(i,n)=>{let r=oe("star",e);return n>=s&&r.classList.add("off"),r})),_e=s=>{for(;s.firstChild;)s.firstChild.remove();return s};{let s=globalThis.Element?.prototype,t=s?.append;t&&(s.append=function(...e){t.apply(this,e.flat(9).filter(i=>i!=null&&i!==!1))})}var xf={plain:[.8,0,.5,.8],skin:[.62,0,.35,.9],cloth:[.95,0,.8,1],knit:[1,0,1.3,1],leather:[.58,0,.9,1],fur:[.95,0,1.2,1],hair:[.5,0,1,1],iron:[.52,.8,.8,1],steel:[.3,.95,.45,1],gold:[.3,1,.6,1],wood:[.78,0,.8,1],bark:[.95,0,1.6,1],planks:[.82,0,1.2,1],rock:[.9,0,1.6,1],masonry:[.9,0,1.6,1],cobble:[.82,0,1.6,1],shingle:[.85,0,1.4,1],thatch:[.95,0,1.4,1],moss:[1,0,1.3,1],leaf:[.6,0,.5,.9],grass:[.95,0,1.1,1],dirt:[.95,0,1.2,1],snow:[.7,0,.7,.9],sand:[.95,0,.9,1],paper:[.95,0,.5,.8],scales:[.42,0,1.2,1],shell:[.55,0,1.4,1],feather:[.7,0,.9,1],rope:[.92,0,1.4,1],glaze:[.16,0,.4,.8],brick:[.9,0,1.4,1],quilt:[.8,0,1.3,1],strata:[.92,0,1.8,1],tile:[.6,0,1.4,1],needles:[.85,0,1.2,1]},wa=Object.keys(xf),hx=`const vec4 SURF[${wa.length}] = vec4[${wa.length}](${wa.map(s=>`vec4(${xf[s].map(t=>t.toFixed(2)).join(",")})`).join(",")});`,Si=`precision highp float; precision highp int; precision highp sampler2DArray; precision highp sampler2DShadow;
uniform mat4 uView, uProj; uniform vec3 uCam; uniform float uTime; uniform vec4 uWind;`,Xs=`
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
}`,vf=`
vec3 bump(vec3 n, vec3 w, vec2 uv, vec2 t){ vec3 p1 = dFdx(w), p2 = dFdy(w); vec2 u1 = dFdx(uv), u2 = dFdy(uv); vec3 a = cross(p2, n), b = cross(n, p1); vec3 T = a * u1.x + b * u2.x, B = a * u1.y + b * u2.y; float m = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-20); return normalize(n + (T * t.x + B * t.y) * m); }`,yf="in vec4 aP, aN, aC, aK; in vec2 aUV; uniform vec3 uLo, uSz;",dx="uniform highp sampler2D tB; mat4 boneM(float b, int r){ int x = int(b + .5) * 3; vec4 a = texelFetch(tB, ivec2(x, r), 0), c = texelFetch(tB, ivec2(x + 1, r), 0), d = texelFetch(tB, ivec2(x + 2, r), 0); return mat4(a.x, c.x, d.x, 0, a.y, c.y, d.y, 0, a.z, c.z, d.z, 0, a.w, c.w, d.w, 1); }",_f=`
in vec4 iPos, iRot; // place and size; turn (cos, sin), lean, row of bones
#ifdef SKIN
in vec4 iFx, iTint; ${dx}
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
}`,wf=`${Si} ${yf} ${_f} ${hx}
out vec3 vW, vN; out vec2 vUV; out vec4 vC; flat out vec4 vS; flat out float vL; out float vGlow;
#ifdef SKIN
out vec4 vFx; out vec3 vL0;
#endif
void main(){ vec3 w, n; place(w, n); vW = w; vN = n; vUV = aUV / 1024.; int k = int(aK.w + .5); vL = float(k); vS = SURF[k]; vC = vec4(aC.rgb * iTint.rgb, aC.a); vGlow = aN.w * iTint.a;
#ifdef SKIN
  vFx = iFx; vL0 = uLo + aP.xyz * uSz;
#endif
  gl_Position = uProj * uView * vec4(w, 1); }`,Sf=`${Si} uniform sampler2DArray tM; ${Xs} ${vf}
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
}`,Mf=`${Si} ${yf} ${_f} void main(){ vec3 w, n; place(w, n); gl_Position = uProj * uView * vec4(w, 1); }`,Wl="precision mediump float; void main(){}",Ef=`${Si} in vec3 position; in vec3 normal; in vec4 aC, aW; out vec3 vW, vN; out vec4 vC, vB; void main(){ vW = position; vN = normal; vC = aC; vB = aW; gl_Position = uProj * uView * vec4(position, 1); }`,Tf=`${Si} uniform sampler2DArray tM; ${Xs} ${vf}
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
}`,Af=`${Si} in vec3 position; void main(){ gl_Position = uProj * uView * vec4(position, 1); }`,kf=`${Si} in vec3 position; in vec4 aW; in vec2 aUV; out vec3 vW; out vec4 vB; out vec2 vUV; void main(){ vec3 p = position; vB = aW; vUV = aUV; p.y += (sin(p.x * 1.7 + uTime * 1.3) + sin(p.z * 2.1 - uTime * 1.1)) * .012; vW = p; gl_Position = uProj * uView * vec4(p, 1); }`,Rf=`${Si} ${Xs} in vec3 vW; in vec4 vB; in vec2 vUV; out vec4 o; uniform vec3 uDeep, uShallow, uFoam; uniform float uRough, uRain, uFall;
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
  float al = clamp(.55 + dep * 1.2 + foam + fr, 0., 1.) * smoothstep(-.01, .05, dep + foam * .1); o = vec4(toneMap(fogged(c, vW)), al); }`,Cf=`${Si} in vec3 position; out vec3 vD; void main(){ vD = position; vec4 p = uProj * vec4(mat3(uView) * position, 1); gl_Position = p.xyww; }`,Lf=`${Si} ${Xs} in vec3 vD; out vec4 o; uniform vec3 uSkyTop, uSkyLow; uniform vec4 uSkyK; // clouds, stars, sun disc, cloud speed
float fb(vec2 p){ float a = 0., w = .5; for (int i = 0; i < 5; i++) { a += vn(p) * w; p = p * 2.03 + 7.1; w *= .5; } return a; }
void main(){ vec3 d = normalize(vD); float y = d.y; vec3 c = mix(uSkyLow, uSkyTop, smoothstep(-.06, .55, y)); float s = max(dot(d, uSunDir), 0.); c += uSunCol * (pow(s, 6.) * .12 + pow(s, 40.) * .22 + smoothstep(.9985, .9992, s) * uSkyK.z * 3.); vec2 p = d.xz / (abs(y) + .16); float k = fb(p * .9 + uTime * uSkyK.w); float cl = smoothstep(.48, .8, k) * uSkyK.x * smoothstep(-.05, .12, y); float lit = smoothstep(.75, .4, fb(p * .9 + uSunDir.xz * .22 + uTime * uSkyK.w)); c = mix(c, mix(uFogCol * .8, uSunCol * .55 + uSkyLow * .6, lit), cl); vec2 g = floor(d.xz / (y + .6) * 90.); float st = step(.9965, h21(g)) * uSkyK.y * (.5 + .5 * sin(uTime * 2. + h21(g + 1.) * 40.)) * smoothstep(.05, .3, y) * (1. - cl); c += st; c = mix(c, uFogCol, smoothstep(.1, -.08, y)); o = vec4(toneMap(c), clamp(pow(s, 60.) * .3 + st * .6, 0., 1.)); }`,Pf="in vec2 position; in vec4 iA, iB; uniform vec4 uLR; out vec2 vQ; out vec4 vCol; void main(){ vQ = position; vCol = vec4(iB.rgb, iA.y); vec2 p = iA.xz + position * iA.w; vec2 q = (p - uLR.xy) / uLR.zw * 2. - 1.; gl_Position = vec4(q, 0, 1); }",If="precision highp float; in vec2 vQ; in vec4 vCol; out vec4 o; void main(){ float d = length(vQ); float f = clamp(1. - d, 0., 1.); f = f * f * (1. + 2. * f * f); o = vec4(vCol.rgb * f, vCol.a * step(d, 1.) * f); }",zf="in vec2 position; out vec2 vUV; void main(){ vUV = position * .5 + .5; gl_Position = vec4(position, 0, 1); }",Df="precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec3 c = vec3(0); float w = 0.; for (int i = 0; i < 4; i++) { vec2 d = vec2(i & 1, i >> 1) * 2. - 1.; vec4 s = texture(t, vUV + d * uPx); float l = max(s.r, max(s.g, s.b)); vec3 k = s.rgb * s.rgb * (s.a * 1.25 + smoothstep(.86, 1., l) * .18); c += k; } o = vec4(c * .25, 1); }",Uf="precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec3 c = texture(t, vUV).rgb * 4.; c += texture(t, vUV + uPx).rgb + texture(t, vUV - uPx).rgb + texture(t, vUV + vec2(uPx.x, -uPx.y)).rgb + texture(t, vUV + vec2(-uPx.x, uPx.y)).rgb; o = vec4(c / 8., 1); }",Ff="precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t; uniform vec2 uPx; void main(){ vec2 h = uPx; vec3 c = texture(t, vUV + vec2(-h.x * 2., 0)).rgb + texture(t, vUV + vec2(h.x * 2., 0)).rgb + texture(t, vUV + vec2(0, h.y * 2.)).rgb + texture(t, vUV - vec2(0, h.y * 2.)).rgb; c += (texture(t, vUV + h).rgb + texture(t, vUV - h).rgb + texture(t, vUV + vec2(h.x, -h.y)).rgb + texture(t, vUV + vec2(-h.x, h.y)).rgb) * 2.; o = vec4(c / 12., 1); }",Nf=`precision highp float; in vec2 vUV; out vec4 o; uniform sampler2D t, tG; uniform vec2 uPx; uniform vec4 uGrade, uLens; uniform vec3 uTintLo, uTintHi, uFlash; uniform float uTime, uAspect;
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
  float l = dot(c, vec3(.299, .587, .114)); c = mix(vec3(l), c, uGrade.x); c = (c - .5) * uGrade.y + .5 + uGrade.z; c += uTintLo * (1. - l) * (1. - l) + uTintHi * l * l; vec2 q = (uv - .5) * vec2(uAspect * .72, 1.); c *= 1. - uLens.w * smoothstep(.28, .95, dot(q, q) * 1.9); c += uFlash * (1. - l * .3); c += (hh(uv * vec2(917., 631.) + fract(uTime)) - .5) * .018; o = vec4(clamp(c, 0., 1.), 1); }`,Of=`${Si}  in vec2 position; in vec4 iA, iB, iC; out vec2 vUV; out vec4 vC; flat out vec2 vK; out vec3 vW; void main(){ // iA place+size, iB colour+alpha, iC angle, cell, add, stretch
  float a = iC.x, c = cos(a), s = sin(a); vec2 p = position; vec3 R = vec3(uView[0][0], uView[1][0], uView[2][0]), U = vec3(uView[0][1], uView[1][1], uView[2][1]); p.y *= iC.w; p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) * iA.w; vec3 w = iA.xyz + R * p.x + U * p.y; vW = w; float k = iC.y; vUV = (vec2(mod(k, 8.), floor(k / 8.)) + (position * vec2(1, -1) * .485 + .5)) / vec2(8., 4.); vC = iB; vK = vec2(iC.z, k); gl_Position = uProj * uView * vec4(w, 1); gl_Position.z -= .0006 * gl_Position.w; }`,Bf=`${Si} ${Xs} uniform sampler2D tP; in vec2 vUV; in vec4 vC; flat in vec2 vK; in vec3 vW; out vec4 o; void main(){ vec4 t = texture(tP, vUV); float a = t.a * vC.a; if (a < .004) discard; vec3 c = lin(vC.rgb) * t.rgb * 1.3; vec3 lit = uSunCol * .52 + mix(uHorizon, uSky, .5) * .8 + lampAt(vW, vec3(0, 1, 0)); c = mix(c * lit, c * 3.2, step(.01, vK.x)); c = toneMap(fogged(c, vW)); o = vec4(c * a, a * (1. - vK.x)); }`,Gf=`${Si} in vec3 position; in vec4 aC; in vec2 aUV; out vec4 vC; out vec2 vUV; out vec3 vW; void main(){ vC = aC; vUV = aUV; vW = position; gl_Position = uProj * uView * vec4(position, 1); }`,Hf=`${Si} ${Xs} in vec4 vC; in vec2 vUV; in vec3 vW; out vec4 o; void main(){ float e = 1. - abs(vUV.x * 2. - 1.); float k = smoothstep(0., .55, e); float a = vC.a * k; vec3 c = lin(vC.rgb) * mix(1.2, 3.4, smoothstep(.55, 1., e) * vUV.y); c = toneMap(c); o = vec4(c * a, a * (1. - vUV.y)); }`,Vf=`${Si} in vec2 position; in vec4 iA, iB, iC; out vec2 vUV; out vec4 vC; flat out vec4 vK; out vec3 vW; void main(){ float c = cos(iC.x), s = sin(iC.x); vec2 p = position * iA.w; p = vec2(p.x * c - p.y * s * iC.w, p.x * s + p.y * c * iC.w); vW = iA.xyz + vec3(p.x, .03, p.y); vUV = position; vC = iB; vK = iC; gl_Position = uProj * uView * vec4(vW, 1); gl_Position.z -= .0016 * gl_Position.w; }`,Wf=`${Si} ${Xs} in vec2 vUV; in vec4 vC; flat in vec4 vK; in vec3 vW; out vec4 o; void main(){ float d = length(vUV), a = 0.; float k = vK.y; float an = atan(vUV.y, vUV.x);
  if (k < .5) a = smoothstep(1., 0., d) * smoothstep(1., .2, d); // soft shade
  else if (k < 1.5) { float n = vn(vUV * 5. + vK.z) * .5 + vn(vUV * 13.) * .3; a = smoothstep(.95, .2, d + n * .5 - .1); } // scorch, ink, wet
  else if (k < 2.5) { a = smoothstep(1., .97, d) * smoothstep(.84, .9, d) + smoothstep(.74, .72, d) * smoothstep(.69, .71, d) * step(.2, sin(an * 24. + uTime * 2.)); a += smoothstep(1., 0., d) * .16; } // warning ring
  else if (k < 3.5) { a = smoothstep(1., .9, d) * smoothstep(.62, .86, d); a *= .75 + .25 * sin(an * 3. + uTime * 4.); } // under a chosen one
  else if (k < 4.5) { float f = fract(d * 1. - vK.z); a = smoothstep(vK.z, vK.z - .05, d) * smoothstep(vK.z - .28, vK.z - .04, d) * (1. - vK.z); } // shock
  else { vec2 q = abs(vUV); a = smoothstep(1., .92, max(q.x, q.y)) * (smoothstep(.8, .95, max(q.x, q.y)) + .14 + .3 * step(.5, fract((vUV.x * 3. - abs(vUV.y) * 1.2) - uTime * 1.6))); } // lane
  a *= vC.a; if (a < .003) discard; vec3 c = lin(vC.rgb) * mix(uSunCol * shadowAt(vW, vec3(0, 1, 0)) * .6 + mix(uHorizon, uSky, .6) * .8 + lampAt(vW, vec3(0, 1, 0)), vec3(2.2), step(1.5, k)); o = vec4(toneMap(c) * a, a); }`;var ql=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),_=0;_<g.length;++_){var y=g.charCodeAt(_);v[_]=y>96?y-97:y>64?y-39:y+4}for(var T=0,_=0;_<g.length;++_)v[T++]=v[_]<60?i[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,T)}function l(g,v,_,y,T,w,x){var E=g.exports.sbrk,C=y+3&-4,k=E(C*T),I=E(w.length),D=new Uint8Array(g.exports.memory.buffer);D.set(w,I);var P=v(k,y,T,I,w.length);if(P==0&&x&&x(k,C,T),_.set(D.subarray(k,k+y*T)),E(k-E(0)),P!=0)throw new Error("Malformed buffer data: "+P)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(_){var y=_.data;v.pending-=y.count,v.requests[y.id][y.action](y.value),delete v.requests[y.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),y=URL.createObjectURL(_),T=d.length;T<g;++T)d[T]=f(y);for(var T=g;T<d.length;++T)d[T].object.postMessage({});d.length=g,URL.revokeObjectURL(y)}function b(g,v,_,y,T){for(var w=d[0],x=1;x<d.length;++x)d[x].pending<w.pending&&(w=d[x]);return new Promise(function(E,C){var k=new Uint8Array(_),I=++u;w.pending+=g,w.requests[I]={resolve:E,reject:C},w.object.postMessage({id:I,count:g,size:v,source:k,mode:y,filter:T},[k.buffer])})}function m(g){var v=g.data;self.ready.then(function(_){if(!v.id)return self.close();try{var y=new Uint8Array(v.count*v.size);l(_,_.exports[v.mode],y,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:v.id,count:v.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,_,y,T){l(r,r.exports.meshopt_decodeVertexBuffer,g,v,_,y,r.exports[c[T]])},decodeIndexBuffer:function(g,v,_,y){l(r,r.exports.meshopt_decodeIndexBuffer,g,v,_,y)},decodeIndexSequence:function(g,v,_,y){l(r,r.exports.meshopt_decodeIndexSequence,g,v,_,y)},decodeGltfBuffer:function(g,v,_,y,T,w){l(r,r.exports[h[T]],g,v,_,y,r.exports[c[w]])},decodeGltfBufferAsync:function(g,v,_,y,T){return d.length>0?b(g,v,_,h[y],c[T]):a.then(function(){var w=new Uint8Array(g*v);return l(r,r.exports[h[y]],w,g,v,_,r.exports[c[T]]),w})}}})();var Me={base:"assets/",v:"",async bytes(s){let t=await fetch(Me.base+s+Me.v);if(!t.ok)throw new Error(s+" "+t.status);return new Uint8Array(await t.arrayBuffer())},async gunzip(s){return new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())},async gray(s){let t=new Image;t.src=Me.base+s+Me.v,await t.decode();let e=document.createElement("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d",{willReadFrequently:!0});return i.drawImage(t,0,0),{w:t.width,h:t.height,d:i.getImageData(0,0,t.width,t.height).data}},async rgba(s){let t=new Image;return t.src=Me.base+s+Me.v,await t.decode(),t}},Pe={},ux=(s,t,e)=>{let i=(o,l,c,h)=>{let d=new o(e,l,c*h),u=new o(c*h);for(let f=0;f<h;f++)for(let p=0;p<c;p++)u[p*h+f]=d[f*c+p];return u},n=new We,r=i(Uint16Array,t.p,t.n,3),a=new Uint16Array(t.n*4);for(let o=0;o<t.n;o++)a[o*4]=r[o*3],a[o*4+1]=r[o*3+1],a[o*4+2]=r[o*3+2];return n.setAttribute("aP",new $t(a,4,!0)),n.setAttribute("aN",new $t(i(Int8Array,t.nr,t.n,4),4,!0)),n.setAttribute("aUV",new $t(i(Int16Array,t.uv,t.n,2),2,!1)),n.setAttribute("aC",new $t(i(Uint8Array,t.c,t.n,4),4,!0)),n.setAttribute("aK",new $t(i(Uint8Array,t.k,t.n,4),4,!1)),n.setIndex(new $t(t.w?new Uint32Array(e,t.ix,t.i).slice():new Uint16Array(e,t.ix,t.i).slice(),1)),n.boundingSphere=new li(new W,1e6),n},qf=(s,t)=>{let e=new We,i=l=>t.subarray(l[0],l[0]+l[1]),n=(l,c)=>{let h=new Uint8Array(s.n*c);return ql.decodeVertexBuffer(h,s.n,c,i(l)),h.buffer};e.setAttribute("aP",new $t(new Uint16Array(n(s.p,8)),4,!0)),e.setAttribute("aN",new $t(new Int8Array(n(s.nr,4)),4,!0)),e.setAttribute("aUV",new $t(new Int16Array(n(s.uv,4)),2,!1)),e.setAttribute("aC",new $t(new Uint8Array(n(s.c,4)),4,!0));let r;if(s.kz){r=new Uint8Array(s.n*4);for(let l=0;l<r.length;l++)r[l]=s.k[l&3]}else r=new Uint8Array(n(s.k,4));e.setAttribute("aK",new $t(r,4,!1));let a=s.n>65535,o=new Uint8Array(s.i*(a?4:2));return ql.decodeIndexBuffer(o,s.i,a?4:2,i(s.ix)),e.setIndex(new $t(a?new Uint32Array(o.buffer):new Uint16Array(o.buffer),1)),e.boundingSphere=new li(new W,1e6),e},Xf=async s=>{let t=await Me.bytes(s);t[0]===31&&t[1]===139&&(t=await Me.gunzip(t));let e=new DataView(t.buffer,t.byteOffset).getUint32(0,!0);return[JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),t.slice(4+e)]};async function Sa(s,t=Me.detail!==!1){let[[e,i],n]=await Promise.all([Xf(s),t&&!Me.old?Xf(s.replace(".pc",".hi.pc")).catch(()=>null):null,ql.ready]);for(let[r,a]of Object.entries(e.models)){let o={name:r,lo:a.lo,sz:a.sz,bones:a.bones.map(([l,c,h])=>({name:l,p:c,r:h})),marks:a.marks};if(e.v===2){o.geo=a.lod.map(c=>qf(c,i)),o.tris=a.lod.map(c=>c.i/3);let l=n?.[0].models[r];l&&(o.geo.unshift(qf(l.l,n[1])),o.tris.unshift(l.l.i/3))}else o.geo=a.lod.map(l=>ux(a,l,i.buffer)),o.tris=a.lod.map(l=>l.i/3);Pe[r]=o}return e.buf=i.buffer,e}async function jh(s=512){let t=wa.length,e=Math.ceil(t/2),i=s>256?512:256,n=i/s,r=new Uint8Array(s*s*4*t),a=await Promise.all(i>256?[Me.gray("mat0.webp"),Me.gray("mat1.webp")]:[Me.gray("mat0s.webp"),Me.gray("mat1s.webp")]),o=new Float32Array(s*s);for(let c=0;c<t;c++){let h=a[c<e?0:1],d=c%e*i,u=h.w,f=h.d,p=(v,_)=>f[((d+_)*u+v)*4];for(let v=0;v<s;v++)for(let _=0;_<s;_++){let y=_*n,T=v*n;o[v*s+_]=n>1?(p(y,T)+p(y+1,T)+p(y,T+1)+p(y+1,T+1))/4:p(y,T)}let b=c*s*s*4,m=s-1,g=s/512;for(let v=0;v<s;v++)for(let _=0;_<s;_++){let y=(o[v*s+(_+1&m)]-o[v*s+(_-1&m)])*1.35*g,T=(o[(v+1&m)*s+_]-o[(v-1&m)*s+_])*1.35*g;r[b++]=Math.max(0,Math.min(255,128+y)),r[b++]=Math.max(0,Math.min(255,128+T)),r[b++]=p(i+_*n,v*n),r[b++]=o[v*s+_]}}let l=new Fs(r,s,s,t);return l.wrapS=l.wrapT=mr,l.minFilter=un,l.magFilter=Se,l.generateMipmaps=!0,l.anisotropy=4,l.needsUpdate=!0,l}var Ve=W,Yn=Fe,Ma=320,$i=96,Kh=ga;var Xl=class{constructor(t,{context:e,quality:i=2,width:n,height:r,ratio:a=1,preserve:o=!1}={}){let l=this.r=new Bl({canvas:t,context:e,antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:o,stencil:!1});l.autoClear=!1,l.info.autoReset=!1,l.sortObjects=!0,this.q=i,this.scene=new Wn,this.shS=new Wn,this.shD=new Wn,this.noCam=new Gs,this.cam=new Ei(32,1,1,260),this.scene.matrixAutoUpdate=!1,this.bones=new Float32Array($i*4*Ma),this.tB=new Os(this.bones,$i,Ma,Oi,Ci),this.tB.needsUpdate=!0,this.free=[];for(let h=Ma-1;h>=0;h--)this.free.push(h);let c=h=>({value:h});this.U={uView:c(new Yn),uProj:c(new Yn),uCam:c(new Ve),uTime:c(0),uWind:c(new ie(.05,.02,1.3,0)),uSunDir:c(new Ve(.4,.7,.3).normalize()),uSunCol:c(new Ve(3,2.7,2.2)),uSky:c(new Ve(.4,.55,.8)),uHorizon:c(new Ve(.6,.6,.6)),uBounce:c(new Ve(.25,.2,.14)),uFogCol:c(new Ve(.6,.65,.7)),uFog:c(new ie(30,.012,-3,4)),uSM0:c(new Yn),uSM1:c(new Yn),tS0:c(null),tS1:c(null),tLight:c(null),uLR:c(new ie(-32,-22,64,44)),uShade:c(new ie(0,.05,9e-4,.0012)),uExpo:c(1),uCloud:c(new ie(0,.06,.02,.01)),tM:c(null),tB:c(this.tB),tP:c(null),uCut:c(1e3)},this.post={grade:[1.08,1.06,0,.9],lens:[1.6,.55,.5,.42],lo:[0,0,0],hi:[0,0,0],flash:[0,0,0]},this.batches=[],this.lamps=[],this.maxLamps=160,this.sunSpan=[34,24],this.staticDirty=!0,this.shadowEvery=0,this.drawn={calls:0,tris:0},this._quad(),this._shadows(),this._lampPass(),this.resize(n||t.width,r||t.height,a)}mat(t,e,i={},n={},r={}){return this.q<1&&(r={...r,LOW:1}),new fs({glslVersion:Kh,vertexShader:t,fragmentShader:e,uniforms:{...this.U,...n},defines:r,...i})}_quad(){let t=new We;t.setAttribute("position",new $t(new Float32Array([-1,-1,3,-1,-1,3]),2)),t.boundingSphere=new li(new Ve,1e6),this.quad=new He(t),this.quad.frustumCulled=!1,this.qs=new Wn,this.qs.add(this.quad)}_shadows(){let t=i=>{let n=new oi(i,i,{depthBuffer:!0,stencilBuffer:!1,minFilter:Te,magFilter:Te}),r=new ln(i,i,Fi);return r.compareFunction=ma,r.minFilter=r.magFilter=Se,n.depthTexture=r,n},e=[[1024,768],[2048,1024],[2048,1536],[4096,2048]][this.q];this.rtS0?.dispose(),this.rtS1?.dispose(),this.rtS0=t(e[0]),this.rtS1=t(e[1]),this.U.tS0.value=this.rtS0.depthTexture,this.U.tS1.value=this.rtS1.depthTexture,this.U.uShade.value.z=1.3/e[0],this.U.uShade.value.w=1.4/e[1],this.staticDirty=!0}_lampPass(){let t=this.r.extensions.has("EXT_color_buffer_float")||this.r.extensions.has("EXT_color_buffer_half_float");this.rtL=new oi(256,176,{type:t?Ni:Ai,depthBuffer:!1,minFilter:Se,magFilter:Se}),this.U.tLight.value=this.rtL.texture;let e=new bs;e.setAttribute("position",new $t(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),2)),this.lA=new kn(new Float32Array(this.maxLamps*4),4),this.lB=new kn(new Float32Array(this.maxLamps*4),4),this.lA.setUsage(Kn),this.lB.setUsage(Kn),e.setAttribute("iA",this.lA),e.setAttribute("iB",this.lB),e.boundingSphere=new li(new Ve,1e6);let i=new fs({glslVersion:Kh,vertexShader:"precision highp float; "+Pf,fragmentShader:If,uniforms:{uLR:this.U.uLR},transparent:!0,blending:qn,blendSrc:dn,blendDst:dn,blendEquation:hn,blendSrcAlpha:dn,blendDstAlpha:dn,blendEquationAlpha:Yo,depthTest:!1,depthWrite:!1});this.lampMesh=new He(e,i),this.lampMesh.frustumCulled=!1,this.ls=new Wn,this.ls.add(this.lampMesh)}resize(t,e,i=1){this.w=t,this.h=e,this.ratio=i;let n=Math.max(2,Math.round(t*i)),r=Math.max(2,Math.round(e*i));this.r.setPixelRatio(1),this.r.setSize(n,r,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.rt?.dispose(),this.bl?.forEach(u=>u.dispose()),this.rt=new oi(n,r,{samples:this.noMsaa?0:this.q>=2?4:this.q>=1?2:0,minFilter:Se,magFilter:Se,depthBuffer:!0,stencilBuffer:!1}),this.W=n,this.H=r,this.bl=[];let a=this.q>=1?this.q>=2?5:4:0,o=n>>1,l=r>>1;for(let u=0;u<a;u++)this.bl.push(new oi(Math.max(2,o),Math.max(2,l),{depthBuffer:!1,minFilter:Se,magFilter:Se})),o>>=1,l>>=1;let c="precision highp float; "+zf,h=(u,f,p={})=>new fs({glslVersion:Kh,vertexShader:c,fragmentShader:u,uniforms:f,defines:p,depthTest:!1,depthWrite:!1}),d=()=>({value:new ae});this.pB??=h(Df,{t:{value:null},uPx:d()}),this.pD??=h(Uf,{t:{value:null},uPx:d()}),this.pU||(this.pU=h(Ff,{t:{value:null},uPx:d()}),Object.assign(this.pU,{transparent:!0,blending:qn,blendSrc:dn,blendDst:dn})),this.pF?.dispose(),this.pF=h(Nf,{t:{value:null},tG:{value:null},uPx:d(),uGrade:{value:new ie},uLens:{value:new ie},uTintLo:{value:new Ve},uTintHi:{value:new Ve},uFlash:{value:new Ve},uTime:this.U.uTime,uAspect:{value:t/e}},this.q>=2?{BLUR:1}:{}),this.black??=(()=>{let u=new Os(new Uint8Array([0,0,0,255]),1,1);return u.needsUpdate=!0,u})()}setQuality(t){t!==this.q&&(this.q=t,this._shadows(),this.resize(this.w,this.h,this.ratio))}row(){return this.free.pop()??0}freeRow(t){this.free.push(t)}batch(t,e,i={}){let n=typeof t=="string"?Pe[t]:t;if(!n)throw new Error("no model "+t);let r=n.geo[Math.min(i.lod||0,n.geo.length-1)],a=n.geo[Math.min(i.shLod??n.geo.length-1,n.geo.length-1)],o={},l=i.skin?["iPos","iRot","iFx","iTint"]:["iPos","iRot","iTint"];for(let m of l)o[m]=new kn(new Float32Array(e*4),4),o[m].setUsage(i.still?Il:Kn);let c=m=>{let g=new bs;g.index=m.index;for(let v in m.attributes)g.setAttribute(v,m.attributes[v]);for(let v of l)g.setAttribute(v,o[v]);return g.boundingSphere=new li(new Ve,1e6),g.instanceCount=0,g},h={};i.skin&&(h.SKIN=1),i.wind&&(h.WIND=1),i.flip&&(h.FLIP=1);let d={uLo:{value:new Ve(...n.lo)},uSz:{value:new Ve(...n.sz)}},u=i.flip?ci:cn,f=new He(c(r),this.mat(wf,Sf,{side:u},d,h));f.frustumCulled=!1,f.renderOrder=i.order??0,f.matrixAutoUpdate=!1,this.scene.add(f);let p=null;i.noShadow||(p=new He(c(a),this.mat(Mf,Wl,{side:i.flip?ci:cn,colorWrite:!1,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3},d,h)),p.frustumCulled=!1,p.matrixAutoUpdate=!1,(i.still?this.shS:this.shD).add(p));let b={m:n,mesh:f,sh:p,I:o,cap:e,n:0,skin:!!i.skin,still:!!i.still,tris:r.index.count/3,visible:!0,begin(){b.n=0},add(m,g,v,_,y,T=0,w=0,x=null,E=null){if(b.n>=e)return-1;let C=b.n++*4,k=o.iPos.array,I=o.iRot.array,D=o.iTint.array;if(k[C]=m,k[C+1]=g,k[C+2]=v,k[C+3]=_,I[C]=Math.cos(y),I[C+1]=Math.sin(y),I[C+2]=T,I[C+3]=w,E?(D[C]=E[0],D[C+1]=E[1],D[C+2]=E[2],D[C+3]=E[3]??1):D[C]=D[C+1]=D[C+2]=D[C+3]=1,b.skin){let P=o.iFx.array;x?(P[C]=x[0],P[C+1]=x[1],P[C+2]=x[2],P[C+3]=x[3]):P[C]=P[C+1]=P[C+2]=P[C+3]=0}return b.n-1},end(){f.geometry.instanceCount=b.n,f.visible=b.n>0&&b.visible,p&&(p.geometry.instanceCount=b.n,p.visible=f.visible);for(let m of l){let g=o[m];g.clearUpdateRanges(),g.addUpdateRange(0,b.n*4),g.needsUpdate=!0}i.still&&b.keep()},keep(){let m=b.n;if(b.all={N:m,a:l.map(g=>o[g].array.slice(0,m*4))},b.cr=Math.hypot(n.sz[0],n.sz[1],n.sz[2])*.5,b.cy=n.lo[1]+n.sz[1]*.5,p)for(let g of l){let v=new kn(b.all.a[l.indexOf(g)].slice(),4);p.geometry.setAttribute(g,v)}},cull(m){let g=b.all;if(!g||!g.N)return 0;let v=g.a[0],_=o.iPos.array,y=0,T=0;b.pick??=new Int32Array(g.N).fill(-1);for(let w=0;w<g.N;w++){let x=w*4,E=v[x+3],C=b.cr*E+.4,k=v[x],I=v[x+1]+b.cy*E,D=v[x+2],P=1;for(let N=0;N<20;N+=4)if(m[N]*k+m[N+1]*I+m[N+2]*D+m[N+3]<-C){P=0;break}P&&(b.pick[y]!==w&&(b.pick[y]=w,T=1),y++)}if(y===b.n&&!T)return y*b.tris;if(T)for(let w=0;w<l.length;w++){let x=g.a[w],E=o[l[w]].array;for(let k=0;k<y;k++){let I=b.pick[k]*4,D=k*4;E[D]=x[I],E[D+1]=x[I+1],E[D+2]=x[I+2],E[D+3]=x[I+3]}let C=o[l[w]];C.clearUpdateRanges(),C.addUpdateRange(0,y*4),C.needsUpdate=!0}return b.n=y,f.geometry.instanceCount=y,f.visible=y>0&&b.visible,y*b.tris}};return this.batches.push(b),b}drop(t){this.scene.remove(t.mesh),t.mesh.material.dispose(),t.mesh.geometry.dispose(),t.sh&&(t.sh.parent?.remove(t.sh),t.sh.material.dispose(),t.sh.geometry.dispose()),this.batches.splice(this.batches.indexOf(t),1)}lamp(t,e,i,n,r,a,o){this.lamps.length<this.maxLamps*8&&this.lamps.push(t,e,i,n,r,a,o)}look(t){let e=this.U,i=(n,r)=>r&&e[n].value.set(...r);i("uSunCol",t.sun),i("uSky",t.sky),i("uHorizon",t.horizon),i("uBounce",t.bounce),i("uFogCol",t.fog),i("uFog",t.fogK),i("uCloud",t.cloud),i("uWind",t.wind),t.dir&&e.uSunDir.value.set(...t.dir).normalize(),t.expo&&(e.uExpo.value=t.expo),t.grade&&(this.post.grade=t.grade),t.lens&&(this.post.lens=t.lens),t.lo&&(this.post.lo=t.lo),t.hi&&(this.post.hi=t.hi)}_light(t,e,i,n,r,a,o){let l=this.U.uSunDir.value,c=new Ve(l.x,l.y,l.z),h=Math.abs(c.y)>.98?new Ve(0,0,1):new Ve(0,1,0),d=c.clone(),u=new Ve().crossVectors(h,d).normalize(),f=new Ve().crossVectors(d,u),p=0,b=0;for(let E of[-1,1])for(let C of[-1,1])for(let k of[-2,7]){let I=new Ve(E*n,k,C*r);p=Math.max(p,Math.abs(I.dot(u))),b=Math.max(b,Math.abs(I.dot(f)))}let m=new Ve(e,0,i),g=m.dot(u),v=m.dot(f),_=p*2/o,y=b*2/o;g=Math.round(g/_)*_,v=Math.round(v/y)*y;let T=m.dot(d),w=new Yn().set(u.x,u.y,u.z,-g,f.x,f.y,f.z,-v,d.x,d.y,d.z,-T-60,0,0,0,1),x=new Yn().set(1/p,0,0,0,0,1/b,0,0,0,0,-1/60,-1,0,0,0,1);return a.value.multiplyMatrices(new Yn().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),new Yn().multiplyMatrices(x,w)),[w,x]}_pass(t,e,i,n){this.U.uView.value.copy(i),this.U.uProj.value.copy(n),this.r.setRenderTarget(e),this.r.clear(!0,!0,!1),this.r.render(t,this.noCam)}render(t){let e=this.r,i=this.U,n=this.cam;if(e.info.reset(),n.updateMatrixWorld(),this.tB.needsUpdate=!0,e.setClearColor(this.clear||0,this.clear?1:0),this.staticDirty){let[h,d]=this._light(this.rtS0,this.mapC?.[0]||0,this.mapC?.[1]||0,this.sunSpan[0],this.sunSpan[1],i.uSM0,this.rtS0.width);this._pass(this.shS,this.rtS0,h,d),this.staticDirty=!1}let r=t||{x:0,z:0,hw:20,hd:13};{let[h,d]=this._light(this.rtS1,r.x,r.z,r.hw,r.hd,i.uSM1,this.rtS1.width);this._pass(this.shD,this.rtS1,h,d)}{let h=this.lamps,d=Math.min(h.length/7,this.maxLamps);for(let u=0;u<d;u++){let f=u*7,p=u*4;this.lA.array.set([h[f],h[f+1],h[f+2],h[f+3]],p),this.lB.array.set([h[f+4],h[f+5],h[f+6],0],p)}this.lA.needsUpdate=this.lB.needsUpdate=!0,this.lampMesh.geometry.instanceCount=d,e.setRenderTarget(this.rtL),e.clear(!0,!1,!1),d&&e.render(this.ls,this.noCam),h.length=0}{let h=(this._vp??=new Yn).multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).elements,d=this._pl??=new Float32Array(20),u=(f,p,b)=>{let m=h[3]+b*h[p],g=h[7]+b*h[4+p],v=h[11]+b*h[8+p],_=h[15]+b*h[12+p],y=Math.hypot(m,g,v)||1;d[f]=m/y,d[f+1]=g/y,d[f+2]=v/y,d[f+3]=_/y};u(0,0,1),u(4,0,-1),u(8,1,1),u(12,1,-1),u(16,2,-1);for(let f of this.batches)f.all&&f.cull(d);this.tiles?.(d)}i.uView.value.copy(n.matrixWorldInverse),i.uProj.value.copy(n.projectionMatrix),i.uCam.value.setFromMatrixPosition(n.matrixWorld),e.setRenderTarget(this.rt),e.clear(!0,!0,!1),e.render(this.scene,this.noCam);let a=(h,d)=>{this.quad.material=h,e.setRenderTarget(d),e.render(this.qs,this.noCam)},o=this.black;if(this.bl.length){let h=this.bl;this.pB.uniforms.t.value=this.rt.texture,this.pB.uniforms.uPx.value.set(1/this.W,1/this.H),a(this.pB,h[0]);for(let d=1;d<h.length;d++)this.pD.uniforms.t.value=h[d-1].texture,this.pD.uniforms.uPx.value.set(1/h[d-1].width,1/h[d-1].height),a(this.pD,h[d]);for(let d=h.length-1;d>0;d--)this.pU.uniforms.t.value=h[d].texture,this.pU.uniforms.uPx.value.set(.5/h[d].width,.5/h[d].height),a(this.pU,h[d-1]);o=h[0].texture}let l=this.pF.uniforms,c=this.post;l.t.value=this.rt.texture,l.tG.value=o,l.uPx.value.set(1/this.W,1/this.H),l.uGrade.value.set(...c.grade),l.uLens.value.set(...c.lens),l.uTintLo.value.set(...c.lo),l.uTintHi.value.set(...c.hi),l.uFlash.value.set(...c.flash),a(this.pF,null),this.drawn.calls=e.info.render.calls,this.drawn.tris=e.info.render.triangles}};var jf={larchfall:{title:"Larchfall",ground:{layers:[20,21,32,22],scale:[.86,.42,.46,.34],col:["#717c40","#9a7f60","#857b70","#eef3fa"],rough:[.95,.9,.9,.6],spark:1},water:{deep:"#1d4a55",shallow:"#5f9a93",rough:.16},lamp:{r:2.6,c:[.62,.34,.12]},amb:{leaf:2.2,mote:3,mc:"#ffe2b0"},ambTurn:{leaf:3.2,snow:1.5},base:{dir:[-.74,.4,.42],sun:[2.5,1.62,.98],sky:[.24,.32,.52],horizon:[.44,.36,.34],bounce:[.17,.13,.09],fog:[.62,.5,.46],fogK:[34,.012,-1.8,3.2],cloud:[.3,.05,.015,.006],wind:[.06,.03,1.2,0],expo:.92,skyTop:[.16,.28,.55],skyLow:[.95,.62,.42],skyK:[.9,.12,1,.006],grade:[1.1,1.08,0,.9],lens:[.42,.84,.48,.32],lo:[.012,.008,.03],hi:[.03,.012,-.02]},turn:{dir:[-.5,.72,.46],sun:[2.7,2.35,1.85],sky:[.3,.42,.64],horizon:[.42,.45,.46],bounce:[.19,.16,.1],fog:[.62,.68,.74],fogK:[38,.009,-2,3.2],cloud:[.35,.05,.02,.008],wind:[.08,.04,1.5,0],expo:.88,skyTop:[.2,.42,.8],skyLow:[.75,.8,.82],skyK:[.8,0,1,.006],grade:[1.12,1.07,0,.8],lens:[.42,.84,.48,.3],lo:[0,.004,.016],hi:[.014,.008,-.008]}},rootwater:{title:"Rootwater",ground:{layers:[20,21,13,18],scale:[.8,.4,.42,.5],col:["#5d7434","#8a6a48","#6d7563","#6f8a3a"],rough:[.8,.62,.7,.85],wet:.35},water:{deep:"#123f3a",shallow:"#5b9a80",rough:.3,rain:.5},lamp:{r:3,c:[.7,.4,.14]},base:{dir:[.62,.6,.34],sun:[2.55,2,1.12],sky:[.24,.4,.38],horizon:[.36,.44,.32],bounce:[.13,.17,.07],fog:[.5,.62,.5],fogK:[30,.013,-1.2,3],cloud:[.42,.06,.02,.01],wind:[.05,.03,1.1,0],expo:.94,skyTop:[.2,.42,.46],skyLow:[.8,.82,.56],skyK:[.9,.1,1,.006],grade:[1.12,1.1,0,.85],lens:[.42,.84,.48,.3],lo:[0,.012,.012],hi:[.02,.014,-.018]},turn:{dir:[.42,.8,.3],sun:[1.15,1.22,1.06],sky:[.34,.46,.5],horizon:[.34,.42,.42],bounce:[.1,.13,.08],fog:[.42,.52,.52],fogK:[28,.019,-1.4,3.4],cloud:[.55,.05,.05,.02],wind:[.12,.06,1.9,0],expo:.98,skyTop:[.28,.38,.42],skyLow:[.5,.6,.58],skyK:[.6,0,1,.006],grade:[1.12,1.04,0,.9],lens:[.42,.84,.48,.3],lo:[0,.01,.018],hi:[0,.008,0]},amb:{rain:34,rc:"#e2ecd8",mote:5,mc:"#f4e8a0",mist:.8,mistc:"#dfeadc",leaf:.6,lc:["#7aa040","#a8b848","#c8b04a"]},ambTurn:{rain:170,rc:"#d6e6e6",mist:1.6,mistc:"#cfdedc",leaf:1.6,lc:["#7aa040","#a8b848","#c8b04a"],bolt:.5}},mine:{title:"The Mine",nobirds:1,ground:{layers:[21,21,32,9],scale:[.55,.66,.32,.6],col:["#4c4747","#77665a","#585c69","#d8a548"],rough:[.92,.85,.7,.4],wet:.2},water:{deep:"#0c3a3c",shallow:"#3f9a8c",rough:.07},lamp:{r:4.3,c:[1.15,.62,.27]},base:{dir:[-.34,.86,.38],sun:[.66,.8,1.02],sky:[.15,.19,.27],horizon:[.13,.13,.15],bounce:[.12,.08,.05],fog:[.045,.06,.085],fogK:[27,.03,-2.5,2.4],cloud:[0,.05,0,0],wind:[0,0,1,0],expo:1.15,skyTop:[.01,.012,.02],skyLow:[.05,.06,.09],skyK:[0,0,0,.006],grade:[1.12,1.12,0,1],lens:[.42,.84,.62,.42],lo:[0,.006,.018],hi:[.03,.014,-.02]},turn:{dir:[-.66,.62,.3],sun:[2.35,2.05,1.55],sky:[.17,.21,.29],horizon:[.19,.17,.16],bounce:[.15,.12,.09],fog:[.13,.125,.125],fogK:[27,.02,-2.5,2.4],cloud:[.55,.11,.012,.004],wind:[0,0,1,0],expo:1,skyTop:[.02,.02,.03],skyLow:[.16,.12,.08],skyK:[0,0,0,.006],grade:[1.12,1.12,0,.95],lens:[.42,.84,.56,.38],lo:[.004,.004,.012],hi:[.034,.016,-.02]},amb:{mote:9,mc:"#ffc070",mist:.35,mistc:"#6a6c74"},ambTurn:{mote:22,mc:"#ffd9a0",mist:.9,mistc:"#8a7a68"}},row:{title:"Lantern Row",ground:{layers:[14,15,13,20],scale:[.46,.5,.5,.8],col:["#5d5f68","#a59a8e","#7c7a7c","#54703a"],rough:[.62,.42,.6,.9],wet:.42},water:{deep:"#0c2c38",shallow:"#3a7478",rough:.07},lamp:{r:3.9,c:[1.75,.72,.26]},base:{dir:[-.48,.72,.4],sun:[.62,.84,1.3],sky:[.13,.19,.33],horizon:[.2,.17,.2],bounce:[.13,.09,.07],fog:[.1,.13,.2],fogK:[32,.012,-1.8,3],cloud:[.2,.04,.012,.005],wind:[.05,.03,1.1,0],expo:1.12,skyTop:[.015,.03,.085],skyLow:[.16,.17,.25],skyK:[.35,1,.3,.006],grade:[1.12,1.14,0,1],lens:[.42,.84,.58,.36],lo:[0,.006,.026],hi:[.03,.012,-.02]},turn:{dir:[-.4,.8,.34],sun:[.42,.6,.92],sky:[.14,.2,.32],horizon:[.17,.16,.2],bounce:[.12,.09,.08],fog:[.105,.135,.19],fogK:[29,.02,-1.8,3.2],cloud:[.4,.05,.04,.015],wind:[.11,.05,1.8,0],expo:1.16,skyTop:[.02,.03,.06],skyLow:[.12,.13,.18],skyK:[.5,0,.3,.006],grade:[1.12,1.12,0,1],lens:[.42,.84,.58,.38],lo:[0,.006,.026],hi:[.03,.012,-.02],wet:.95},amb:{petal:3.2,mote:4,mc:"#ffb060",fw:1},ambTurn:{rain:120,rc:"#bcd0ea",petal:1.2,mist:.5,mistc:"#8a94a8",fw:.5}},keep:{title:"Storm Keep",ground:{layers:[20,14,13,18],scale:[.82,.4,.4,.5],col:["#5f6f45","#878a8c","#6d747c","#61723e"],rough:[.8,.6,.66,.85],wet:.45},water:{deep:"#15343f",shallow:"#6f98a4",rough:.5,rain:.8},lamp:null,base:{dir:[.56,.58,-.18],sun:[1.55,1.5,1.42],sky:[.3,.37,.47],horizon:[.36,.38,.4],bounce:[.11,.12,.1],fog:[.47,.53,.58],fogK:[31,.014,-2.6,3.4],cloud:[.5,.05,.06,.02],wind:[.11,.05,1.9,0],expo:.97,skyTop:[.2,.27,.35],skyLow:[.66,.66,.62],skyK:[1,0,1,.02],grade:[1.14,1.04,0,.95],lens:[.42,.84,.5,.34],lo:[0,.008,.02],hi:[.016,.008,-.008]},turn:{dir:[.34,.78,.26],sun:[.86,1.02,1.28],sky:[.21,.28,.4],horizon:[.24,.27,.32],bounce:[.09,.1,.1],fog:[.27,.33,.4],fogK:[28,.021,-2.6,3.6],cloud:[.6,.05,.09,.03],wind:[.18,.08,2.7,0],expo:1.08,skyTop:[.08,.115,.17],skyLow:[.32,.36,.42],skyK:[1,0,.5,.03],grade:[1.15,1.04,0,1],lens:[.42,.84,.56,.4],lo:[0,.008,.024],hi:[.02,.01,-.01]},amb:{rain:70,rc:"#d8e4ec",mist:1.1,mistc:"#dbe4ea",bolt:.5},ambTurn:{rain:230,rc:"#cddcec",mist:1.8,mistc:"#aab8c6",bolt:1.6}}};var px=/^(larch|pine|bush|tuft|palm|fern|vine|jungle|reed|flag|gate|stall|willow|maple|lilies|bamboo|banner)/,Kf=/^(tuft|fern|reed|lilies)/,mx=/^(tuft|larch|bush|palm|fern|reed|flag|stall|jungle|vine|willow|maple|bamboo|lilies)/,js=s=>new W(...[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)/255)),Ea=class{constructor(t){this.G=t,this.meshes=[],this.batches=[]}async load(t,{props:e=!0}={}){let[i,n]=await Promise.all([e?Sa(`p_${t}.pc`):null,this.read(`m_${t}.pc`)]);this.h=n,this.name=t;let r=this.look=jf[t],a=n.buf,o=this.G;this.routes=n.routes,this.roads=Object.fromEntries(Object.entries(n.roads).map(([c,h])=>[c,h])),this.spots=n.spots;let l=n.hf;this.hf={...l,d:new Uint16Array(a,l.o,l.nx*l.nz)},this.ground(n.ground,a,r);for(let c of n.water)this.water(c,a,r);return e&&this.props(n.props),this.sky(r),this.apply(r.base),this.lamps=(n.lamps||[]).map(([c,h,d,u,f])=>{let p=Math.cos(u),b=Math.sin(u);return{x:c+.25*f*p,y:h+.93*f,z:d-.25*f*b,on:1,seed:Math.random()*9}}),this}async read(t){let e=await Me.bytes(t);e[0]===31&&e[1]===139&&(e=await Me.gunzip(e));let i=new DataView(e.buffer,e.byteOffset).getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i)));return n.buf=e.slice(4+i).buffer,n}y(t,e){let i=this.hf,n=Math.max(0,Math.min(i.nx-1.001,(t-i.x)/i.s)),r=Math.max(0,Math.min(i.nz-1.001,(e-i.z)/i.s)),a=n|0,o=r|0,l=n-a,c=r-o,h=i.d,d=o*i.nx+a;return i.lo+i.sz*((h[d]*(1-l)+h[d+1]*l)*(1-c)+(h[d+i.nx]*(1-l)+h[d+i.nx+1]*l)*c)/65535}add(t,e=this.G.scene){return t.frustumCulled=!1,t.matrixAutoUpdate=!1,e.add(t),this.meshes.push([e,t]),t}ground(t,e,i){let n=(E,C,k,I,D=I)=>{let P=new E(e,C,k*I),N=new E(k*D);for(let H=0;H<I;H++)for(let X=0;X<k;X++)N[X*D+H]=P[H*k+X];return N},r=n(Uint16Array,t.p,t.n,3),a=new Float32Array(t.n*3);for(let E=0;E<t.n*3;E++)a[E]=t.lo[E%3]+r[E]/65535*t.sz[E%3];let o=new We;o.setAttribute("position",new $t(a,3)),o.setAttribute("normal",new $t(n(Int8Array,t.nr,t.n,3,4),4,!0)),o.setAttribute("aC",new $t(n(Uint8Array,t.c,t.n,4),4,!0)),o.setAttribute("aW",new $t(n(Uint8Array,t.w,t.n,4),4,!0)),o.setIndex(new $t(new Uint32Array(e,t.ix,t.i).slice(),1)),o.boundingSphere=new li(new W,1e5);let l=i.ground,c=()=>new ie(999,999,1,0);this.rings={A:[c(),c(),c(),c()],C:[c(),c(),c(),c()]},this.gu={uGL:{value:new ie(...l.layers)},uGS:{value:new ie(...l.scale)},uG0:{value:js(l.col[0])},uG1:{value:js(l.col[1])},uG2:{value:js(l.col[2])},uG3:{value:js(l.col[3])},uRough:{value:new ie(...l.rough)},uWetAll:{value:l.wet||0},uSpark:{value:l.spark||0},uRingA:{value:this.rings.A},uRingC:{value:this.rings.C}};let h=7,d=5,u=o.index.array,f=Array.from({length:h*d},()=>[]),p=t.lo[0],b=t.lo[2],m=t.sz[0]/h,g=t.sz[2]/d;for(let E=0;E<u.length;E+=3){let C=u[E]*3,k=u[E+1]*3,I=u[E+2]*3,D=Math.min(h-1,Math.max(0,((a[C]+a[k]+a[I])/3-p)/m|0)),P=Math.min(d-1,Math.max(0,((a[C+2]+a[k+2]+a[I+2])/3-b)/g|0));f[P*h+D].push(E)}let v=new Uint32Array(u.length),_=this.G.mat(Ef,Tf,{},this.gu),y=[],T=0;for(let E of f){if(!E.length)continue;let C=T,k=[1e9,1e9,1e9],I=[-1e9,-1e9,-1e9];for(let D of E)for(let P=0;P<3;P++){let N=u[D+P];v[T++]=N;for(let H=0;H<3;H++){let X=a[N*3+H];X<k[H]&&(k[H]=X),X>I[H]&&(I[H]=X)}}y.push([C,T-C,(k[0]+I[0])/2,(k[1]+I[1])/2,(k[2]+I[2])/2,Math.hypot(I[0]-k[0],I[1]-k[1],I[2]-k[2])/2])}let w=new $t(v,1);o.setIndex(w),this.tiles=y.map(E=>{let C=new We;for(let I in o.attributes)C.setAttribute(I,o.attributes[I]);C.setIndex(w),C.boundingSphere=o.boundingSphere,C.setDrawRange(E[0],E[1]);let k=this.add(new He(C,_));return k.renderOrder=6,k._t=E,k}),this.groundMesh=this.tiles[0],this.G.tiles=E=>{for(let C of this.tiles){let k=C._t,I=!0;for(let D=0;D<20&&I;D+=4)I=E[D]*k[2]+E[D+1]*k[3]+E[D+2]*k[4]+E[D+3]>=-k[5];C.visible=I}};let x=this.add(new He(o,this.G.mat(Af,Wl,{colorWrite:!1,side:ci,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})),this.G.shS)}water(t,e,i){let n=new We;n.setAttribute("position",new $t(new Float32Array(e,t.p,t.n*3).slice(),3)),n.setAttribute("aW",new $t(new Float32Array(e,t.w,t.n*4).slice(),4)),n.setAttribute("aUV",new $t(new Float32Array(e,t.uv,t.n*2).slice(),2)),n.setIndex(new $t(new Uint32Array(e,t.ix,t.i).slice(),1));let r=i.water,a={uDeep:{value:js(r.deep)},uShallow:{value:js(r.shallow)},uFoam:{value:js(r.foam||"#f2f6f8")},uRough:{value:r.rough??.5},uRain:{value:r.rain||0},uFall:{value:t.kind==="fall"?1:0}},o=this.add(new He(n,this.G.mat(kf,Rf,{transparent:!0,blending:qn,blendSrc:aa,blendDst:Cn,blendSrcAlpha:Vs,blendDstAlpha:Cn,depthWrite:!1,side:ci},a)));o.renderOrder=t.kind==="fall"?11:10,(this.waters??=[]).push({m:o,u:a,kind:t.kind,ps:n.attributes.position.array})}sky(t){let e=new na(1,24,14);this.su={uSkyTop:{value:new W},uSkyLow:{value:new W},uSkyK:{value:new ie}};let i=this.add(new He(e,this.G.mat(Cf,Lf,{side:pi,depthWrite:!1,depthFunc:hs},this.su)));i.renderOrder=8}props(t){let e=this.G.q;for(let[i,n]of Object.entries(t)){if(!Pe[i]){console.warn("no prop",i);continue}let r=Kf.test(i),a=n;r&&e<2&&(a=a.filter((c,h)=>h%(e<1?4:2)===0));let o=/^(larch|pine|jungle|palm|maple|willow|bamboo)/.test(i);if(o){let c=([d,,u])=>Math.abs(d)<20.5&&u>-13&&u<12.5,h=a.filter(d=>!c(d));if(h.length&&this.put(i,h,1,e),a=a.filter(c),!a.length)continue}let l=e>=3||o||r?0:/^(house|gate|belltower|shop|keep|town)/.test(i)?e>=2?0:1:e>=1?0:1;this.put(i,a,l,e)}}put(t,e,i,n){{let r=Kf.test(t),a=this.G.batch(t,e.length,{still:!0,wind:px.test(t),flip:mx.test(t),lod:i,shLod:1,noShadow:r,order:r?5:3});a.begin();for(let[o,l,c,h,d,u,f,p,b]of e)a.add(o,l,c,h,d,u,0,null,[f,p,b,1]);a.end(),a.list=e,this.batches.push(a)}}prop(t){return this.batches.find(e=>e.m.name===t)}apply(t){this.now={...t},this.G.look(t),this.su&&(this.su.uSkyTop.value.set(...t.skyTop),this.su.uSkyLow.value.set(...t.skyLow),this.su.uSkyK.value.set(...t.skyK)),this.gu&&t.wet!==void 0&&(this.gu.uWetAll.value=t.wet),this.G.staticDirty=!0}blend(t,e,i){let n=(a,o)=>Array.isArray(a)?a.map((l,c)=>l+(o[c]-l)*i):typeof a=="number"?a+(o-a)*i:a,r={};for(let a in t)r[a]=e[a]===void 0?t[a]:n(t[a],e[a]);this.apply(r)}ring(t,e,i,n,r,a=[1,.82,.4]){this.rings.A[t].set(e,i,n,r),this.rings.C[t].set(a[0],a[1],a[2],1)}light(t){let e=this.look.lamp;if(e)for(let i of this.lamps){if(i.on<.01)continue;let n=(1+Math.sin(t*9+i.seed*7)*.04+Math.sin(t*23+i.seed)*.03)*i.on*(this.lampK??1);this.G.lamp(i.x,i.y-.9,i.z,e.r,e.c[0]*n,e.c[1]*n,e.c[2]*n)}}dispose(){this.G.tiles=null;for(let[t,e]of this.meshes)t.remove(e),e.geometry.dispose(),e.material.dispose();for(let t of this.batches)this.G.drop(t);this.meshes=[],this.batches=[],this.waters=[]}};var{sin:Jn,cos:Ar,sqrt:Ta,min:Zf,max:gx,abs:Yf,PI:Jf,atan2:bx,acos:h2}=Math,Je=new Float64Array(12),jl=(s,t,e,i,n,r,a,o,l)=>{s[0]=n*r+t*l+e*o-i*a,s[1]=n*a-t*o+e*l+i*r,s[2]=n*o+t*a-e*r+i*l,s[3]=n*l-t*r-e*a-i*o},ge=(s,t=0,e=1)=>s<t?t:s>e?e:s,$=s=>(s=ge(s),s*s*(3-2*s)),F=(s,t,e)=>s+(t-s)*e,ys=(s,t=1.7)=>(s=ge(s)-1,s*s*((t+1)*s+t)+1),fe=(s,t,e,i,n)=>s<t||s>n?0:s<e?$((s-t)/(e-t)):s<i?1:1-$((s-i)/(n-i));function Kl(s,t,e=$){if(t<=s[0][0])return s[0][1];for(let i=1;i<s.length;i++)if(t<=s[i][0]){let n=s[i-1],r=s[i],a=(r[2]||e)((t-n[0])/(r[0]-n[0]));return Array.isArray(n[1])?n[1].map((o,l)=>F(o,r[1][l],a)):F(n[1],r[1],a)}return s[s.length-1][1]}var kr=class{constructor(t){this.m=t;let e=this.B=t.bones,i=this.n=e.length;this.i={},e.forEach((a,o)=>this.i[a.name]=o),this.p=Int8Array.from(e,a=>a.p),this.r=new Float32Array(i*3),e.forEach((a,o)=>this.r.set(a.r,o*3)),this.o=new Float32Array(i*3),e.forEach((a,o)=>{for(let l=0;l<3;l++)this.o[o*3+l]=a.r[l]-(a.p>=0?e[a.p].r[l]:0)}),this.q=new Float32Array(i*4),this.d=new Float32Array(i*3),this.s=new Float32Array(i*3),this.wq=new Float32Array(i*4),this.wp=new Float32Array(i*3),this.abs=new Uint8Array(i),this.out=new Float32Array(i*12),this.sp={};let n=a=>this.r.subarray(this.i[a]*3,this.i[a]*3+3),r=(a,o)=>Math.hypot(a[0]-o[0],a[1]-o[1],a[2]-o[2]);this.limb={};for(let[a,o,l,c]of[["armL","armL","foreL","handL"],["armR","armR","foreR","handR"],["legL","legL","shinL","footL"],["legR","legR","shinR","footR"],["fl","fl0","fl1","fl2"],["fr","fr0","fr1","fr2"],["bl","bl0","bl1","bl2"],["br","br0","br1","br2"]])this.i[o]!==void 0&&this.i[c]!==void 0&&(this.limb[a]={a:this.i[o],b:this.i[l],c:this.i[c],la:r(n(o),n(l)),lb:r(n(l),n(c)),ua:this.dir(n(o),n(l)),ub:this.dir(n(l),n(c))});this.reset()}dir(t,e){let i=e[0]-t[0],n=e[1]-t[1],r=e[2]-t[2],a=Math.hypot(i,n,r)||1;return[i/a,n/a,r/a]}has(t){return this.i[t]!==void 0}at(t){let e=this.i[t]*3;return[this.r[e],this.r[e+1],this.r[e+2]]}reset(){let{q:t,d:e,s:i,abs:n,n:r}=this;for(let a=0;a<r;a++)t[a*4]=t[a*4+1]=t[a*4+2]=0,t[a*4+3]=1,e[a*3]=e[a*3+1]=e[a*3+2]=0,i[a*3]=i[a*3+1]=i[a*3+2]=1,n[a]=0;return this.goal={},this}t(t,e=0,i=0,n=0){let r=this.i[t];if(r===void 0)return this;let a=Ar(e/2),o=Jn(e/2),l=Ar(i/2),c=Jn(i/2),h=Ar(n/2),d=Jn(n/2),u=o*l*h+a*c*d,f=a*c*h-o*l*d,p=a*l*d-o*c*h,b=a*l*h+o*c*d,m=this.q,g=r*4;return jl(Je,m[g],m[g+1],m[g+2],m[g+3],u,f,p,b),m[g]=Je[0],m[g+1]=Je[1],m[g+2]=Je[2],m[g+3]=Je[3],this}mv(t,e=0,i=0,n=0){let r=this.i[t]*3;return r===r&&(this.d[r]+=e,this.d[r+1]+=i,this.d[r+2]+=n),this}sc(t,e=1,i=e,n=e){let r=this.i[t]*3;return r===r&&(this.s[r]*=e,this.s[r+1]*=i,this.s[r+2]*=n),this}reach(t,e,i,n,r,a,o){return this.goal[t]=[e,i,n,r,a,o],this}hold(t,e,i,n,r,a,o){return this.goal[t]=[e,i,n,r,a,o,1],this}point(t,e,i,n,r=0,a=1,o=0){let l=this.i[t];return l===void 0?this:(this.goal["@"+t]=[l,e,i,n,r,a,o],this)}_w(t){let e=this.p[t],i=t*3,n=this.wq,r=this.wp,a=this.q;if(e<0){n.set(a.subarray(t*4,t*4+4),t*4);for(let _=0;_<3;_++)r[i+_]=this.o[i+_]+this.d[i+_];return}let o=e*4,l=this.o[i]*this.s[e*3]+this.d[i],c=this.o[i+1]*this.s[e*3+1]+this.d[i+1],h=this.o[i+2]*this.s[e*3+2]+this.d[i+2],d=n[o],u=n[o+1],f=n[o+2],p=n[o+3],b=2*(u*h-f*c),m=2*(f*l-d*h),g=2*(d*c-u*l);if(r[i]=r[e*3]+l+p*b+u*g-f*m,r[i+1]=r[e*3+1]+c+p*m+f*b-d*g,r[i+2]=r[e*3+2]+h+p*g+d*m-u*b,this.abs[t])return;let v=t*4;jl(Je,d,u,f,p,a[v],a[v+1],a[v+2],a[v+3]),n[v]=Je[0],n[v+1]=Je[1],n[v+2]=Je[2],n[v+3]=Je[3]}_frame(t,e,i,n,r){let a=(_,y)=>{let T=[..._],w=y.map((E,C)=>E-T[C]*(y[0]*T[0]+y[1]*T[1]+y[2]*T[2])),x=Math.hypot(...w);if(x<1e-4){w=Yf(T[1])<.9?[0,1,0]:[1,0,0];let E=w[0]*T[0]+w[1]*T[1]+w[2]*T[2];w=w.map((C,k)=>C-T[k]*E),x=Math.hypot(...w)}return w=w.map(E=>E/x),[T,w,[T[1]*w[2]-T[2]*w[1],T[2]*w[0]-T[0]*w[2],T[0]*w[1]-T[1]*w[0]]]},o=a(e,i),l=a(n,r),c=(_,y)=>l[0][_]*o[0][y]+l[1][_]*o[1][y]+l[2][_]*o[2][y],h=c(0,0),d=c(1,1),u=c(2,2),f=h+d+u,p,b,m,g;if(f>0){let _=Ta(f+1)*2;g=_/4,p=(c(2,1)-c(1,2))/_,b=(c(0,2)-c(2,0))/_,m=(c(1,0)-c(0,1))/_}else if(h>d&&h>u){let _=Ta(1+h-d-u)*2;g=(c(2,1)-c(1,2))/_,p=_/4,b=(c(0,1)+c(1,0))/_,m=(c(0,2)+c(2,0))/_}else if(d>u){let _=Ta(1+d-h-u)*2;g=(c(0,2)-c(2,0))/_,p=(c(0,1)+c(1,0))/_,b=_/4,m=(c(1,2)+c(2,1))/_}else{let _=Ta(1+u-h-d)*2;g=(c(1,0)-c(0,1))/_,p=(c(0,2)+c(2,0))/_,b=(c(1,2)+c(2,1))/_,m=_/4}let v=t*4;this.wq[v]=p,this.wq[v+1]=b,this.wq[v+2]=m,this.wq[v+3]=g,this.abs[t]=1}_limb(t,e){let i=this.limb[t];if(!i)return;let{a:n,b:r,c:a}=i,o=this.wp,l=[o[n*3],o[n*3+1],o[n*3+2]],c=[e[0],e[1],e[2]],h=[e[3]??0,e[4]??0,e[5]??(t[0]==="a"?-1:1)];if(e[6]){let D=this.i.chest??this.i.body,P=this.rot(D,c);c=[P[0]+o[D*3],P[1]+o[D*3+1],P[2]+o[D*3+2]],h=this.rot(D,h)}let d=c[0]-l[0],u=c[1]-l[1],f=c[2]-l[2],p=Math.hypot(d,u,f)||1e-4,b=(i.la+i.lb)*.999,m=Yf(i.la-i.lb)+.004,g=ge(p,m,b);d/=p,u/=p,f/=p;let v=ge((i.la*i.la+g*g-i.lb*i.lb)/(2*i.la*g),-1,1),_=Ta(1-v*v),y=h[0]*d+h[1]*u+h[2]*f,T=[h[0]-d*y,h[1]-u*y,h[2]-f*y],w=Math.hypot(...T);w<.001&&(T=[0,0,1],w=1),T=T.map(D=>D/w);let x=[d*v+T[0]*_,u*v+T[1]*_,f*v+T[2]*_],E=[l[0]+x[0]*i.la,l[1]+x[1]*i.la,l[2]+x[2]*i.la],C=[l[0]+d*g,l[1]+u*g,l[2]+f*g],k=[(C[0]-E[0])/i.lb,(C[1]-E[1])/i.lb,(C[2]-E[2])/i.lb],I=t[0]==="a"?[0,0,-1]:t[0]==="b"?[0,0,i.ua[2]<0?-1:1]:[0,0,1];if(this._frame(n,i.ua,I,x,T),this._w2(r),this._frame(r,i.ub,I,k,T),this._w2(a),t[0]!=="a"){let D=this.i.hips??this.i.body,P=a*4,N=e[7]||0,H=this.q;if(D!==void 0){let X=D*4,G=bx(2*(this.wq[X+3]*this.wq[X+1]+this.wq[X]*this.wq[X+2]),1-2*(this.wq[X]**2+this.wq[X+1]**2));jl(Je,0,Jn(G/2),0,Ar(G/2),H[P],H[P+1],H[P+2],H[P+3]),this.wq.set([Je[0],Je[1],Je[2],Je[3]],P),this.abs[a]=1}}}_w2(t){let e=this.abs[t];this.abs[t]=1,this._w(t),this.abs[t]=e}rot(t,e){let i=t*4,n=this.wq,r=e[0],a=e[1],o=e[2],l=n[i],c=n[i+1],h=n[i+2],d=n[i+3],u=2*(c*o-h*a),f=2*(h*r-l*o),p=2*(l*a-c*r);return[r+d*u+c*p-h*f,a+d*f+h*u-l*p,o+d*p+l*f-c*u]}spot(t,e,i,n){let r=this.i[t]??0,a=this.r,o=this.rot(r,[e-a[r*3],i-a[r*3+1],n-a[r*3+2]]);return[o[0]+this.wp[r*3],o[1]+this.wp[r*3+1],o[2]+this.wp[r*3+2]]}mark(t){let e=this.m.marks[t];return e?this.spot(this.B[e.b].name,...e.p):[0,.6,0]}solve(t=this.out,e=0){let i=this.n,n=this.goal,r={};for(let d in this.limb)n[d]&&(r[this.limb[d].a]=d);let a=[];for(let d=0;d<i;d++){let u=r[d];if(u){this._w2(d),this._limb(u,n[u]);continue}let f=n["@"+this.B[d].name];if(f){this._w2(d);let p=Math.hypot(f[1],f[2],f[3])||1;if(this._frame(d,[0,0,1],[0,1,0],[f[1]/p,f[2]/p,f[3]/p],[f[4],f[5],f[6]]),this.q[d*4+3]!==1){let b=d*4,m=this.wq,g=this.q;jl(Je,m[b],m[b+1],m[b+2],m[b+3],g[b],g[b+1],g[b+2],g[b+3]),m[b]=Je[0],m[b+1]=Je[1],m[b+2]=Je[2],m[b+3]=Je[3]}continue}this.abs[d]?this._w2(d):this._w(d)}let{wq:o,wp:l,r:c,s:h}=this;for(let d=0;d<i;d++){let u=d*4,f=d*3,p=o[u],b=o[u+1],m=o[u+2],g=o[u+3],v=h[f],_=h[f+1],y=h[f+2],T=(1-2*(b*b+m*m))*v,w=2*(p*b-m*g)*_,x=2*(p*m+b*g)*y,E=2*(p*b+m*g)*v,C=(1-2*(p*p+m*m))*_,k=2*(b*m-p*g)*y,I=2*(p*m-b*g)*v,D=2*(b*m+p*g)*_,P=(1-2*(p*p+b*b))*y,N=c[f],H=c[f+1],X=c[f+2],G=e+d*12;t[G]=T,t[G+1]=w,t[G+2]=x,t[G+3]=l[f]-T*N-w*H-x*X,t[G+4]=E,t[G+5]=C,t[G+6]=k,t[G+7]=l[f+1]-E*N-C*H-k*X,t[G+8]=I,t[G+9]=D,t[G+10]=P,t[G+11]=l[f+2]-I*N-D*H-P*X}return t}sway(t,e,i,n,r={}){let a=this.sp[t[0]]??=t.map(()=>[0,0,0,0]),o=r.k??46,l=r.c??7.5,c=r.wind??0;return t.forEach((h,d)=>{let u=a[d],f=1/(1+d*.55),p=ge(n*(r.gain??.5),-.4,1.15)*(d?.55:1)+c*(.5+d*.3)+(r.rest??0),b=ge(-i*(r.gain??.5),-.8,.8)*(d?.5:1);for(let m=0;m<2;m++){let g=Zf(e,.05)/2;u[2]+=((p-u[0])*o*f-u[2]*l)*g,u[3]+=((b-u[1])*o*f-u[3]*l)*g,u[0]+=u[2]*g,u[1]+=u[3]*g}u[0]=ge(u[0],-.5,1.7),u[1]=ge(u[1],-1,1),this.t(h,u[0],0,u[1])}),this}};function Yl(s,t,e={}){let i=e.S??.8,n=e.duty??.62,r=e.lift??.1,a=e.w??1,o=e.hip??.02,l=i*n,c=e.k??1,h=[];for(let[u,f,p]of[["L",1,0],["R",-1,.5]]){let b=s.at("foot"+u),m=(t+p)%1;m<0&&(m+=1);let g,v=0,_=0;if(m<n){let T=m/n;g=l*(.5-T),_=T<.12?-F(e.strike??.35,0,T/.12):T>.62?$((T-.62)/.38)*(e.toe??.75):0,v=_>0?Jn(_)*.075:0}else{let T=(m-n)/(1-n),w=$(T);g=F(-l/2,l/2,w),v=Jn(T*Jf)**.8*r+(1-T)*Jn(e.toe??.75)*.075,_=F(e.toe??.75,-(e.strike??.35),$(T*1.1))}let y=b[0]*(e.wide??1)+f*(e.out??0);s.reach("leg"+u,y,b[1]+v*c,b[2]+g*c,f*(e.knee??.12),.1,1),s.t("foot"+u,_*c,f*(e.turn??.12),0),h.push(m)}let d=t*Jf*2;return s.mv("hips",Jn(d)*(e.sway??.012),(e.bob??.02)*Ar(d*2+(e.bobP??2.6))-(e.sink??.02),e.dz??0),s.t("hips",e.lean??.06,Jn(d)*-(e.twist??.12),Ar(d)*o),d}function $f(s,t,e,i=30,n=!0){let r=new kr(s),a=gx(2,Math.round(e*i))+(n?0:1),o=r.n*12,l=new Float32Array(a*o);for(let c=0;c<a;c++){r.reset();let h=n?c/a:c/(a-1);t(r,h,h*e),r.solve(l,c*o)}return{d:l,n:a,w:o,dur:e,loop:n,fps:i}}function Jl(s,t,e,i,n,r,a){let o=(_,y)=>{let T=_.loop?(y%1+1)%1*_.n:ge(y)*(_.n-1),w=Math.floor(T),x=_.loop?(w+1)%_.n:Zf(w+1,_.n-1);return[w*_.w,x*_.w,T-w]},l=s.bones,c=t*$i*4,[h,d,u]=o(e,i),f=e.d,p=e.w;if(!n||a<=0){for(let _=0;_<p;_++)l[c+_]=f[h+_]+(f[d+_]-f[h+_])*u;return}let[b,m,g]=o(n,r),v=n.d;for(let _=0;_<p;_++){let y=f[h+_]+(f[d+_]-f[h+_])*u,T=v[b+_]+(v[m+_]-v[b+_])*g;l[c+_]=y+(T-y)*a}}var{sin:j,cos:Gi,PI:Bi,max:Hi,min:Aa,abs:Rr}=Math,Et=Bi*2,Ut={},$n=(s,t)=>Ut[s]=t,Ae=(s,t,e)=>({d:s,f:t,loop:!0,...e}),Tt=(s,t,e)=>({d:s,f:t,loop:!1,...e});function zt(s,t,e={}){let i=j(t*Et);s.mv("hips",e.shift??0,(e.sink??-.012)+i*.004,e.dz??0).t("hips",e.lean??.02,e.yaw??0,e.roll??0).t("chest",.02+i*.018,e.twist??0,0);for(let[n,r]of[["L",1],["R",-1]]){let a=s.at("foot"+n);s.reach("leg"+n,a[0]*(e.wide??1.1),a[1],a[2]+(e.split??.02)*r*(e.fore??1),r*.16,.1,1).t("foot"+n,0,r*(e.turn??.2)+(e.yaw??0)*.3,0)}}var ic=(s,t,e=.7)=>{let i=Rr((t-e+1.5)%1-.5);s.sc("eyes",1,i<.018?.12:1,1)},Ks=(s,t,e)=>{t&&s.hold("armL",...t),e&&s.hold("armR",...e)},Zn=(s,t,e={})=>{let i=e.k??.13,n=e.y??0,r=e.x??.235,a=j(t+(e.p??0));e.noL||s.hold("armL",r+.01*a,n+Hi(0,a)*(e.up??.07),.03+a*i,.5,.1,-1),e.noR||s.hold("armR",-r+.01*a,n+Hi(0,-a)*(e.up??.07),.03-a*i,-.5,.1,-1)},tc={back:(s,t)=>{let e=$(t*1.5),i=t>.62?j((t-.62)/.38*Bi)*.03*(1-t):0;s.t("root",-e*1.5,0,.08*e).mv("root",0,.1*e+j(Aa(1,t*1.6)*Bi)*.16+i,-.25*e),Ks(s,[.34,.1+.12*e,-.02,1,0,0],[-.34,.1+.16*e,-.02,-1,0,0]),s.t("legL",-.5*e,0,.14).t("legR",-.2*e,0,-.2).t("shinL",.7*e).t("head",.25*e,.4*e,0)},spin:(s,t)=>{let e=$(t*1.35);s.t("root",1.35*$((t-.3)*2),e*5.2,0).mv("root",0,j(Aa(1,t*1.5)*Bi)*.22+.13*$((t-.3)*2),.1*e),Ks(s,[.36,.12,.05,1,0,0],[-.36,.06,.05,-1,0,0]),s.t("legL",.3*e,0,.2*e).t("legR",-.35*e).t("shinR",.8*e).t("head",.2*e,.5*e)},crumple:(s,t)=>{let e=$(t*2.1),i=$((t-.42)*2.4);s.mv("hips",.02*e,-.17*e-.03*i,-.03*e).t("hips",.25*e+.9*i,.3*i,.35*i).t("chest",.5*e,0,.15*i).t("head",.45*e,0,.3*i);for(let[n,r]of[["L",1],["R",-1]]){let a=s.at("foot"+n);s.reach("leg"+n,a[0]*1.35,a[1]+.01*i,a[2]-.1*e,r*.3,-.1,1).t("foot"+n,.7*e,r*.3)}Ks(s,[.2,-.18*e,.12+.1*i,1,.2,-.5],[-.2,-.18*e,.16+.06*i,-1,.2,-.5])},face:(s,t)=>{let e=$(t*2.4),i=$((t-.25)*2.2),n=$((t-.5)*2)*.12;s.t("root",i*1.48,0,0).mv("root",0,.15*i+j(ge(t*1.5)*Bi)*.08,.1*e+n),s.t("head",-.7*i,.3*i,0),Ks(s,[.2,.28*i,.16,1,0,0],[-.22,.3*i,.12,-1,0,0]),s.t("legL",-.15*i).t("legR",.1*i).t("shinL",.5*(1-i)+.1)},sit:(s,t)=>{let e=$(t*2),i=$((t-.5)*2.2);s.mv("hips",0,-.24*e,-.14*e).t("hips",-.25*e-1.15*i,0,.1*i).mv("root",0,.05*i,0).t("chest",.4*e-.3*i).t("head",.35*e-.3*i,.4*i);for(let[n,r]of[["L",1],["R",-1]]){let a=s.at("foot"+n);s.reach("leg"+n,a[0]*1.7,a[1]+.02*e,a[2]+.16*e,r*.3,1,.3).t("foot"+n,-.5*e,r*.4)}Ks(s,[.27,-.12*e,-.08*e,1,0,-.6],[-.27,-.12*e,-.1*e,-1,0,-.6])},fly:(s,t)=>{let e=$(t*1.15);s.t("root",-e*1.55-j(t*Bi)*1.2,e*.6,0).mv("root",0,j(ge(t*1.25)*Bi)*.5+.12*e,-.7*e),Ks(s,[.33,.16,.1,1,0,0],[-.3,.22,.06,-1,0,0]),s.t("legL",-.8*(1-e)-.2,0,.2).t("legR",-.4,0,-.25).t("shinL",.8*(1-e*.7)).t("shinR",.5)}},Yh=(s,t=0,e=0,i=0,n=0,r=0)=>{s.hold("armR",-.115,.085+t,.17+e,-1,-.25,-.4).point("propR",j(n),-j(i),Gi(n)*Gi(i)),s.hold("armL",.055-r*.02,.075+t+r*.05,.335+e-r*.17,1,-.7,-.2)};$n("sniper",{idle:Ae(3.4,(s,t)=>{zt(s,t,{yaw:.35,split:.07,turn:.25,lean:.03}),s.t("chest",.02,-.2,0).t("head",.02,-.12+j(t*Et)*.12,0),s.hold("armR",-.17,-.02,.13,-1,-.1,-.6).point("propR",.55,-.35+j(t*Et)*.02,.75),s.hold("armL",.06,0,.27,1,-.5,-.3),ic(s,t)}),walk:Ae(.62,(s,t)=>{let e=Yl(s,t,{S:1.25,duty:.5,lift:.13,lean:.2,bob:.035,twist:.16,sink:.03});s.t("chest",.06,.3+j(e)*.1,0).t("head",-.16,-.28,0),s.hold("armR",-.19,-.01,.08+j(e)*.015,-1,.1,-.7).point("propR",.62,.42,.6),s.hold("armL",.07,.05,.23+j(e)*.015,1,-.5,-.2)},{S:1.25}),atk:Tt(.8,(s,t)=>{let e=Kl([[0,0],[.16,1],[.34,1],[.38,1],[1,0]],t),i=fe(t,.34,.37,.38,.62),n=fe(t,.5,.62,.72,.9);zt(s,0,{yaw:.5*e+.2,split:.12,sink:-.03,lean:.05-i*.16}),s.t("chest",.05-i*.1,-.42*e,0).t("head",.1*e,-.1,-.12*e),Yh(s,.02*e,-.05*i,-.02-i*.16+n*.4,0,n)},{hit:.35}),cast:Tt(1.5,(s,t)=>{let e=$(t*3.4),i=fe(t,.6,.625,.64,.85),n=$((t-.84)*6),r=e*(1-n);zt(s,0,{yaw:.4,split:.16,sink:-.02-.13*r,lean:.06-i*.25}),s.reach("legR",s.at("footR")[0]*1.2,.075+.02*r,-.2*r-.05,-.5,-.2,1).t("footR",.8*r),s.t("chest",.06-i*.15,-.36,0).t("head",.12*r,-.06,-.16*r),Yh(s,.02*r,-.09*i,-i*.25)},{hit:.61}),cast2:Tt(.95,(s,t)=>{let e=$(t*3.2),i=fe(t,.5,.53,.55,.8);zt(s,0,{yaw:.4-e*.2,split:.1,sink:-.03,lean:.02-i*.14}),s.t("chest",-.1*e-i*.1,-.35,.08).t("head",-.14*e,0,-.1),Yh(s,.05,-.06*i,-.42*e-i*.12)},{hit:.51}),die:Tt(1.1,(s,t)=>{tc.sit(s,t),s.point("propR",.7,-.4*(1-t),.5)}),win:Ae(1.6,(s,t)=>{zt(s,t,{yaw:.2,split:.05}),s.hold("armR",-.19,.16,.1,-1,-.2,-.4).point("propR",.25,.95,.1),s.hold("armL",.24,-.02,.05,.6,0,-1),s.t("head",-.06,j(t*Et)*.15,0)})});$n("ken",{idle:Ae(3,(s,t)=>{zt(s,t,{shift:.015,roll:-.04,split:.03,turn:.3}),s.t("head",.02,j(t*Et)*.2,.05),s.hold("armL",.17,-.09,.13,1,.2,-.5),s.hold("armR",-.2,-.1+j(t*Et)*.008,.06,-1,.2,-.6),ic(s,t,.4)}),walk:Ae(.66,(s,t)=>{let e=Yl(s,t,{S:1.2,duty:.52,lift:.12,lean:.14,bob:.04,twist:.2});s.t("chest",.04,-j(e)*-.18,0).t("head",-.08,-j(e)*.06,0),Zn(s,e,{k:.16,up:.1,y:-.05})},{S:1.2}),atk:Tt(.85,(s,t)=>{let e=t<.45?t/.45:1,i=$((t-.42)/.16),n=$((t-.7)/.3);zt(s,0,{yaw:F(.45,-.4,i)*(1-n),split:.1,lean:F(-.08,.16,i)*(1-n)});let r=e*Et*1.5;s.t("chest",0,F(.3,-.35,i)*(1-n),0),t<.45?s.hold("armR",-.2+j(r)*.07,.26,.02+Gi(r)*.09,-1,.1,-.3):s.hold("armR",F(-.2,.02,i),F(.28,.06,i)-.14*n,F(-.04,.3,i)-.2*n,-1,-.3,-.2),s.hold("armL",.2,.02,.16,1,.1,-.5),s.t("head",0,F(-.3,.2,i)*(1-n),0)},{hit:.52}),cast:Tt(1.15,(s,t)=>{let e=Aa(1,t/.5),i=$((t-.48)/.14),n=$((t-.76)/.24),r=e*Et*2;zt(s,0,{yaw:F(.5,-.5,i)*(1-n),split:.16,sink:-.04,lean:F(-.14,.28,i)*(1-n)}),s.t("chest",F(-.08,.1,i),F(.3,-.4,i)*(1-n),0),t<.5?(s.hold("armR",-.17+j(r)*.1,.3,Gi(r)*.1,-1,.2,-.2),s.hold("armL",.16+j(r)*.05,.16,.14+Gi(r)*.05,1,0,-.4)):(s.hold("armR",F(-.17,-.05,i),F(.3,.1,i)-.16*n,F(-.06,.34,i)-.22*n,-1,-.3,-.2),s.hold("armL",F(.16,.1,i)+.08*n,F(.2,.08,i)-.14*n,F(0,.32,i)-.2*n,1,-.3,-.2))},{hit:.55}),cast2:Tt(1.2,(s,t)=>{let e=$(t*3),i=$((t-.42)/.16),n=$((t-.75)/.25);zt(s,0,{split:.18,sink:-.05-.05*i,lean:F(.28*e,-.34,i)*(1-n),dz:-.05*i*(1-n)}),s.t("chest",F(.14*e,-.2,i)*(1-n),0,0).t("head",-.1,0,0);let r=F(.3,.1,i);s.hold("armR",-.07,F(.02,.06,i),r,-1,0,-.5),s.hold("armL",.07,F(.05,0,i),r+.03,1,0,-.5)},{hit:.5}),die:Tt(1.1,(s,t)=>tc.spin(s,t)),win:Ae(1.3,(s,t)=>{zt(s,t,{split:.04});let e=t*Et*2;s.hold("armR",-.14+j(e)*.05,.32,Gi(e)*.06,-1,.3,0),s.hold("armL",.19,-.02,.1,1,0,-.6),s.t("head",-.08,0,.06)})});var ve=(s,t,e,i={})=>Tt(s,(n,r,a)=>{let o=Kl(e,r);if(zt(n,0,{yaw:o[6],split:.06+o[10],sink:-.02-o[9],lean:o[8],wide:i.wide??1.2,dz:(o[10]||0)*.4}),n.t("chest",o[8]*.5,o[7],0).t("head",-o[8]*.8,-(o[6]+o[7])*.55,0),n.hold("armR",o[0],o[1],o[2],-1,-.2,-.5).point("propR",o[3],o[4],o[5],...i.up||[0,1,0]),i.two){let l=Math.hypot(o[3],o[4],o[5])||1,c=i.two;n.hold("armL",o[0]+o[3]/l*c+.02,o[1]+o[4]/l*c,o[2]+o[5]/l*c,1,-.3,-.3)}else if(i.L){let l=Kl(i.L,r);n.hold("armL",l[0],l[1],l[2],1,-.1,-.5),l.length>3&&n.point("propL",l[3],l[4],l[5])}else n.hold("armL",.22,-.02,.1,1,0,-.6);i.x&&i.x(n,r,a)},{hit:t}),fn=(s=.42,t=1)=>[[0,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]],[s*.62,[-.2,.3,-.08,-.1,.75,-.65,.35*t,.35*t,-.14,0,.08]],[s,[-.06,.06,.33,.1,-.25,.95,-.3*t,-.4*t,.22,.05,.14]],[s+.16,[0,-.1,.28,.35,-.75,.5,-.35*t,-.45*t,.24,.06,.14]],[1,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]]],Cr=(s=.42,t=1)=>[[0,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]],[s*.62,[-.33,.12,-.06,-.85,.3,-.35,.5*t,.5*t,0,.03,.06]],[s,[-.02,.06,.34,.2,.05,.98,-.25*t,-.35*t,.12,.05,.12]],[s+.14,[.13,.05,.24,.96,.05,.1,-.5*t,-.6*t,.1,.05,.12]],[1,[-.24,-.04,.1,.2,.5,.8,0,0,.04,0,.02]]],ka=(s=.42,t=1)=>[[0,[-.24,-.04,.1,0,.3,.95,0,0,.04,0,.02]],[s*.62,[-.27,0,-.1,.1,.08,.99,.45*t,.4*t,-.04,.02,.05]],[s,[-.08,.06,.38,.02,0,1,-.35*t,-.45*t,.2,.06,.18]],[s+.12,[-.09,.06,.35,.02,0,1,-.3*t,-.4*t,.18,.06,.17]],[1,[-.24,-.04,.1,0,.3,.95,0,0,.04,0,.02]]],Ze=(s,t)=>$n(s,{idle:Ae(t.id??2.8,(e,i)=>{zt(e,i,{split:.05,turn:.25,lean:.03,...t.st||{}}),(t.pose||ws.blade)(e,i,0),e.t("head",t.hd??.02,j(i*Et+(t.ph??0))*.16,0),ic(e,i),t.ix?.(e,i)}),walk:Ae(1,(e,i)=>{let n=Yl(e,i,{S:1.15,duty:.56,lift:.09,lean:.08,...t.g||{}});e.t("chest",.04,j(n)*(t.ct??.12),0).t("head",-(t.g?.lean??.08)*.9,-j(n)*.05,0),(t.pose||ws.blade)(e,i,j(n)),t.wx?.(e,i,n)},{S:t.g?.S??1.15}),...t.m||{},die:t.die,d1:Tt(t.dd??1,(e,i)=>{tc[t.die[0]](e,i),t.dx?.(e,i)}),d2:Tt(t.dd??1,(e,i)=>{tc[t.die[1]||t.die[0]](e,i),t.dx?.(e,i)})}),ws={blade:(s,t,e)=>{s.hold("armR",-.25,-.05+Hi(0,-e)*.04,.1-e*.09,-1,.1,-.6).point("propR",.15,.55,.8),Zn(s,_s(e),{noR:1})},low:(s,t,e)=>{s.hold("armR",-.27,-.09,-.02-e*.1,-1,.1,-.6).point("propR",-.15,-.35,-.9),s.hold("armL",.24,-.06,.1+e*.1,1,.1,-.6)},spear:(s,t,e)=>{s.hold("armR",-.24,-.06,.1-e*.05,-1,.1,-.6).point("propR",.05,.94,.3),s.hold("armL",.23,-.02,.12+e*.06,1,.1,-.6)},shoulder:(s,t,e)=>{s.hold("armR",-.2,.04,.14+e*.02,-1,-.3,-.3).point("propR",.1,.55,-.82),Zn(s,_s(e),{noR:1})},shield:(s,t,e)=>{s.hold("armR",-.27,-.05,.04-e*.08,-1,.1,-.6).point("propR",.1,.7,.7),s.hold("armL",.16,.03+Rr(e)*.01,.2,1,-.3,-.4).point("propL",.1,0,1)},staff:(s,t,e)=>{s.hold("armR",-.27,.02,.17-e*.03,-1,-.2,-.5).point("propR",.02,.99,.1,0,0,-1),Zn(s,_s(e),{noR:1})}},_s=s=>Math.asin(ge(s,-1,1)),ec=(s=.2)=>[[0,[.18,.03,.2,.1,0,1]],[.4,[.17,.06,.24,.1,0,1]],[1,[.18,.03,.2,.1,0,1]]];Ze("soldier",{st:{split:.08},pose:ws.shield,g:{S:1.1,lift:.09},die:["back","crumple"],m:{atk:ve(.75,.42,fn(),{L:ec()}),atk2:ve(.7,.42,ka(),{L:ec()})}});Ze("shieldman",{st:{split:.1,sink:-.04,wide:1.3},pose:ws.shield,g:{S:1,lift:.07,lean:.05,bob:.025,duty:.62},die:["sit","face"],m:{atk:ve(.8,.42,ka(),{L:ec()}),atk2:ve(.85,.42,fn(),{L:ec()}),bash:ve(.6,.4,[[0,[-.27,-.05,.04,.1,.7,.7,0,0,.04,0,.02]],[.25,[-.3,0,-.06,.1,.7,.7,-.4,-.3,-.1,.03,.04]],[.42,[-.28,-.02,.1,.1,.7,.7,.4,.4,.3,.05,.2]],[1,[-.27,-.05,.04,.1,.7,.7,0,0,.04,0,.02]]],{L:[[0,[.16,.03,.2,.1,0,1]],[.25,[.2,.03,.1,.1,0,1]],[.42,[.1,.06,.38,.05,0,1]],[1,[.16,.03,.2,.1,0,1]]]})}});var xx=(s,t,e)=>{s.hold("armR",-.24,-.02,.12-e*.1,-1,0,-.5).point("propR",-.5,.1,.85,0,1,.3),s.hold("armL",.24,-.02,.12+e*.1,1,0,-.5).point("propL",.5,.1,.85,0,1,.3)};Ze("fangirl",{id:2.2,st:{split:.1,turn:.35},pose:xx,ph:1,g:{S:1.25,lift:.11,lean:.12,bob:.03,twist:.2},die:["spin","sit"],m:{atk:Tt(.7,(s,t)=>{let e=$((t-.12)/.4);zt(s,0,{split:.1}),s.t("root",0,-e*Et*(t<.6,1),0);let i=fe(t,0,.2,.5,1);s.hold("armR",-.26-.08*i,.05,.1,-1,0,-.3).point("propR",-.95,.1,.2,0,1,0),s.hold("armL",.26+.08*i,.05,.1,1,0,-.3).point("propL",.95,.1,.2,0,1,0)},{hit:.36}),cast:Tt(.75,(s,t)=>{let e=$(t/.28),i=$((t-.3)/.12),n=$((t-.62)/.38);zt(s,0,{yaw:F(.5*e,-.4,i)*(1-n),split:.12,lean:.1*i*(1-n)}),s.t("chest",0,F(.4*e,-.5,i)*(1-n),0),s.hold("armR",F(-.32,.02,i)-.22*n,F(.14,.08,i),F(-.04,.36,i)-.22*n,-1,0,-.4).point("propR",F(-.9,.1,i),.1,F(-.2,1,i)),s.hold("armL",.26,0,.08,1,0,-.5).point("propL",.7,.1,.6)},{hit:.36})}});Ze("villager",{ph:2,pose:ws.spear,g:{S:1,lift:.1,lean:.1,bob:.035},die:["sit","back"],m:{atk:ve(.85,.42,ka(),{two:.2}),atk2:ve(.9,.42,fn(.42,.8),{two:.16})}});Ze("crew",{pose:(s,t,e)=>Zn(s,_s(e),{y:-.05}),g:{S:.95},die:["sit"],m:{haul:Tt(.9,(s,t)=>{let e=$(t*4),i=$((t-.3)/.16),n=$((t-.7)/.3);zt(s,0,{split:.16,sink:-.05*e*(1-n),lean:F(.22*e,-.25,i)*(1-n)});let r=F(.28,.1,i);s.hold("armR",-.07,F(.18,-.02,i)-.05*n,r,-1,0,-.5),s.hold("armL",.07,F(.22,.02,i)-.05*n,r+.02,1,0,-.5),s.t("head",-.1)},{hit:.4}),work:Ae(1.1,(s,t)=>{let e=t*Et;zt(s,t,{split:.08,lean:.1}),s.hold("armR",-.12,.06+Hi(0,j(e))*.18,.24-Hi(0,j(e))*.08,-1,-.2,-.4).point("propR",.1,.2+j(e)*.8,.9),s.hold("armL",.14,-.02,.22,1,0,-.5),s.t("head",.18,0,0)}),cheer:Ae(.8,(s,t)=>{let e=Rr(j(t*Bi*2));zt(s,t),s.mv("root",0,e*.1,0),s.hold("armR",-.2,.3+e*.05,.06,-1,.2,0),s.hold("armL",.2,.3+e*.05,.06,1,.2,0)})}});Ut.netboy=Ut.trapboy=Ut.tinker=Ut.scribe=Ut.crew;Ze("runner",{id:1.3,st:{split:.1,sink:-.05,lean:.16},hd:-.1,pose:(s,t,e)=>{s.hold("armR",-.28,-.02+Hi(0,-e)*.08,.02-e*.2,-1,.2,-.7).point("propR",-.1,-.1,-1),s.hold("armL",.28,-.02+Hi(0,e)*.08,.02+e*.2,1,.2,-.7).point("propL",.1,-.1,-1)},g:{S:1.45,duty:.42,lift:.16,lean:.34,bob:.05,twist:.2,sink:.04,toe:1},die:["fly","face"],dd:.85,m:{atk:ve(.5,.4,Cr(.4),{L:[[0,[.26,0,.05,.1,0,1]],[.4,[.3,.1,-.1,.4,.2,-.6]],[.7,[0,.06,.34,-.6,0,.8]],[1,[.26,0,.05,.1,0,1]]]})}});Ze("sword",{id:3.2,st:{yaw:.35,split:.14,sink:-.05,wide:1.3},pose:(s,t,e)=>{s.hold("armR",-.2,0,.17-e*.02,-1,-.2,-.4).point("propR",.25,.5,.82),s.hold("armL",-.11,-.02,.15-e*.02,.6,-.6,-.2)},g:{S:1.05,duty:.64,lift:.05,lean:.08,bob:.01,strike:.1,toe:.4},die:["spin","crumple"],m:{atk:ve(.72,.42,Cr(),{two:-.08}),atk2:ve(.75,.42,fn(),{two:-.08}),dodge:Tt(.5,(s,t)=>{s.t("root",0,$(t)*Et,0).mv("root",0,j(t*Bi)*.25,0),zt(s,0,{sink:-.1}),ws.low(s,t,0)})}});Ze("trapper",{st:{lean:.14,split:.06},pose:(s,t,e)=>{s.hold("armR",-.27,.04,.15-e*.04,-1,-.2,-.5).point("propR",.05,.97,.2),s.hold("armL",.22,-.08,.14,1,.1,-.6).point("propL",.3,0,.9)},g:{S:.95,duty:.62,lift:.08,lean:.2,bob:.02,k:1},die:["crumple","sit"],m:{atk:ve(.95,.42,Cr(),{two:.18}),cast:Tt(.8,(s,t)=>{let e=Aa(1,t/.5)*Et*1.5,i=$((t-.48)/.16),n=$((t-.72)/.28);zt(s,0,{yaw:F(-.4,.4,i)*(1-n),split:.1,lean:.1}),t<.5?s.hold("armL",.2+j(e)*.06,.24,Gi(e)*.1,1,.1,-.3):s.hold("armL",F(.2,.02,i)+.18*n,F(.26,.08,i)-.14*n,F(0,.34,i)-.2*n,1,0,-.4),s.hold("armR",-.27,.04,.15,-1,-.2,-.5).point("propR",.05,.97,.2)},{hit:.55})}});Ze("kennel",{id:2.4,st:{split:.06,lean:-.03},pose:(s,t,e)=>{s.hold("armR",-.33,-.08,.08-e*.06,-1,.1,-.6).point("propR",-.1,-.2,.95),s.hold("armL",.3,0,.12+e*.05,1,.2,-.5)},g:{S:1.1,duty:.6,lift:.08,lean:.04,bob:.03,hip:.06,sway:.03},die:["back","face"],m:{atk:ve(.8,.44,[[0,[-.3,-.06,.08,0,-.2,.95,0,0,0,0,.02]],[.26,[-.26,.34,-.12,-.1,.8,-.6,.4,.4,-.16,0,.06]],[.44,[-.04,.12,.36,.1,0,1,-.3,-.4,.2,.03,.12]],[.62,[-.02,-.08,.32,.3,-.6,.7,-.3,-.4,.2,.03,.12]],[1,[-.3,-.06,.08,0,-.2,.95,0,0,0,0,.02]]]),cast:Tt(.9,(s,t)=>{let e=fe(t,0,.25,.6,1);zt(s,0,{split:.1,lean:.1*e}),s.hold("armL",.16,.1+.06*e,.16+.22*e,1,0,-.4),s.hold("armR",-.3,.16*e,.06,-1,0,-.5).point("propR",-.3,.8,.3),s.t("head",-.16*e)},{hit:.35})}});Ze("shield",{id:3,st:{split:.09,sink:-.04,lean:.06,wide:1.25},pose:(s,t,e)=>{s.hold("armR",-.3,-.07,.04-e*.06,-1,.1,-.6).point("propR",-.1,.5,.85),s.hold("armL",.19,0+Rr(e)*.02,.24,1,-.3,-.4).point("propL",.05,0,1)},g:{S:.8,duty:.68,lift:.07,lean:.1,bob:.03,hip:.07,sway:.035},die:["back","face"],dd:1.2,m:{atk:ve(1,.44,fn(.44),{L:[[0,[.19,0,.24,.05,0,1]],[.44,[.24,0,.14,.3,0,1]],[1,[.19,0,.24,.05,0,1]]]})}});Ze("lantern",{id:3.4,st:{lean:.12,split:.03},hd:.08,pose:(s,t,e)=>{s.hold("armR",-.2,.02,.14,-1,-.2,-.5).point("propR",.12,.72+e*.03,.68,0,.7,-.7),s.hold("armL",-.02,-.08,.2,1,-.2,-.4)},g:{S:.8,duty:.7,lift:.05,lean:.16,bob:.012,strike:.1},die:["crumple","sit"],m:{atk:ve(1,.44,fn(.44,.6),{two:-.12}),cast:Tt(1,(s,t)=>{let e=fe(t,0,.3,.6,1);zt(s,0,{split:.06,lean:-.06*e}),s.hold("armR",-.12,.1+.2*e,.2,-1,-.2,-.3).point("propR",.05,.95,.3+.2*e,0,.3,-1),s.hold("armL",.12,.06+.2*e,.2,1,-.2,-.3),s.t("head",-.2*e)},{hit:.4})}});Ze("brute",{id:2.6,st:{split:.1,sink:-.03,wide:1.25,lean:.1},pose:(s,t,e)=>{s.hold("armR",-.42,-.1,.06-e*.1,-1,.15,-.5).point("propR",-.25,.85,-.5),s.hold("armL",.44,-.14,.06+e*.14,1,.15,-.5)},g:{S:1,duty:.66,lift:.1,lean:.1,bob:.05,hip:.1,sway:.06,twist:.2,wide:1.2},die:["face","back"],dd:1.35,m:{atk:ve(1.2,.5,[[0,[-.42,-.1,.06,-.2,.85,-.4,0,0,.06,0,.02]],[.34,[-.5,.24,-.16,-.7,.6,-.5,.7,.6,-.12,0,.1]],[.5,[-.1,0,.46,.1,-.2,1,-.4,-.5,.26,.08,.2]],[.64,[.16,-.06,.38,.9,-.3,.4,-.7,-.7,.22,.08,.2]],[1,[-.42,-.1,.06,-.2,.85,-.4,0,0,.06,0,.02]]],{L:[[0,[.44,-.14,.06]],[.34,[.4,.1,.22]],[.55,[.5,0,-.2]],[1,[.44,-.14,.06]]]})}});Ze("sapper",{id:1.8,st:{split:.05,lean:.08},pose:(s,t,e)=>{s.hold("armR",-.24,.06,.16-e*.03,-1,0,-.5).point("propR",.1,.8,.5),Zn(s,_s(e),{noR:1})},g:{S:.95,duty:.52,lift:.12,lean:.1,bob:.05,hip:.06},die:["fly","spin"],m:{atk:ve(.7,.4,fn(.4)),cast:Tt(.95,(s,t)=>{let e=$(t/.3),i=$((t-.46)/.14),n=$((t-.72)/.28);zt(s,0,{split:.12,lean:F(-.22*e,.32,i)*(1-n)});let r=F(.34*e,.12,i)-.14*n,a=F(-.1,.36,i)-.2*n;s.hold("armR",-.12,r,a,-1,.2,-.2).point("propR",-.6,.6,.3),s.hold("armL",.12,r,a,1,.2,-.2),t<.6?s.mv("keg",0,.2*e,.18*e):s.sc("keg",.01)},{hit:.56})}});var vx=(s,t,e,i=1)=>{let n=t*Et*2;s.hold("armR",-.18,-0+Hi(0,j(n))*.16*i,.24,-1,0,-.4).point("propR",.35,.3-j(n)*.6,.8),s.hold("armL",.18,-0+Hi(0,-j(n))*.16*i,.24,1,0,-.4).point("propL",-.35,.3+j(n)*.6,.8)};Ze("drummer",{id:1.6,st:{split:.05,lean:-.05},pose:vx,g:{S:1,duty:.56,lift:.15,lean:-.04,bob:.05,hip:.05},die:["back","sit"],m:{atk:ve(.8,.42,fn(.42),{L:[[0,[.18,0,.24,-.3,.2,.9]],[.42,[.22,.2,.1,-.3,.8,.3]],[.7,[.02,0,.34,-.3,-.2,.9]],[1,[.18,0,.24,-.3,.2,.9]]]})}});Ze("miner",{id:2.7,st:{split:.06,lean:.12},pose:ws.shoulder,g:{S:.95,duty:.6,lift:.08,lean:.14,bob:.03,hip:.05},die:["crumple","back"],m:{atk:ve(1,.46,fn(.46),{two:.2}),dig:Ae(.5,(s,t)=>{let e=j(t*Et);zt(s,0,{split:.1,sink:-.12,lean:.5}),s.hold("armR",-.08,.1+e*.18,.3,-1,0,-.2).point("propR",.1,e*.8,.6),s.hold("armL",.06,.06+e*.16,.3,1,0,-.2)})}});Ze("monkey",{id:1.1,st:{split:.04,sink:-.09,lean:.3},hd:-.24,pose:(s,t,e)=>{s.hold("armR",-.27,-.16+Hi(0,-e)*.1,.16-e*.2,-1,.3,-.4),s.hold("armL",.2,.1,.02+e*.06,1,.2,-.5).point("propL",0,1,.1)},g:{S:1.15,duty:.46,lift:.14,lean:.42,bob:.09,twist:.25,sink:.09},ix:(s,t)=>{s.t("tail1",0,0,j(t*Et)*.4).t("tail2",0,0,j(t*Et+1)*.5)},wx:(s,t,e)=>{s.t("tail0",-.5).t("tail1",j(e)*.3,0,j(e)*.3).t("tail2",0,0,Gi(e)*.4)},die:["fly","spin"],dd:.8,m:{atk:ve(.55,.4,Cr(.4)),hop:Tt(.5,(s,t)=>{s.t("root",-t*Et,0,0).mv("root",0,j(t*Bi)*.75,0),s.t("legL",-1.4).t("legR",-1.4).t("shinL",1.8).t("shinR",1.8),Ks(s,[.12,-.1,.24,1,0,0],[-.12,-.1,.24,-1,0,0])})}});var Qn=(s,t)=>{let e=(n,r,a)=>{for(let[o,l]of Object.entries(a.order??{fl:0,br:.06,fr:.5,bl:.56})){let c=n.at(o+"2"),h=a.duty??.5,d=a.S*h,u=(r+l)%1,f,p=0;if(u<h)f=d*(.5-u/h);else{let b=(u-h)/(1-h);f=F(-d/2,d/2,$(b)),p=j(b*Bi)*(a.lift??.1)}n.reach(o,c[0]*(a.wide??1),c[1]+p,c[2]+f,0,0,o[0]==="f"?-1:1)}},i=(n,r=1)=>{for(let a of["fl","fr","bl","br"]){let o=n.at(a+"2");n.reach(a,o[0]*(t.wide??1),o[1],o[2],0,0,a[0]==="f"?-1:1)}};$n(s,{idle:Ae(t.id??2.4,(n,r)=>{let a=j(r*Et);i(n),n.mv("body",0,a*.006-.01,0).t("chest",a*.015).t("neck",-.06+a*.03,j(r*Et)*.12,0).t("head",.05,j(r*Et+.6)*.15,0).t("jaw",.12+a*.06),Jh(n,r,t.wag??.25),ic(n,r),t.ix?.(n,r)}),walk:Ae(1,(n,r)=>{let a=t.g,o=r*Et;e(n,r,a),n.mv("body",0,j(o*(a.hz??2))*(a.bob??.02)-(a.sink??.01),0).t("body",(a.pitch??.02)*j(o*(a.hz??2)+.7),j(o)*(a.yaw??.05),j(o)*(a.roll??.03)).t("chest",-(a.pitch??.02)*j(o*(a.hz??2))*1.2,-j(o)*(a.yaw??.05)*1.4,0).t("neck",(a.neck??0)+j(o*(a.hz??2)+1)*.06,-j(o)*(a.yaw??.05),0).t("jaw",a.jaw??.15),Jh(n,r,t.wag??.25),t.wx?.(n,r,o)},{S:t.g.S}),atk:Tt(t.ad??.6,(n,r)=>{let a=$(r/.3),o=$((r-.3)/.13),l=$((r-.55)/.45);i(n);let c=F(-a,1.2,o)*(1-l);n.mv("body",0,-.03*a*(1-l),c*(t.lunge??.12)).t("body",-c*.08).t("neck",c*(t.nk??.35)).t("head",-c*.2).t("jaw",fe(r,.08,.3,.36,.46)*(t.jaw??.7)),Jh(n,r,.1),t.ax?.(n,r)},{hit:.42}),...t.m||{},die:["side"],d1:Tt(t.dd??.9,(n,r)=>{let a=$(r*1.7);n.mv("root",.1*a,(t.fall??.12)*a+j(Aa(1,r*2)*Bi)*.1,0).t("root",0,.2*a,-1.45*a);for(let o of["fl","fr","bl","br"])n.t(o+"0",(o[0]==="f"?-.5:.5)*a,0,0).t(o+"1",.6*a);n.t("neck",.3*a).t("head",0,.3*a,.2*a).t("jaw",.3*a)}),d2:null}),Ut[s].d2=Ut[s].d1},Jh=(s,t,e)=>{for(let i=0;i<4;i++)s.t("tail"+i,0,j(t*Et*2-i*.8)*e,0)},nc={fl:0,fr:.12,bl:.52,br:.62};Qn("hound",{g:{S:1.7,duty:.34,lift:.14,order:nc,hz:1,bob:.07,pitch:.2,sink:.03,neck:.1,yaw:0,jaw:.35},wag:.15,jaw:.8,lunge:.2,wx:(s,t,e)=>{s.t("tail0",-.5)}});Qn("towerdog",{g:{S:1.7,duty:.34,lift:.14,order:nc,hz:1,bob:.07,pitch:.18,sink:.03,yaw:0,jaw:.4},wag:.5,jaw:.8,lunge:.2});Qn("greg",{g:{S:1.05,duty:.34,lift:.1,order:nc,hz:1,bob:.08,pitch:.26,sink:.01,yaw:0,jaw:.3},wag:.9,id:1.2,lunge:.16,ix:(s,t)=>s.t("head",0,0,j(t*Et)*.2)});Qn("bear",{g:{S:1.6,duty:.42,lift:.16,order:nc,hz:1,bob:.08,pitch:.16,sink:.04,yaw:0,roll:.05,jaw:.4},lunge:.2,ad:.85,m:{roar:Tt(1.1,(s,t)=>{let e=fe(t,0,.28,.7,1);s.t("body",-.9*e).mv("body",0,.16*e,-.1*e);for(let i of["bl","br"]){let n=s.at(i+"2");s.reach(i,n[0],n[1],n[2]+.1*e,0,0,1)}s.t("fl0",-.5*e).t("fr0",-.5*e).t("neck",.5*e).t("head",-.3*e,j(t*30)*.06*e).t("jaw",.9*e)})}});Qn("goat",{g:{S:1.35,duty:.5,lift:.13,bob:.025,neck:.3,pitch:.04,jaw:0},nk:.7,lunge:.25,jaw:.1,m:{charge:Ae(.5,(s,t)=>{Ut.goat.walk.f(s,t),s.t("neck",.6).t("head",.5)})}});Qn("croc",{g:{S:.95,duty:.62,lift:.07,bob:.01,yaw:.2,roll:.05,pitch:.01,wide:1.25,jaw:.08},wide:1.25,wag:.3,nk:-.25,jaw:1.1,lunge:.3,ad:.8,fall:.18,m:{swim:Ae(1.4,(s,t)=>{let e=t*Et;s.t("body",0,j(e)*.12,0).t("chest",0,-j(e)*.2,0).t("neck",0,-j(e+.5)*.15,0);for(let i=0;i<4;i++)s.t("tail"+i,0,j(e-i*.9-.6)*.5,0);for(let i of["fl","fr","bl","br"])s.t(i+"0",.9,0,0)})}});Qn("toad",{g:{S:.95,duty:.5,lift:.1,order:{fl:0,fr:.04,bl:.5,br:.54},hz:1,bob:.08,pitch:.16,yaw:0,jaw:0},jaw:1,lunge:.2,nk:.1,fall:.2,ad:.9,ix:(s,t)=>s.sc("jaw",1+Hi(0,j(t*Et*2))*.22),m:{gulp:Tt(1,(s,t)=>{let e=fe(t,.05,.28,.4,.6),i=$((t-.5)*2);s.mv("body",0,.1*e,.25*e).t("body",-.3*e).t("head",-.5*e).t("jaw",.9*e).sc("body",1+.12*i,1+.1*i,1+.1*i);for(let n of["bl","br"]){let r=s.at(n+"2");s.reach(n,r[0],r[1],r[2],0,0,1)}}),full:Ae(1.2,(s,t)=>{s.sc("body",1.14+j(t*Et)*.03,1.1,1.1).mv("body",0,-.04,0).t("head",.1)})}});Qn("little",{g:{S:.6,duty:.5,lift:.07,bob:.03,roll:.12,pitch:.03,hz:2},id:1.4,lunge:.15,m:{roll:Ae(.5,(s,t)=>{s.t("body",t*Et,0,0).mv("body",0,.08,0);for(let e of["fl","fr","bl","br"])s.sc(e+"0",.3).sc(e+"1",.3)})}});Ut.littlea=Ut.littleb=Ut.little;var Zh=(s,t,e,i=.8)=>{s.t("wl0",0,0,j(t)*e).t("wr0",0,0,-j(t)*e).t("wl1",0,0,j(t-.9)*e*i).t("wr1",0,0,-j(t-.9)*e*i)},Qf=(s,t)=>$n(s,{walk:Ae(1,(e,i)=>{let n=i*Et,r=t.glide&&i>.55?0:1;Zh(e,n*t.f,t.k*(t.glide?.4+.6*r:1)),e.mv("body",0,-j(n*t.f)*.03,0).t("body",-.05+j(n)*.04,0,j(n)*.1).t("tail0",j(n*t.f)*.12).t("head",.1)},{S:0}),idle:Ae(3,(e,i)=>{e.t("wl0",.1,-1.15,-.5).t("wr0",.1,1.15,.5).t("wl1",0,-.5,0).t("wr1",0,.5,0).mv("body",0,-.16,0).t("body",-.35),e.t("head",.3,j(i*Et)>.3?.7:j(i*Et)<-.6?-.6:0,0)}),down:Ae(.5,(e,i)=>{Zh(e,i*Et,.3),e.mv("body",0,-.2,0).t("body",.2,0,j(i*Et)*.3)}),d1:Tt(.9,(e,i)=>{Zh(e,i*30,.4*(1-i)),e.t("root",i*3,i*5,0)}),die:["drop"]});Qf("swift",{f:3,k:1,glide:0});Qf("crow",{f:2,k:.95,glide:1});Ut.swift.d2=Ut.swift.d1;Ut.crow.d2=Ut.crow.d1;$n("moth",{walk:Ae(1,(s,t)=>{let e=t*Et*3;s.t("wl",0,0,.25+j(e)*.75).t("wr",0,0,-.25-j(e)*.75).t("vl",0,0,.1+j(e-.6)*.6).t("vr",0,0,-.1-j(e-.6)*.6).mv("body",0,-j(e)*.05,0).t("body",.25,j(t*Et)*.1,0).t("tail0",j(e)*.15)},{S:0}),d1:Tt(1,(s,t)=>{s.t("wl",0,0,.9).t("wr",0,0,-.9).t("root",0,t*7,.3)}),die:["drop"]});Ut.moth.idle=Ut.moth.down=Ut.moth.walk;Ut.moth.d2=Ut.moth.d1;$n("blot",{idle:Ae(1.8,(s,t)=>{let e=j(t*Et);s.sc("body",1+e*.04,1-e*.06,1+e*.04).t("head",0,e*.3,0).t("armL",0,0,e*.2).t("armR",0,0,-e*.2)}),walk:Ae(.9,(s,t)=>{let e=t*Et,i=j(e),n=Gi(e);s.sc("root",1+i*.1,1-i*.12,1+i*.16).mv("body",n*.03,0,i*.06).t("body",.14+i*.12,0,n*.1).t("head",-.1,n*.2,n*.1).t("armL",i*.7).t("armR",-i*.7)},{S:.55}),atk:Tt(.8,(s,t)=>{let e=$(t/.3),i=$((t-.3)/.14),n=$((t-.6)/.4),r=F(-e,1.4,i)*(1-n);s.t("body",r*.4).sc("body",1,1+e*.12*(1-i),1).t("armL",-1.6*e*(1-i)+r*.3).t("armR",-1.6*e*(1-i)+r*.3)},{hit:.44}),d1:Tt(.8,(s,t)=>{let e=$(t*1.4);s.sc("root",1+e*.9,1-e*.93,1+e*.9)}),die:["melt"]});Ut.blot.d2=Ut.blot.d1;Ut.blotlet=Ut.blot;Ze("juno",{id:3.2,st:{split:.08,wide:1.2,lean:-.02},pose:(s,t,e)=>{s.hold("armR",-.45,-.08,.1-e*.12,-1,.15,-.5).point("propR",.1,.1,1),s.hold("armL",.45,-.12,.1+e*.14,1,.15,-.5)},g:{S:1.05,duty:.62,lift:.1,lean:.06,bob:.045,hip:.09,sway:.06,twist:.18},wx:(s,t,e)=>s.t("skb0",.2+j(e*2)*.12),die:["back","back"],dd:1.8,m:{atk:ve(1.1,.44,[[0,[-.45,-.08,.1,.1,.1,1,0,0,0,0,.02]],[.28,[-.5,.12,-.2,.1,.1,1,.6,.6,-.08,.02,.08]],[.44,[-.08,.1,.55,.1,.1,1,-.5,-.6,.2,.05,.2]],[.6,[.02,.06,.5,.1,.1,1,-.55,-.6,.18,.05,.2]],[1,[-.45,-.08,.1,.1,.1,1,0,0,0,0,.02]]],{L:[[0,[.45,-.1,.1]],[.44,[.5,.1,-.16]],[1,[.45,-.1,.1]]]}),throw:Tt(1.3,(s,t)=>{let e=$(t/.4),i=$((t-.5)/.14),n=$((t-.78)/.22);zt(s,0,{yaw:F(-.9*e,1.1,i)*(1-n),split:.2,wide:1.35,sink:-.1*e*(1-n),lean:F(.4*e,-.1,i)*(1-n)}),s.t("chest",0,F(-.5*e,.8,i)*(1-n),0),s.hold("armR",F(-.3,-.6,i),F(-.16*e,.3,i)*(1-n)-.08*n,F(.4*e,.1,i),-1,0,-.3),s.hold("armL",F(.2,.62,i)*(1-n)+.45*n,F(-.16*e,.3,i)*(1-n)-.1*n,F(.4*e,.1,i),1,0,-.3),s.t("head",-.2*e,0,0)},{hit:.6}),jar:Tt(1.1,(s,t)=>{let e=$(t/.35),i=$((t-.42)/.12),n=$((t-.7)/.3);zt(s,0,{yaw:F(.6*e,-.4,i)*(1-n),split:.14,lean:F(-.16*e,.2,i)*(1-n)}),s.t("chest",0,F(.4*e,-.4,i)*(1-n),0),s.hold("armR",F(-.45,-.36,e)+i*.26*(1-n),F(-.08,.4,e)-.25*i-.2*n,F(.1,-.16,e)+.6*i-.4*n,-1,.1,-.3).point("propR",.1,.1,1),t>.5&&s.sc("propR",.01),s.hold("armL",.44,.04*e,.2,1,0,-.5)},{hit:.48}),roar:Tt(1.6,(s,t)=>{let e=fe(t,.05,.25,.8,1);zt(s,0,{split:.1,wide:1.4,lean:-.2*e}),s.t("chest",-.2*e,j(t*40)*.02*e,0).t("head",-.3*e),s.hold("armR",-.45-.15*e,.1*e-.08,.1,-1,0,-.4).hold("armL",.45+.15*e,.1*e-.08,.1,1,0,-.4)})}});Qn("snapper",{id:3.4,g:{S:.9,duty:.72,lift:.1,bob:.02,yaw:.05,roll:.05,pitch:.015,jaw:.05},wag:.2,nk:.15,jaw:1,lunge:.1,dd:2.2,fall:.3,ix:(s,t)=>s.t("tree0",j(t*Et)*.02,0,j(t*Et+1)*.03),wx:(s,t,e)=>s.t("tree0",j(e*2)*.04,0,j(e)*.05),m:{shell:Tt(4.2,(s,t)=>{let e=fe(t,0,.06,.92,1);s.mv("body",0,-.42*e,0).mv("neck",0,.02*e,-.55*e).mv("head",0,-.1*e,-.35*e).sc("neck",1-.15*e).t("body",0,0,j(t*60)*.012*e);for(let i of["fl","fr","bl","br"])s.sc(i+"0",1-.45*e).mv(i+"0",0,.2*e,0)}),snap:Tt(1.3,(s,t)=>{let e=$(t/.55),i=$((t-.62)/.09),n=$((t-.8)/.2);for(let r of["fl","fr","bl","br"]){let a=s.at(r+"2");s.reach(r,a[0],a[1],a[2],0,0,r[0]==="f"?-1:1)}s.mv("neck",0,.06*e*(1-i),F(-.3*e,.35,i)*(1-n)).t("neck",F(-.4*e,.2,i)*(1-n)).t("head",F(.3*e,-.1,i)*(1-n)).t("jaw",F(.9*e,0,i)*(1-n))},{hit:.7}),stomp:Tt(1.6,(s,t)=>{let e=$(t/.5),i=$((t-.6)/.1),n=$((t-.8)/.2),r=F(e,-.12,i)*(1-n);s.t("body",-.3*r).mv("body",0,.2*r,0);for(let a of["bl","br"]){let o=s.at(a+"2");s.reach(a,o[0],o[1],o[2],0,0,1)}for(let a of["fl","fr"]){let o=s.at(a+"2");s.reach(a,o[0],o[1]+.55*Hi(0,r),o[2]+.1*Hi(0,r),0,0,-1)}s.t("neck",.2*r).t("jaw",.6*e*(1-n))},{hit:.68}),wake:Tt(3,(s,t)=>{let e=1-$((t-.25)*1.6);s.mv("body",0,-.5*e,0).mv("neck",0,0,-.6*e).mv("head",0,-.1*e,-.35*e).t("body",0,0,j(t*50)*.02*(1-t));for(let i of["fl","fr","bl","br"])s.sc(i+"0",1-.5*e).mv(i+"0",0,.2*e,0)})}});Ut.snapper.throw=Ut.snapper.shell;Ut.snapper.roar=Ut.snapper.wake;Ze("otto",{id:2.8,st:{split:.1,wide:1.25,lean:.02},pose:(s,t,e)=>{s.hold("armR",-.36,.06,.24+e*.03,-1,-.3,-.3).point("propR",.2,.55,-.8,0,.7,.5),s.hold("armL",.5,-.12,.08+e*.15,1,.15,-.5)},g:{S:1.1,duty:.64,lift:.11,lean:.08,bob:.05,hip:.09,sway:.06,twist:.2},die:["face","face"],dd:1.9,m:{atk:ve(1.2,.46,[[0,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]],[.3,[-.5,.3,-.1,-.3,.7,-.7,.6,.6,-.14,0,.1]],[.46,[-.1,-.02,.5,.1,-.4,.9,-.4,-.5,.3,.08,.2]],[.66,[-.1,-.04,.48,.1,-.45,.9,-.4,-.5,.3,.08,.2]],[1,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]]],{two:.3}),hammer:ve(2.1,.76,[[0,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]],[.35,[-.24,.46,-.1,-.05,.9,-.5,.3,.3,-.24,.02,.1]],[.66,[-.2,.5,-.12,-.05,.9,-.6,.3,.3,-.3,.02,.1]],[.76,[-.08,-.12,.5,.02,-.45,.9,-.1,-.2,.5,.16,.24]],[.88,[-.08,-.12,.5,.02,-.45,.9,-.1,-.2,.48,.16,.24]],[1,[-.36,.06,.24,.2,.55,-.8,0,0,0,0,.02]]],{two:.3}),roar:Tt(1.8,(s,t)=>{let e=fe(t,.05,.25,.8,1);zt(s,0,{split:.12,wide:1.4,lean:-.16*e}),s.hold("armR",-.36,.1+.3*e,.1,-1,0,-.3).point("propR",-.1,1,-.1,0,0,-1),s.hold("armL",.5,.1*e,.1,1,0,-.4),s.t("head",-.26*e).t("visor",.9*$((t-.5)*3))})}});Ut.otto.ground=Ut.otto.hammer;{let s=Ut.otto.walk.f;Ut.otto.walk.f=(t,e,i)=>{s(t,e,i)}}var $h=(s,t,e=.55,i=.15)=>s.t("wl",0,-i-j(t)*e,0).t("wr",0,i+j(t)*e,0).t("vl",0,-i-j(t-.7)*e*.8,0).t("vr",0,i+j(t-.7)*e*.8,0),Zl=(s,t,e=0)=>{s.hold("armR",-.2-.1*e,0+.25*e,.12,-1,.2,-.4).hold("armL",.2+.1*e,0+.25*e,.12,1,.2,-.4),s.t("ant",j(t*Et)*.1)};$n("vesper",{idle:Ae(1.6,(s,t)=>{$h(s,t*Et*2),Zl(s,t),s.mv("root",0,j(t*Et)*.05,0).t("gown1",.15+j(t*Et)*.1).t("gown0",.1).t("legL",.3).t("legR",.4)}),walk:Ae(1.4,(s,t)=>{$h(s,t*Et*2,.6),Zl(s,t,.15),s.mv("root",0,j(t*Et)*.07,0).t("hips",.22).t("gown0",.25+j(t*Et)*.08).t("gown1",.3+j(t*Et-.6)*.16).t("head",-.16,j(t*Et)*.1,0).t("legL",.5).t("legR",.6)},{S:0}),dark:Tt(1.3,(s,t)=>{let e=$(t/.5),i=$((t-.68)/.12),n=$((t-.82)/.18),r=F(e,-.4,i)*(1-n);s.t("wl",0,-.9*r,0).t("wr",0,.9*r,0).t("vl",0,-.7*r,0).t("vr",0,.7*r,0),Zl(s,t,F(e*1.2,-.3,i)*(1-n)),s.mv("root",0,.2*r,0).t("head",-.25*r).t("gown1",.2)},{hit:.76}),d1:Tt(2,(s,t)=>{let e=$(t*1.2);$h(s,t*40,.3*(1-t),.4),s.t("root",1.2*e,t*2.5,0).mv("root",0,.1,0),Zl(s,t,.6)}),die:["drop"]});Ut.vesper.atk=Ut.vesper.throw=Ut.vesper.roar=Ut.vesper.dark;Ut.vesper.down=Ut.vesper.idle;Ut.vesper.d2=Ut.vesper.d1;Ze("boiler",{id:1.6,st:{split:.1,wide:1.1,sink:-.03},pose:(s,t,e)=>{let i=s.at("handL"),n=s.at("chest");s.hold("armR",-(i[0]-n[0]),i[1]-n[1]+.06,.42-e*.16,-1,.1,-.5),s.hold("armL",i[0]-n[0],i[1]-n[1]+.06,.42+e*.16,1,.1,-.5),s.t("claw0",-.2+j(t*Et)*.1).t("claw1",.2-j(t*Et)*.1).t("wheel",t*Et,0,0)},g:{S:1.35,duty:.68,lift:.16,lean:.06,bob:.05,hip:.08,sway:.07,twist:.12,strike:0,toe:.15,knee:.3},ct:.08,die:["back","back"],dd:2.4,ix:(s,t)=>s.mv("chest",0,j(t*Et*6)*.006,0),m:{atk:Tt(1.3,(s,t)=>{let e=$(t/.4),i=$((t-.44)/.12),n=$((t-.7)/.3);zt(s,0,{split:.2,yaw:F(-.4*e,.5,i)*(1-n),lean:F(-.1*e,.26,i)*(1-n)}),s.hold("armL",F(.95,.4,i)*(1-n)+.95*n,F(.5*e,-.1,i)*(1-n)-.3*n,F(.1,1,i)*(1-n)+.4*n,1,.2,-.4),s.hold("armR",-.95,-.2,.4,-1,.1,-.5),s.t("claw0",-.7*e*(1-i)).t("claw1",.7*e*(1-i))},{hit:.5}),grind:Tt(1.5,(s,t)=>{let e=$(t/.5),i=$((t-.62)/.1),n=$((t-.82)/.18);zt(s,0,{split:.2,yaw:F(.5*e,-.5,i)*(1-n),lean:F(-.1*e,.34,i)*(1-n)}),s.hold("armR",F(-1,-.2,i)*(1-n)-.95*n,F(.5*e,-.45,i)*(1-n)-.3*n,F(0,1.1,i)*(1-n)+.4*n,-1,.2,-.4),s.hold("armL",.95,-.2,.4,1,.1,-.5),s.t("handR",0,0,t*40)},{hit:.68}),coal:Tt(1,(s,t)=>{let e=fe(t,.1,.4,.6,1);zt(s,0,{split:.14,sink:-.12*e,lean:-.16*e}),s.hold("armR",-1,-.1+.2*e,.2,-1,0,-.4).hold("armL",1,-.1+.2*e,.2,1,0,-.4),s.t("doorl",0,1.6*e,0).t("doorr",0,-1.6*e,0)},{hit:.5}),heat:Tt(4.4,(s,t,e)=>{let i=fe(t,0,.08,.9,1);zt(s,0,{split:.14,sink:-.16*i,lean:.22*i}),s.t("head",.4*i,j(e*34)*.05*i,0).t("chest",j(e*50)*.012*i),s.hold("armR",-.8,-.62*i,.5,-1,.3,-.3).hold("armL",.8,-.62*i,.5,1,.3,-.3),s.t("doorl",0,2.2*ys(i),0).t("doorr",0,-2.2*ys(i),0).t("wheel",e*14,0,0)}),roar:Tt(2,(s,t)=>{let e=fe(t,.05,.3,.8,1);zt(s,0,{split:.12,lean:-.14*e}),s.hold("armR",-1.05,.3*e,.2,-1,0,-.4).hold("armL",1.05,.3*e,.2,1,0,-.4),s.t("head",-.2*e,j(t*60)*.04*e),s.t("claw0",-.7*e).t("claw1",.7*e).t("doorl",0,.5*e,0).t("doorr",0,-.5*e,0)})}});var ts=(s,t)=>{Ze(s,{...t,die:t.die}),Ut[s].dieh=Ut[s].d1,Ut[s].win=t.win?Ae(t.win[0],t.win[1]):Ut[s].idle};ts("emman",{id:3,st:{split:.06,yaw:.15,wide:1.15},pose:(s,t,e)=>{s.hold("armR",-.2,.05,.2+e*.02,-1,-.3,-.3).point("propR",-.05,.5,-.86,0,.8,.4),Zn(s,_s(e),{noR:1,x:.27})},g:{S:1.1,duty:.58,lift:.1,lean:.1,bob:.035,hip:.05},die:["face"],m:{atk:ve(.95,.46,fn(.46),{two:.24}),atk2:ve(.95,.46,Cr(.46),{two:.24}),cast:Tt(1.1,(s,t)=>{let e=fe(t,0,.3,.66,1);zt(s,0,{split:.2,sink:-.2*e,lean:.5*e}),s.hold("armL",.1,-.12*e,.3*e+.08,1,0,-.3),s.hold("armR",F(-.2,-.1,e),.05-.16*e,.2+.1*e,-1,0,-.3).point("propR",F(-.05,-.9,e),F(.5,0,e),F(-.86,.3,e)),s.t("head",-.2*e)},{hit:.45}),cast2:Tt(1.1,(s,t)=>{let e=fe(t,0,.2,.4,.55),i=fe(t,.45,.6,.82,1);zt(s,0,{split:.08,lean:-.1*e+.1*i}),s.hold("armL",F(.24,.05,e)-.1*i,.2*e+.14*i-.04,.1+.12*e+.32*i,1,.2,-.3),ws.shoulder(s,t,0),s.hold("armL",F(.24,.05,e)-.1*i,.2*e+.14*i-.04,.1+.12*e+.32*i,1,.2,-.3),s.t("head",-.14*e)},{hit:.55})},win:[1.6,(s,t)=>{let e=j(t*Et);zt(s,t,{split:.08}),s.hold("armR",-.22,.34+e*.04,.08,-1,.1,-.2).point("propR",-.1,1,.1),s.hold("armL",.3,.1,.1,1,0,-.4),s.t("head",-.16,0,e*.06)}]});ts("bourbon",{id:3.8,st:{split:.02,lean:.14,wide:1.2},hd:.06,pose:(s,t,e)=>{s.hold("armR",-.29,0,.2-e*.05,-1,-.1,-.5).point("propR",.03,.99,.12+e*.1,0,0,-1),s.hold("armL",.27,-.08,.1+e*.07,1,.1,-.6)},g:{S:.78,duty:.66,lift:.06,lean:.18,bob:.02,hip:.06,sway:.03},die:["sit"],m:{atk:ve(1,.46,[[0,[-.29,0,.2,.03,.99,.12,0,0,.12,0,.02]],[.28,[-.2,.28,.02,-.1,.8,-.5,.3,.3,-.1,0,.06]],[.46,[-.08,.05,.36,.06,.1,1,-.25,-.35,.28,.05,.12]],[.6,[-.08,.02,.34,.1,-.1,1,-.25,-.35,.28,.05,.12]],[1,[-.29,0,.2,.03,.99,.12,0,0,.12,0,.02]]],{two:.2,up:[0,.5,-1]}),cast:Tt(1.2,(s,t)=>{let e=$(t/.36),i=$((t-.4)/.1),n=$((t-.72)/.28),r=F(0,.32,e)-.36*i*(1-n)-.32*n;zt(s,0,{split:.12,wide:1.3,sink:-.1*i*(1-n),lean:F(.14-.3*e,.3,i)*(1-n)+.14*n}),s.hold("armR",-.1-.19*n,r,.3,-1,0,-.4).point("propR",0,1,.02,0,0,-1),s.hold("armL",.1+.17*n,r+.03-.08*n,.3-.2*n,1,0,-.4),s.t("head",-.3*e*(1-i))},{hit:.48})},win:[2,(s,t)=>{let e=j(t*Et);zt(s,t,{lean:.02}),s.hold("armR",-.29,.1,.2,-1,0,-.4).point("propR",.03,.99,.1,0,0,-1),s.hold("armL",.06,-.02+e*.02,.24,1,0,-.4),s.t("head",-.1+e*.06)}]});Ut.bourbon.cast2=Ut.bourbon.cast;var $l=(s,t,e,i)=>s.point("propR",t,e,i,0,i>0?1:-.4,i>0?-.4:1);ts("harry",{id:3.6,st:{split:.04,yaw:-.1},pose:(s,t,e)=>{s.hold("armR",-.22,0,.16,-1,-.2,-.5),$l(s,-.18,.78,.6+e*.03),Zn(s,_s(e),{noR:1})},g:{S:1.12,duty:.57,lift:.09,lean:.08,bob:.03,hip:.04},wx:(s,t,e)=>s.t("lamp",j(e*2)*.2,0,j(e)*.2),ix:(s,t)=>s.t("lamp",0,0,j(t*Et)*.14),die:["back"],m:{atk:Tt(.95,(s,t)=>{let e=$(t/.3),i=$((t-.32)/.12),n=$((t-.62)/.38);zt(s,0,{split:.12,yaw:F(.3*e,-.15,i)*(1-n),lean:F(-.12*e,.14,i)*(1-n)}),s.hold("armR",-.2,F(.06+.18*e,.06,i)*(1-n),F(.12-.12*e,.34,i)*(1-n)+.16*n,-1,0,-.4),$l(s,-.1,F(.78,.3,i)*(1-n)+.78*n,F(.6-1.3*e,1,i)*(1-n)+.6*n),s.t("rod",F(-.4*e,.3,i)*(1-n)),s.hold("armL",.14,0,.24,1,0,-.4)},{hit:.42}),cast:Tt(2.4,(s,t,e)=>{let i=$(t/.12),n=$((t-.13)/.06),r=fe(t,.22,.3,.86,1);zt(s,0,{split:.2,wide:1.3,sink:-.08*r,lean:F(-.16*i,.2,n)*(1-r)-.34*r,dz:-.06*r}),s.hold("armR",-.14,F(.24*i,.06,n)+.08*r,F(0,.36,n)-.12*r,-1,0,-.4),$l(s,-.05,F(.9,.35,n)+.45*r,F(-.6,1,n)-.35*r),s.t("rod",.55*r+j(e*22)*.04*r);let a=e*16;s.hold("armL",.02+Gi(a)*.04*r,.06+j(a)*.05*r,.28-.1*r,1,0,-.4),s.t("head",.1*r)},{hit:.2}),cast2:Tt(1.1,(s,t)=>{let e=$(t/.4),i=$((t-.42)/.16),n=$((t-.74)/.26);zt(s,0,{split:.14,sink:-.08*e*(1-n),lean:F(.3*e,-.16,i)*(1-n)}),s.hold("armR",-.18,F(-.1*e,.34,i)*(1-n),.24,-1,0,-.4),$l(s,0,F(-.35*e+.3,1,i)*(1-n)+.78*n,.8),s.hold("armL",.18,F(-.1*e,.3,i)*(1-n),.24,1,0,-.4)},{hit:.5})}});var yx=(s,t,e)=>{s.hold("armR",-.24,-.06,.02-e*.14,-1,.1,-.6).point("propR",-.2,-.3,-.9),s.hold("armL",.24,-.06,.02+e*.14,1,.1,-.6).point("propL",.2,-.3,-.9)};ts("shade",{id:3.4,st:{yaw:-.3,split:.12,sink:-.06,lean:.12},hd:-.06,pose:yx,ix:(s,t)=>s.t("crowh",0,j(t*Et)>.4?.8:-.3,0),g:{S:1.4,duty:.5,lift:.1,lean:.3,bob:.015,sink:.07,twist:.2},die:["crumple"],m:{atk:Tt(.62,(s,t)=>{let e=$((t-.08)/.26),i=$((t-.36)/.22),n=$((t-.68)/.32);zt(s,0,{yaw:F(.6,-.5,e)*(1-n)+i*.7*(1-n),split:.16,sink:-.08,lean:.16}),s.t("chest",0,(F(.4,-.5,e)+i*.9)*(1-n),0),s.hold("armR",F(-.36,.06,e)-.3*n,.06,F(-.06,.36,e)-.3*n,-1,0,-.4).point("propR",F(-.9,.9,e),.1,.5),s.hold("armL",F(.36,-.06,i)+.3*n,.06,F(-.06,.36,i)-.3*n,1,0,-.4).point("propL",F(.9,-.9,i),.1,.5)},{hit:.3}),cast:Tt(1.25,(s,t)=>{let e=$(t/.14),i=$((t-.8)/.06),n=$((t-.92)/.08);zt(s,0,{split:.24,sink:-.14*e,lean:F(.35*e,.5,i)}),s.t("root",0,e*Et*(1-i)*.8,0),s.hold("armR",-.05,F(.1,-.06,i),F(.2,.36,i),-1,0,-.3).point("propR",.1,F(.5,-.6,i),.8),s.hold("armL",.05,F(.1,-.06,i),F(.2,.36,i),1,0,-.3).point("propL",-.1,F(.5,-.6,i),.8)},{hit:.84}),cast2:Tt(1.1,(s,t)=>{let e=fe(t,0,.3,.7,1);zt(s,0,{split:.06,lean:-.1*e}),s.hold("armR",-.24-.12*e,-.06+.32*e,.04,-1,.1,-.3).point("propR",-.4,.8,.2),s.hold("armL",.24+.12*e,-.06+.32*e,.04,1,.1,-.3).point("propL",.4,.8,.2),s.t("head",-.24*e).t("crow",-.4*e)},{hit:.4})}});ts("william",{id:2.4,st:{split:.03,shift:.012,roll:-.03},pose:(s,t,e)=>{s.hold("armR",-.21,.03,.15+e*.02,-1,-.3,-.4).point("propR",.05,.6,-.75),s.hold("armL",.22,-.06,.14+e*.08,1,.1,-.5).point("propL",.2,0,1)},ix:(s,t)=>s.t("greg",0,j(t*Et*2)*.3,j(t*Et)*.15),g:{S:1.12,duty:.55,lift:.11,lean:.1,bob:.04,twist:.16},wx:(s,t,e)=>s.t("greg",j(e*2)*.1).mv("greg",0,Rr(j(e))*.015,0),die:["sit"],m:{atk:Tt(.75,(s,t)=>{let e=$(t/.28),i=$((t-.3)/.12),n=$((t-.6)/.4);zt(s,0,{yaw:F(-.5*e,.4,i)*(1-n),split:.1,lean:F(-.08*e,.16,i)*(1-n)}),s.t("chest",0,F(-.4*e,.4,i)*(1-n),0),s.hold("armL",F(.22+.12*e,.04,i)*(1-n)+.22*n,F(-.06+.3*e,.08,i)*(1-n)-.06*n,F(.14-.2*e,.38,i)*(1-n)+.14*n,1,0,-.4).point("propL",.2,.1,1),t>.4&&t<.8&&s.sc("cog",.01).sc("propL",.01),s.hold("armR",-.21,.03,.15,-1,-.3,-.4).point("propR",.05,.6,-.75)},{hit:.4}),cast:Tt(1,(s,t)=>{let e=fe(t,0,.22,.4,.55),i=fe(t,.42,.56,.84,1);zt(s,0,{split:.08,sink:-.08*e,lean:.24*e+.08*i}),s.hold("armL",.06+.08*i,.04-.1*e+.16*i,.24+.16*i,1,0,-.4),s.sc("propL",.01),s.hold("armR",-.21,.03,.15,-1,-.3,-.4).point("propR",.05,.6,-.75),t>.4&&s.sc("greg",.01),s.t("head",.2*e-.06*i)},{hit:.45}),cast2:Tt(1.2,(s,t)=>{let e=$(t/.2),i=j(ge((t-.2)/.6)*Et*2),n=$((t-.84)/.16),r=e*(1-n);zt(s,0,{split:.1,lean:-.06*r}),s.hold("armR",-.21+.1*r+i*.06*r,.03+.26*r,.15+.06*r,-1,0,-.3).point("propR",.05+i*.7*r,.6+.3*r,-.75+.75*r),s.hold("armL",.1,.24*r,.2,1,0,-.3),s.t("head",-.18*r)},{hit:.5})},win:[1,(s,t)=>{let e=Rr(j(t*Bi*2));zt(s,t),s.mv("root",0,e*.07,0),s.hold("armR",-.22,.32,.06,-1,.1,-.2).point("propR",0,1,0),s.hold("armL",.06,.02,.22,1,0,-.4),s.t("greg",0,0,j(t*Et*2)*.3).mv("greg",0,e*.03,0)}]});var Qh=s=>s.sc("open",.2,.2,1.15);ts("mae",{id:2.8,st:{split:.06,turn:.35,roll:.03},pose:(s,t,e)=>{Qh(s),s.hold("armR",-.18,.05,.16+e*.02,-1,-.3,-.4).point("propR",.06,.5,-.86),Zn(s,_s(e),{noR:1,k:.11})},g:{S:1.3,duty:.5,lift:.13,lean:.12,bob:.045,twist:.18,sink:.02},die:["spin"],m:{atk:Tt(.72,(s,t)=>{let e=$((t-.06)/.5),i=fe(t,.02,.16,.6,.85);zt(s,0,{split:.1}),s.t("root",0,-e*Et,0),s.sc("open",F(.2,1,i),F(.2,1,i),F(1.15,1,i)),s.hold("armR",-.2,.04,.18+.1*i,-1,0,-.4).point("propR",F(.06,-.35,i),F(.5,.1,i),F(-.86,.93,i)),s.hold("armL",.32,.06,-.06,1,0,-.4)},{hit:.36}),atk2:ve(.6,.4,ka(.4),{x:s=>Qh(s)}),cast:Tt(1.05,(s,t)=>{let e=$(t/.14),i=$((t-.8)/.1),n=$((t-.92)/.08);s.sc("open",F(.2,1,e)*(1-n*.8),F(.2,1,e)*(1-n*.8),1),s.mv("root",0,0,0).t("root",0,-t*Et*2,0),s.hold("armR",-.06,.34-.2*i,.06+.2*i,-1,.2,0).point("propR",.02,F(1,.15,i),F(.02,1,i),0,0,-1),s.hold("armL",.3,.1,-.04,1,0,-.3),s.t("legL",-.7*(1-i)).t("shinL",1.1*(1-i)).t("legR",.2*(1-i)).t("shinR",.5*(1-i))},{hit:.88}),cast2:Tt(1.75,(s,t)=>{let e=$(t/.14),i=$((t-.16)/.06),n=$((t-.9)/.08);zt(s,0,{yaw:F(.6*e,-.4,i)*(1-n),split:.14,lean:.12*i*(1-n)}),s.hold("armR",F(-.3,0,i)-.18*n,.08,F(-.06,.38,i)-.2*n,-1,0,-.4).point("propR",F(-.8,.1,i),.1,F(.2,1,i)),t>.2&&t<.92?s.sc("propR",.01).sc("open",.01):Qh(s),s.hold("armL",.28,.04,0,1,0,-.4)},{hit:.2})},win:[2.2,(s,t)=>{zt(s,t,{split:.04,roll:.04}),s.hold("armR",-.12,.16,.16,-1,0,-.3).point("propR",.1,.9,-.42).t("open",0,0,t*Et),s.hold("armL",.2,-.04,.12,1,.1,-.5),s.t("head",0,j(t*Et)*.1,.08)}]});ts("kalpe",{id:3.8,st:{yaw:.4,split:.14,sink:-.05,wide:1.2},hd:.06,pose:(s,t,e)=>{s.hold("armR",-.27,-.08,-.02-e*.02,-1,.1,-.6).point("propR",-.2,-.25,-.95),s.hold("armL",.2,-.08,.1+e*.03,1,.1,-.6)},g:{S:1.6,duty:.42,lift:.13,lean:.42,bob:.02,sink:.07,twist:.1,toe:1},die:["crumple"],m:{atk:ve(.6,.38,[[0,[-.27,-.08,-.02,-.2,-.25,-.95,0,0,.06,.03,.02]],[.22,[.12,-.02,.1,.8,-.1,-.6,-.6,-.5,.1,.08,.06]],[.38,[-.1,.06,.38,0,.05,1,.1,.1,.22,.08,.2]],[.52,[-.36,.08,.1,-.95,.1,.1,.6,.6,.14,.06,.18]],[1,[-.27,-.08,-.02,-.2,-.25,-.95,0,0,.06,.03,.02]]]),atk2:ve(.6,.4,fn(.4),{two:-.08}),cast:Tt(1,(s,t)=>{let e=fe(t,0,.12,.8,.92),i=$((t-.84)/.16);zt(s,0,{split:.22,sink:-.12*e,lean:.3*e}),s.hold("armR",-.2,.04,.22*e,-1,0,-.4).point("propR",-.95,.05,.3),s.hold("armL",.02,.1*e,.24,1,0,-.3)},{hit:.4}),cast2:Tt(.8,(s,t)=>{let e=$(t/.3),i=$((t-.32)/.12),n=$((t-.6)/.4);zt(s,0,{yaw:F(-.4*e,.35,i)*(1-n),split:.14,sink:-.06,lean:.1*i*(1-n)}),s.hold("armL",F(.02,.36,i)*(1-n)+.2*n,F(.12*e,0,i)*(1-n)-.08*n,.28-.16*n,1,0,-.4),s.hold("armR",-.27,-.08,-.02,-1,.1,-.6).point("propR",-.2,-.25,-.95)},{hit:.4})},win:[2.6,(s,t)=>{zt(s,t,{split:.03}),s.hold("armR",-.2,.04,.18,-1,0,-.4).point("propR",.9,-.1,.2),s.hold("armL",.14,0,.2,1,0,-.4),s.t("head",.22,0,0)}]});var Ql=(s,t,e,i,n,r,a)=>s.hold("armR",t,e,i,-1,-.1,-.4).point("propR",n,r,a);ts("calli",{id:3,st:{split:.02},pose:(s,t,e)=>{Ql(s,-.2,.04,.15+e*.02,.1,.6,-.8),s.hold("armL",.16,-.02,.18+e*.04,1,0,-.5)},g:{S:1.05,duty:.55,lift:.1,lean:.08,bob:.035},wx:(s,t,e)=>s.t("book",0,0,j(e)*.1),die:["sit"],m:{atk:Tt(1,(s,t)=>{let e=t*Et*1.25,i=fe(t,0,.12,.7,1);zt(s,0,{split:.08,yaw:j(e)*.25*i}),Ql(s,-.16+j(e)*.16*i,.08+Gi(e)*.14*i,.15+.16*i,j(e)*.5*i+.1,.6-.5*i+Gi(e)*.3*i,-.8+1.7*i),s.hold("armL",.14,.02,.22,1,0,-.4)},{hit:.42}),cast:Tt(1.3,(s,t)=>{let e=$(t/.32),i=$((t-.34)/.22),n=$((t-.74)/.26),r=1-n;zt(s,0,{yaw:F(.8*e,-.8,i)*r,split:.18,sink:-.14*e*r,lean:.3*e*r}),s.t("chest",0,F(.5*e,-.6,i)*r,0),Ql(s,F(-.36,.14,i)*r-.2*n,-.06*r+.04*n,F(0,.3,i)*r+.15*n,F(-.8,.8,i)*r+.1*n,-.45*r+.6*n,.6*r-.8*n),s.hold("armL",.26,.1*e*r,-.02,1,0,-.4)},{hit:.42}),cast2:Tt(.6,(s,t)=>{let e=$(t);zt(s,0),s.mv("root",0,-1.1*e,0).t("root",0,e*3,0),s.hold("armR",-.1,.3,.08,-1,0,0).point("propR",0,1,0),s.hold("armL",.1,.3,.08,1,0,0)},{hit:.6})},win:[2.4,(s,t)=>{zt(s,t);let e=t*Et;Ql(s,-.12+j(e)*.08,.14+Gi(e*2)*.05,.24,.1,.3,.9),s.hold("armL",.1,.02,.22,1,0,-.4),s.t("head",.06,0,.06)}]});ts("henry",{id:3.8,st:{split:.05,wide:1.2,lean:-.02},pose:(s,t,e)=>{s.hold("armR",-.34,.03,.18-e*.04,-1,-.1,-.5).point("propR",0,1,.08+e*.08,0,0,-1),s.hold("armL",.3,-.1,.1+e*.08,1,.1,-.6)},g:{S:1,duty:.62,lift:.08,lean:.03,bob:.025,hip:.05,sway:.025},die:["sit"],m:{atk:ve(1,.46,Cr(.46),{two:.26,up:[0,.6,-.8]}),atk2:ve(.95,.44,ka(.44),{two:.26,up:[0,1,-.1]}),cast:Tt(1.5,(s,t)=>{let e=$(t/.4),i=$((t-.52)/.1),n=$((t-.8)/.2),r=F(.03,.4,e)*(1-n)-.44*i*(1-n)+.03*n;zt(s,0,{split:.14,wide:1.3,sink:-.12*i*(1-n),lean:F(-.18*e,.24,i)*(1-n)}),s.hold("armR",-.1-.24*n,r,.28,-1,0,-.4).point("propR",0,1,.02,0,0,-1),s.hold("armL",.1+.2*n,r+.02-.12*n,.28-.18*n,1,0,-.4),s.t("head",-.34*e*(1-i))},{hit:.58}),cast2:Tt(1.2,(s,t)=>{let e=fe(t,0,.3,.72,1);zt(s,0,{split:.06,lean:-.1*e}),s.hold("armR",-.34+.1*e,.03+.33*e,.18,-1,0,-.4).point("propR",0,1,.02,0,0,-1),s.hold("armL",.3+.1*e,-.1+.3*e,.14,1,0,-.4),s.t("head",-.22*e)},{hit:.4})}});for(let s of["sniper","ken"])Ut[s].dieh=Ut[s].d1=Ut[s].d2=Ut[s].die;$n("log",{});var{random:is,sin:Lr,cos:tp,min:Ys,max:_x,PI:sc,floor:ep,sqrt:ip,abs:wx}=Math,es=(s,t)=>s+is()*(t-s),Sx={transparent:!0,blending:qn,blendEquation:hn,blendSrc:dn,blendDst:Cn,blendSrcAlpha:Vs,blendDstAlpha:Cn,depthWrite:!1},Pr={smoke:0,dust:3,spark:4,glow:5,star:6,flame:7,drop:9,splash:10,splat:11,wisp:12,leaf:13,maple:14,feather:15,snow:16,petal:17,coin:18,chip:19,splint:20,paper:21,ring:22,heal:23,bolt:24,rain:25,bird:26,ember:27,bubble:28,slash:29,rag:30,mark:31},Mx={},rc=s=>Mx[s]??=[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)/255),Ex="precision highp float; uniform mat4 uView, uProj; in vec2 position; in vec4 iA, iB; out vec2 vUV; flat out vec4 vB; void main(){ vec3 R = vec3(uView[0][0], uView[1][0], uView[2][0]), U = vec3(uView[0][1], uView[1][1], uView[2][1]); vUV = position * .5 + .5; vB = iB; vec3 w = iA.xyz + R * position.x * iA.w + U * position.y * (iB.z > 1.5 ? .075 : .05); gl_Position = uProj * uView * vec4(w, 1); gl_Position.z -= .02 * gl_Position.w; }",Tx="precision highp float; in vec2 vUV; flat in vec4 vB; out vec4 o; void main(){ vec2 px = fwidth(vUV); vec2 e = smoothstep(vec2(0), px * 1.2, vUV) * smoothstep(vec2(0), px * 1.2, 1. - vUV); vec2 b = px * 1.1; float in1 = step(b.x, vUV.x) * step(vUV.x, 1. - b.x) * step(b.y, vUV.y) * step(vUV.y, 1. - b.y); float f = (vUV.x - b.x) / (1. - 2. * b.x); vec3 good = vB.z < .5 ? mix(vec3(.80, .20, .12), vec3(.93, .44, .16), smoothstep(.2, .9, vB.x)) : vB.z < 1.5 ? vec3(.42, .72, .28) : vec3(.95, .74, .26); vec3 c = f < vB.x ? good * (.78 + .4 * vUV.y) : f < vB.y ? vec3(.95, .9, .8) : vec3(.10, .08, .07); c = mix(vec3(.05, .04, .035), c, in1); o = vec4(c, 0.) * e.x * e.y * vB.w + vec4(0, 0, 0, 1) * e.x * e.y * vB.w * .92; }",ac=class{constructor(t,e){this.G=t,this.W=e,this.max=[320,520,800,1100][t.q],this.p=[],this.free=[],this.m=[],this.rib=[],this.scale=[.45,.7,1,1][t.q],this.t=0;let i=()=>{let o=new bs;return o.setAttribute("position",new $t(new Float32Array([-1,-1,1,-1,1,1,-1,-1,1,1,-1,1]),2)),o.boundingSphere=new li(new W,1e6),o.instanceCount=0,o},n=(o,l,c)=>{let h={};for(let d of l)h[d]=new kn(new Float32Array(c*4),4),h[d].setUsage(Kn),o.setAttribute(d,h[d]);return h},r=(o,l,c,h,d={})=>{let u=new He(o,t.mat(l,c,{...Sx,...d}));return u.frustumCulled=!1,u.matrixAutoUpdate=!1,u.renderOrder=h,t.scene.add(u),(this.meshes??=[]).push(u),u};this.pg=i(),this.pa=n(this.pg,["iA","iB","iC"],this.max),r(this.pg,Of,Bf,30),this.mg=i(),this.ma=n(this.mg,["iA","iB","iC"],200),r(this.mg,Vf,Wf,12),this.bg=i(),this.ba=n(this.bg,["iA","iB"],160),r(this.bg,Ex,Tx,40,{depthTest:!0}),this.RN=2400,this.rg=new We,this.rp=new Float32Array(this.RN*3),this.rc=new Float32Array(this.RN*4),this.ru=new Float32Array(this.RN*2),this.ri=new Uint16Array(this.RN*3);for(let[o,l,c]of[["position",this.rp,3],["aC",this.rc,4],["aUV",this.ru,2]]){let h=new $t(l,c);h.setUsage(Kn),this.rg.setAttribute(o,h)}let a=new $t(this.ri,1);a.setUsage(Kn),this.rg.setIndex(a),this.rg.boundingSphere=new li(new W,1e6),r(this.rg,Gf,Hf,31,{side:ci}),this.bars=[]}puff(t,e,i,n){if(this.p.length>=this.max)if(n.keep)this.p.shift();else return;let r=rc(n.c||"#ffffff");this.p.push({x:t,y:e,z:i,vx:n.vx||0,vy:n.vy||0,vz:n.vz||0,g:n.g||0,d:n.d||0,t:0,L:n.L||1,s0:n.s??.3,s1:n.s1??n.s??.3,r:r[0],gg:r[1],b:r[2],c1:n.c1?rc(n.c1):null,a:n.a??1,k:n.k||0,add:n.add||0,an:n.an??is()*6.28,sp:n.sp??0,st:n.st??1,fl:n.fl,floor:n.floor,dir:n.dir,fi:n.fi??.1,fo:n.fo??.5,wind:n.wind||0,home:n.home,sway:n.sway||0})}n(t){let e=t*this.scale;return ep(e)+(is()<e%1?1:0)}burst(t,e,i,n,r){for(let a=this.n(n);a>0;a--){let o=is()*sc*2,l=es(r.v0??.5,r.v1??2),c=es(r.u0??.3,r.u1??2);this.puff(t+tp(o)*(r.r||0)*is(),e+(r.dy||0)*is(),i+Lr(o)*(r.r||0)*is(),{...r,vx:tp(o)*l+(r.bx||0),vz:Lr(o)*l+(r.bz||0),vy:c,L:r.L*es(.7,1.3),s:(r.s??.3)*es(.7,1.3),s1:(r.s1??r.s??.3)*es(.7,1.3),k:r.k2?r.k+ep(is()*r.k2):r.k,sp:(r.sp||0)*es(-1,1)})}}dust(t,e,i=6,n=1,r="#b8a184"){let a=this.W.y(t,e);this.burst(t,a+.08,e,i,{r:.2*n,v0:.4*n,v1:1.5*n,u0:.15,u1:.7*n,L:.8,s:.16*n,s1:.5*n,c:r,a:.55,k:0,k2:4,d:2.6,sp:.7,fi:.06})}sparks(t,e,i,n=7,r="#ffd27a",a=4){this.burst(t,e,i,n,{v0:a*.4,v1:a,u0:.5,u1:a*.8,L:.32,s:.05,s1:.02,st:4.5,c:r,k:4,add:1,g:9,dir:1,fi:0,fo:.3})}chips(t,e,i,n=5,r="#9a9080",a=.07,o=19){this.burst(t,e,i,n,{v0:.8,v1:2.6,u0:1.5,u1:4,L:1,s:a,s1:a,c:r,k:o,g:11,sp:9,floor:1,fo:.25,fi:0})}flash(t,e,i,n=.8,r="#fff0c8",a=.14){this.puff(t,e,i,{L:a,s:n*.6,s1:n,c:r,k:6,add:1,fi:0,fo:.9,keep:1}),this.puff(t,e,i,{L:a*1.5,s:n*.9,s1:n*1.3,c:r,k:5,add:1,a:.55,fi:0,fo:.9})}slash(t,e,i,n,r=.7,a="#ffffff"){this.puff(t,e,i,{L:.2,s:r,s1:r*1.35,c:a,k:29,add:.6,an:n,sp:-4,fi:0,fo:.8,keep:1})}splash(t,e,i,n=6,r="#bfe4ea",a=1){this.burst(t,e,i,n,{v0:.3*a,v1:1.4*a,u0:1.5*a,u1:3.4*a,L:.55,s:.06*a,s1:.03,c:r,k:9,g:10,fi:0,dir:1,st:1.4}),this.puff(t,e+.16*a,i,{L:.4,s:.3*a,s1:.55*a,c:r,k:10,a:.8,an:0,fi:0,fo:.7}),this.mark(t,i,{k:4,s:.7*a,c:r,a:.5,L:.7})}ink(t,e,i,n=6,r=1){this.burst(t,e,i,n,{v0:.4*r,v1:1.8*r,u0:.8,u1:2.6*r,L:.6,s:.08*r,s1:.04,c:"#10131f",c1:"#26355c",k:11,g:9,sp:3,fi:0}),this.burst(t,e,i,n*.6,{v0:.2,v1:.7,u0:.4,u1:1,L:.9,s:.18*r,s1:.42*r,c:"#141826",k:12,a:.7,d:2,sp:1})}boom(t,e,i,n=1){this.flash(t,e+.3,i,1.6*n,"#ffd9a0",.18),this.burst(t,e+.2,i,10*n,{v0:.6,v1:2.4*n,u0:.6,u1:2.6*n,L:.5,s:.3*n,s1:.6*n,c:"#ffb050",c1:"#a8300c",k:7,k2:2,add:.8,d:3,sp:1,fi:0}),this.burst(t,e+.2,i,9*n,{v0:.4,v1:1.6*n,u0:.5,u1:1.7*n,L:1.5,s:.3*n,s1:1*n,c:"#4a423c",a:.7,k:0,k2:4,d:1.8,sp:.5}),this.chips(t,e+.2,i,6*n,"#6a5a4a",.08*n),this.sparks(t,e+.3,i,8*n,"#ffb050",6*n),this.mark(t,i,{k:4,s:1.7*n,c:"#ffe0b0",a:.7,L:.4}),this.mark(t,i,{k:1,s:.9*n,c:"#1c1612",a:.6,L:7})}mark(t,e,i){let n={x:t,z:e,y:i.y??this.W.y(t,e),s:i.s??1,c:rc(i.c||"#ffffff"),a:i.a??1,k:i.k??0,an:i.an??0,L:i.L??1,t:0,seed:i.seed??is()*9,w:i.w??1,hold:i.hold};return this.m.length>150&&this.m.shift(),this.m.push(n),n}ribbon(t,e,i,n=.25,r={}){let a={pts:t,w:e,c:rc(i),L:n,t:0,a:r.a??1,add:r.add??1,taper:r.taper??1,live:r.live,max:r.max||14};return this.rib.push(a),a}bolt(t,e,i="#bfe6ff",n=.07){let r=[];for(let o=0;o<=9;o++){let l=o/9,c=Lr(l*sc)*.28;r.push([t[0]+(e[0]-t[0])*l+es(-c,c),t[1]+(e[1]-t[1])*l+es(-c,c)*.8+Lr(l*sc)*.25,t[2]+(e[2]-t[2])*l+es(-c,c)])}this.ribbon(r,n,i,.22,{taper:0}),this.ribbon(r.map(o=>[...o]),n*3.2,"#5fa8e8",.16,{a:.5,taper:0})}bar(t,e,i,n,r,a,o,l=1){this.bars.push([t,e,i,n,r,a,o,l])}update(t){this.t+=t;let{pa:e,ma:i,ba:n}=this,r=this.G.U.uWind.value,a=0,o=e.iA.array,l=e.iB.array,c=e.iC.array,h=0;for(let d=0;d<this.p.length;d++){let u=this.p[d];u.t+=t;let f=u.t/u.L;if(f>=1)continue;if(this.p[h++]=u,u.vy-=u.g*t,u.d){let y=Math.exp(-u.d*t);u.vx*=y,u.vy*=y,u.vz*=y}if(u.home){let y=u.home,T=f*f*9*t;u.x+=(y[0]-u.x)*T,u.y+=(y[1]-u.y)*T,u.z+=(y[2]-u.z)*T}if(u.x+=(u.vx+u.wind*r.x*14+(u.sway?Lr(u.t*3+u.an)*u.sway:0))*t,u.y+=u.vy*t,u.z+=(u.vz+u.wind*r.y*14)*t,u.an+=u.sp*t,u.floor){let y=this.W.y(u.x,u.z)+u.s0*.4;u.y<y&&(u.y=y,wx(u.vy)>1?(u.vy*=-.38,u.vx*=.6,u.vz*=.6,u.sp*=.5):(u.vy=0,u.vx=u.vz=0,u.sp=0))}let p=1-(1-f)*(1-f),b=u.s0+(u.s1-u.s0)*p,m=u.a*Ys(1,u.fi?f/u.fi:1)*(f>1-u.fo?(1-f)/u.fo:1),g=a++*4;o[g]=u.x,o[g+1]=u.y,o[g+2]=u.z,o[g+3]=b;let v=u.c1;v?(l[g]=u.r+(v[0]-u.r)*f,l[g+1]=u.gg+(v[1]-u.gg)*f,l[g+2]=u.b+(v[2]-u.b)*f):(l[g]=u.r,l[g+1]=u.gg,l[g+2]=u.b),l[g+3]=m;let _=u.an;if(u.dir){let y=this.G.U.uView.value.elements,T=u.vx*y[0]+u.vy*y[4]+u.vz*y[8],w=u.vx*y[1]+u.vy*y[5]+u.vz*y[9];_=Math.atan2(w,T)-sc/2}c[g]=_,c[g+1]=u.k,c[g+2]=u.add,c[g+3]=u.st}this.p.length=h,this._up(this.pg,e,a),a=0,h=0;{let d=i.iA.array,u=i.iB.array,f=i.iC.array;for(let p of this.m){if(p.t+=t,p.t>=p.L&&!p.hold)continue;this.m[h++]=p;let b=Ys(1,p.t/p.L),m=a++*4;if(a>200)break;let g=p.hold||p.k===4?p.a:p.k===2||p.k===5?p.a*Ys(1,p.t*9)*(.75+.25*Lr(p.t*16)):p.a*Ys(1,p.t*12)*Ys(1,(1-b)*3);d[m]=p.x,d[m+1]=p.y,d[m+2]=p.z,d[m+3]=p.s,u[m]=p.c[0],u[m+1]=p.c[1],u[m+2]=p.c[2],u[m+3]=g,f[m]=p.an,f[m+1]=p.k,f[m+2]=p.k===4?ip(b):p.seed,f[m+3]=p.w}this.m.length=h,this._up(this.mg,i,Ys(a,200))}a=0;{let d=n.iA.array,u=n.iB.array;for(let f of this.bars){if(a>=160)break;let p=a++*4;d[p]=f[0],d[p+1]=f[1],d[p+2]=f[2],d[p+3]=f[3],u[p]=f[4],u[p+1]=f[5],u[p+2]=f[6],u[p+3]=f[7]}this.bars.length=0,this._up(this.bg,n,a)}this._ribs(t)}_up(t,e,i){t.instanceCount=i;for(let n in e)e[n].clearUpdateRanges(),e[n].addUpdateRange(0,i*4),e[n].needsUpdate=i>0}_ribs(t){let e=this.G.cam.position,{rp:i,rc:n,ru:r,ri:a,RN:o}=this,l=0,c=0;this.rib=this.rib.filter(h=>{if(h.live){if(h.t<0)return!1}else h.t+=t;return h.t<h.L});for(let h of this.rib){let d=h.pts,u=d.length;if(u<2||l+u*2>o)continue;let f=h.live?1:1-h.t/h.L;for(let p=0;p<u;p++){let b=d[p],m=d[_x(0,p-1)],g=d[Ys(u-1,p+1)],v=g[0]-m[0],_=g[1]-m[1],y=g[2]-m[2],T=e.x-b[0],w=e.y-b[1],x=e.z-b[2],E=_*x-y*w,C=y*T-v*x,k=v*w-_*T,I=ip(E*E+C*C+k*k)||1,D=p/(u-1),P=h.w*(h.taper?D:1)*(h.live?1:.4+.6*f)/I;E*=P,C*=P,k*=P;for(let N of[-1,1])i[l*3]=b[0]+E*N,i[l*3+1]=b[1]+C*N,i[l*3+2]=b[2]+k*N,n[l*4]=h.c[0],n[l*4+1]=h.c[1],n[l*4+2]=h.c[2],n[l*4+3]=h.a*f*(h.taper?D:1),r[l*2]=N*.5+.5,r[l*2+1]=h.add,l++;p&&(a[c++]=l-4,a[c++]=l-3,a[c++]=l-2,a[c++]=l-3,a[c++]=l-1,a[c++]=l-2)}}if(this.rg.setDrawRange(0,c),c){for(let h of["position","aC","aUV"]){let d=this.rg.attributes[h];d.clearUpdateRanges(),d.addUpdateRange(0,l*d.itemSize),d.needsUpdate=!0}this.rg.index.clearUpdateRanges(),this.rg.index.addUpdateRange(0,c),this.rg.index.needsUpdate=!0}}dispose(){for(let t of this.meshes)this.G.scene.remove(t),t.geometry.dispose(),t.material.dispose()}};var{sin:td,cos:g2,random:pn,floor:Pa,atan2:ed,hypot:Ax,max:kx,min:Rx,PI:Cx}=Math,Yt=(s,t)=>s+(t-s)*pn(),Ra=(s,t,e)=>s+(t-s)*e,Lx=s=>{let t=s.G.row();return s.mat(t,0,0,1,0,1,0,1),t};function Ca(s,t,e,i){let n=s.W.roads.b;if(!n||s.s.turned||s.o.live===0)return;let r=s.W.h.bounds,a=n.findIndex(p=>p[0]>r[0]+1.6&&p[0]<r[1]-1.6&&p[2]>r[2]+1.2&&p[2]<r[3]-.9);if(a<0)return;let o=n[a],l=n[Math.min(n.length-1,a+2)],c=Ax(l[0]-o[0],l[2]-o[2])||1,h=(l[0]-o[0])/c,d=(l[2]-o[2])/c,u={},f=0;for(let[p,b,m,g,v=0]of t){let _=o[0]-d*m+h*g,y=o[2]+h*m+d*g;(u[p]??=[]).push([_,s.W.y(_,y)+v-.06,y,b,f++*2.1,0,e[0],e[1],e[2]])}s.heap={list:Object.entries(u).map(([p,b])=>{let m=s.G.batch(p,b.length,{still:!0,lod:0,shLod:1});m.begin();for(let[g,v,_,y,T,,w,x,E]of b)m.add(g,v,_,y,T,0,0,null,[w,x,E,1]);return m.end(),m}),x:o[0],z:o[2],dust:i},s.G.staticDirty=!0}function Px(s){let t=s.heap;if(t){s.heap=null;for(let e of t.list)s.G.drop(e);s.G.staticDirty=!0;for(let e=0;e<3;e++)s.fx.dust(t.x+Yt(-1,1),t.z+Yt(-1,1),10,1.8,t.dust);s.debris(t.x,s.y(t.x,t.z)+.5,t.z,14,"b_chip",1.6,1.5),s.kick(.3),s.sfx("crash",t.x,t.z,.9),s.sfx("roll",t.x,t.z,.7)}}var np=(s,t=1)=>(e,i)=>{if(!e.low)for(let[n,r,a,o]of s)pn()<i*9*t&&e.fx.puff(n+Yt(-o,o),r+Yt(0,.3),a+Yt(-.2,.5),{vx:Yt(-.3,.3),vy:Yt(.3,.9)*t,vz:Yt(.2,.8),L:2.4,s:.35*t,s1:1.1*t,c:"#eef6f8",a:.28,k:Pa(pn()*4),sp:.2,fi:.25,fo:.6})},oc=[["rock0",.85,-.9,0],["rock1",.95,.1,.1],["rock2",.8,1,-.1],["rock1",.6,-.4,.5,.45],["rock0",.6,.55,-.3,.5],["rock2",.5,-1.3,.5]],Ix={juno(s,t){t.fall={t:0,T:.75,h:9,f:()=>{s.kick(.7),s.fx.dust(t.x,t.z,26,2.6),s.debris(t.x,t.y+.2,t.z,12,"b_chip",1.3,1),s.sfx("crash",t.x,t.z,.9),s.sfx("thump",t.x,t.z,1),t.has("roar")&&t.once("roar")}};for(let e=0;e<2;e++)s.after.push({t:1.5+e*.42,f:()=>{s.kick(.3),s.fx.dust(t.x,t.z,10,1.8),s.sfx("thump",t.x,t.z,1)}})},snapper(s,t){t.once("wake",0,0,1);for(let e=0;e<9;e++)s.after.push({t:e*.28,f:()=>{s.kick(.24),s.fx.dust(t.x+Yt(-1.4,1.4),t.z+Yt(-1.2,1.2),6,1.6,"#8a7a5a"),s.debris(t.x+Yt(-1,1),t.y+1.2,t.z+Yt(-.6,.6),2,"b_chip",1.2,.8),e%3===0&&s.sfx("crash",t.x,t.z,.6)}})},otto(s,t){t.fall={t:0,T:.9,h:-2.6,up:1};for(let e=0;e<6;e++)s.after.push({t:e*.16,f:()=>{s.debris(t.x+Yt(-.6,.6),s.y(t.x,t.z)+.1,t.z+Yt(-.6,.6),4,"b_chip",1.5,1),s.fx.dust(t.x,t.z,9,1.7,"#9a8468")}});s.kick(.5),s.sfx("crash",t.x,t.z,1);for(let e=0;e<4;e++)s.after.push({t:e*.5,f:()=>{s.fx.sparks(t.x,t.y+1.2,t.z,20,"#ffb050",5),s.fx.flash(t.x,t.y+1.4,t.z,1.6,"#ffb060",.2),s.fx.dust(t.x,t.z,8,1.6),s.sfx("clang",t.x,t.z,.9)}})},vesper(s,t){s.lampDip=2.6,s.sfx("blow",t.x,t.z,1);for(let e=0;e<26;e++)s.after.push({t:pn()*2.4,f:()=>s.fx.puff(t.x+Yt(-2,2),t.y+Yt(2,5),t.z+Yt(-1.5,1.5),{L:2.6,s:.07,s1:.02,c:"#ffe2a0",k:Pr.glow,add:1,vy:-1.2,sway:.6})})},boiler(s,t){let e=[t.x,t.y+2.4,t.z];for(let i=0;i<3;i++)s.after.push({t:.2+i*.45,f:()=>{s.fx.bolt([t.x+Yt(-3,3),16,t.z-5],e,"#e6f4ff",.2),s.G.post.flash=[.2,.22,.28],s.after.push({t:.08,f:()=>s.G.post.flash=[0,0,0]}),s.fx.sparks(...e,22,"#cfe8ff",6),s.kick(.4),s.sfx("thunder",t.x,t.z,1);for(let n=0;n<5;n++)s.fx.puff(t.x+Yt(-.6,.6),t.y+1.6,t.z+Yt(-.6,.6),{vy:Yt(1,2.4),L:1.8,s:.3,s1:1.1,c:"#f2f4f4",a:.6,k:Pa(pn()*4),sp:1})}})}},La=(s,t)=>{if(s.ev==="boss"){let e=i=>t.after.push({t:.001,f:()=>{let n=t.fig.get(s.id);n?Ix[s.k]?.(t,n):i&&e(i-1)}});e(6)}else s.ev==="turn"?Px(t):s.ev==="relight"&&(t.lampDip=0)},id=(s,t)=>{s.lampDip>0&&(s.lampDip-=t,s.W.lampK=s.lampDip>.4?.12+.2*(pn()<.12):1-s.lampDip*2,s.lampDip<=0&&(s.W.lampK=1))},sp={larchfall:{start(s){Ca(s,[...oc,["rock0",.7,.3,-.7],["rock1",.5,-.8,-.6]],[1.9,2.05,2.25],"#f4f8ff")},on:La,frame:id},rootwater:{start(s){Ca(s,[...oc,["fern0",1.2,-.9,.6],["fern0",1.1,.8,.6],["bush2",.8,0,-.7]],[.84,.95,.8],"#9a8a68");let t=s.s.M.bossAt;t&&s.o.live&&!s.s.E.some(e=>e.k==="snapper")&&(s.hill={x:t[0],z:t[1]})},on(s,t){La(s,t),s.ev==="boss"&&t.hill&&(t.hill.f?.free(),t.hill=null)},frame(s,t){id(s,t),Ux(s,t);let e=s.hill;if(e&&(e.f||(e.f=s.figure("snapper"),e.f?(e.f.x=e.f.px=e.x,e.f.z=e.f.pz=e.z,e.f.yaw=2.2,e.f.y=s.W.y(e.x,e.z)-.34):s.hill=null),e.f&&(e.f.hold("wake",.02+.012*td(s.t*.7)),e.f.draw(0,[0,0,0,0]))),s.turned&&(s.rise??0)<1){s.rise=Rx(1,(s.rise??0)+t/9);for(let i of s.W.waters)i.kind!=="fall"&&(i.m.matrix.makeTranslation(0,.1*s.rise,0),i.m.matrixWorld.copy(i.m.matrix))}},tap(s,t){if(s.k==="dam"){t.sfx("dam",-.4,-10,1),t.kick(.25);for(let e=0;e<46;e++)t.after.push({t:e*.022,f:()=>{let i=-.4+Yt(-1.2,1.2);t.fx.puff(i,5,-11.7,{vx:Yt(-.6,.6),vy:Yt(-.5,.6),vz:Yt(1.4,2.6),g:8,L:1,s:.4,s1:.9,c:"#e8f6f8",a:.9,k:Pa(pn()*4),sp:1.5}),t.fx.puff(i,5,-11.6,{vx:Yt(-1,1),vz:Yt(2,4),vy:Yt(0,1),g:9,L:.9,s:.08,c:"#ffffff",k:Pr.drop,dir:1})}})}},tapfx(s,t){Nx(t,s.x,s.z)}},mine:{start(s){Ca(s,oc,[.72,.7,.7],"#8a7a6a"),s.cartRow=Lx(s),s.cartT=-1},on:La,stop(s){s.G.freeRow(s.cartRow)},tap(s,t){s.k==="cart"&&(t.cartT=0,t.sfx("cart",0,0,1))},tapfx(s,t){t.fx.sparks(s.x,t.y(s.x,s.z)+.2,s.z,7,"#ffc070",4),t.fx.dust(s.x,s.z,3,1.1),pn()<.3&&t.kick(.12)},frame(s,t){let e=s.s.o.world.tap?.path;if(!e||s.o.live===0)return;let i,n,r,a;if(s.cartT>=0){s.cartT+=t;let o=kx(0,(s.cartT-.5)/.13),l=Pa(o);if(l>=e.length-1){let c=(o-e.length+1)*.13;[i,n]=e[e.length-1];let[h,d]=e[e.length-2];if(r=ed(i-h,n-d),n+=c*5.2,a=s.W.y(e[e.length-1][0],e[e.length-1][1])+c*1.2-c*c*9,c>1.3){s.cartT=-1;return}}else{let[c,h]=e[l],[d,u]=e[l+1],f=o-l;i=Ra(c,d,f),n=Ra(h,u,f),r=ed(d-c,u-h),a=s.W.y(i,n)+zx(td(s.cartT*34))*.03,o>0&&pn()<t*40&&s.fx.sparks(i+Yt(-.3,.3),a+.08,n,1,"#ffd08a",3)}}else if(s.s.tapCd<3)[i,n]=e[0],r=ed(e[1][0]-i,e[1][1]-n),a=s.W.y(i,n),n-=s.s.tapCd*.7;else return;s.put(s.batch("mcart",3),i,a+.03,n,1.12,r+Dx,0,s.cartRow,[0,0,0,0])}},row:{start(s){Ca(s,[["crate",1.2,-.8,0],["crate",1.1,.2,.15],["barrel",1.1,1,0],["crate",.9,-.3,.1,.62],["barrel",1,-1.4,.3],["crate",.9,.7,-.5]],[1,1,1],"#a89a88"),s.rk=[]},on:La,tap(s,t){if(s.k!=="rocket")return;let e=t.s.o.world.tap;for(let i=0;i<5;i++)t.rk.push({t:-i*.22,x0:e.x+(i-2)*.22,z0:e.z,y0:t.W.y(e.x,e.z)+1.2,x1:s.x+[0,1.3,-1.1,.4,-.6][i],z1:s.z+[0,.3,.8,-1.2,-.7][i]});t.sfx("rocket",e.x,e.z,1)},tapfx(s,t){let e=t.y(s.x,s.z)+.7;t.firework(s.x,e,s.z,.62),t.fx.boom(s.x,t.y(s.x,s.z),s.z,.55),t.kick(.12)},frame(s,t){if(id(s,t),s.rk)for(let e=s.rk.length-1;e>=0;e--){let i=s.rk[e];if(i.t+=t,i.t<0)continue;i.s||(i.s=1,s.fx.puff(i.x0,i.y0-.4,i.z0+.3,{L:1,s:.2,s1:.8,c:"#d8d4cc",a:.7,k:0}));let n=i.t/.9;if(n>=1){s.rk.splice(e,1);continue}let r=Ra(i.x0,i.x1,n),a=Ra(i.z0,i.z1,n),o=Ra(i.y0,s.y(i.x1,i.z1)+.7,n)+td(n*Cx)*5.4;s.fx.puff(r,o,a,{L:.12,s:.2,c:"#fff4d0",k:Pr.glow,add:1,fi:0});for(let l=0;l<2;l++)s.fx.puff(r,o,a,{vx:Yt(-.5,.5),vy:Yt(-.8,.2),vz:Yt(-.5,.5),L:.5,s:.05,c:"#ffb050",c1:"#ff5a20",k:Pr.spark,add:1});s.G.lamp(r,1,a,3,.5,.3,.1)}}},keep:{start(s){Ca(s,oc,[.86,.92,1.02],"#a8aeb4")},on:La,tap(s,t){if(s.k!=="rod")return;let e=t.s.o.world.tap,i=[e.x,t.W.y(e.x,e.z)+3.3,e.z];t.rodT=.8,t.sfx("zap",e.x,e.z,.9);for(let n=0;n<14;n++)t.after.push({t:n*.05,f:()=>{t.fx.sparks(...i,3,"#cfe8ff",3),t.G.lamp(e.x,2,e.z,4,.3,.5,.8)}});t.after.push({t:.72,f:()=>{t.fx.bolt([e.x+Yt(-2,2),18,e.z-6],i,"#eaf6ff",.24),t.fx.flash(...i,2.4,"#dff0ff",.2)}})},tapfx(s,t){let e=t.s.o.world.tap,i=t.y(s.x,s.z);for(let n=0;n<3;n++)t.fx.bolt([e.x,t.W.y(e.x,e.z)+3.3,e.z],[s.x+Yt(-.8,.8),i+.1,s.z+Yt(-.8,.8)],"#dff0ff",.17);nd(t,s.x,s.z,1.2)},frame(s,t){Fx(s,t)}}},{abs:zx}=Math,Dx=0,Ux=np([[-.4,.5,-10.5,1]],.8),Fx=np([[-3.1,-4.4,-11.5,1.4],[3.1,-4.4,-11.5,1.4],[0,-4.4,-11.6,.8]],1.9);function nd(s,t,e,i=1){let n=s.y(t,e);s.fx.flash(t,n+.5,e,2.6*i,"#dff0ff",.22),s.fx.sparks(t,n+.3,e,24*i,"#cfe8ff",6),s.fx.mark(t,e,{k:2,s:1.6*i,c:"#1a1c20",a:.7,L:6}),s.fx.dust(t,e,8,1.3),s.G.post.flash=[.13,.15,.2],s.after.push({t:.07,f:()=>s.G.post.flash=[0,0,0]}),s.kick(.32*i),s.sfx("thunder",t,e,1)}function Nx(s,t,e){let i=s.y(t,e)+.1;for(let n=0;n<6*s.fx.scale;n++)s.fx.puff(t+Yt(-.8,.8),i+Yt(0,.9),e+Yt(-.8,.8),{L:.8,s:.4,s1:.95,c:"#dff2f4",a:.9,k:Pa(pn()*4),vx:Yt(-1.4,1.4),vy:Yt(.6,2.6),vz:Yt(-.6,1.6),g:6,sp:2}),s.fx.puff(t+Yt(-.6,.6),i+.4,e+Yt(-.6,.6),{L:.7,s:.07,c:"#ffffff",k:Pr.drop,vx:Yt(-2,2),vy:Yt(2,5),vz:Yt(-1,2),g:11,dir:1});s.fx.mark(t,e,{k:1,s:1.5,c:"#2a4a44",a:.5,L:3}),pn()<.4&&s.kick(.1)}var Ox={net:.82,trap:1.3,bar:1.15,moss:1.25,cog:.87,ink:.96},Bx=(s,t=1)=>Array.isArray(s)?s.map(e=>Math.round(e*1.5*t)):Math.round(s*1.5*t),Ir=s=>{for(let t of[...s.lv,s.a,s.b])for(let e of["dmg","slideDmg","bearDmg","babyDmg","dogDmg","fanDmg","crowDmg","lineDmg","rootDps","holdDps","hp","dogHp"])t[e]!==void 0&&(t[e]=Bx(t[e],Ox[s.kind]));return s},gn={net:Ir({name:"Net Post",who:"Ken's boys",role:"Slows groups, pulls flyers down",air:1,kind:"net",dmgType:"phys",lv:[{cost:70,dmg:[4,7],cd:1.35,r:5.2,slow:.26,slowT:1.4,area:.8,down:1.6},{cost:100,dmg:[7,11],cd:1.25,r:5.6,slow:.31,slowT:1.6,area:.95,down:2},{cost:150,dmg:[11,17],cd:1.15,r:6,slow:.36,slowT:1.7,area:1.1,down:2.4}],a:{id:"rockslide",name:"Rockslide",role:"Boulders roll down the road",cost:230,dmg:[14,22],cd:1.25,r:6.2,slow:.36,slowT:1.7,area:1.1,down:2.4,slideCd:12,slideN:2,slideDmg:[20,30],sk:[{id:"more",name:"Fuller Crib",text:"One more boulder each time",cost:[150,150],max:2},{id:"heavy",name:"Heavier Stone",text:"Boulders hit 35% harder and stun",cost:[160,160],max:2}]},b:{id:"bearnet",name:"Bear Net",role:"Holds the strongest enemy",cost:230,dmg:[16,25],cd:1.1,r:6.4,slow:.4,slowT:1.9,area:1.2,down:3,holdCd:8,holdT:3,holdDps:21,sk:[{id:"barb",name:"Barbed Cord",text:"The held enemy bleeds 14 more a second",cost:[150,150],max:2},{id:"wide",name:"Second Net",text:"Also holds the next strongest",cost:[220],max:1}]}}),trap:Ir({name:"Trapper Camp",who:"Emman",role:"Lays jaw traps on the road",air:0,kind:"trap",dmgType:"phys",lv:[{cost:90,dmg:[38,52],cd:4.2,r:4.6,n:3,hold:.8},{cost:130,dmg:[70,95],cd:3.8,r:4.9,n:4,hold:1},{cost:190,dmg:[115,155],cd:3.4,r:5.2,n:5,hold:1.2}],a:{id:"bearden",name:"Bear Den",role:"A bear charges down the road",cost:280,dmg:[130,170],cd:3.4,r:5.4,n:5,hold:1.2,bearCd:13,bearDmg:[110,150],bearRun:13,sk:[{id:"old",name:"Old Scar",text:"The bear hits 40% harder",cost:[170,170],max:2},{id:"far",name:"Long Chain",text:"She runs further and comes sooner",cost:[180],max:1}]},b:{id:"snare",name:"Snare Line",role:"Ropes across the road trip everyone",cost:250,dmg:[120,160],cd:3.4,r:5.4,n:4,hold:1.2,lineCd:6,lineT:5,lineDmg:26,lineHold:1.1,sk:[{id:"whip",name:"Whip Trees",text:"Small ones are thrown back down the road",cost:[180],max:1},{id:"wire",name:"Waxed Cord",text:"Lines hurt 60% more and last longer",cost:[140,140],max:2}]}}),bar:Ir({name:"Barracks",who:"Parcademy soldiers",role:"Three soldiers block the road",air:0,kind:"bar",dmgType:"phys",lv:[{cost:70,dmg:[3,5],cd:1.1,r:4.6,hp:55,arm:0,back:10},{cost:110,dmg:[6,10],cd:1.05,r:4.8,hp:95,arm:.15,back:10},{cost:160,dmg:[11,16],cd:1,r:5,hp:150,arm:.3,back:9}],a:{id:"shield",name:"Shield Wall",role:"Locked shields that will not move",cost:230,dmg:[14,21],cd:1.05,r:5.2,hp:260,arm:.5,back:9,sk:[{id:"bash",name:"Shield Bash",text:"Blows can stun for a second",cost:[130,130],max:2},{id:"lock",name:"Locked Rim",text:"Side by side they take a third less",cost:[180],max:1}]},b:{id:"fans",name:"Fan Girls",role:"Steel fans that fly out and come back",cost:230,dmg:[15,24],cd:1,r:5.6,hp:170,arm:.15,back:8,fanR:4.2,fanCd:1.9,fanDmg:[20,30],air:1,sk:[{id:"twin",name:"Twin Fans",text:"Fans cut deeper on both passes",cost:[150,150],max:2},{id:"petal",name:"Petal Step",text:"They slip four blows in ten",cost:[170],max:1}]}}),moss:Ir({name:"Moss Shrine",who:"Bourbon",role:"Boulders that burst on groups",air:0,kind:"moss",dmgType:"phys",lv:[{cost:125,dmg:[14,24],cd:2.9,r:5.6,area:1.35},{cost:200,dmg:[32,52],cd:2.8,r:6,area:1.45},{cost:300,dmg:[55,88],cd:2.7,r:6.4,area:1.6}],a:{id:"little",name:"Little Ones",role:"Baby mossbacks roll into the crowd",cost:375,dmg:[70,110],cd:2.7,r:6.6,area:1.65,babyCd:6,babyN:2,babyDmg:[60,85],sk:[{id:"third",name:"Another One",text:"One more little one each time",cost:[220,220],max:2},{id:"head",name:"Hard Heads",text:"Whoever they hit is dazed for longer",cost:[180],max:1}]},b:{id:"roots",name:"Root Hands",role:"Hands of root hold them where they stand",cost:350,dmg:[65,100],cd:2.7,r:6.6,area:1.6,rootCd:6.5,rootN:4,rootT:1.9,rootDps:26,sk:[{id:"deep",name:"Deeper Roots",text:"Two more are held each time",cost:[190,190],max:2},{id:"thorn",name:"Thorns",text:"Held ones bleed twice as fast",cost:[200],max:1}]}}),cog:Ir({name:"Cog Tower",who:"William",role:"Cogs that bounce from one to the next",air:1,kind:"cog",dmgType:"phys",lv:[{cost:90,dmg:[7,11],cd:1.55,r:5.4,n:2},{cost:140,dmg:[13,19],cd:1.45,r:5.8,n:3},{cost:210,dmg:[21,30],cd:1.4,r:6.2,n:4}],a:{id:"coil",name:"Storm Coil",role:"Lightning that jumps along the line",cost:330,dmg:[36,57],cd:1.95,r:6.4,n:4,dmgType:"storm",sk:[{id:"over",name:"Overcharge",text:"Every fourth bolt is double and stuns",cost:[200],max:1},{id:"reach",name:"Longer Arc",text:"Two more enemies in the chain",cost:[170,170],max:2}]},b:{id:"kennel",name:"The Kennel",role:"Hounds that hunt down the road",cost:290,dmg:[25,36],cd:1.4,r:6.2,n:4,dogs:3,dogHp:130,dogDmg:[11,17],dogCd:.8,dogR:7.5,back:9,sk:[{id:"pack",name:"Fourth Hound",text:"One more in the pack",cost:[200],max:1},{id:"jaw",name:"Steel Collar",text:"Hounds bite harder and last longer",cost:[150,150],max:2}]}}),ink:Ir({name:"Ink Lantern",who:"Calli",role:"Magic that armour cannot stop",air:1,kind:"ink",dmgType:"magic",lv:[{cost:100,dmg:[11,19],cd:1.6,r:5.2},{cost:160,dmg:[27,45],cd:1.55,r:5.6},{cost:240,dmg:[48,78],cd:1.5,r:6}],a:{id:"grim",name:"Grimoire",role:"The fallen rise as ink and fight for you",cost:310,dmg:[66,108],cd:1.45,r:6.4,rise:.45,riseHp:.5,riseT:16,riseMax:4,sk:[{id:"deep",name:"Deeper Ink",text:"They rise more often and stronger",cost:[190,190],max:2},{id:"curse",name:"Black Verse",text:"Bolts strip a third of magic resistance",cost:[180],max:1}]},b:{id:"crow",name:"Crow Roost",role:"Crows that hunt flyers",cost:290,dmg:[58,92],cd:1.45,r:6.4,crows:3,crowDmg:[34,50],crowCd:1.3,crowR:8,sk:[{id:"murder",name:"More Crows",text:"One more crow",cost:[170,170],max:2},{id:"blind",name:"At the Eyes",text:"Pecked ones miss half their blows",cost:[160],max:1}]}})},Ia=["bar","net","ink","trap","cog","moss"],Ne=(s,t,e,i,n,r,a={})=>({name:s,hp:t,sp:e,dmg:i,cd:n,gold:Math.round(r*(a.boss?1:1.65)),arm:0,mr:0,lives:1,r:.32,...a}),Nt={runner:Ne("Masked Runner",30,1.85,[2,4],.9,4,{text:"Quick and thin. Many at once."}),sword:Ne("Masked Swordsman",95,1.25,[6,10],1.1,9,{smoke:1,text:"The first blow finds only smoke."}),trapper:Ne("Night Trapper",130,1.1,[6,10],1.2,13,{snare:6,snareR:3.2,text:"Throws a snare on one of your soldiers."}),kennel:Ne("Kennelman",190,1,[8,14],1.2,17,{dogs:2,text:"Lets two hounds off the lead when he is hurt or stopped."}),hound:Ne("Hound",48,2.35,[4,7],.7,4,{r:.3,text:"Faster than anyone on two legs."}),monkey:Ne("Coin Monkey",75,2,[1,3],1,12,{steal:45,hop:1,lives:0,r:.26,text:"Climbs over soldiers, takes gold at the gate and runs back with it. Catch it to get it back."}),croc:Ne("Marsh Croc",330,.95,[22,34],1.5,24,{arm:.4,slip:.4,swim:1,r:.5,text:"Goes under where the road is wet. Nothing can touch it there."}),swift:Ne("Swiftlet",42,2.1,[0,0],1,5,{fly:1,r:.28,text:"Flies past every soldier."}),moth:Ne("Dust Moth",130,1,[0,0],1,14,{fly:1,mr:.5,dust:2.6,r:.4,text:"Its dust halves the pace of towers it passes."}),goat:Ne("Mountain Goat",165,1.5,[9,14],1.1,14,{charge:1,r:.42,text:"Charges straight through the first soldiers it meets."}),shield:Ne("Shield Man",270,.9,[9,14],1.3,20,{arm:.65,cover:1.6,text:"Heavy shield. Cogs stop dead on it, and those close behind him are covered too."}),lantern:Ne("Lantern Bearer",145,1.05,[4,7],1.3,17,{mr:.5,heal:14,healCd:2.4,healR:2.6,text:"His light heals everyone near him."}),brute:Ne("Iron Brute",950,.62,[40,65],1.8,60,{arm:.5,slip:.6,lives:3,sweep:.9,r:.55,text:"Plated head to foot. He tears nets, stops cogs, and hits everyone in front of him."}),sapper:Ne("Powder Man",150,1.3,[4,8],1.2,18,{keg:1,kegR:2.9,kegT:5,text:"Rolls a powder keg at one tower and puts it out for a while."}),drummer:Ne("War Drummer",200,1,[4,8],1.3,18,{haste:.4,hasteR:3,text:"Everyone near his drum walks faster."}),toad:Ne("Mudback Toad",460,1,[14,22],1.6,30,{mr:.5,slip:.5,gulp:1,r:.5,text:"Swallows a soldier whole, then sits to digest. Nets slide off him and ink runs off his back."}),miner:Ne("Tunnel Miner",230,1.05,[10,16],1.2,18,{dig:1,arm:.2,text:"Digs under the first soldiers who stop him."}),blot:Ne("Ink Blot",210,.95,[7,12],1.2,9,{mr:.75,slip:1,split:"blotlet",r:.42,text:"Drinks magic and pours through nets. Cut it and there are two."}),blotlet:Ne("Ink Drop",60,1.35,[3,6],1,4,{mr:.75,slip:1,r:.26,text:"Half of something worse."}),juno:Ne("Big Juno",3400,.5,[55,85],1.7,300,{boss:1,arm:.2,lives:20,r:.7,title:"The Doorman",text:"Throws soldiers aside and lobs powder jars. Walls of men do not stop him: hurt him from afar."}),snapper:Ne("Old Snapper",6200,.42,[80,120],2.2,400,{boss:1,arm:.55,lives:20,r:1.3,unblock:1,title:"The Hill That Woke",text:"Goes into his shell when hurt, and nothing gets through it. Hit him while his neck is out."}),otto:Ne("Otto",7600,.5,[90,130],2,450,{boss:1,arm:.4,lives:20,r:.8,title:"The Foreman",text:"His hammer puts out towers. Tap a broken tower to get it going again."}),vesper:Ne("Vesper",6400,.5,[0,0],1,450,{boss:1,fly:1,mr:.35,lives:20,r:.8,title:"The Moth Queen",text:"She puts out the lamps, and towers in the dark see half as far. Tap a lamp to light it."}),boiler:Ne("The Boiler",11500,.42,[110,150],2.2,600,{boss:1,arm:.6,lives:20,r:1.1,unblock:1,title:"Gone Wild",text:"Its steam scalds everyone near. When it overheats it stands still with its plates open: that is your moment."})},mn=(s,t,e,i,n,r,a,o)=>({name:s,title:t,hp:e,dmg:i,cd:n,r,sp:a,arm:0,back:18,dmgType:"phys",...o}),qe={sniper:mn("Sniper","Long black crossbow",210,[28,42],1.15,6.4,1.9,{air:1,look:"Cold and far away",s1:{id:"long",name:"Long Shot",cd:17,text:"One bolt goes through everyone on the road ahead of him."},s2:{id:"rico",name:"Ricochet Bolt",cd:9,text:"A heavy bolt that jumps to four more."}}),ken:mn("Ken","The Trapper",310,[18,27],1,3.6,2.1,{arm:.1,air:1,look:"Rope, net and patience",s1:{id:"net",name:"Snare Net",cd:14,text:"Holds a whole group where it stands."},s2:{id:"slide",name:"Rockslide",cd:16,text:"Pulls a line and rocks come down the road."}}),emman:mn("Emman","The Poacher",390,[26,40],1.35,.9,1.9,{arm:.2,look:"A bear on his back, an axe in his hands",s1:{id:"btrap",name:"Bear Trap",cd:7,text:"Up to three wait on the road until someone steps in."},s2:{id:"bear",name:"Loose the Bear",cd:20,text:"She charges down the road and stands to fight."}}),bourbon:mn("Bourbon","The Hermit",430,[20,32],1.5,1,1.55,{arm:.3,look:"Old as the hill, twice as stubborn",s1:{id:"wall",name:"Earth Wall",cd:18,text:"Closes the road until they break it."},s2:{id:"spike",name:"Stone Spikes",cd:11,text:"A row of stone comes up under them."}}),harry:mn("Harry","The Angler",320,[18,28],1.2,3,1.85,{arm:.1,look:"Yellow oilskin, one lamp, no small talk",s1:{id:"reel",name:"Reel In",cd:13,text:"Hooks the front runner and drags them all the way back."},s2:{id:"flood",name:"Flood Tide",cd:16,text:"Cold water runs up the road and sweeps them back."}}),shade:mn("Shade","The Iron Crow",300,[31,48],.95,.9,2.3,{arm:.1,look:"You see the mask last",s1:{id:"vanish",name:"Vanish",cd:14,text:"Unseen, then one huge strike on the strongest enemy."},s2:{id:"crows",name:"Murder of Crows",cd:13,text:"Crows blind and tear at everyone round her."}}),william:mn("William","The Mechanic",280,[15,22],1,3.2,1.9,{arm:.1,look:"Greg does the running",s1:{id:"dog",name:"Good Dog",cd:14,text:"Greg chases runners and holds them."},s2:{id:"over",name:"Overclock",cd:15,text:"The nearest tower works nearly twice as fast."}}),mae:mn("Mae","The Canopy",330,[26,38],.85,.95,2.3,{arm:.1,look:"Light feet, sharp edges",s1:{id:"canopy",name:"Canopy Step",cd:11,aim:1,text:"Her umbrella takes her anywhere and lands spinning."},s2:{id:"parasol",name:"Parasol Throw",cd:10,text:"It flies out along the road and comes back."}}),kalpe:mn("Kalpe","The Ninja",270,[28,42],.9,.95,2.4,{arm:.1,look:"One cut, already made",s1:{id:"smoke",name:"Smoke Step",cd:13,text:"A log takes the hit and he cuts down the whole line."},s2:{id:"caltrop",name:"Caltrops",cd:12,text:"Spikes across the road: slow and sore."}}),calli:mn("Calli","The Dusk",230,[24,38],1.25,4.6,1.9,{air:1,dmgType:"magic",look:"Writes, and it happens",s1:{id:"tide",name:"Ink Tide",cd:17,text:"Floods the road. They slow down and hit weaker."},s2:{id:"slip",name:"Ink Slip",cd:12,text:"Melts away and leaves a pool that burns."}}),henry:mn("King Henry","Of the Great Falls",540,[35,53],1.4,1.1,1.6,{arm:.35,look:"The falls answer when he calls",s1:{id:"cataract",name:"Cataract",cd:20,text:"A waterfall runs down the road and takes them with it."},s2:{id:"decree",name:"Royal Decree",cd:16,text:"Everyone near him is healed and strikes harder."}})},lc=["sniper","ken","emman","bourbon","harry","shade","william","mae","kalpe","calli","henry"],Js={sniper:0,ken:0,emman:0,mae:1,bourbon:1,harry:2,shade:2,william:3,kalpe:4,calli:4,henry:5},Zs={max:10,hp:.11,dmg:.1,xp:s=>60+s*55+s*s*14},ns={men:{name:"Reinforcements",cd:15,n:2,hp:60,dmg:[3,6],t:18,text:"Two villagers take up what they have and stand where you point."},rain:{name:"Rain of Arrows",cd:55,r:1.9,waves:6,dmg:[16,24],text:"Every bow on the wall lets go at once."}},za={net:{name:"Nets",it:[["Longer Cast","Net Posts reach 10% further","reach"],["Wet Rope","Nets slow a little more","rope"],["Lead Weights","Nets hit 15% harder","weight"],["Double Throw","One net in five is two","twonets"]]},trap:{name:"Traps",it:[["Oiled Springs","Traps are set 15% faster","spring"],["Spare Jaws","One more trap can wait","traps"],["Filed Teeth","Traps hit 20% harder","teeth"],["Rust","Trapped ones lose armour","rust"]]},bar:{name:"Soldiers",it:[["Hard Bread","Soldiers have 15% more health","bread"],["Better Boots","They come back sooner","boot"],["Good Steel","They hit 20% harder","sword"],["Hold the Line","They heal while they stand","line"]]},moss:{name:"Stone",it:[["Wide Burst","Boulders burst 12% wider","burst"],["Old Granite","They hit 12% harder","rock"],["Shiver","They slow whoever they hit","shiver"],["Aftershock","One in four bursts again","after"]]},cog:{name:"Machines",it:[["True Gears","Cog Towers work 10% faster","gear"],["One More Bounce","Cogs reach one more","bounce"],["Hot Oil","Cogs ignore a quarter of armour","oil"],["Spare Parts","Cog Towers cost 10% less","parts"]]},ink:{name:"Ink",it:[["Clear Glass","Ink Lanterns reach 10% further","glass"],["Dark Ink","Ink hits 12% harder","drop"],["Stain","Ink slows","stain"],["Second Page","One bolt in six is free and double","page"]]},call:{name:"Calls",it:[["Quick Horn","Reinforcements come 3 s sooner","horn"],["Pitchforks","Villagers are half again as strong","fork"],["More Bows","Rain of Arrows lasts longer","bow"],["Third Man","Three villagers come","third"]]},hero:{name:"Heroes",it:[["Old Stories","Heroes learn 20% faster","book"],["Iron Rations","Heroes have 12% more health","ration"],["Whetstone","Heroes hit 12% harder","whet"],["Second Wind","Heroes come back 30% sooner","wing"]]}},zr=[1,1,1,2],Mt=(...s)=>s,$e=["larchfall","rootwater","mine","row","keep"],ni={larchfall:{grow:[1.32,.082,1.85],name:"Larchfall",gold:320,boss:"juno",bossS:11,towers:["bar","net","ink","trap","cog","moss"],tap:"bell",turnAt:7,turn:["The sun is over the ridge","The snow has let go of the high pass"],line:"The first village on the road down. They came before the sun did.",waves:[Mt(["runner",5,1.5,"a"]),Mt(["runner",9,1.1,"a"]),Mt(["sword",3,2.4,"a"],["runner",6,.9,"a",4]),Mt(["runner",14,.7,"a"]),Mt(["sword",6,1.7,"a"],["goat",1,1,"a",6]),Mt(["goat",4,2.2,"a"],["runner",8,.8,"a",5]),Mt(["runner",10,.7,"b"],["sword",6,1.5,"a",3]),Mt(["shield",2,3,"a"],["sword",6,1.4,"a",2]),Mt(["goat",5,1.4,"b"],["runner",14,.55,"a",2]),Mt(["swift",8,.9,"b"],["sword",6,1.5,"a",2]),Mt(["shield",3,2.4,"a"],["runner",16,.5,"b",3],["goat",3,1.5,"a",9]),Mt(["sword",12,.9,"a"],["swift",10,.7,"b",4],["shield",2,2,"b",8]),Mt(["juno",1,1,"a"],["runner",14,1.2,"b",8],["sword",8,2.2,"a",14])]},rootwater:{grow:[2.4,.295,3.2],name:"Rootwater",gold:360,boss:"snapper",towers:["bar","net","ink","trap","cog","moss"],tap:"dam",tapTurn:.62,rise:2.6,bossAt:[-17,7.9],turnAt:7,turn:["The river is rising","A second road is open, from the south"],line:"The road goes under water here. So do some of them.",waves:[Mt(["runner",8,1.1,"a"]),Mt(["sword",4,2,"a"],["runner",6,.9,"a",4]),Mt(["monkey",3,2.4,"a"],["runner",8,.8,"a",3]),Mt(["croc",2,3,"a"],["sword",5,1.6,"a",3]),Mt(["trapper",4,2.2,"a"],["runner",10,.7,"a",4]),Mt(["swift",9,.8,"a"],["sword",6,1.5,"a",3]),Mt(["croc",4,3,"a"],["monkey",4,1.8,"a",5]),Mt(["runner",12,.6,"b"],["trapper",5,1.8,"a",3]),Mt(["toad",3,4,"a"],["sword",8,1.2,"b",3]),Mt(["croc",5,2.4,"b"],["swift",10,.7,"a",4]),Mt(["monkey",8,1.1,"b"],["shield",3,2.4,"a",2]),Mt(["toad",5,3,"b"],["trapper",7,1.4,"a",3],["swift",8,.7,"b",10]),Mt(["croc",7,2,"a"],["toad",2,5,"b",6],["sword",12,.9,"b",4]),Mt(["snapper",1,1,"a"],["runner",16,1.2,"b",10],["croc",3,6,"b",18],["trapper",6,2.6,"b",30])]},mine:{hard:.82,grow:[1.6,.17,2.05],name:"The Mine",gold:390,boss:"otto",bossS:10.5,towers:["bar","net","ink","trap","cog","moss"],tap:"cart",tapTurn:.8,turnAt:7,turn:["The west wall comes down","They are through the old tunnel"],line:"Follow the lamps. Not all of them were lit by us.",waves:[Mt(["runner",12,.8,"a"]),Mt(["miner",3,2.6,"a"],["runner",8,.8,"a",4]),Mt(["sword",8,1.3,"a"]),Mt(["lantern",1,1,"a",3],["sword",6,1.4,"a"]),Mt(["sapper",2,4,"a"],["miner",4,2,"a",3]),Mt(["moth",4,2,"a"],["runner",14,.6,"a",3]),Mt(["shield",3,2.4,"a"],["lantern",2,3,"a",2]),Mt(["miner",7,1.3,"b"],["sword",8,1.1,"a",3]),Mt(["brute",1,1,"a"],["sapper",3,3,"b",5]),Mt(["moth",7,1.4,"b"],["miner",6,1.4,"a",3]),Mt(["shield",5,1.8,"b"],["lantern",3,2.4,"b",2],["runner",16,.5,"a",6]),Mt(["brute",2,6,"a"],["drummer",2,4,"a",2],["sapper",4,2.4,"b",6]),Mt(["miner",12,.9,"b"],["moth",8,1.2,"a",4],["lantern",2,3,"b",5]),Mt(["otto",1,1,"a"],["miner",8,2.2,"b",10],["shield",5,3,"b",26],["runner",20,1,"b",40])]},row:{grow:[1.72,.185,2.8],name:"Lantern Row",gold:410,boss:"vesper",towers:["bar","net","ink","trap","cog","moss"],tap:"rocket",storm:"gust",turnAt:7,turn:["Rain over the festival","The wind takes the lamps. Tap a dark tower to light it"],line:"Everyone wears a mask tonight. That is the trouble.",waves:[Mt(["runner",14,.7,"a"]),Mt(["kennel",2,4,"a"],["runner",6,.9,"a",3]),Mt(["drummer",1,1,"a",2],["sword",9,1.1,"a"]),Mt(["swift",12,.6,"a"]),Mt(["monkey",5,1.5,"a"],["shield",3,2.4,"a",3]),Mt(["moth",6,1.6,"a"],["kennel",2,4,"a",4]),Mt(["blot",3,3,"a"],["drummer",1,1,"a",4]),Mt(["sword",14,.8,"b"],["lantern",2,3,"b",3]),Mt(["brute",2,5,"a"],["swift",12,.6,"b",4]),Mt(["kennel",5,2,"b"],["blot",4,2.2,"a",3]),Mt(["moth",10,1.1,"b"],["monkey",7,1.2,"a",3]),Mt(["shield",6,1.6,"a"],["drummer",3,3,"a",2],["blot",4,2.4,"b",5]),Mt(["brute",3,5,"b"],["lantern",4,2.4,"b",2],["runner",24,.4,"a",6]),Mt(["swift",20,.4,"a"],["kennel",6,1.7,"b",3],["goat",6,1.4,"a",8]),Mt(["vesper",1,1,"a"],["moth",9,3,"b",10],["sword",14,1.4,"b",20],["blot",5,3.4,"a",34])]},keep:{grow:[1.74,.208,2.7],name:"Storm Keep",gold:440,boss:"boiler",towers:["bar","net","ink","trap","cog","moss"],tap:"rod",tapTurn:.7,storm:"bolt",turnAt:7,turn:["The storm breaks","Lightning walks the walls, and the west road is open"],line:"The last bridge. Behind it there is only the king.",waves:[Mt(["sword",10,1.1,"a"]),Mt(["runner",18,.5,"a"],["trapper",3,2,"a",4]),Mt(["goat",6,1.4,"a"]),Mt(["shield",4,2,"a"],["lantern",2,3,"a",2]),Mt(["brute",1,1,"a"],["swift",12,.6,"a",4]),Mt(["blot",5,2,"a"],["sapper",3,3,"a",4]),Mt(["kennel",5,2,"a"],["drummer",2,4,"a",2]),Mt(["toad",4,3,"b"],["miner",8,1.2,"a",3]),Mt(["brute",3,5,"a"],["moth",8,1.2,"b",3]),Mt(["goat",10,1,"b"],["shield",6,1.7,"a",3],["lantern",3,3,"a",5]),Mt(["swift",22,.4,"b"],["blot",6,1.8,"a",3]),Mt(["brute",4,4,"b"],["sapper",5,2,"a",4],["monkey",8,1.2,"b",8]),Mt(["toad",6,2.4,"a"],["drummer",3,3,"a",2],["kennel",6,1.6,"b",6]),Mt(["runner",40,.28,"b"],["brute",4,4,"a",5],["lantern",5,2,"a",6]),Mt(["boiler",1,1,"a"],["shield",6,3,"b",12],["moth",10,2.4,"b",24],["brute",3,9,"b",40],["sword",20,1,"b",60])]}},rp={normal:{hp:1,gold:1.4,lives:20},hard:{hp:1.12,gold:1.25,lives:5},endless:{hp:1,gold:1.4,lives:20}},Ss={first:["flag","First Light","Win a battle.",s=>s.won],whole:["shield","Not One Through","Win without losing a life.",s=>s.won&&s.lives>=20],five:["gate","Five Gates","Hold all five places.",(s,t,e)=>$e.every(i=>e.maps[i]?.normal)],hard:["skull2","The Harder Way","Win a hard challenge.",s=>s.won&&s.mode==="hard"],crown:["crown","Nothing Left to Prove","Win all five hard challenges.",(s,t,e)=>$e.every(i=>e.maps[i]?.hard)],deep:["endless","Twenty Deep","Reach wave twenty in an endless battle.",s=>s.mode==="endless"&&s.wave>=20],mask:["strong","A Thousand Masks","Beat a thousand enemies in all.",(s,t,e)=>e.kills>=1e3],early:["horn","No Time to Waste","Call eight waves early in one battle and win it.",(s,t)=>s.won&&t.stats.early>=8],thief:["coin","Give That Back","Catch a monkey with your gold in its hands.",(s,t)=>t.stats.mug>0],old:["book","A Story to Tell","Bring a hero to level ten.",(s,t)=>t.H.some(e=>e.lv>=10)],all:["hammer","One of Each","Have all six kinds of tower standing at once.",(s,t)=>t.stats.most>=6],few:["tent","Light Packer","Win with five towers or fewer.",(s,t)=>s.won&&t.stats.built<=5],clean:["hand","We Can Manage","Win without villagers or arrows.",(s,t)=>s.won&&!t.stats.calls],faces:["helmet","Every Face","Take each of the eleven heroes into battle.",(s,t,e)=>lc.every(i=>e.met?.[i])],world:["bell","Touch Everything","Use the bell, the dam, the cart, the rockets and the rod.",(s,t,e)=>$e.every(i=>e.taps?.[i])],two:["two","The Two of Us","Win with a friend.",s=>s.won&&s.net]};var Ri=1/30,{sqrt:si,floor:Vi,min:le,max:Bt,abs:cc,round:bn}=Math,qt=(s,t)=>(s.x-t.x)*(s.x-t.x)+(s.z-t.z)*(s.z-t.z),ke=(s,t,e)=>(e.x-s)*(e.x-s)+(e.z-t)*(e.z-t),sd=class{constructor(t){this.X=t.map(e=>e[0]),this.Y=t.map(e=>e[1]),this.Z=t.map(e=>e[2]),this.n=t.length,this.L=(this.n-1)*.25,this.swim=[]}at(t,e={}){let i=Bt(0,le(this.n-1.0001,t*4)),n=Vi(i),r=i-n,{X:a,Y:o,Z:l}=this;e.x=a[n]+(a[n+1]-a[n])*r,e.y=o[n]+(o[n+1]-o[n])*r,e.z=l[n]+(l[n+1]-l[n])*r;let c=Bt(0,n-1),h=le(this.n-1,n+2),d=a[h]-a[c],u=l[h]-l[c],f=si(d*d+u*u)||1;return e.dx=d/f,e.dz=u/f,e}near(t,e){let i=0,n=1e9;for(let r=0;r<this.n;r++){let a=this.X[r]-t,o=this.Z[r]-e,l=a*a+o*o;l<n&&(n=l,i=r)}return{s:i*.25,d:si(n)}}},rd=class{constructor(t,e){this.x0=e[0]-3,this.z0=e[2]-4,this.w=Vi((e[1]-e[0]+6)/.5)+1,this.h=Vi((e[3]-e[2]+8)/.5)+1,this.ok=new Uint8Array(this.w*this.h);let i=1.15;for(let n of t)for(let r=0;r<n.n;r++){let a=(n.X[r]-this.x0)/.5,o=(n.Z[r]-this.z0)/.5;for(let l=Vi(a-2.4);l<=a+2.4;l++)for(let c=Vi(o-2.4);c<=o+2.4;c++)if(l>=0&&c>=0&&l<this.w&&c<this.h){let h=(l-a)*.5,d=(c-o)*.5;h*h+d*d<i*i&&(this.ok[c*this.w+l]=1)}}}cell(t,e){return[Bt(0,le(this.w-1,bn((t-this.x0)/.5))),Bt(0,le(this.h-1,bn((e-this.z0)/.5)))]}snap(t,e){let[i,n]=this.cell(t,e);if(this.ok[n*this.w+i])return[t,e];let r=null,a=1e9;for(let o=0;o<this.h;o++)for(let l=0;l<this.w;l++)if(this.ok[o*this.w+l]){let c=this.x0+l*.5,h=this.z0+o*.5,d=(c-t)*(c-t)+(h-e)*(h-e);d<a&&(a=d,r=[c,h])}return r}clear(t,e,i,n){let r=i-t,a=n-e,o=Vi(si(r*r+a*a)/.25)+1;for(let l=0;l<=o;l++){let[c,h]=this.cell(t+r*l/o,e+a*l/o);if(!this.ok[h*this.w+c])return!1}return!0}path(t,e,i,n){if(this.clear(t,e,i,n))return[[i,n]];let{w:r,h:a,ok:o}=this,l=this.cell(...this.snap(t,e)),c=this.cell(...this.snap(i,n)),h=new Int32Array(r*a).fill(1e9),d=new Int32Array(r*a).fill(-1),u=Array.from({length:15},()=>[]),f=l[1]*r+l[0],p=c[1]*r+c[0];h[f]=0,u[0].push(f);let b=0,m=0;for(;m<15;){let w=u[b%15];if(!w.length){b++,m++;continue}m=0;let x=w.pop();if(h[x]<b)continue;if(x===p)break;let E=x%r,C=(x-E)/r;for(let k=-1;k<=1;k++)for(let I=-1;I<=1;I++){if(!k&&!I)continue;let D=E+k,P=C+I;if(D<0||P<0||D>=r||P>=a)continue;let N=P*r+D;if(!o[N])continue;let H=b+(k&&I?14:10);H<h[N]&&(h[N]=H,d[N]=x,u[H%15].push(N))}}if(h[p]===1e9)return[[i,n]];let g=[];for(let w=p;w>=0;w=d[w])g.push([this.x0+w%r*.5,this.z0+Vi(w/r)*.5]);g.reverse(),g[g.length-1]=[i,n];let v=[],_=0,y=t,T=e;for(;_<g.length;){let w=g.length-1;for(;w>_&&!this.clear(y,T,g[w][0],g[w][1]);)w--;v.push(g[w]),[y,T]=g[w],_=w+1}return v}},Da=class{constructor(t){this.o=t;let e=this.M=ni[t.map];this.mode=t.mode||"normal",this.D=rp[this.mode],this.seed=(t.seed||1)>>>0,this.t=0,this.tick=0,this.ev=[],this.id=1,this.ups=t.ups||{},this.routes={};for(let[i,n]of Object.entries(t.world.routes)){let r=[];for(let a of n)r=r.concat(r.length?t.world.roads[a].slice(1):t.world.roads[a]);this.routes[i]=new sd(r),this.routes[i].k=i,this.routes[i].swim=t.world.swims?.[i]||[]}this.rl=Object.values(this.routes),this.nav=new rd(this.rl,t.world.bounds),this.gate=t.world.gate,this.gold=t.gold??bn(e.gold*(this.mode==="hard"?2.6:1)),this.lives=this.D.lives,this.max=this.lives,this.kills=0,this.earned=0,this.over=null,this.turned=!1,this.score=0,this.E=[],this.U=[],this.S=[],this.Z=[],this.walls=[],this.towers=t.world.spots.map((i,n)=>({i:n,x:i[0],y:i[1],z:i[2],k:null})),this.H=t.heroes.map((i,n)=>this._hero(i,n)),this.waves=this.mode==="hard"?Gx(e):e.waves,this.lesson=!!t.lesson,t.lesson&&(this.waves=[[["runner",4,1.6,"a"]],[["runner",7,1.2,"a"],["sword",1,1,"a",6]],[["runner",9,.9,"a"],["sword",3,2,"a",4]]],this.gold=300),this.wn=-1,this.q=[],this.wait=-1,this.waitMax=1,this.menCd=0,this.rainCd=12,this.tapCd=0,this.tap=e.tapK,this.dark=0,this.stats={early:0,calls:0,mug:0,tap:0,most:0,built:0,used:{}},this.out=0}rnd(){let t=this.seed=this.seed+1831565813|0;return t=Math.imul(t^t>>>15,1|t),t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}roll(t){return t[0]+(t[1]-t[0])*this.rnd()}up(t,e){return(this.ups[t]||0)>=e}e(t,e){this.ev.push({...e,ev:t})}cmd(t){if(this.over&&t.c!=="x")return!1;let e=this.towers[t.i];switch(t.c){case"build":{if(!e||e.k||!gn[t.k]||this.M.towers&&!this.M.towers.includes(t.k))return!1;let i=this.price(t.k,0);return this.gold<i?this.e("poor",{}):(this.gold-=i,Object.assign(e,{k:t.k,lv:0,f:null,spent:i,cd:.9,cd2:3,born:this.t,sk:{},aim:"first",out:0,stun:0,hits:0,buff:0,n:0}),e.rally=this.rally0(e),this.stats.built++,this.stats.most=Bt(this.stats.most,new Set(this.towers.filter(n=>n.k).map(n=>n.k)).size),this.stats.used[t.k]=(this.stats.used[t.k]||0)+1,this._crew(e),this.e("build",{i:e.i,k:t.k}),!0)}case"up":{if(!e?.k)return!1;let i=this.nextUp(e,t.b);return i?this.gold<i.cost?this.e("poor",{}):(this.gold-=i.cost,e.spent+=i.cost,e.lv<2?e.lv++:e.f=t.b,e.born=this.t,e.cd=.9,e.cd2=2.5,this._crew(e),this.e("up",{i:e.i,k:e.k,lv:e.lv,f:e.f}),!0):!1}case"skill":{if(!e?.f)return!1;let i=this.st(e).sk.find(a=>a.id===t.k),n=e.sk[t.k]||0;if(!i||n>=i.max)return!1;let r=i.cost[n];return this.gold<r?this.e("poor",{}):(this.gold-=r,e.spent+=r,e.sk[t.k]=n+1,this._crew(e),this.e("skill",{i:e.i,k:t.k}),!0)}case"sell":{if(!e?.k)return!1;let i=this.refund(e);return this.gold+=i,this.U=this.U.filter(n=>n.tw!==e.i),this.Z=this.Z.filter(n=>n.tw!==e.i),this.e("sell",{i:e.i,k:e.k,g:i}),e.k=null,e.f=null,!0}case"rally":{if(!e?.k)return!1;let i=this.st(e).r,[n,r]=this.nav.snap(t.x,t.z);if(ke(n,r,e)>i*i){let a=si(ke(n,r,e));if([n,r]=this.nav.snap(e.x+(n-e.x)/a*i,e.z+(r-e.z)/a*i),ke(n,r,e)>(i+1)*(i+1))return!1}return e.rally=[n,r],this._posts(e),this.e("rally",{i:e.i,x:n,z:r}),!0}case"aim":return e?.k&&(e.aim=t.m),!0;case"fix":return e?.k&&e.out>0&&(e.out=Bt(0,e.out-1.6),this.e("fix",{i:e.i,done:e.out<=0})),!0;case"hero":return this.go(this.H[t.h],t.x,t.z);case"cast":return this.cast(this.H[t.h],t.s,t.x,t.z);case"men":{if(this.menCd>0)return!1;this.stats.calls++;let[i,n]=this.nav.snap(t.x,t.z),r=this.up("call",4)?3:2,a=this.up("call",2)?1.5:1,o=ns.men;for(let l=0;l<r;l++)this.unit({k:"villager",v:this.id%3,x:i+(l-(r-1)/2)*.7,z:n+l%2*.4,hp:o.hp*a,dmg:o.dmg.map(c=>c*a),cd:1.1,life:o.t,sp:1.8,home:[i+(l-(r-1)/2)*.7,n+l%2*.4],leash:1.9,drop:1});return this.menCd=this.menMax=o.cd-(this.up("call",1)?3:0),this.e("men",{x:i,z:n}),!0}case"rain":{if(this.rainCd>0)return!1;this.stats.calls++;let i=ns.rain;return this.Z.push({k:"rain",x:t.x,z:t.z,r:i.r,t:.7,n:i.waves+(this.up("call",3)?3:0),gap:.32,dmg:i.dmg,id:this.id++}),this.rainCd=this.rainMax=i.cd,this.e("rain",{x:t.x,z:t.z,r:i.r,n:i.waves+(this.up("call",3)?3:0)}),!0}case"relight":return this.relight(t.i);case"next":return this.call();case"tap":return this.mapTap(t)}return!1}price(t,e){let i=gn[t].lv[e].cost;return e||(i=bn(i*(1+.3*this.towers.filter(n=>n.k===t).length)/5)*5),t==="cog"&&this.up("cog",4)?bn(i*.9):i}st(t){let e=gn[t.k];return t.f?e[t.f]:e.lv[t.lv]}nextUp(t,e){let i=gn[t.k];if(t.lv<2)return{...i.lv[t.lv+1],cost:this.price(t.k,t.lv+1)};if(t.f||!e)return null;let n=i[e];return n&&!(this.M.locked||[]).includes(n.id)?n:null}refund(t){return this.t-t.born<3&&t.lv===0?t.spent:bn(t.spent*.65)}range(t){let e=this.st(t).r;return(t.k==="net"&&this.up("net",1)||t.k==="ink"&&this.up("ink",1))&&(e*=1.1),t.dark>0&&(e*=.55),e}rally0(t){let e=null,i=1e9;for(let n of this.rl){let r=n.near(t.x,t.z);if(r.d<i){i=r.d;let a=n.at(r.s);e=[a.x,a.z]}}return e}sk(t,e){return t.sk[e]||0}_crew(t){let e=this.st(t),i=(a,o)=>{let l=this.U.filter(c=>c.tw===t.i&&!c.wall);for(let c=0;c<a;c++){let h=l.find(d=>d.slot===c);if(h){let d=h.hp>0?h.hp/h.max:0;Object.assign(h,o),h.max=h.hp,h.hp=Bt(1,h.max*(d||1)),d===0&&h.dead>0?h.hp=0:h.dead=0}else this.unit({...o,slot:c,tw:t.i,x:t.x+(c-1)*.3,z:t.z+.9})}},n=this.up("bar",1)?1.15:1,r=this.up("bar",3)?1.2:1;t.k==="bar"&&i(3,{k:t.f==="a"?"shieldman":t.f==="b"?"fangirl":"soldier",lv:t.lv,hp:e.hp*n,dmg:e.dmg.map(a=>a*r),cd:e.cd,arm:e.arm,sp:t.f==="b"?2.2:1.8,back:e.back-(this.up("bar",2)?2.5:0),leash:2.2,fan:t.f==="b"?1:0,bash:this.sk(t,"bash")*.12,lock:this.sk(t,"lock"),slip:this.sk(t,"petal")?.4:0}),t.f==="b"&&t.k==="cog"&&i(e.dogs+this.sk(t,"pack"),{k:"towerdog",hp:e.dogHp*(1+this.sk(t,"jaw")*.3),dmg:e.dogDmg.map(a=>a*(1+this.sk(t,"jaw")*.3)),cd:e.dogCd,arm:.1,sp:3.6,back:e.back,leash:e.dogR,dog:1,slowHit:.25}),t.f==="b"&&t.k==="ink"&&(t.crows=Array.from({length:e.crows+this.sk(t,"murder")},(a,o)=>t.crows?.[o]||{cd:o*.4,e:0})),this._posts(t)}_posts(t){let e=this.U.filter(l=>l.tw===t.i&&l.slot!==void 0),[i,n]=t.rally,r=this.rl[0],a=1e9;for(let l of this.rl){let c=l.near(i,n);c.d<a&&(a=c.d,r=l,r._s=c.s)}let o=r.at(r._s);e.forEach(l=>{let c=l.slot,h,d;l.dog?(h=(c-1)*.7,d=c%2?.5:-.5):(h=c===0?-.45:.3,d=c===0?0:c===1?.62:-.62),l.home=[i-o.dx*h-o.dz*d,n-o.dz*h+o.dx*d],l.t||(l.go=1)})}unit(t){let e={id:this.id++,hp:50,max:0,dmg:[1,2],cd:1,c:.3,arm:0,sp:1.8,r:.3,t:0,st:0,dx:0,dz:1,home:null,leash:1.8,dead:0,...t};return e.max=e.max||e.hp,e.home||(e.home=[e.x,e.z]),this.U.push(e),e}_hero(t,e){let i=qe[t],n=this.routes[Object.keys(this.routes)[0]],r=n.at(n.L-7-e*1.6),a=this.unit({k:t,hero:e+1,x:r.x,z:r.z+(e?.5:-.4),lv:1,xp:0,air:i.air,rng:i.r,sp:i.sp,back:i.back,arm:i.arm,leash:i.r>2?i.r:2.1,cs:[3,3],path:[],type:i.dmgType,p:e});return this.stat(a),a.hp=a.max,a}stat(t){let e=qe[t.k],i=t.lv-1,n=t.max?t.hp/t.max:1;t.max=bn(e.hp*(1+Zs.hp*i)*(this.up("hero",2)?1.12:1)),t.hp=t.max*n,t.dmg=e.dmg.map(r=>r*.52*(1+Zs.dmg*i)*(this.up("hero",3)?1.12:1)),t.cd=e.cd}xp(t,e){if(!(!t||t.lv>=Zs.max))for(t.xp+=e*(this.up("hero",1)?1.2:1);t.lv<Zs.max&&t.xp>=Zs.xp(t.lv);)t.xp-=Zs.xp(t.lv),t.lv++,this.stat(t),t.hp=le(t.max,t.hp+t.max*.35),this.e("level",{id:t.id,lv:t.lv,x:t.x,z:t.z})}go(t,e,i){if(!t||t.dead>0)return!1;[e,i]=this.nav.snap(e,i),t.path=this.nav.path(t.x,t.z,e,i),t.home=[e,i],t.t=0,t.go=1,t.ord=1;for(let n of this.E)n.by===t.id&&(n.by=0);return this.e("go",{id:t.id,x:e,z:i}),!0}k(t){return .54*(1+(t.lv-1)*.13)}cast(t,e,i,n){if(!t||t.dead>0||t.st>0||t.cs[e]>0||t.busy>0)return!1;let r=qe[t.k],a=e?r.s2:r.s1,o=this.k(t),l=!0,c=(f,p=t,b=99,m=()=>!0)=>this.E.filter(g=>this.can(g,1)&&qt(g,p)<f*f&&m(g)).sort((g,v)=>this.left(g)-this.left(v)).slice(0,b),h=f=>{let p=null,b=f*f;for(let m of this.E)if(this.can(m,1)){let g=qt(m,t);g<b&&(b=g,p=m)}return p},d=f=>{let p=h(f);return p?this.ahead(p):null},u=a.id;if(u==="long"){let f=c(11)[0];if(!f)return!1;let p=si(qt(f,t))||1,b=(f.x-t.x)/p,m=(f.z-t.z)/p;t.busy=1,this.later(.9,{k:"line",x:t.x,z:t.z,dx:b,dz:m,len:15,w:.75,dmg:150*o,src:t.id}),this.e("cast",{id:t.id,s:e,k:u,x:t.x,z:t.z,dx:b,dz:m})}else if(u==="rico"){let f=c(8)[0];if(!f)return!1;t.busy=.5,this.shot({k:"rico",u:t,e:f,T:.28,dmg:[60*o,80*o],n:4,delay:.45}),this.e("cast",{id:t.id,s:e,k:u,to:f.id})}else if(u==="net"){let f=c(6)[0];if(!f)return!1;t.busy=.6;let p=this.lead(f,.8);this.shot({k:"bignet",u:t,x:p.x,z:p.z,T:.5,delay:.55,r:2.1,dmg:[20*o,30*o],hold:2.6+t.lv*.12}),this.e("cast",{id:t.id,s:e,k:u,x:p.x,z:p.z})}else if(u==="slide"){let f=h(9);if(!f)return!1;let p=this.routes[f.r];t.busy=.6;let b=Bt(4,le(f.s+1,p.near(t.x,t.z).s));for(let m=0;m<3;m++)this.S.push({k:"roll",kind:"rock",id:this.id++,r:f.r,s:b+m*.4,off:(m-1)*.6,sp:5,len:12,t:-.55-m*.22,dmg:[55*o,80*o],hit:{},stun:.4,push:.4,rad:.62});this.e("cast",{id:t.id,s:e,k:u})}else if(u==="btrap"){let f=this.Z.filter(b=>b.k==="btrap"&&b.own===t.id),p=this.nav.snap(i??t.x,n??t.z);f.length>=3&&this.Z.splice(this.Z.indexOf(f[0]),1),t.busy=.5,this.Z.push({k:"btrap",own:t.id,id:this.id++,x:p[0],z:p[1],arm:.6,dmg:[95*o,125*o],hold:2.2,r:.55}),this.e("cast",{id:t.id,s:e,k:u,x:p[0],z:p[1]})}else if(u==="bear"){let f=h(10);if(!f)return!1;t.busy=.5,this.bear(f.r,this.routes[f.r].near(t.x,t.z).s,[80*o,115*o],9,{stay:9,hp:320*o,own:t.id}),this.e("cast",{id:t.id,s:e,k:u})}else if(u==="wall"){let f=d(6)||this.near(t);if(!f)return!1;t.busy=.6,this.walls=this.walls.filter(b=>b.own!==t.id||(this.e("wallend",{id:b.id}),0));let p={id:this.id++,own:t.id,r:f.r,s:f.s,x:f.x,z:f.z,dx:f.dx,dz:f.dz,hp:300*o,max:300*o,t:14,rise:.5};this.walls.push(p),this.e("cast",{id:t.id,s:e,k:u,x:f.x,z:f.z}),this.e("wall",{...p}),this.boom(f.x,f.z,1.4,[18*o,26*o],"phys",{stun:.7,src:t.id,ground:1})}else if(u==="spike"){let f=h(5);if(!f)return!1;let p=si(qt(f,t))||1,b=(f.x-t.x)/p,m=(f.z-t.z)/p;t.busy=.6;for(let g=0;g<6;g++)this.later(.45+g*.09,{k:"boom",x:t.x+b*(1+g*.85),z:t.z+m*(1+g*.85),r:.8,dmg:[36*o,52*o],o:{stun:.8,ground:1,src:t.id,once:"sp"+this.id},v:"spike"});this.id++,this.e("cast",{id:t.id,s:e,k:u,dx:b,dz:m})}else if(u==="reel"){let p=this.E.filter(b=>this.can(b,1)&&!Nt[b.k].boss).sort((b,m)=>this.left(b)-this.left(m)).find(b=>qt(b,t)<121);if(!p)return!1;t.busy=.9,this.free(p),this.later(.5,{k:"reel",e:p.id,dmg:40*o,src:t.id}),this.e("cast",{id:t.id,s:e,k:u,to:p.id})}else if(u==="flood"){let f=h(8);if(!f)return!1;t.busy=.6;let p=this.routes[f.r],b=p.near(t.x,t.z).s;this.S.push({k:"wave",kind:"flood",id:this.id++,r:f.r,s:le(p.L,b+1),sp:5.5,len:11,t:-.45,dmg:[26*o,36*o],push:2.6,slow:.4,hit:{},rad:1.5,src:t.id}),this.e("cast",{id:t.id,s:e,k:u})}else if(u==="vanish"){let f=c(9).sort((p,b)=>b.hp-p.hp||p.id-b.id)[0];if(!f)return!1;t.busy=1.25,t.hid=1.1,this.free2(t),this.later(1.05,{k:"strike",e:f.id,u:t.id,dmg:240*o}),this.e("cast",{id:t.id,s:e,k:u,to:f.id})}else if(u==="crows"){if(!h(4))return!1;t.busy=.5,this.Z.push({k:"crows",own:t.id,id:this.id++,x:t.x,z:t.z,follow:t.id,r:2.7,t:0,n:8,gap:.5,dmg:[13*o,19*o],blind:1.5}),this.e("cast",{id:t.id,s:e,k:u})}else if(u==="dog"){if(!c(12)[0])return!1;t.busy=.4;let p=this.U.find(b=>b.k==="greg");p&&(p.life=0),this.unit({k:"greg",x:t.x,z:t.z+.3,hp:210*o,dmg:[14*o,20*o],cd:.75,sp:4.4,life:13,home:[t.x,t.z],leash:12,dog:1,fast:1,slowHit:.4,drop:0}),this.e("cast",{id:t.id,s:e,k:u})}else if(u==="over"){let f=this.towers.filter(p=>p.k&&p.out<=0).sort((p,b)=>qt(p,t)-qt(b,t))[0];if(!f||qt(f,t)>64)return!1;t.busy=.8,f.buff=9,this.e("cast",{id:t.id,s:e,k:u,i:f.i})}else if(u==="canopy"){let f=i===void 0?this.best(2):{x:i,z:n};if(!f)return!1;[i,n]=this.nav.snap(f.x,f.z),t.busy=1.05,t.hid=.95,this.free2(t),t.path=[],t.home=[i,n];let p=t.x,b=t.z;this.later(.95,{k:"land",u:t.id,x:i,z:n,r:1.7,dmg:[70*o,95*o]}),this.e("cast",{id:t.id,s:e,k:u,x:i,z:n,x0:p,z0:b})}else if(u==="parasol"){let f=h(7);if(!f)return!1;t.busy=.5;let p=si(qt(f,t))||1;this.S.push({k:"boomer",id:this.id++,x:t.x,z:t.z,dx:(f.x-t.x)/p,dz:(f.z-t.z)/p,t:-.3,T:1.3,len:6.5,own:t.id,dmg:[30*o,44*o],rad:.95,hit:{},push:.5}),this.e("cast",{id:t.id,s:e,k:u})}else if(u==="smoke"){let f=c(6.5);if(!f.length)return!1;t.busy=1,t.hid=.8,this.free2(t);let p=t.x,b=t.z;f.slice(0,7).forEach((m,g)=>this.later(.35+g*.07,{k:"cut",e:m.id,u:t.id,dmg:75*o,i:g})),this.later(.35+le(7,f.length)*.07,{k:"back",u:t.id}),this.unit({k:"log",x:p,z:b,hp:130*o,dmg:[0,0],cd:9,life:4,sp:0,leash:1.6,taunt:1,still:1,home:[p,b],drop:0}),this.e("cast",{id:t.id,s:e,k:u,hits:f.slice(0,7).map(m=>m.id)})}else if(u==="caltrop"){let f=d(5)||this.near(t);if(!f)return!1;t.busy=.4,this.Z.push({k:"caltrop",own:t.id,id:this.id++,x:f.x,z:f.z,r:1.5,t:.3,n:14,gap:.5,dmg:[8*o,12*o],slow:.5}),this.e("cast",{id:t.id,s:e,k:u,x:f.x,z:f.z})}else if(u==="tide"){let f=h(8);if(!f)return!1;t.busy=.8;let p=this.routes[f.r];this.S.push({k:"wave",kind:"ink",id:this.id++,r:f.r,s:le(p.L,p.near(t.x,t.z).s+1),sp:4.6,len:13,t:-.5,dmg:[42*o,58*o],type:"magic",push:.3,slow:.55,slowT:5,weak:.5,hit:{},rad:1.5,src:t.id,pool:1}),this.e("cast",{id:t.id,s:e,k:u})}else if(u==="slip"){t.busy=.6,t.hid=.55,this.free2(t),this.Z.push({k:"pool",own:t.id,id:this.id++,x:t.x,z:t.z,r:1.6,t:.2,n:10,gap:.5,dmg:[12*o,18*o],type:"magic",slow:.35});let f=this.near(t),p=this.routes[f.r],b=p.at(le(p.L-2,f.s+3.2));this.later(.5,{k:"move",u:t.id,x:b.x,z:b.z}),t.home=[b.x,b.z],t.path=[],this.e("cast",{id:t.id,s:e,k:u,x:b.x,z:b.z})}else if(u==="cataract"){let f=h(10);if(!f)return!1;t.busy=1;let p=this.routes[f.r];this.S.push({k:"wave",kind:"cataract",id:this.id++,r:f.r,s:le(p.L,p.near(t.x,t.z).s+2.5),sp:6.5,len:18,t:-.8,dmg:[80*o,110*o],push:3.4,slow:.3,stun:.8,hit:{},rad:1.7,src:t.id}),this.e("cast",{id:t.id,s:e,k:u})}else if(u==="decree"){t.busy=.8;let f=0;for(let p of this.U)p.dead<=0&&qt(p,t)<25&&(p.hp=le(p.max,p.hp+p.max*.4),p.pow=7,f++);this.e("cast",{id:t.id,s:e,k:u,n:f})}else l=!1;return l&&(t.cs[e]=a.cd*(1-(t.lv-1)*.02),(t.cm||=[])[e]=t.cs[e]),l}near(t){let e=null,i=1e9;for(let n of this.rl){let r=n.near(t.x,t.z);r.d<i&&(i=r.d,e={r:n.k,s:r.s,...n.at(r.s)})}return e}best(t){let e=null,i=0;for(let n of this.E)if(this.can(n,1)){let r=0;for(let a of this.E)this.can(a,1)&&qt(n,a)<t*t&&(r+=1+le(3,a.hp/200));r>i&&(i=r,e=n)}return e}ahead(t){let e=this.routes[t.r],i=le(e.L-1.5,t.s+1.3);return{r:t.r,s:i,...e.at(i)}}later(t,e){this.S.push({...e,k:"later",what:e.k,t:-t,id:this.id++})}free(t){for(let e of this.U)e.t===t.id&&(e.t=0);t.by=0}free2(t){for(let e of this.E)e.by===t.id&&(e.by=0);t.t=0}left(t){return this.routes[t.r].L-t.s}can(t,e){return t.hp>0&&!t.under&&(e||!t.fly||t.down>0)&&!t.gone}spawn(t,e,i=0,n={}){let r=Nt[t],a=this.routes[e]||this.rl[0],o=this.mode==="endless"?1+Bt(0,this.wn-11)*.09:1,l=this.M.grow||[1,0],c=bn(r.hp*this.D.hp*(this.mode==="hard"&&this.M.hard||1)*o*(this.lesson?1:r.boss?l[2]||1:l[0]+l[1]*Bt(0,this.wn))),h={id:this.id++,k:t,r:a.k,s:i,off:r.boss?0:(this.rnd()-.5)*1.25,hp:c,max:c,sp:r.sp*(r.boss?1:.95+this.rnd()*.1),arm:r.arm,mr:r.mr,fly:r.fly||0,hasten:0,by:0,c:.5,st:0,rt:0,slow:0,slowT:0,down:0,weak:0,blind:0,dot:0,dotT:0,smoke:r.smoke||0,sx:1.5+this.rnd()*2,x:0,z:0,dx:1,dz:0,rad:r.r,age:0,...n};if(r.snare&&(h.sx=2+this.rnd()*3),r.boss&&this.M.bossAt&&t===this.M.boss){let[d,u]=this.M.bossAt,f=1e9;for(let p=0;p<a.n;p++){let b=ke(d,u,{x:a.X[p],z:a.Z[p]});b<f&&(f=b,h.s=p*a.L/(a.n-1))}a.at(h.s,h),h.off=(d-h.x)*-h.dz+(u-h.z)*h.dx,h.busy=3}else r.boss&&this.M.bossS&&t===this.M.boss&&(h.s=this.M.bossS,h.busy=2.2);return a.at(h.s,h),h.x+=-h.dz*h.off,h.z+=h.dx*h.off,this.E.push(h),this.e("spawn",{id:h.id,k:t,boss:r.boss}),r.boss&&this.e("boss",{id:h.id,k:t}),h}hurt(t,e,i="phys",n={}){if(t.hp<=0||t.under||t.gone)return 0;let r=Nt[t.k];if(t.smoke)return t.smoke=0,this.e("dodge",{id:t.id,x:t.x,z:t.z}),0;let a=0;i==="phys"||i==="storm"?(a=t.arm,t.cov>0&&(a=Bt(a,.4)),t.rust>0&&(a*=.6),a*=1-(n.pierce||0),i==="storm"&&(a*=.5)):i==="magic"&&(a=t.mr,t.curse>0&&(a*=.66)),t.shell>0&&(a=i==="magic"?.85:.95),t.open>0&&(a=0);let o=e*(1-a);t.hp-=o,t.hot=.12;let l=n.src&&this.U.find(c=>c.id===n.src);return l?.hero&&this.xp(l,o*.11),this.e("hurt",{id:t.id,n:o,type:i,big:o>t.max*.3}),t.k==="kennel"&&!t.let&&t.hp<t.max*.6&&this.dogs(t),t.hp<=0&&this.kill(t,i,n),o}kill(t,e,i={}){let n=Nt[t.k];t.gone=1,this.free(t),this.kills++,t.loot&&this.stats.mug++;let r=bn(n.gold*this.D.gold*(this.mode==="endless"&&this.wn>14?.6:1))+(t.loot||0);this.gold+=r,this.earned+=r,this.score+=n.gold*10;for(let o of this.H)o.dead<=0&&qt(o,t)<90&&this.xp(o,4+n.gold*.9);if(this.e("kill",{id:t.id,k:t.k,x:t.x,z:t.z,dx:t.dx,dz:t.dz,g:r,type:e,big:i.big,fly:t.fly&&t.down<=0,how:i.how}),n.split)for(let o of[-.4,.4])this.spawn(n.split,t.r,Bt(0,t.s+o),{off:t.off+o*.8});let a=i.tw!==void 0?this.towers[i.tw]:this.towers.find(o=>o.f==="a"&&o.k==="ink"&&qt(o,t)<41);if(a&&a.k==="ink"&&a.f==="a"&&!n.boss&&!t.fly&&t.k!=="monkey"){let o=this.st(a),l=this.sk(a,"deep");if(this.U.filter(c=>c.own==="g"+a.i).length<o.riseMax+l&&this.rnd()<o.rise+l*.15){let c=this.unit({k:"risen",as:t.k,own:"g"+a.i,x:t.x,z:t.z,hp:le(700,t.max*(o.riseHp+l*.12)),dmg:n.dmg[1]?n.dmg:[6,10],cd:n.cd,arm:n.arm*.5,sp:Bt(.8,n.sp*.75),life:o.riseT,rt:t.r,rs:t.s,leash:2,drop:1,born:.9});this.e("rise",{id:c.id,x:t.x,z:t.z,i:a.i})}}if(n.boss){this.bossDead=1;for(let o of[...this.E])o!==t&&o.hp>0&&(o.hp=0,this.kill(o,"true",{}));this.q=[]}}dogs(t){t.let=1;for(let e=0;e<2;e++)this.spawn("hound",t.r,t.s+.5+e*.3,{off:t.off+(e?.5:-.5)});this.e("dogs",{id:t.id})}slow(t,e,i){Nt[t.k].boss&&(e*=.5),(e>=t.slow||t.slowT<=0)&&(t.slow=e),t.slowT=Bt(t.slowT,i)}wary(t,e){let i=1/(1+(t.wary||0)*.55);return t.wary=le(6,(t.wary||0)+e),e*i}stun(t,e){Nt[t.k].boss&&(e*=.3),t.st=Bt(t.st,this.wary(t,e))}root(t,e){Nt[t.k].boss&&(e*=.35),t.rt=Bt(t.rt,this.wary(t,e))}push(t,e){(Nt[t.k].boss||t.arm>.6)&&(e*=.25),t.k==="brute"&&(e*=.4),t.kb=(t.kb||0)+e,this.free(t)}boom(t,e,i,n,r,a={}){let o=0;for(let l of[...this.E]){if(!this.can(l,!a.ground)||ke(t,e,l)>(i+l.rad*.5)**2)continue;if(a.once){if(l.once===a.once)continue;l.once=a.once}o++;let c=Array.isArray(n)?this.roll(n):n;if(a.net){let h=Nt[l.k].slip;if(h){this.hurt(l,c*(1-h),r,a),this.slow(l,a.slow*(1-h),a.slowT*(1-h));continue}}a.stun&&this.stun(l,a.stun),a.slow&&this.slow(l,a.slow,a.slowT||2),a.down&&l.fly&&this.ground(l,a.down),a.root&&this.root(l,a.root),a.push&&this.push(l,a.push),this.hurt(l,c,r,a)}return o}ground(t,e){t.fly&&(Nt[t.k].boss&&(e=le(e,2.2)),t.down<=0&&this.e("down",{id:t.id}),t.down=Bt(t.down,e))}hitU(t,e,i,n={}){if(t.dead>0||t.hid>0||t.hp<=0)return;if(i&&i.blind>0&&this.rnd()<.5)return this.e("miss",{id:t.id});if(t.slip&&this.rnd()<t.slip)return this.e("miss",{id:t.id});let r=t.arm;t.lock&&(r=1-(1-r)*.67),i?.weak>0&&(e*=1-i.weakK),t.hp-=e*(1-(n.true?0:r)),t.hot=.12,t.calm=0,this.e("uhurt",{id:t.id,n:e}),t.hp<=0&&this.fall(t)}fall(t){t.hp=0,this.free2(t),t.path=[],t.hero||t.tw!==void 0?(t.dead=t.back*(t.hero&&this.up("hero",4)?.7:1)+(t.hero?t.lv*.8:0),t.deadMax=t.dead):t.dead=1e9,this.e("fall",{id:t.id,k:t.k,x:t.x,z:t.z})}bear(t,e,i,n,r={}){let a=this.unit({k:"bear",x:0,z:0,hp:r.hp||1,dmg:i.map(o=>o*.4),cd:1.2,arm:.3,sp:2,life:30,leash:2,own:r.own,rt:t,rs:e,run:n,runDmg:i,hit:{},stay:r.stay||0,drop:1,r:.55,tw2:r.tw});return this.routes[t].at(e,a),this.e("bear",{id:a.id}),a}lead(t,e){let i=this.routes[t.r],n=t.st>0||t.rt>0||t.by?0:t.sp*(1-(t.slowT>0?t.slow:0)),r=i.at(le(i.L,t.s+n*e));return{x:r.x-r.dz*t.off,z:r.z+r.dx*t.off}}shot(t){let e={t:-(t.delay||0),id:this.id++,...t};return t.u&&(e.x0=t.u.x,e.z0=t.u.z,e.src=t.u.id,delete e.u),t.e&&(e.to=t.e.id,e.x=t.e.x,e.z=t.e.z,delete e.e),this.S.push(e),this.e("shot",{...e}),e}land(t){let e=t.to&&this.E.find(n=>n.id===t.to),i={src:t.src,tw:t.tw,pierce:t.pierce};switch(t.k){case"bolt":case"ricob":e&&this.can(e,1)&&this.hurt(e,this.roll(t.dmg),t.type||"phys",i);break;case"rico":{if(e&&this.can(e,1)&&this.hurt(e,this.roll(t.dmg),"phys",{...i,pierce:.4}),t.n>0){let n={...t.seen||{},[t.to]:1},r=this.E.filter(a=>this.can(a,1)&&!n[a.id]&&ke(t.x,t.z,a)<16).sort((a,o)=>ke(t.x,t.z,a)-ke(t.x,t.z,o))[0];if(r){let a=this.shot({k:"rico",e:r,T:.16,dmg:t.dmg.map(o=>o*.85),n:t.n-1,x0:t.x,z0:t.z,src:t.src,low:1});a.seen=n}}break}case"net":{let n=this.boom(t.x,t.z,t.area,t.dmg,"phys",{...i,slow:t.slow,slowT:t.slowT,down:t.down,net:1});this.e("net",{x:t.x,z:t.z,r:t.area,n});break}case"bignet":this.boom(t.x,t.z,t.r,t.dmg,"phys",{...i,root:t.hold,down:t.hold}),this.e("netbig",{x:t.x,z:t.z,r:t.r,t:t.hold});break;case"hold":e&&this.can(e,1)&&(this.ground(e,t.hold),this.root(e,t.hold),this.stun(e,t.hold),e.dot=Bt(e.dot,t.dps),e.dotT=t.hold,this.e("held",{id:e.id,t:t.hold}));break;case"stone":{let n=this.boom(t.x,t.z,t.area,t.dmg,"phys",{...i,ground:1,slow:t.shiver?.25:0,slowT:1});this.e("crash",{x:t.x,z:t.z,r:t.area,n}),t.after&&this.later(.35,{k:"boom",x:t.x,z:t.z,r:t.area*1.1,dmg:t.dmg.map(r=>r*.5),o:{ground:1},v:"after"});break}case"cog":{if(e&&this.can(e,1)&&(this.hurt(e,this.roll(t.dmg),"phys",i),this.e("cogh",{x:e.x,z:e.z,id:e.id})),t.n>1&&!(e&&e.arm>=.4&&!t.pierce)){let n={...t.seen||{},[t.to]:1},r=e?e.x:t.x,a=e?e.z:t.z,o=this.E.filter(l=>this.can(l,1)&&!n[l.id]&&ke(r,a,l)<10.5).sort((l,c)=>ke(r,a,l)-ke(r,a,c))[0];if(o){let l=this.shot({k:"cog",e:o,T:.24,dmg:t.dmg.map(c=>c*.78),n:t.n-1,x0:r,z0:a,tw:t.tw,low:1,pierce:t.pierce,lv:t.lv});l.seen=n}else this.e("cogdrop",{x:r,z:a})}else this.e("cogdrop",{x:t.x,z:t.z});break}case"ink":e&&this.can(e,1)&&(t.curse&&(e.curse=4),t.stain&&this.slow(e,.2,1.2),this.hurt(e,this.roll(t.dmg),"magic",i)),this.e("inkh",{x:t.x,z:t.z});break;case"snare":{let n=this.U.find(r=>r.id===t.tu);n&&n.dead<=0&&!n.hid&&(n.st=Bt(n.st,n.hero?1.6:3.2),this.hitU(n,8,null),this.e("snared",{id:n.id,t:n.st}));break}case"keg":{let n=this.towers[t.i];n.k&&(n.out=Bt(n.out,t.out),this.e("towerout",{i:t.i,t:t.out,why:"keg"}));for(let r of this.U)ke(t.x,t.z,r)<2.2&&this.hitU(r,24);break}case"jar":for(let n of this.U)ke(t.x,t.z,n)<t.r*t.r&&this.hitU(n,t.d,null);this.e("jar",{x:t.x,z:t.z,r:t.r});break;case"coal":{for(let r of this.U)ke(t.x,t.z,r)<2.6&&this.hitU(r,t.d,null);let n=this.towers[t.i];n?.k&&(n.out=Bt(n.out,3.5),this.e("towerout",{i:t.i,t:3.5,why:"coal"})),this.e("jar",{x:t.x,z:t.z,r:1.4,hot:1});break}}}_later(t){let e=t.u&&this.U.find(n=>n.id===t.u),i=t.e&&this.E.find(n=>n.id===t.e);switch(t.what){case"line":{let n=0;for(let r of[...this.E]){if(!this.can(r,1))continue;let a=r.x-t.x,o=r.z-t.z,l=a*t.dx+o*t.dz,c=cc(a*t.dz-o*t.dx);l>0&&l<t.len&&c<t.w+r.rad*.5&&(n++,this.hurt(r,t.dmg*(.9+this.rnd()*.2),"phys",{src:t.src,pierce:.5,how:"shot"}))}this.e("long",{x:t.x,z:t.z,dx:t.dx,dz:t.dz,len:t.len,n,src:t.src});break}case"boom":this.boom(t.x,t.z,t.r,t.dmg,t.type||"phys",t.o||{}),this.e(t.v||"boom",{x:t.x,z:t.z,r:t.r});break;case"reel":if(i&&i.hp>0&&!i.gone){let n=this.routes[i.r],r=Bt(8,i.s*.92);i.drag={v:r/1.9,left:le(i.s,r)},this.stun(i,2.3),i.under=0,this.e("reel",{id:i.id,src:t.src}),this.hurt(i,t.dmg,"phys",{src:t.src})}break;case"strike":e&&(e.hid=0,i&&this.can(i,1)&&(e.x=i.x-i.dx*.7,e.z=i.z-i.dz*.7,this.hurt(i,t.dmg,"phys",{src:t.u,pierce:.6,how:"cut",big:1}),this.stun(i,1)),e.home=[e.x,e.z],this.e("strike",{id:e.id,x:e.x,z:e.z}));break;case"land":e&&(e.hid=0,e.x=t.x,e.z=t.z,this.boom(t.x,t.z,t.r,t.dmg,"phys",{src:t.u,stun:.9,down:1.5}),this.e("mland",{id:e.id,x:t.x,z:t.z,r:t.r}));break;case"cut":e&&i&&this.can(i,1)&&(e.x=i.x+i.dx*.5,e.z=i.z+i.dz*.5,this.hurt(i,t.dmg,"phys",{src:t.u,how:"cut"}),this.e("cut",{x:i.x,z:i.z,i:t.i,id:e.id}));break;case"back":if(e){e.hid=0;let n=this.nav.snap(e.x,e.z);e.x=n[0],e.z=n[1],e.home=[e.x,e.z],this.e("back",{id:e.id,x:e.x,z:e.z})}break;case"move":e&&(e.hid=0,e.x=t.x,e.z=t.z,this.e("back",{id:e.id,x:e.x,z:e.z,ink:1}));break;case"fan":e&&e.dead<=0&&this.S.push({k:"boomer",kind:"fan",id:this.id++,x:e.x,z:e.z,dx:t.dx,dz:t.dz,t:0,T:1,len:4.2,own:e.id,dmg:t.dmg,rad:.55,hit:{},low:1});break;case"smash":this._smash(t);break;case"storm":if(t.i>=0){let n=this.towers[t.i];n.k&&(n.out=Bt(n.out,4),this.e("towerout",{i:t.i,t:4,why:"storm"}))}else this.boom(t.x,t.z,1.7,[55,80],"storm",{stun:1.2,down:2});this.e("storm",{x:t.x,z:t.z,i:t.i});break;case"tapfx":this.boom(t.x,t.z,t.r,t.dmg,t.type||"phys",t.o||{}),this.e("tapfx",{x:t.x,z:t.z,r:t.r,k:t.kk});break}}step(){if(this.over){this.t+=Ri,this.tick++;return}let t=Ri;this.t+=t,this.tick++;for(let e of["menCd","rainCd","tapCd"])this[e]=Bt(0,this[e]-t);this.wait>0&&(this.wait-=t,this.wait<=0&&this.wave());for(let e of this.q)for(e.d-=t;e.d<=0&&e.n>0;)e.n--,e.d+=e.gap,this.spawn(e.k,e.r);this.q.length&&(this.q=this.q.filter(e=>e.n>0),!this.q.length&&this.wn<this.waves.length-1&&this.wait<=0&&(this.wait=this.waitMax=this.restT(),this.e("soon",{t:this.wait}))),this.turned&&this.M.storm&&this._weather(t),this._enemies(t),this._units(t),this._towers(t),this._shots(t),this._zones(t),this.E=this.E.filter(e=>!e.gone),this.U=this.U.filter(e=>e.dead<1e8),this.lives<=0?(this.over="lost",this.e("lost",{})):this.mode!=="endless"&&this.wn>=this.waves.length-1&&!this.q.length&&!this.E.length?(this.over="won",this.e("won",{stars:this.stars()})):this.mode==="endless"&&!this.q.length&&this.wn>=this.waves.length-1&&this.waves.push(Hx(this,this.waves.length)),this.mode==="endless"&&!this.q.length&&this.wait<=0&&this.wn>=0&&(this.wait=this.waitMax=20,this.e("soon",{t:20}))}restT(){return this.waves[this.wn+1]?.some(t=>Nt[t[0]].boss)?34:26}stars(){let t=this.lives/this.max;return this.mode==="hard"?t>=1?3:t>=.6?2:1:this.lives>=18?3:this.lives>=8?2:1}call(){if(this.q.length||this.wn>=this.waves.length-1)return!1;let t=0;if(this.wait>0){this.stats.early++,t=bn(this.wait),this.gold+=t,this.earned+=t;let e=this.wait;for(let i of this.H)i.cs=i.cs.map(n=>Bt(0,n-e*.5));this.menCd=Bt(0,this.menCd-e*.5),this.rainCd=Bt(0,this.rainCd-e*.5),this.score+=t*5}return this.wait=0,this.wave(),this.e("early",{g:t}),!0}wave(){if(!(this.wn>=this.waves.length-1)&&(this.wn++,this.wait=0,this.q=this.waves[this.wn].map(([t,e,i,n,r])=>({k:t,n:Nt[t].boss||this.lesson?e:Math.ceil(e*(Nt[t].hp<110?1.35:1.1)*(this.mode==="hard"?1.12:1)),gap:Nt[t].hp<110&&!this.lesson?i*.82:i,r:n||"a",d:r||0})),this.e("wave",{n:this.wn}),!this.turned&&this.M.turnAt&&this.wn>=(this.mode==="hard"?1:this.M.turnAt)-1)){if(this.turned=!0,this.stT=9,this.M.rise)for(let t of this.rl)t.swim=t.swim.map(([e,i])=>[Bt(0,e-this.M.rise),i+this.M.rise]);this.e("turn",{})}}_enemies(t){for(let e of this.E)e.cov>0&&(e.cov-=t);for(let e of this.E)e.hasten=0;for(let e of this.E){let i=Nt[e.k];if(!(e.hp<=0)){if(i.cover)for(let n of this.E)n!==e&&n.r===e.r&&n.s<e.s&&e.s-n.s<i.cover&&(n.cov=.2);if(i.haste&&e.st<=0)for(let n of this.E)n!==e&&qt(e,n)<i.hasteR*i.hasteR&&(n.hasten=i.haste);if(i.dust)for(let n of this.towers)n.k&&qt(n,e)<i.dust*i.dust&&(n.dusty>0||this.e("dust",{i:n.i}),n.dusty=1.2)}}for(let e of this.E){if(e.hp<=0||e.gone)continue;let i=Nt[e.k],n=this.routes[e.r];e.age+=t,e.wary>0&&(e.wary=Bt(0,e.wary-t*.3));for(let h of["st","rt","slowT","down","weak","blind","dotT","rust","curse","hot","shell","open"])e[h]>0&&(e[h]-=t);if(e.dotT>0&&(this.hurt(e,e.dot*t,"true",{how:"dot"}),e.hp<=0))continue;if(e.drag){let h=le(e.drag.left,e.drag.v*t);e.s=Bt(0,e.s-h),e.drag.left-=h,e.drag.left<=.001&&(e.drag=null,e.st=.5),n.at(e.s,e),e.x+=-e.dz*e.off,e.z+=e.dx*e.off;continue}if(e.kb>.01){let h=le(e.kb,9*t);e.s=Bt(0,e.s-h),e.kb-=h}if(e.under=0,i.swim&&!e.boss)for(let[h,d]of n.swim)e.s>h&&e.s<d&&(e.under=1,e.by&&this.free(e));e.digT>0&&(e.digT-=t,e.under=1,e.digT<=0&&this.e("dug",{id:e.id,x:e.x,z:e.z}));let r=e.st>0||e.rt>0,a=e.st<=0,o=e.by&&this.U.find(h=>h.id===e.by);if(e.by&&(!o||o.dead>0||o.hid>0||qt(o,e)>9)&&(e.by=0),i.boss&&a&&this.boss(e,i,t)&&(r=!0,a=!1),e.k==="lantern"&&a&&(e.sx-=t,e.sx<=0)){e.sx=i.healCd;let h=this.E.filter(d=>d.hp>0&&d.hp<d.max&&qt(d,e)<i.healR*i.healR);if(h.length){for(let d of h)d.hp=le(d.max,d.hp+i.heal*(d.max>600?2:1)*(this.mode==="hard"?1.3:1));this.e("heal",{id:e.id,ids:h.map(d=>d.id)})}}if(i.snare&&a&&(e.sx-=t,e.sx<=0)){let h=this.U.filter(d=>d.dead<=0&&!d.hid&&!(d.st>0)&&d.sp>0&&qt(d,e)<i.snareR*i.snareR)[0];h?(e.sx=i.snare,this.shot({k:"snare",x0:e.x,z0:e.z,x:h.x,z:h.z,tu:h.id,T:.5,from:e.id}),this.e("ecast",{id:e.id})):e.sx=.4}if(i.keg&&!e.used&&a){for(let h of this.towers)if(h.k&&h.out<=0&&qt(h,e)<i.kegR*i.kegR){e.used=1,this.shot({k:"keg",x0:e.x,z0:e.z,x:h.x,z:h.z,i:h.i,T:.8,out:i.kegT,from:e.id}),this.e("ecast",{id:e.id});break}}e.busy>0&&(e.busy-=t,r=!0);let l=!e.fly||e.down>0?this.walls.find(h=>h.r===e.r&&h.s-e.s<.75+e.rad&&h.s-e.s>-.3||h.r!==e.r&&ke(h.x,h.z,e)<1.2):null;if(o&&e.by){if(r=!0,a&&!e.under){e.c-=t;let h=e.rad+o.r+.55;e.c<=0&&qt(o,e)<h*h*1.7&&(e.c=i.cd,this.e("eatk",{id:e.id,to:o.id}),e.sw=.32,e.swt=o.id)}}else l&&a&&(r=!0,e.c-=t,e.c<=0&&(e.c=i.cd,this.e("eatk",{id:e.id}),l.hp-=this.roll(i.dmg)*(e.weak>0?1-e.weakK:1),this.e("wallhit",{id:l.id})));if(e.sw>0&&(e.sw-=t,e.sw<=0)){let h=this.U.find(d=>d.id===e.swt);if(h&&h.dead<=0)if(i.sweep){for(let d of this.U)qt(d,e)<(i.sweep+.7)**2&&this.hitU(d,this.roll(i.dmg)*(d===h?1:.6),e);this.e("sweep",{x:e.x,z:e.z})}else i.gulp&&!h.hero&&!e.full&&this.rnd()<.55&&h.max<400?(e.full=1,e.busy=4.5,h.hp=0,this.fall(h),e.hp=le(e.max,e.hp+120),this.free(e),this.e("gulp",{id:e.id,u:h.id})):this.hitU(h,this.roll(i.dmg),e)}if(i.boss&&!r&&e.off){let h=e.sp*t;e.off=cc(e.off)<=h?0:e.off-Math.sign(e.off)*h}if(r){this._pos(e,n);continue}let c=e.sp*(1-(e.slowT>0?e.slow:0))*(1+e.hasten)*(e.rush||1);if(this.wet&&n.wet?.some(([h,d])=>e.s>h&&e.s<d)&&!e.fly&&(c*=.72),e.flee?e.s-=c*1.15*t:e.s+=c*t,this._pos(e,n),e.flee&&e.s<=.5)e.gone=1,this.free(e),this.e("robbed",{id:e.id,g:e.loot});else if(e.s>=n.L-1.2&&!e.flee)if(i.steal){let h=le(this.gold,i.steal);this.gold-=h,e.loot=h,e.flee=1,e.off=-e.off,this.e("steal",{id:e.id,g:h,x:e.x,z:e.z})}else e.gone=1,this.free(e),this.lives=Bt(0,this.lives-i.lives),this.e("leak",{id:e.id,k:e.k,n:i.lives,x:e.x,z:e.z})}for(let e of this.walls)e.t-=t,(e.hp<=0||e.t<=0)&&(e.gone=1,this.e("wallend",{id:e.id,broke:e.hp<=0}));this.walls=this.walls.filter(e=>!e.gone)}_pos(t,e){e.at(t.s,t),t.x+=-t.dz*t.off,t.z+=t.dx*t.off,t.flee&&(t.dx=-t.dx,t.dz=-t.dz)}_weather(t){if((this.stT-=t)>0)return;let e=this.towers.filter(o=>o.k&&!(o.out>0)&&!(o.dark>0));if(this.M.storm==="gust"){if(this.stT=17+this.rnd()*7,!e.length)return;let o=e[Vi(this.rnd()*e.length)];o.dark=11,this.e("gust",{x:o.x,z:o.z}),this.e("dark",{i:o.i});return}this.stT=10+this.rnd()*6;let i=this.best(1.8),n,r,a=-1;if(i&&(this.rnd()<.62||!e.length))n=i.x+i.dx*i.sp*.9,r=i.z+i.dz*i.sp*.9;else if(e.length){let o=e[Vi(this.rnd()*e.length)];n=o.x,r=o.z,a=o.i}else return;this.e("stormwarn",{x:n,z:r,r:1.7,t:1.3}),this.later(1.3,{k:"storm",x:n,z:r,i:a})}boss(t,e,i){if(t.sx-=i,t.busy>0)return!1;let n=a=>this.U.filter(o=>o.dead<=0&&!o.hid&&qt(o,t)<a*a&&o.sp>0),r=t.hp<t.max*.5;if(r&&!t.half&&(t.half=1,this.e("rage",{id:t.id}),t.k!=="snapper"&&(t.rush=1.25)),t.k==="juno"){if(n(2.1).length&&t.sx<=0)return t.sx=r?6:8.5,t.busy=1.25,this.e("bwarn",{id:t.id,k:"throw",x:t.x,z:t.z,r:2.3,t:.8}),this.later(.8,{k:"smash",b:t.id,kind:"throw",r:2.4,dmg:62}),!0;if(t.sx<=0){let o=n(6).filter(l=>qt(l,t)>5)[0];if(o)return t.sx=r?5:7,t.busy=.9,this.e("bwarn",{id:t.id,k:"jar",x:o.x,z:o.z,r:1.6,t:1.3}),this.shot({k:"jar",x0:t.x,z0:t.z,x:o.x,z:o.z,T:.8,delay:.5,r:1.6,d:55,from:t.id}),!0;t.sx=.5}}if(t.k==="snapper"){t.lost||(t.lost=0);let a=Vi((1-t.hp/t.max)*4);if(a>t.lost&&t.hp>0)return t.lost=a,t.shell=4.2,t.busy=4.2,this.free(t),this.e("shell",{id:t.id,t:4.2}),this.later(4.2,{k:"smash",b:t.id,kind:"burst",r:3.1,dmg:80}),!0;if(t.sx<=0){let o=n(2.6);if(o.length){t.sx=5.5,t.busy=1.3;let l=o[0];return this.e("bwarn",{id:t.id,k:"snap",x:l.x,z:l.z,r:1.3,t:.9}),this.later(.9,{k:"smash",b:t.id,kind:"snap",x:l.x,z:l.z,r:1.3,dmg:260}),!0}if(t.age>8)return t.sx=9,t.busy=1.6,this.e("bwarn",{id:t.id,k:"stomp",x:t.x,z:t.z,r:4.2,t:1.1}),this.later(1.1,{k:"smash",b:t.id,kind:"stomp",r:4.2,dmg:36}),!0;t.sx=.6}}if(t.k==="otto"&&t.sx<=0){let a=this.towers.filter(l=>l.k&&l.out<=0&&qt(l,t)<21.159999999999997).sort((l,c)=>qt(l,t)-qt(c,t))[0];if(a)return t.sx=r?6.5:9,t.busy=2.1,this.free(t),this.e("bwarn",{id:t.id,k:"hammer",i:a.i,x:a.x,z:a.z,r:1.4,t:1.6}),this.later(1.6,{k:"smash",b:t.id,kind:"hammer",i:a.i,x:a.x,z:a.z,r:1.8,dmg:70}),!0;if(n(2.2).length>1)return t.sx=6,t.busy=1.4,this.e("bwarn",{id:t.id,k:"ground",x:t.x,z:t.z,r:2.4,t:.9}),this.later(.9,{k:"smash",b:t.id,kind:"ground",r:2.4,dmg:90}),!0;t.sx=.5}if(t.k==="vesper"){if(t.sx<=0){t.sx=r?7:10;let a=this.lampsOn||={},o=this.towers.filter(l=>l.k&&!(l.dark>0)).sort((l,c)=>qt(l,t)-qt(c,t)).slice(0,r?3:2);if(o.length)return t.busy=1.2,this.e("bwarn",{id:t.id,k:"dark",is:o.map(l=>l.i),x:o[0].x,z:o[0].z,r:1.6,t:1}),this.later(1,{k:"smash",b:t.id,kind:"dark",is:o.map(l=>l.i)}),!0}if(t.mo=(t.mo??6)-i,t.mo<=0){t.mo=r?8:12;for(let a=0;a<(r?4:3);a++)this.spawn("moth",t.r,Bt(0,t.s-.5-a*.6),{off:(a-1)*.7});this.e("brood",{id:t.id})}}if(t.k==="boiler"){t.heat=(t.heat??0)+i;let a=r?11:14;if(t.heat>a)return t.heat=0,t.open=4.4,t.busy=4.4,this.e("overheat",{id:t.id,t:4.4}),!0;if(t.sc=(t.sc??0)-i,t.sc<=0){t.sc=.5;for(let o of n(1.9))this.hitU(o,14,null,{true:1})}if(t.sx<=0){if(n(3).length>1&&!t.alt)return t.alt=1,t.sx=5,t.busy=1.5,this.e("bwarn",{id:t.id,k:"grind",x:t.x+t.dx*1.6,z:t.z+t.dz*1.6,r:2.2,t:1}),this.later(1,{k:"smash",b:t.id,kind:"grind",r:2.6,dmg:130}),!0;t.alt=0;let l=this.towers.filter(c=>c.k&&c.out<=0&&qt(c,t)<36);if(l.length){t.sx=6,t.busy=.9;for(let c of l.slice(0,r?3:2))this.e("bwarn",{id:t.id,k:"coal",x:c.x,z:c.z,r:1.4,t:1.5,i:c.i}),this.shot({k:"coal",x0:t.x,z0:t.z,x:c.x,z:c.z,i:c.i,T:1,delay:.5,d:40,from:t.id});return!0}t.sx=.6}}return!1}_smash(t){let e=this.E.find(r=>r.id===t.b);if(!e||e.hp<=0)return;let i=t.x??e.x,n=t.z??e.z;if(this.e("smash",{id:e.id,k:t.kind,x:i,z:n,r:t.r}),t.kind==="dark"){for(let r of t.is)this.towers[r].dark=14,this.e("dark",{i:r});return}if(t.kind==="hammer"){let r=this.towers[t.i];r.out=Bt(r.out,9),this.e("towerout",{i:t.i,t:9,why:"hammer"})}if(t.kind==="stomp")for(let r of this.towers)r.k&&ke(i,n,r)<5.2*5.2&&(r.out=Bt(r.out,2.5),this.e("towerout",{i:r.i,t:2.5,why:"stomp"}));for(let r of this.U)if(!(r.dead>0||r.hid>0||ke(i,n,r)>t.r*t.r||!r.sp)&&(this.hitU(r,t.dmg*(.85+this.rnd()*.3),null),!(r.dead>0)&&(t.kind==="throw"||t.kind==="burst"||t.kind==="ground"))){let a=si(ke(i,n,r))||1;r.fx={x:(r.x-i)/a,z:(r.z-n)/a,v:t.kind==="throw"?9:6},r.st=Bt(r.st,1.9),this.free2(r),this.e("tossed",{id:r.id})}}_units(t){for(let e of this.walls)e.rise=Bt(0,e.rise-t);for(let e of this.U){if(e.hot>0&&(e.hot-=t),e.pow>0&&(e.pow-=t),e.busy>0&&(e.busy-=t),e.hid>0&&(e.hid-=t),e.born>0){e.born-=t;continue}if(e.cs&&(e.cs[0]=Bt(0,e.cs[0]-t),e.cs[1]=Bt(0,e.cs[1]-t)),e.dead>0){if(e.dead-=t,e.dead<=0){if(e.dead=0,e.hp=e.max,e.st=0,e.fx=null,e.hero){e.x=this.gate[0]-1.6,e.z=this.gate[1];let[i,n]=this.nav.snap(e.x,e.z);e.x=i,e.z=n,e.home=[i,n]}else{let i=this.towers[e.tw];e.x=i.x,e.z=i.z+.9,e.go=1}this.e("back2",{id:e.id,x:e.x,z:e.z})}continue}if(e.life!==void 0&&(e.life-=t,e.life<=0)){this.free2(e),e.dead=1e9,this.e("leave",{id:e.id,k:e.k,x:e.x,z:e.z});continue}if(e.calm=(e.calm||0)+t,e.calm>3.5&&e.hp<e.max&&!e.life&&(e.hp=le(e.max,e.hp+e.max*(e.hero?.035:this.up("bar",4)?.09:.05)*t*(e.t&&!this.up("bar",4)?0:1))),e.fx){let i=e.fx.v*t,n=e.x+e.fx.x*i,r=e.z+e.fx.z*i,[a,o]=this.nav.cell(n,r);this.nav.ok[o*this.nav.w+a]&&(e.x=n,e.z=r),e.fx.v-=22*t,e.fx.v<=0&&(e.fx=null);continue}if(e.st>0){e.st-=t;continue}if(!(e.busy>0||e.hid>0)){if(e.run>0){let i=this.routes[e.rt],n=5.2*t;e.rs=Bt(0,e.rs-n),e.run-=n,i.at(e.rs,e),e.dx=-e.dx,e.dz=-e.dz;for(let r of[...this.E])this.can(r,0)&&!e.hit[r.id]&&qt(r,e)<1.25&&(e.hit[r.id]=1,this.push(r,.9),this.stun(r,.7),this.hurt(r,this.roll(e.runDmg),"phys",{how:"fly",src:e.own>0?e.own:0,big:1}),this.e("maul",{x:r.x,z:r.z}));(e.run<=0||e.rs<=.5)&&(e.run=0,e.stay?(e.life=e.stay,e.home=[e.x,e.z]):e.life=.01);continue}this._fight(e,t)}}}_fight(t,e){t.c-=e;let i=t.pow>0?1.35:1,n=t.t&&this.E.find(r=>r.id===t.t);if(n&&(!this.can(n,t.air||t.rng>2)||n.hp<=0)&&(n=null,t.t=0),t.rng>2&&!(t.path&&t.path.length)){let r=null,a=1e9;for(let o of this.E)if(this.can(o,t.air)&&qt(o,t)<t.rng*t.rng){let l=this.left(o);l<a&&(a=l,r=o)}if(r&&t.c<=0){t.c=t.cd/(t.pow>0?1.15:1);let o=si(qt(r,t));t.dx=(r.x-t.x)/(o||1),t.dz=(r.z-t.z)/(o||1),t.lk=r.id,this.shot({k:"bolt",kind:t.k,u:t,e:r,T:.1+o*(t.k==="sniper"?.022:.05),delay:ap[t.k]??.3,dmg:t.dmg.map(l=>l*i),type:t.type}),this.e("atk",{id:t.id,to:r.id})}if(r&&(si(qt(r,t))||1)<1.35&&!r.by&&!r.fly&&!Nt[r.k].unblock&&!Nt[r.k].boss&&(r.by=t.id),t.hero&&!t.path.length)return this._home(t,e);if(t.hero)return}if(t.fan&&(t.fc=(t.fc??1)-e,t.fc<=0&&!t.go)){let r=this.st(this.towers[t.tw]),a=null,o=1e9;for(let l of this.E)if(this.can(l,1)&&qt(l,t)<r.fanR*r.fanR){let c=this.left(l);c<o&&(o=c,a=l)}if(a){t.fc=r.fanCd;let l=si(qt(a,t))||1,c=(a.x-t.x)/l,h=(a.z-t.z)/l,d=1+this.sk(this.towers[t.tw],"twin")*.4;this.later(.25,{k:"fan",u:t.id,dx:c,dz:h,dmg:r.fanDmg.map(u=>u*d*(this.up("bar",3)?1.2:1))}),this.e("atk",{id:t.id,to:a.id,fan:1})}else t.fc=.2}if(t.path&&t.path.length){this._walk(t,e);return}if(!n&&!t.still){let r=t.k==="risen"?t:t.dog||t.k==="bear"?{x:t.home[0],z:t.home[1]}:{x:t.home[0],z:t.home[1]},a=t.leash,o=null,l=-1e9;for(let c of this.E){if((!this.can(c,0)||Nt[c.k].unblock&&!t.dog&&!t.hero&&t.k!=="bear")&&!(Nt[c.k].unblock&&this.can(c,0)&&qt(c,r)<a*a)||qt(c,r)>a*a)continue;let d=c.by&&c.by!==t.id,u=-si(qt(c,t))-(d?3:0)-(t.fast&&Nt[c.k].sp<1.4?5:0)-this.left(c)*(t.dog?.15:.02);u>l&&(l=u,o=c)}o&&(t.t=o.id,n=o,t.go=0,!o.by&&!Nt[o.k].unblock&&this.claim(o,t))}if(n){let r=t.k==="risen"?null:t.home;if(r&&ke(r[0],r[1],n)>(t.leash+1.4)**2){t.t=0,n.by===t.id&&(n.by=0),t.go=1;return}!n.by&&!Nt[n.k].unblock&&qt(n,t)<9&&this.claim(n,t);let a=this.U.filter(_=>_.t===n.id&&_.dead<=0).sort((_,y)=>_.id-y.id),o=a.indexOf(t),l=n.rad+t.r+.2,[c,h]=[[l,0],[l*.55,.62],[l*.55,-.62],[-.1,.8],[-.1,-.8]][Bt(0,o)%5],d=n.x+n.dx*c-n.dz*h,u=n.z+n.dz*c+n.dx*h,f=d-t.x,p=u-t.z,b=si(f*f+p*p);if(b>.12){let _=le(b,t.sp*1.25*e);t.x+=f/b*_,t.z+=p/b*_,t.mv=_/e}let m=n.x-t.x,g=n.z-t.z,v=si(m*m+g*g)||1;if(b<.7?(t.dx=m/v,t.dz=g/v):(t.dx=f/b,t.dz=p/b),t.sw>0&&(t.sw-=e,t.sw<=0&&v<l+1)){let _=this.roll(t.dmg)*i;if(t.hero&&t.k==="emman")for(let y of[...this.E])this.can(y,0)&&qt(y,t)<1.9&&this.hurt(y,_*(y===n?1:.5),"phys",{src:t.id});else this.hurt(n,_,t.type||"phys",{src:t.id,how:t.k==="shade"||t.k==="kalpe"||t.k==="mae"?"cut":0});this.e("hit",{id:t.id,to:n.id,k:t.k,x:n.x,z:n.z}),t.bash&&this.rnd()<t.bash&&(this.stun(n,1),this.e("bash",{id:n.id})),t.slowHit&&this.slow(n,t.slowHit,1.5)}t.c<=0&&v<l+.55&&(t.c=t.cd,t.sw=le(t.cd*.6,ap[t.k]??.28),this.e("atk",{id:t.id,to:n.id}));return}if(t.k==="risen"){let r=this.routes[t.rt];t.rs=Bt(0,t.rs-t.sp*e);let a=r.at(t.rs),o=t.sp*e,l=a.x-t.x,c=a.z-t.z,h=si(l*l+c*c)||1;t.x+=l/h*le(h,o*1.4),t.z+=c/h*le(h,o*1.4),t.dx=-a.dx,t.dz=-a.dz,t.mv=t.sp,t.rs<=1&&(t.life=.01);return}this._home(t,e)}claim(t,e){let i=Nt[t.k];if(i.charge&&!t.used){t.used=1,e.st=Bt(e.st,1.4),this.hitU(e,28,t),t.kb=0,e.t=0,t.rush=1.3;for(let n of this.U)n!==e&&n.dead<=0&&qt(n,t)<2.4&&n.sp>0&&(n.st=Bt(n.st,1.1),this.hitU(n,16,t));this.e("ram",{id:t.id,x:t.x,z:t.z});return}if(i.hop){e.t=0,(!t.hopT||this.t-t.hopT>1)&&(t.hopT=this.t,t.s+=.9,this.e("hop",{id:t.id}));return}if(i.dig&&!t.used){t.used=1,t.digT=2.6,e.t=0,this.e("dig",{id:t.id,x:t.x,z:t.z});return}t.k==="kennel"&&!t.let&&this.dogs(t),t.by=e.id}_home(t,e){let i=t.home[0]-t.x,n=t.home[1]-t.z,r=si(i*i+n*n);if(r>.08&&!t.still){if(r>2.5&&!t.path?.length&&t.tw!==void 0)return t.path=this.nav.path(t.x,t.z,t.home[0],t.home[1]),this._walk(t,e);let a=le(r,t.sp*e);t.x+=i/r*a,t.z+=n/r*a,t.dx=i/r,t.dz=n/r,t.mv=t.sp}else t.go=0,t.mv=0}_walk(t,e){let i=t.sp*(t.hero?1.25:1.1)*e;for(;i>0&&t.path.length;){let[n,r]=t.path[0],a=n-t.x,o=r-t.z,l=si(a*a+o*o);l<=i?(t.x=n,t.z=r,i-=l,t.path.shift()):(t.x+=a/l*i,t.z+=o/l*i,t.dx=a/l,t.dz=o/l,i=0)}t.mv=t.sp*1.25,t.path.length||(t.go=0,t.ord=0)}pick(t,e,i,n=1,r=null){let a=this.E.filter(l=>this.can(l,i)&&qt(l,t)<e*e&&(!r||r(l))),o=t.aim;return a.sort(o==="strong"?(l,c)=>c.hp-l.hp||l.id-c.id:o==="fly"?(l,c)=>(c.fly&&c.down<=0?1:0)-(l.fly&&l.down<=0?1:0)||this.left(l)-this.left(c)||l.id-c.id:(l,c)=>this.left(l)-this.left(c)||l.id-c.id),n===1?a[0]:a.slice(0,n)}_towers(t){for(let e of this.towers){if(!e.k)continue;for(let c of["dark","dusty","buff"])e[c]>0&&(e[c]-=t);if(e.out>0){e.out-=t,e.out<=0&&this.e("towerup",{i:e.i});continue}let i=this.st(e),n=gn[e.k],r=this.range(e),a=(e.buff>0?1.8:1)*(e.dusty>0?.5:1);e.cd-=t*a,i.sk&&(e.cd2-=t*a);let o=c=>{e.n++,this.shot({tw:e.i,x0:e.x,z0:e.z,lv:e.lv+(e.f?1:0),...c})},l=c=>si(qt(c,e));if(e.k==="net"){let c=this.up("net",3)?1.15:1;if(e.cd<=0){let h=this.pick(e,r,1);if(h){e.cd=i.cd;let d=this.up("net",4)&&this.rnd()<.2?2:1;for(let u=0;u<d;u++){let f=u&&this.pick(e,r,1,3)[1]||h,p=.42+l(f)*.035,b=this.lead(f,p+.3);o({k:"net",x:b.x,z:b.z,to2:f.id,T:p,delay:.3+u*.15,area:i.area,dmg:i.dmg.map(m=>m*c),slow:i.slow+(this.up("net",2)?.07:0),slowT:i.slowT,down:i.down,hi:f.fly&&f.down<=0?1:0})}}}if(e.f==="a"&&e.cd2<=0){let h=this.pick(e,r+1,0);if(h){let d=i.slideN+this.sk(e,"more"),u=this.sk(e,"heavy");e.cd2=i.slideCd;let f=le(this.routes[h.r].L-2,h.s+3.2);for(let p=0;p<d;p++)this.S.push({k:"roll",kind:"rock",id:this.id++,r:h.r,s:f,off:(p%3-1)*.55,sp:4.6,len:10,t:-.6-p*.35,dmg:i.slideDmg.map(b=>b*(1+u*.35)),hit:{},stun:.2+u*.35,push:.35,rad:.62,tw:e.i,x0:e.x,z0:e.z});this.e("slide",{i:e.i})}}if(e.f==="b"&&e.cd2<=0){let h=this.E.filter(d=>this.can(d,1)&&qt(d,e)<r*r&&!(d.st>.5)&&d.hp>60&&!(Nt[d.k].slip>.6)).sort((d,u)=>u.hp-d.hp||d.id-u.id).slice(0,1+this.sk(e,"wide"));h.length&&(e.cd2=i.holdCd,h.forEach((d,u)=>o({k:"hold",e:d,T:.5,delay:.35+u*.1,hold:i.holdT,dps:i.holdDps+this.sk(e,"barb")*14})))}}else if(e.k==="trap"){let c=i.n+(this.up("trap",2)?1:0),h=this.Z.filter(d=>d.tw===e.i&&d.k==="trap").length;if(e.cd<=0&&h<c){let d=this.trapSpot(e,r);d?(e.cd=i.cd*(this.up("trap",1)?.85:1)*(this.wait>0?.5:1),this.Z.push({k:"trap",tw:e.i,id:this.id++,x:d.x,z:d.z,rk:d.rk,s:d.s,arm:.75,dmg:i.dmg.map(u=>u*(this.up("trap",3)?1.2:1)),hold:i.hold,r:.5,lv:e.lv}),this.e("settrap",{i:e.i,x:d.x,z:d.z})):e.cd=.5}if(e.f==="a"&&e.cd2<=0){let d=this.pick(e,r+1.5,0);if(d){e.cd2=i.bearCd*(this.sk(e,"far")?.8:1);let u=this.routes[d.r];this.bear(d.r,le(u.L-1,Bt(d.s+2.5,u.near(e.x,e.z).s)),i.bearDmg.map(f=>f*(1+.4*this.sk(e,"old"))),i.bearRun*(this.sk(e,"far")?1.4:1),{tw:e.i})}}if(e.f==="b"&&e.cd2<=0){let d=this.pick(e,r,0);if(d){e.cd2=i.lineCd;let u=this.routes[d.r],f=le(u.L-1,d.s+1.8),p=u.at(f),b=this.sk(e,"wire");ke(p.x,p.z,e)<(r+1)**2&&(this.Z.push({k:"line",tw:e.i,id:this.id++,x:p.x,z:p.z,dx:p.dx,dz:p.dz,rk:d.r,s:f,t:i.lineT*(1+b*.25),dmg:i.lineDmg*(1+b*.6),hold:i.lineHold,whip:this.sk(e,"whip"),hit:{}}),this.e("line",{i:e.i,x:p.x,z:p.z,dx:p.dx,dz:p.dz}))}}}else if(e.k==="moss"){if(e.cd<=0){let c=this.pick(e,r,0);if(c){e.cd=i.cd;let h=.75+l(c)*.045,d=this.lead(c,h+.45),u=this.up("moss",1)?1.12:1;o({k:"stone",x:d.x,z:d.z,T:h,delay:.45,area:i.area*u,dmg:i.dmg.map(f=>f*(this.up("moss",2)?1.12:1)),shiver:this.up("moss",3),after:this.up("moss",4)&&this.rnd()<.25})}}if(e.f==="a"&&e.cd2<=0){let c=this.pick(e,r,0);if(c){e.cd2=i.babyCd;let h=i.babyN+this.sk(e,"third"),d=this.routes[c.r],u=le(d.L-1,d.near(e.x,e.z).s+1);for(let f=0;f<h;f++)this.S.push({k:"roll",kind:"baby",id:this.id++,r:c.r,s:Bt(u,c.s+2),off:(f%2?.4:-.4)*(f>1?.2:1),sp:5.2,len:9,t:-.5-f*.45,dmg:i.babyDmg,hit:{},stun:this.sk(e,"head")?1.4:.7,push:.25,rad:.6,tw:e.i,x0:e.x,z0:e.z,max:6});this.e("babies",{i:e.i})}}if(e.f==="b"&&e.cd2<=0){let c=this.pick(e,r,0,i.rootN+this.sk(e,"deep")*2);if(c.length>1||c[0]&&c[0].hp>200){e.cd2=i.rootCd;for(let h of c)this.root(h,i.rootT),h.dot=Bt(h.dotT>0?h.dot:0,i.rootDps*(this.sk(e,"thorn")?2:1)),h.dotT=Bt(h.dotT,i.rootT),this.e("rooted",{id:h.id,t:i.rootT});this.e("roots",{i:e.i})}}}else if(e.k==="cog"){if(e.f==="a"){if(e.cd<=0){let c=this.pick(e,r,1);if(c){e.cd=i.cd*(this.up("cog",1)?.9:1),e.hits++;let h=this.sk(e,"over")&&e.hits%4===0,d=[c],u=i.n+this.sk(e,"reach")*2+(this.up("cog",2)?1:0);for(;d.length<u;){let p=d[d.length-1],b=this.E.filter(m=>this.can(m,1)&&!d.includes(m)&&qt(m,p)<9).sort((m,g)=>qt(m,p)-qt(g,p))[0];if(!b)break;d.push(b)}let f=h?2:1;for(let p of d)h&&this.stun(p,.8),this.hurt(p,this.roll(i.dmg)*f,"storm",{tw:e.i,how:"storm",pierce:this.up("cog",3)?.25:0}),f*=.86;this.e("zap",{i:e.i,pts:d.map(p=>[p.x,p.z,p.fly&&p.down<=0?1.6:.6]),ov:h?1:0})}}}else if(e.cd<=0){let c=this.pick(e,r,1);c&&(e.cd=i.cd*(this.up("cog",1)?.9:1),o({k:"cog",e:c,T:.16+l(c)*.04,delay:.22,dmg:i.dmg,n:i.n+(this.up("cog",2)?1:0),pierce:this.up("cog",3)?.25:0}))}}else if(e.k==="ink"){if(e.cd<=0){let c=this.pick(e,r,1);if(c){e.cd=i.cd,e.hits++;let h=this.up("ink",4)&&e.hits%6===0;o({k:"ink",e:c,T:.22+l(c)*.05,delay:.3,dmg:i.dmg.map(d=>d*(this.up("ink",2)?1.12:1)*(h?2:1)),stain:this.up("ink",3),curse:this.sk(e,"curse"),dbl:h?1:0})}}if(e.crows&&e.f==="b")for(let c=0;c<e.crows.length;c++){let h=e.crows[c];h.cd-=t*a;let d=h.e&&this.E.find(u=>u.id===h.e);if(!d||!this.can(d,1)||qt(d,e)>i.crowR*i.crowR){let u=e.crows.map(p=>p.e),f=this.E.filter(p=>this.can(p,1)&&qt(p,e)<i.crowR*i.crowR).sort((p,b)=>(b.fly?1:0)-(p.fly?1:0)||(u.includes(p.id)?1:0)-(u.includes(b.id)?1:0)||this.left(p)-this.left(b))[0];d=f||null,h.e=f?f.id:0}if(d&&h.cd<=0){h.cd=i.crowCd;let u=d.fly&&d.down<=0;this.later(.3,{k:"peck"}),this.sk(e,"blind")&&(d.blind=2),this.hurt(d,this.roll(i.crowDmg)*(u?1.5:.6),"phys",{tw:e.i,pierce:.3}),this.e("peck",{i:e.i,c,id:d.id,x:d.x,z:d.z})}}}}}trapSpot(t,e){let i=this.Z.filter(a=>a.k==="trap"),n=null,r=-1e9;for(let a of this.rl)if(!(a.k!=="a"&&!this.open(a.k)))for(let o=8;o<a.n-10;o+=2){let l=(a.X[o]-t.x)**2+(a.Z[o]-t.z)**2;if(l>e*e)continue;let c=a.at(o*.25),h=o*7919%13/13-.5,d=c.x-c.dz*h*1.1,u=c.z+c.dx*h*1.1;if(i.some(p=>ke(d,u,p)<.8))continue;let f=-cc(si(l)-e*.5)+o*31%17*.05;f>r&&(r=f,n={x:d,z:u,rk:a.k,s:o*.25})}return n}open(t){return this.waves.slice(0,this.wn+2).some(e=>e.some(i=>(i[3]||"a")===t))}_shots(t){for(let e of[...this.S]){if(e.t+=t,e.t<0){if(e.to&&e.k!=="later"){let i=this.E.find(n=>n.id===e.to);i&&(e.x=i.x,e.z=i.z)}continue}if(e.k==="later"){e.done=1,this._later(e);continue}if(e.k==="roll"||e.k==="wave"){let i=this.routes[e.r],n=e.sp*t;e.s=Bt(0,e.s-n),e.len-=n;let r=i.at(e.s);e.x=r.x-r.dz*(e.off||0),e.z=r.z+r.dx*(e.off||0),e.dx=-r.dx,e.dz=-r.dz;for(let a of[...this.E])!this.can(a,0)||e.hit[a.id]||ke(e.x,e.z,a)>(e.rad+a.rad*.6)**2||(e.hit[a.id]=1,e.n=(e.n||0)+1,e.slow&&this.slow(a,e.slow,e.slowT||2.5),e.weak&&(a.weak=5,a.weakK=e.weak),e.stun&&this.stun(a,e.stun),e.push&&this.push(a,e.push),this.hurt(a,this.roll(e.dmg),e.type||"phys",{how:e.k==="roll"?"fly":"wash",src:e.src,tw:e.tw}),this.e("rollhit",{x:a.x,z:a.z,kind:e.kind}),e.max&&e.n>=e.max&&(e.len=0));e.pool&&(e.pt=(e.pt||0)+t)>.5&&(e.pt=0,this.Z.push({k:"inkroad",id:this.id++,x:r.x,z:r.z,r:1.2,t:.1,n:8,gap:.5,slow:.4})),(e.len<=0||e.s<=0)&&(e.done=1,this.e("rollend",{id:e.id,x:e.x,z:e.z,kind:e.kind}));continue}if(e.k==="boomer"){let i=e.t/e.T,n=this.U.find(u=>u.id===e.own),r=i<.5?1-(1-i*2)**2:1-(i*2-1)**2,a=i<.5||!n?0:(n.x-e.x)*(i*2-1),o=i<.5||!n?0:(n.z-e.z)*(i*2-1),l=(i<.5?1:-1)*4*(r-r*r)*.55,c=e.x+e.dx*e.len*r+a-e.dz*l,h=e.z+e.dz*e.len*r+o+e.dx*l;e.px=c,e.pz=h;let d=i<.5?1:2;for(let u of[...this.E])this.can(u,1)&&e.hit[u.id]!==d&&ke(c,h,u)<(e.rad+u.rad*.6)**2&&(e.hit[u.id]=d,e.push&&d===1&&this.push(u,e.push),this.hurt(u,this.roll(e.dmg),"phys",{src:e.own,how:"cut"}));i>=1&&(e.done=1,this.e("caught",{id:e.own}));continue}if(e.to){let i=this.E.find(n=>n.id===e.to);i&&!i.gone&&(e.x=i.x,e.z=i.z)}if(e.tu){let i=this.U.find(n=>n.id===e.tu);i&&(e.x=i.x,e.z=i.z)}e.t>=e.T&&(e.done=1,this.land(e))}this.S=this.S.filter(e=>!e.done)}_zones(t){for(let e of this.Z){if(e.arm>0){e.arm-=t;continue}if(e.k==="trap"||e.k==="btrap"){for(let i of this.E)if(this.can(i,0)&&ke(e.x,e.z,i)<(e.r+i.rad*.5)**2){if(i.smoke){i.smoke=0,this.e("dodge",{id:i.id,x:i.x,z:i.z});continue}e.done=1,this.root(i,e.hold),e.k==="btrap"&&this.stun(i,e.hold),this.up("trap",4)&&(i.rust=4),this.e("snap",{x:e.x,z:e.z,id:i.id,big:e.k==="btrap",zid:e.id,t:e.hold}),this.hurt(i,this.roll(e.dmg),"phys",{src:e.own,tw:e.tw,how:"trap"});break}continue}if(e.k==="line"){e.t-=t;for(let i of[...this.E])this.can(i,0)&&!e.hit[i.id]&&i.r===e.rk&&cc(i.s-e.s)<.35&&(e.hit[i.id]=1,this.root(i,e.hold),e.whip&&i.max<180&&(this.push(i,2.2),this.stun(i,.8)),this.hurt(i,e.dmg,"phys",{tw:e.tw,how:"trap"}),this.e("trip",{id:i.id,x:i.x,z:i.z,zid:e.id}));e.t<=0&&(e.done=1);continue}if(e.follow){let i=this.U.find(n=>n.id===e.follow);if(!i||i.dead>0){e.done=1;continue}e.x=i.x,e.z=i.z}if(e.t-=t,e.t<=0){if(e.t+=e.gap,e.n--,e.k==="rain")this.boom(e.x,e.z,e.r,e.dmg,"phys",{how:"shot",pierce:.15}),this.e("volley",{x:e.x,z:e.z,r:e.r});else for(let i of[...this.E])this.can(i,e.k==="crows")&&ke(e.x,e.z,i)<e.r*e.r&&(e.slow&&this.slow(i,e.slow,.8),e.blind&&(i.blind=e.blind),e.dmg&&this.hurt(i,this.roll(e.dmg),e.type||"phys",{src:e.own}));e.n<=0&&(e.done=1)}}this.Z=this.Z.filter(e=>!e.done||(this.e("zend",{id:e.id,k:e.k}),0))}mapTap(t){if(this.tapCd>0)return!1;this.stats.tap++;let e=this.o.world.tap||{},i=this.M.tap,n={bell:42,dam:45,cart:38,rocket:40,rod:40,lamp:0}[i]??40;if(i==="bell"){let r=0;for(let a of this.E)a.hp>0&&!a.under&&ke(e.x,e.z,a)<8.5*8.5&&(this.stun(a,2.6),a.fly&&this.ground(a,1.5),r++);this.e("tap",{k:i,n:r,x:e.x,z:e.z,r:8.5})}else if(i==="dam"||i==="cart")(e.path||[]).forEach((a,o)=>this.later(.6+o*.13,{k:"tapfx",x:a[0],z:a[1],r:1.15,dmg:i==="dam"?[50,75]:[75,105],o:{ground:1,once:"tap"+this.tick,stun:1.2,how:"fly",push:.6},kk:i})),this.e("tap",{k:i});else if(i==="rocket"){let a=this.best(2.2)||{x:e.x,z:e.z};for(let o=0;o<5;o++){let l=[[0,0],[1.3,.3],[-1.1,.8],[.4,-1.2],[-.6,-.7]][o];this.later(.9+o*.22,{k:"tapfx",x:a.x+l[0],z:a.z+l[1],r:1.4,dmg:[28,42],type:"magic",o:{stun:.4,down:2},kk:i})}this.e("tap",{k:i,x:a.x,z:a.z})}else if(i==="rod"){let r=this.best(2.4);if(!r)return!1;this.later(.8,{k:"tapfx",x:r.x,z:r.z,r:2.4,dmg:[110,150],type:"storm",o:{stun:1.6,down:2},kk:i}),this.e("tap",{k:i,x:r.x,z:r.z})}return this.tapCd=this.tapMax=n*(this.turned&&this.M.tapTurn||1),!0}relight(t){let e=this.towers[t];return e&&e.dark>0?(e.dark=0,this.e("relit",{i:t}),!0):!1}hash(){let t=7,e=i=>{t=Math.imul(t,31)+bn(i*64)|0};e(this.gold),e(this.lives);for(let i of this.E)e(i.s),e(i.hp);for(let i of this.U)e(i.x),e(i.z),e(i.hp);return t}},ap={sniper:.28,ken:.45,harry:.4,william:.3,calli:.4,emman:.5,bourbon:.5,shade:.25,mae:.24,kalpe:.22,henry:.5,soldier:.3,shieldman:.3,fangirl:.25,villager:.32,towerdog:.22,greg:.22,bear:.35,risen:.3};function Gx(s){let e=s.waves.slice(2).map(i=>i.map(n=>[...n]));return e.length>10?e.slice(-10):e}function Hx(s,t){let e=[...new Set(s.M.waves.flat().map(o=>o[0]).filter(o=>!Nt[o].boss))],i=[...new Set(s.M.waves.flat().map(o=>o[3]||"a"))],n=[],r=86+t*24+t*t*1.02;(t+1)%10===0&&(n.push([s.M.boss,1,1,"a"]),r*=.5);let a=0;for(;r>12&&a++<6;){let o=e[Vi(s.rnd()*e.length)],l=Nt[o].gold*1.25+1,c=Bt(1,le(26,Vi(r*(.35+s.rnd()*.4)/l)));n.push([o,c,Bt(.35,le(3,Nt[o].hp/90*(1.2-le(.6,t*.02)))),i[Vi(s.rnd()*i.length)],n.length*3.5]),r-=c*l}return n}var{sin:Dt,cos:Oe,PI:Dn,min:Re,max:mi,abs:hc,sqrt:op,atan2:ri,random:gt,floor:qi,hypot:Wi,exp:Xe}=Math,Q=(s,t)=>s+gt()*(t-s),$s=Dn*2,Ms=(s,t,e)=>{let i=(t-s)%$s;return i>Dn&&(i-=$s),i<-Dn&&(i+=$s),s+i*e},cp=s=>Ut[s]?s:s.replace(/[0-9]?[abc]?$/,""),ad={runner:.86,sword:.92,trapper:.92,kennel:.95,hound:.88,monkey:.84,croc:.92,swift:1.1,moth:1.05,goat:1.02,shield:.95,lantern:.94,brute:1.1,sapper:.92,drummer:.95,toad:.95,miner:.92,blot:1.25,blotlet:.8,juno:1.5,snapper:1.3,otto:1.52,vesper:1.4,boiler:1.28,soldier:.88,shieldman:.94,fangirl:.88,villager:.84,towerdog:.84,greg:1.12,bear:1.1,little:1.05,crew:.64},Vx=1.03,Wx={swift:1.55,moth:1.5,vesper:1.2},lp={cape0:1,tail0:1,hair0:1,skb0:.5,fea:.5,beard0:.3,beard:.2};var Ua=class{constructor(t,e,i,n={}){this.G=t,this.W=e,this.s=i,this.o=n,this.sfx=n.sfx||(()=>{}),this.say=n.say||(()=>{}),this.t=0,this.fx=new ac(t,e),this.b={},this.strips={},this.fig=new Map,this.corpses=[],this.air=[],this.bits=[],this.zs=new Map,this.tw=[],this.after=[],this.sel=-1,this.selHero=-1,this.shake=0,this.hitch=0,this.cam={x:0,z:0,d:30,tx:0,tz:0,td:30,p:.92},this.lod=t.q>=2?0:1,this.low=t.q<1,this._deck(),this._spots(),this._life();for(let r of i.U)this.add(r);for(let r of i.towers)r.k&&this.tower(r,0);this.o.start?.(this)}figure(t){return Pe[t]?new Es(this,t,!0,ad[t]??1):null}_deck(){let t=this.deck={x:-24,z:-16,s:.5,w:100,h:66};t.d=new Float32Array(t.w*t.h);for(let e of this.s.rl)for(let i=0;i<e.n;i++){let n=this.W.y(e.X[i],e.Z[i]);if(e.Y[i]-n>.1){let r=Math.round((e.X[i]-t.x)/t.s),a=Math.round((e.Z[i]-t.z)/t.s);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let c=(a+l)*t.w+r+o;c>=0&&c<t.d.length&&(t.d[c]=mi(t.d[c],e.Y[i]+100))}}}}y(t,e){let i=this.W.y(t,e),n=this.deck,r=Math.round((t-n.x)/n.s),a=Math.round((e-n.z)/n.s);if(r<0||a<0||r>=n.w||a>=n.h)return i;let o=n.d[a*n.w+r];return o?mi(i,o-100):i}batch(t,e=24,i={}){return this.b[t]??=Object.assign(this.G.batch(t,e,{skin:!0,order:1,lod:i.lod??0,shLod:9,noShadow:i.noShadow,flip:i.flip}),{frame:0})}put(t,...e){return t.frame!==this.frame&&(t.frame=this.frame,t.begin()),t.add(...e)}strip(t,e){let i=t+"/"+e;if(this.strips[i]!==void 0)return this.strips[i];let n=Pe[t],r=Ut[cp(t)],a=r?.[e];if(!n||!a?.f)return this.strips[i]=null;let o=e==="walk",l=(c,h,d)=>{a.f(c,h,d);for(let u in lp)if(c.has(u)){let f=h*$s;c.t(u,(o?.42:.05)*lp[u]+Dt(f*(o?2:1))*.06,0,Dt(f)*.05);let p=u.replace("0","1"),b=u.replace("0","2");p!==u&&(c.t(p,o?.2+Dt(f*2-1)*.1:.03,0,Dt(f-1)*.08),c.t(b,o?.1+Dt(f*2-2)*.12:.02))}};return this.strips[i]=$f(n,l,a.d,o?26:a.loop?14:24,a.loop)}prewarm(t){for(let e of t)if(Pe[e]){this.batch(e,this.cap(e));for(let i of["idle","walk","atk","atk2","d1","d2"])this.strip(e,i)}}cap(t){return/^(runner|swift|hound|sword)/.test(t)?60:/^(soldier|shieldman|fangirl)/.test(t)?12:30}modelOf(t){let e=t.as||t.k;return t.lv!==void 0&&t.k==="soldier"?`soldier${t.lv}${"abc"[t.slot%3]}`:t.k==="shieldman"||t.k==="fangirl"?t.k+"abc"[t.slot%3]:t.k==="villager"?"villager"+"abc"[t.v%3]:e==="runner"?"runner"+"ab"[t.id%2]:e==="blotlet"?"blot":t.k==="log"?"b_log":e}add(t){let e=this.modelOf(t);if(!Pe[e])return console.warn("no model",e),null;let i=!!t.hero||!!Nt[t.k]?.boss,n=new Es(this,e,i,(t.hero?Vx:ad[t.as||t.k]??.8)*(t.hero||Nt[t.k]?.boss?1:.97+t.id%7*.01));return n.u=t,n.x=n.px=t.x,n.z=n.pz=t.z,n.y=this.y(t.x,t.z),n.yaw=ri(t.dx,t.dz),t.k==="risen"&&(n.ink=1,n.rise=0),this.fig.set(t.id,n),n}tower(t,e=1){let i=this.tw[t.i],n=t.k+(t.f||t.lv);if(!Pe[n])return;i&&i.free();let r=this.tw[t.i]=new Fa(this,t,n);r.born=e?0:9,this._spotsHide()}_spots(){let t=this.spotB=this.G.batch("b_spot",this.s.towers.length,{still:!1,order:2,lod:0,shLod:1});this._spotsHide()}_spotsHide(){let t=this.spotB;t.begin();for(let e of this.s.towers)e.k||t.add(e.x,e.y-.02,e.z,1,e.i*1.7%.8-.4,0,0,null,[1,1,1,1]);t.end()}_life(){let t=this.W;this.smokes=[],this.fires=[];for(let n of t.batches)for(let[r,a]of Object.entries(n.m.marks||{}))if(r.startsWith("smoke")||r.startsWith("torch")||r.startsWith("fire"))for(let[o,l,c,h,d]of n.list){let u=Oe(d),f=Dt(d),p=a.p;(r.startsWith("smoke")?this.smokes:this.fires).push([o+(p[0]*u+p[2]*f)*h,l+p[1]*h,c+(-p[0]*f+p[2]*u)*h])}if(this.birds=[],(Pe.crow||Pe.swift)&&!t.look.nobirds){let n=this.low?3:6;for(let r=0;r<n;r++)this.birds.push({a:gt()*6,r:Q(7,15),h:Q(8,11),s:Q(.12,.2),cx:Q(-6,6),cz:Q(-6,0)})}this.folk=[];let e=this.o.folk??t.batches.filter(n=>/^(house|shop|town|hut|shack|statue)/.test(n.m.name)).flatMap(n=>n.list).filter(([n,,r])=>hc(n)<18.5&&r>-11&&r<11.8);Pe.villagera&&!this.low&&e.slice(0,5).forEach(([n,,r,a,o],l)=>{let c=new Es(this,"villager"+"abc"[l%3],!1,.7),h=1.75*a;c.hx=n+Dt(o)*h,c.hz=r+Oe(o)*h,c.x=c.px=c.hx,c.z=c.pz=c.hz,c.wait=Q(0,5),c.home=o,c.amb=1,c.nop=1,this.folk.push(c)}),this.amb=0,this.bellA=0,this.bellV=0;let i=t.prop("belltower");if(i&&Pe.bell){let[n,r,a,o,l]=i.list[0],c=i.m.marks.bell.p;this.bellP=[n+(c[0]*Oe(l)+c[2]*Dt(l))*o,r+c[1]*o,a+(-c[0]*Dt(l)+c[2]*Oe(l))*o,o,l],this.bellRow=this.G.row()}}update(t,e){this.frame=(this.frame||0)+1,this.t+=t;let{s:i,G:n,fx:r}=this;n.U.uTime.value=this.t;for(let l of i.ev)this.event(l);i.ev.length=0;let a=!this.o.paused?.();for(let l=this.after.length-1;l>=0;l--){let c=this.after[l];(c.t-=t)<=0&&(this.after.splice(l,1),c.f())}for(let l of i.E){let c=this.fig.get(l.id);c||(c=this.add(l)),c&&(c.seen=this.frame,this.enemy(c,l,t,e))}for(let l of i.U){let c=this.fig.get(l.id);c||(c=this.add(l)),c&&(c.seen=this.frame,this.unit(c,l,t,e))}for(let[l,c]of this.fig)c.seen!==this.frame&&(this.fig.delete(l),c.dying===void 0&&c.free());for(let l=this.corpses.length-1;l>=0;l--){let c=this.corpses[l];this.corpse(c,t)&&(c.free(),this.corpses.splice(l,1))}this.extra?.(t);for(let l of this.tw)l?.update(t);this._air(t),this._rolls(t),this._zones(t),this._walls(t),this._amb(t),this.o.frame?.(this,t),this._cam(t);for(let l in this.b){let c=this.b[l];c.frame!==this.frame&&c.begin(),c.end()}r.update(t),this.W.light(this.t);let o=this.cam;n.render({x:o.x,z:o.z-.5,hw:Re(21,o.d*.62),hd:Re(15,o.d*.42)})}_pos(t,e,i,n){(t.tick!==this.s.tick||this.still)&&(t.ox=t.nx??e.x,t.oz=t.nz??e.z,t.nx=e.x,t.nz=e.z,Wi(t.nx-t.ox,t.nz-t.oz)>2.5&&(t.ox=t.nx,t.oz=t.nz),t.tick=this.s.tick),t.px=t.x,t.pz=t.z,t.x=F(t.ox,t.nx,n),t.z=F(t.oz,t.nz,n),t.mv=Wi(t.x-t.px,t.z-t.pz),t.spd=F(t.spd||0,i>0?t.mv/i:0,.3)}enemy(t,e,i,n){this._pos(t,e,i,n);let r=Nt[e.k],a=Wx[e.k],o=this.y(t.x,t.z);t.hp=e.hp/e.max,t.lag=mi(t.hp,(t.lag??1)-i*.5);let l=e.by&&this.fig.get(e.by),c=ri(e.dx,e.dz);l&&(c=ri(l.x-t.x,l.z-t.z)),e.drag&&(c=ri(e.dx,e.dz)),t.yaw=Ms(t.yaw,c,1-Xe(-i*(r.boss?6:10)));let h="idle",d=1,u=t.spd>.12;if(e.drag?h="drag":a?h=e.down>0?"down":"walk":e.k==="croc"&&e.under?h="swim":e.k==="toad"&&e.busy>0&&e.full?h="full":e.digT>0?h="dig":u&&!(e.kb>.1)&&(h="walk"),a){let b=e.down>0?.12:a;t.h=F(t.h??a,b,1-Xe(-i*(e.down>0?7:3))),t.y=o+t.h+Dt(this.t*2+e.id)*.08}else e.k==="croc"?(t.h=F(t.h??0,e.under?-.26:0,1-Xe(-i*5)),t.y=o+t.h,e.under&&gt()<i*5&&qx(this,t.x,t.z)):e.digT>0||t.h<-.01?(t.h=F(t.h||0,e.digT>.25?-1.3:0,1-Xe(-i*6)),t.y=o+t.h,e.digT>0&&gt()<i*14&&this.fx.dust(t.x,t.z,2,.7,"#8a7458")):t.y=o;if(t.fall){let b=t.fall,m=(b.t+=i)/b.T;m>=1?(t.fall=null,b.f?.()):t.y+=b.h*(b.up?(1-m)*(1-m):1-m*m)}h==="drag"?(t.hold("d1",.5),t.yaw=ri(e.dx,e.dz),gt()<i*24&&this.fx.dust(t.x,t.z,2,.7)):t.go(h,i,d,t.mv),t.flash=mi(0,(t.flash||0)-i*7);let f=e.st>0&&!e.drag;t.draw(i,[t.flash,(e.smoke,0),0,0],e.weak>0?[.7,.72,.85,1]:e.curse>0?[.8,.8,.9,1]:null);let p=t.y+(r.boss?1.62:1.3)*t.s*(a?.75:1)*(e.k==="croc"||e.k==="hound"?.62:e.k==="snapper"?1.35:e.k==="boiler"?1.55:1);if(t.top=p,this.o.live!==0&&t.hp<.999&&!r.boss&&!e.under&&this.fx.bar(t.x,p,t.z,.22+Re(.3,e.max/2600),t.hp,t.lag,0),f&&!e.held){for(let b=0;b<3;b++)if(gt()<i*9){let m=this.t*5+b*2.1;this.fx.puff(t.x+Oe(m)*.26,p-.06,t.z+Dt(m)*.26,{L:.3,s:.07,s1:.04,c:"#ffe08a",k:6,add:1,fi:0})}}if(e.k==="lantern"&&this.lampAt(t,"lamp",1.6,.55,.26,.07),e.k==="miner"&&!(e.digT>0)&&this.lampAt(t,"candle",1.3,.4,.22,.08),e.k==="boiler"&&(this.lampAt(t,"fire",2.6,.9+(e.open>0?1.4:0),.3,.05),gt()<i*(e.open>0?30:7))){let b=t.mark(gt()<.5?"stackL":"stackR");this.fx.puff(b[0],b[1],b[2],{vy:1.3,vx:Q(-.2,.2),L:1.8,s:.22,s1:.8,c:e.open>0?"#e8e4de":"#4a4440",a:.7,k:qi(gt()*4),sp:.5,wind:1})}if(e.k==="otto"&&gt()<i*6){let b=t.mark("hammer");this.fx.sparks(b[0],b[1],b[2],1,"#ff9a3a",1.4)}if(e.k==="vesper"&&gt()<i*16&&this.fx.puff(t.x+Q(-.8,.8),t.y+Q(.4,1.4),t.z+Q(-.4,.4),{L:1.6,s:.05,s1:.02,c:"#ffdf9a",k:27,add:1,vy:-.4,sway:.4}),e.k==="moth"&&gt()<i*9&&this.fx.puff(t.x,t.y+.3,t.z,{L:1.1,s:.1,s1:.3,c:"#d8b878",a:.4,k:0,vy:-.5}),e.k==="snapper"&&u&&gt()<i*3&&this.fx.dust(t.x+Q(-.8,.8),t.z+Q(-.8,.8),2,1.2),e.slowT>0&&e.slow>.3&&gt()<i*3&&this.fx.puff(t.x+Q(-.2,.2),t.y+.1,t.z+Q(-.2,.2),{L:.5,s:.1,s1:.18,c:"#c9ae78",a:.4,k:3}),t.held>0){t.held-=i;let b=this.batch("b_hold",12);t.hr??=this.G.row(),this.mat(t.hr,0,0,1,0,0,0,1),this.put(b,t.x,t.y,t.z,t.s*(1+t.m.sz[0]*.1)*Re(1,t.held*6),this.t*.4,0,t.hr,[0,0,0,0])}if(t.root>0){t.root-=i;let b=this.batch("b_roots",24);t.rr??=this.G.row(),this.mat(t.rr,0,0,1,0,0,0,1),this.put(b,t.x,o,t.z,(.8+t.s*.25)*Re(1,t.root*5),e.id,0,t.rr,[0,0,0,0])}}lampAt(t,e,i,n,r,a){let o=t.mark(e);return this.G.lamp(o[0],o[1],o[2],i,n,r,a),o}unit(t,e,i,n){this._pos(t,e,i,n),t.y=this.y(t.x,t.z),t.hp=e.hp/e.max,t.lag=mi(t.hp,(t.lag??1)-i*.5);let r=t.spd>.12&&!e.fx,a=e.t&&this.fig.get(e.t);if(e.dead>0){t.down||(t.down=1,t.dt=0,t.once(t.fall||(gt()<.5?"d1":"d2"))),t.dt+=i,t.vis=t.dt<1.6?1:mi(0,1-(t.dt-1.6)*1.6),t.go("idle",i,1,0),t.vis>.01&&t.draw(i,[0,1-t.vis,t.ink||0,0]);return}if(t.down&&(t.down=0,t.vis=1,t.one=null,this.fx.burst(t.x,t.y+.5,t.z,6,{L:.6,s:.1,c:"#ffe6a8",k:5,add:.8,u0:.5,u1:1.4})),e.hid>0?(t.vis=mi(0,(t.vis??1)-i*9),e.k==="mae"&&(t.vis=1)):t.vis=Re(1,(t.vis??1)+i*9),e.k==="mae"&&t.hop){let h=t.hop;h.t+=i;let d=Re(1,h.t/h.T);t.x=F(h.x0,h.x,d),t.z=F(h.z0,h.z,d),t.y=F(this.y(h.x0,h.z0),this.y(h.x,h.z),d)+Dt(d*Dn)*3.2,d>=1&&(t.hop=null)}e.fx&&(t.y+=.45*Dt(Re(1,e.fx.v/6)*Dn)+.1);let o=ri(e.dx,e.dz);if(a&&!r&&(o=ri(a.x-t.x,a.z-t.z)),t.face!==void 0&&t.one&&(o=t.face),t.yaw=Ms(t.yaw,o,1-Xe(-i*12)),t.rise!==void 0&&t.rise<1&&(t.rise=Re(1,t.rise+i/.9),t.y-=(1-$(t.rise))*1.1,gt()<i*20&&this.fx.ink(t.x,this.y(t.x,t.z)+.1,t.z,1,.7)),e.k==="log"){t.draw(i,[t.flash||0,0,0,0]);return}let l="idle";e.st>0&&e.fx?l="drag":r&&(l="walk"),l==="drag"?t.hold("d1",.45):t.go(l,i,1,t.mv),t.flash=mi(0,(t.flash||0)-i*7),t.draw(i,[t.flash,1-t.vis,t.ink||0,0],e.pow>0?[1.18,1.1,.85,1]:null,e.mv);let c=t.y+(e.hero?1.42:/dog|greg/.test(e.k)?.8:e.k==="bear"?1.05:1.22)*t.s;if(t.top=c,this.o.live!==0&&t.vis>.5&&(e.hero||t.hp<.999)&&this.fx.bar(t.x,c+(e.hero?.06:0),t.z,e.hero?.36:.22,t.hp,t.lag,e.hero?2:1),e.k==="harry"&&this.lampAt(t,"lamp",2.2,.5,.32,.1),e.k==="bourbon"&&this.lampAt(t,"stone",1.2,.06,.3,.18),e.k==="henry"&&this.lampAt(t,"water",1.2,.08,.26,.34),e.st>0&&!e.fx&&gt()<i*14){let h=this.t*5+gt()*6;this.fx.puff(t.x+Oe(h)*.26,c-.06,t.z+Dt(h)*.26,{L:.3,s:.07,s1:.04,c:"#ffe08a",k:6,add:1,fi:0})}if(e.k==="risen"&&gt()<i*5&&this.fx.puff(t.x+Q(-.2,.2),t.y+Q(.1,.6),t.z+Q(-.2,.2),{L:.6,s:.07,s1:.02,c:"#10131f",k:11,vy:-.4}),e.k==="bear"&&e.run>0&&gt()<i*26&&this.fx.dust(t.x,t.z,2,.9),t.netted>0){t.netted-=i;let h=this.batch("b_hold",12);t.hr??=this.G.row(),this.mat(t.hr,0,0,1,0,0,0,1),this.put(h,t.x,t.y,t.z,t.s*Re(1,t.netted*6),0,0,t.hr,[0,0,0,0])}e.hero&&this.selHero===e.p&&(this.fx.mark(t.x,t.z,{k:3,s:.62,c:"#ffd873",a:.9,L:.04,hold:0,y:t.y}).t=.02)}corpse(t,e){t.dying+=e;let i=t.fly?.95:1.15,n=t.dying;t.kv>0&&(t.x+=t.kx*t.kv*e,t.z+=t.kz*t.kv*e,t.kv=mi(0,t.kv-9*e));let r=this.y(t.x,t.z);t.fly?(t.vy=(t.vy??1)-9*e,t.y=mi(r+.05,t.y+t.vy*e),t.y<=r+.06&&!t.hit&&(t.hit=1,this.fx.dust(t.x,t.z,4,.7),this.sfx("thud",t.x,t.z,.4))):t.y=r,t.go("idle",e,1,0);let a=ge((n-i)/.7);return a>=1?!0:(t.draw(e,[0,a,t.ink||0,0],t.burn?[.35,.32,.3,1]:null),!1)}mat(t,e,i,n,r,a,o,l=1,c=0,h=1){let d=this.G.bones,u=t*$i*4;r===0&&a===0&&o===0&&(r=0,a=1,o=0);let f=Wi(e,i,n)||1;e/=f,i/=f,n/=f,hc(e*r+i*a+n*o)>.98&&(r=1,a=0,o=0);let p=a*n-o*i,b=o*e-r*n,m=r*i-a*e;f=Wi(p,b,m)||1,p/=f,b/=f,m/=f;let g=i*m-n*b,v=n*p-e*m,_=e*b-i*p;if(c){let T=Oe(c),w=Dt(c),x=p*T+g*w,E=b*T+v*w,C=m*T+_*w;g=g*T-p*w,v=v*T-b*w,_=_*T-m*w,p=x,b=E,m=C}let y=l*h;d[u]=p*y,d[u+1]=g*y,d[u+2]=e*l,d[u+3]=0,d[u+4]=b*y,d[u+5]=v*y,d[u+6]=i*l,d[u+7]=0,d[u+8]=m*y,d[u+9]=_*y,d[u+10]=n*l,d[u+11]=0}spin(t,e,i,n,r,a=1){let o=Oe(r),l=Dt(r),c=1-o,h=Wi(e,i,n)||1;e/=h,i/=h,n/=h;let d=this.G.bones,u=t*$i*4;d[u]=(o+e*e*c)*a,d[u+1]=(e*i*c-n*l)*a,d[u+2]=(e*n*c+i*l)*a,d[u+3]=0,d[u+4]=(i*e*c+n*l)*a,d[u+5]=(o+i*i*c)*a,d[u+6]=(i*n*c-e*l)*a,d[u+7]=0,d[u+8]=(n*e*c-i*l)*a,d[u+9]=(n*i*c+e*l)*a,d[u+10]=(o+n*n*c)*a,d[u+11]=0}shot(t){let e={bolt:{m:"b_bolt",arc:.1,tr:"#e8e2d4",w:.02},ricob:{m:"b_bolt",arc:0},rico:{m:"b_bolt",arc:0,tr:"#ffcf7a",w:.04},net:{m:"b_netball",arc:1.5,spin:7,open:1},bignet:{m:"b_netball",arc:1.6,spin:6,open:1,s:1.4},hold:{m:"b_netball",arc:.5,spin:9,s:1.4},stone:{m:"b_stone",arc:2.6,spin:5,s:1+.14*(t.lv||0)},cog:{m:"b_cog",arc:t.low?.35:.5,spin:26,ax:[0,1,0],tr:"#ffcf7a",w:.05},ink:{m:"b_ink",arc:.5,tr:"#1a2038",w:.09,dark:1},snare:{m:"b_netball",arc:1.2,spin:9,s:.7},keg:{m:"b_keg",arc:1.8,spin:6,fuse:1},jar:{m:"b_jar",arc:2.4,spin:7,fuse:1,s:1.4},coal:{m:"b_coal",arc:3.4,spin:6,fuse:2,s:1.5}}[t.k];if(!e)return;let i=t.kind,n={...e};t.k==="bolt"&&(i==="ken"&&Object.assign(n,{m:"b_stone",s:.42,spin:14,arc:.35,tr:"#d8ccb0",w:.02}),i==="harry"&&Object.assign(n,{m:"b_hook",arc:.7,line:1,tr:"#f2ead4",w:.012,s:1.2}),i==="william"&&Object.assign(n,{m:"b_cog",arc:.5,spin:24,ax:[0,1,0],s:.8}),i==="calli"&&Object.assign(n,{m:"b_ink",arc:.35,tr:"#1a2038",w:.08,dark:1}));let r={o:t,K:n,t:t.t,T:t.T,row:this.G.row(),r:gt()*6};this.air.push(r),t.t>=0&&this._launch(r)}_launch(t){let e=t.o,i=e.src!==void 0&&this.fig.get(e.src),n=e.tw!==void 0&&!e.low&&this.tw[e.tw],r=e.from&&this.fig.get(e.from),a;n?a=n.fire():i&&!e.low?a=i.hand():r?a=r.hand():a=[e.x0,this.y(e.x0,e.z0)+.55,e.z0],t.p=a,t.a=[...a];let o=e.k==="bolt"?"shot_"+e.kind:{net:"throw",bignet:"throw",hold:"throw",stone:"lob",cog:"cog",ink:"inkshot",keg:"throw",jar:"throw",coal:"boil",snare:"throw",rico:"shot_sniper"}[e.k];o&&!(e.low&&e.k!=="cog")&&this.sfx(o,a[0],a[2],e.low?.4:.7),(e.kind==="sniper"||e.k==="rico")&&this.fx.puff(a[0],a[1],a[2],{L:.12,s:.16,s1:.3,c:"#fff4d8",k:5,add:.7,fi:0}),e.k==="ink"&&this.fx.ink(a[0],a[1],a[2],3,.6),t.K.tr&&(t.trail=this.fx.ribbon([[...a]],t.K.w,t.K.tr,.3,{live:1,add:t.K.dark?0:.5,a:t.K.dark?.9:.8}))}_air(t){let e=this.fx;this.air=this.air.filter(i=>{let n=i.o,r=i.K,a=i.t;if(i.t+=t,i.t<0)return!0;i.p||this._launch(i);let o=Re(1,i.t/i.T),l=n.to&&this.fig.get(n.to),c=n.tu&&this.fig.get(n.tu),h=l||c;if(h)i.tx=h.x,i.tz=h.z,i.ty=h.y+(Nt[h.u?.k]?.boss?.8:.55)*h.s;else if(i.tx===void 0){i.tx=n.x,i.tz=n.z;let y=n.i!==void 0&&this.s.towers[n.i];if(i.ty=y?y.y+1.2:this.y(n.x,n.z)+(n.hi?1.5:.12),n.to2){let T=this.fig.get(n.to2);T&&T.h>.5&&(i.ty=T.y+.3)}}let d=F(i.p[0],i.tx,o),u=F(i.p[2],i.tz,o),f=F(i.p[1],i.ty,o)+r.arc*4*o*(1-o)*Re(1,.4+Wi(i.tx-i.p[0],i.tz-i.p[2])*.12),p=d-i.a[0],b=f-i.a[1],m=u-i.a[2];Wi(p,b,m)>.001&&(i.d=[p,b,m]),i.a=[d,f,u];let g=i.d||[0,0,1],v=r.m,_=r.s||1;if(r.open&&o>.45)v="b_net",_=F(.25,n.area||n.r||1,$((o-.45)/.55)),this.mat(i.row,0,0,1,0,1,0,_,0),this.spin(i.row,0,1,0,i.r+o*3,_);else if(r.spin){i.r+=r.spin*t;let y=r.ax||[g[2],.3,-g[0]];this.spin(i.row,y[0],y[1],y[2],i.r,_)}else this.mat(i.row,g[0],g[1],g[2],0,1,0,_,i.r);if(this.put(this.batch(v,40,{lod:1}),d,f,u,1,0,0,i.row,[0,0,0,0]),i.trail&&(i.trail.pts.push([d,f,u]),i.trail.pts.length>9&&i.trail.pts.shift()),r.line){let y=this.fig.get(n.src);if(y){let T=y.hand();e.ribbon([T,[(T[0]+d)/2,(T[1]+f)/2-.1,(T[2]+u)/2],[d,f+.2,u]],.01,"#f2ead4",.02,{taper:0,add:0})}}return r.fuse&&gt()<t*40&&(e.sparks(d,f+.15,u,1,"#ffb04a",1.5),e.puff(d,f+.1,u,{L:.5,s:.06,s1:.2,c:r.fuse>1?"#5a4a40":"#c8c0b4",a:.5,k:1}),r.fuse>1&&this.G.lamp(d,f,u,1.6,.8,.3,.08)),r.dark&&gt()<t*30&&e.puff(d,f,u,{L:.4,s:.06,s1:.02,c:"#10131f",k:11,g:4}),o>=1?(this.G.freeRow(i.row),i.trail&&(i.trail.live=0,i.trail.t=0,i.trail.L=.16),this._hit(i),!1):!0}),this.bits=this.bits.filter(i=>{if(i.t+=t,i.v){i.v[1]-=11*t,i.x+=i.v[0]*t,i.y+=i.v[1]*t,i.z+=i.v[2]*t,i.a+=i.w*t;let r=this.y(i.x,i.z)+i.gr;i.y<r&&(i.y=r,i.v[1]<-1.6?(i.v[1]*=-.35,i.v[0]*=.55,i.v[2]*=.55,i.w*=.4,this.fx.dust(i.x,i.z,1,.5)):i.v=null),this.spin(i.row,i.ax[0],i.ax[1],i.ax[2],i.a,i.s)}if(i.t>i.L)return this.G.freeRow(i.row),!1;let n=ge((i.t-i.L+.35)/.35);return this.put(this.batch(i.m,40,{lod:1}),i.x,i.y,i.z,i.pop?ys(ge(i.t*7)):1,i.yaw||0,0,i.row,[0,n,0,0]),!0})}drop(t,e,i,n,r={}){if(this.bits.length>90||this.G.free.length<24)return null;let a={m:t,x:e,y:i,z:n,t:0,L:r.L??1.4,s:r.s??1,row:this.G.row(),v:r.v,w:r.w??8,a:gt()*6,ax:r.ax||[Q(-1,1),Q(-1,1),Q(-1,1)],gr:r.gr??.06,yaw:r.yaw,pop:r.pop};return r.d?this.mat(a.row,r.d[0],r.d[1],r.d[2],0,1,0,a.s):a.v||this.mat(a.row,0,0,1,0,1,0,a.s),this.bits.push(a),a}debris(t,e,i,n,r="b_chip",a=1,o=1){n=this.fx.n(n);for(let l=0;l<n;l++){let c=gt()*$s,h=Q(.6,2.2)*o;this.drop(r,t,e,i,{s:a*Q(.5,1.2),v:[Oe(c)*h,Q(1.6,4)*o,Dt(c)*h],w:Q(-14,14),L:Q(.9,1.6)})}}_hit(t){let[e,i,n]=t.a,r=t.o.k,a=this.fx;r==="bolt"&&t.o.kind!=="calli"&&(a.sparks(e,i,n,4,"#ffe2a8",2.6),a.puff(e,i,n,{L:.13,s:.12,s1:.3,c:"#ffffff",k:6,add:.8,fi:0}),this.sfx("hit_bolt",e,n,.4)),r==="rico"&&(a.sparks(e,i,n,8,"#ffcf7a",4),a.flash(e,i,n,.5,"#ffe0a0",.1),this.sfx("ping",e,n,.6)),r==="bolt"&&t.o.kind==="calli"&&(a.ink(e,i,n,7,.9),this.sfx("inkhit",e,n,.5)),r==="keg"&&(a.boom(e,i,n,.9),this.kick(.2),this.sfx("boom",e,n,.8)),r==="coal"&&(a.boom(e,i,n,.8),this.kick(.16),this.sfx("boom",e,n,.7))}_rolls(t){let e=this.fx,i=new Set;for(let n of this.s.S)if(n.k==="roll"){i.add(n.id);let r=(this.rolls??=new Map).get(n.id);r||(r={row:this.G.row(),a:0,m:n.kind==="rock"?"b_rock":"littlea"},this.rolls.set(n.id,r),n.kind==="baby"&&this.batch(r.m));let a=this.s.routes[n.r],o=a.at(n.s),l=o.x-o.dz*n.off,c=o.z+o.dx*n.off,h=n.x??l,d=n.z??c,u;if(n.t<0){let m=ge(1+n.t/.5);if(n.t<-.5)continue;let g=n.x0??l,v=n.z0??c;h=F(g,l,m),d=F(v,c,m),u=F(this.y(g,v)+(n.x0!==void 0?1.2:3),this.y(l,c),m)+Dt(m*Dn)*.7,r.a+=t*8}else r.x=F(r.x??h,h,1-Xe(-t*20)),r.z=F(r.z??d,d,1-Xe(-t*20)),h=r.x,d=r.z,u=this.y(h,d),r.a+=t*n.sp/(n.kind==="rock"?.5:.3),u+=hc(Dt(n.t*9))*.12,gt()<t*22&&e.dust(h,d,2,.8),r.on||(r.on=1,this.sfx("roll",h,d,.6),e.dust(h,d,6,1.1),this.kick(.08));let f=-o.dx,p=-o.dz;if(n.kind==="rock")this.spin(r.row,p,0,-f,r.a,1),this.put(this.batch("b_rock",24,{lod:1}),h,u+.42,d,n.push>.3&&n.t>=0?1:.9,0,0,r.row,[0,0,0,0]);else{this.spin(r.row,p,0,-f,r.a,1),this._rest(r.row,"littlea");let b=Oe(r.a),m=Dt(r.a);this.put(this.batch("littlea",20,{lod:1}),h-.3*m*f,u+.3-.3*b,d-.3*m*p,1,0,0,r.row,[0,0,0,0])}}else if(n.k==="wave"&&n.t>=0){let r=this.s.routes[n.r],a=r.at(n.s),o=n.kind==="ink",l=n.kind==="cataract";for(let c=0;c<(l?7:5)*this.fx.scale;c++){let h=Q(-1.15,1.15),d=Q(-.2,.8),u=a.x-a.dz*h+a.dx*d,f=a.z+a.dx*h+a.dz*d,p=this.y(u,f);o?e.puff(u,p+.1,f,{L:.8,s:.26,s1:.5,c:"#0e111c",c1:"#1f2c4c",a:.95,k:11,vy:Q(.6,2.2),g:5,vx:-a.dx*2,vz:-a.dz*2,sp:2}):(e.puff(u,p+Q(.1,l?1.3:.6),f,{L:.6,s:l?.42:.28,s1:l?.85:.55,c:"#dff2f6",a:.85,k:qi(gt()*4),vy:Q(.3,1.8),g:5,vx:-a.dx*3.4,vz:-a.dz*3.4,sp:2}),e.puff(u,p+.3,f,{L:.5,s:.06,c:"#ffffff",k:9,vy:Q(2,4),g:11,vx:-a.dx*4+Q(-1,1),vz:-a.dz*4+Q(-1,1),dir:1}))}(n.mk=(n.mk||0)+t)>.09&&(n.mk=0,e.mark(a.x,a.z,{k:1,s:1.35,c:o?"#0d1019":"#2a4650",a:o?.85:.5,L:o?5:2.4}))}else if(n.k==="boomer"&&n.px!==void 0){i.add(n.id);let r=(this.rolls??=new Map).get(n.id);r||(r={row:this.G.row(),a:0},r.trail=e.ribbon([[n.px,this.y(n.px,n.pz)+.6,n.pz]],n.kind==="fan"?.1:.3,n.kind==="fan"?"#ffe2a8":"#ff9a8a",.3,{live:1,a:.45}),this.rolls.set(n.id,r)),r.x=F(r.x??n.px,n.px,1-Xe(-t*26)),r.z=F(r.z??n.pz,n.pz,1-Xe(-t*26)),r.a+=t*24;let a=this.y(r.x,r.z)+.62;this.spin(r.row,.12,1,.1,r.a,n.kind==="fan"?1.05:1.5),this.put(this.batch(n.kind==="fan"?"b_fan":"b_parasol",16),r.x,a,r.z,1,0,0,r.row,[0,0,0,0]),r.trail.pts.push([r.x,a,r.z]),r.trail.pts.length>12&&r.trail.pts.shift()}if(this.rolls)for(let[n,r]of this.rolls)i.has(n)||(this.G.freeRow(r.row),r.trail&&(r.trail.live=0,r.trail.t=0),this.rolls.delete(n))}_rest(t,e){let i=this.G.bones,n=t*$i*4,r=Pe[e].bones.length;for(let a=1;a<r;a++)for(let o=0;o<12;o++)i[n+a*12+o]=i[n+o]}_zones(t){let e=this.frame;for(let i of this.s.Z){let n=this.zs.get(i.id);if(!n){if(n={t:0,rows:[],z:i},this.zs.set(i.id,n),(i.k==="trap"||i.k==="btrap")&&(n.rows.push(this.G.row()),n.yaw=gt()*6,this.mat(n.rows[0],0,0,1,0,1,0,1)),i.k==="line"&&(n.rows.push(this.G.row()),this.mat(n.rows[0],0,0,1,0,1,0,1),n.yaw=ri(i.dx,i.dz)),i.k==="caltrop"){n.pts=[],n.rows.push(this.G.row()),this.mat(n.rows[0],0,0,1,0,1,0,1);for(let r=0;r<16;r++){let a=gt()*6.28,o=op(gt())*i.r*.85;n.pts.push([i.x+Oe(a)*o,i.z+Dt(a)*o,gt()*6])}}(i.k==="pool"||i.k==="inkroad")&&this.fx.mark(i.x,i.z,{k:1,s:i.r*1.15,c:"#0d1019",a:.9,L:i.n*i.gap+.6})}if(n.seen=e,n.t+=t,i.k==="trap"||i.k==="btrap"){let r=this.y(i.x,i.z),a=ys(ge(n.t*3)),o=i.k==="btrap";this.put(this.batch(o?"b_trapbo":"b_trapo",50),i.x,r+Dt(ge(n.t*2.4)*Dn)*.7,i.z,(o?1.05:.78+.08*(i.lv||0))*a,n.yaw,0,n.rows[0],[0,0,0,0])}else if(i.k==="line")this.put(this.batch("b_line",12),i.x,this.y(i.x,i.z),i.z,ys(ge(n.t*4)),n.yaw,0,n.rows[0],[0,ge(1-i.t*3),0,0]);else if(i.k==="caltrop")n.pts.forEach(([r,a,o],l)=>this.put(this.batch("b_caltrop",40),r,this.y(r,a)+mi(0,.8-n.t*3+l*.02),a,1,o,0,n.rows[0],[0,0,0,0]));else if(i.k==="crows"){for(let r=0;r<2;r++)if(gt()<t*26*this.fx.scale){let a=this.t*4+gt()*6.28,o=Q(.6,i.r);this.fx.puff(i.x+Oe(a)*o,this.y(i.x,i.z)+Q(.3,1.7),i.z+Dt(a)*o,{L:.5,s:.24,s1:.24,c:"#121218",k:26,vx:-Dt(a)*5,vz:Oe(a)*5,an:Q(-.6,.6),a:.95})}}}for(let[i,n]of this.zs)if(n.seen!==e){for(let r of n.rows)this.G.freeRow(r);this.zs.delete(i)}}_walls(t){for(let e of this.s.walls){let i=(this.wv??=new Map).get(e.id);i||(i={row:this.G.row(),t:0},this.mat(i.row,0,0,1,0,1,0,1),this.wv.set(e.id,i)),i.seen=this.frame,i.t+=t;let n=ys(ge(i.t*3.2),1.2);i.h=mi(0,(i.h||0)-t*6),this.put(this.batch("b_wall",6),e.x+Dt(this.t*60)*.03*i.h,this.y(e.x,e.z)-1.25*(1-n),e.z,1,ri(e.dx,e.dz),0,i.row,[i.h*.5,0,0,0]),e.hp<e.max&&this.fx.bar(e.x,this.y(e.x,e.z)+1.35,e.z,.5,e.hp/e.max,e.hp/e.max,1)}if(this.wv)for(let[e,i]of this.wv)i.seen!==this.frame&&(this.G.freeRow(i.row),this.wv.delete(e))}_amb(t){let e=this.fx,i=this.W.look,n=(this.turned?i.ambTurn:0)||i.amb||{};if(this.G.q>0)for(let l of this.smokes)gt()<t*1.5&&e.puff(l[0],l[1],l[2],{vy:Q(.35,.6),L:4.2,s:.12,s1:.7,c:"#cfc8c0",a:.34,k:qi(gt()*4),sp:.25,wind:1.6,fi:.15,fo:.7});for(let l of this.fires){gt()<t*11&&e.puff(l[0]+Q(-.04,.04),l[1],l[2]+Q(-.04,.04),{vy:Q(.4,.9),L:.5,s:.11,s1:.03,c:"#ffb04a",c1:"#d8400c",k:7+qi(gt()*2),add:.9,an:Q(-.2,.2),sp:0,fi:.1});let c=1+Dt(this.t*13+l[0]*5)*.1;this.G.lamp(l[0],l[1],l[2],2.6,.85*c,.38*c,.1*c)}let r=this.cam,a=()=>[r.x+Q(-r.d*.5,r.d*.5),r.z+Q(-r.d*.4,r.d*.25)],o=this.fx.scale;if(n.leaf&&gt()<t*n.leaf*o){let[l,c]=a();e.puff(l,this.W.y(l,c)+Q(2,5),c,{vx:Q(.3,1),vy:Q(-.9,-.45),vz:Q(-.2,.4),L:5,s:.07,s1:.07,c:(n.lc||["#e8a83a","#d8822a","#f0c050"])[qi(gt()*3)],k:13,sp:Q(-2,2),sway:.7,floor:1,wind:.5,fo:.2})}if(n.snow&&gt()<t*n.snow*o){let[l,c]=a();e.puff(l,this.W.y(l,c)+Q(3,6),c,{vx:.4,vy:-.7,L:6,s:.035,s1:.035,c:"#ffffff",k:27,sway:.5,wind:.5,a:.9})}if(n.petal&&gt()<t*n.petal*o){let[l,c]=a();e.puff(l,this.W.y(l,c)+Q(2,5),c,{vx:.5,vy:-.55,L:6,s:.06,c:"#f4b8bc",k:17,sp:2,sway:.8,floor:1,wind:.5,fo:.2})}if(n.rain)for(let l=this.fx.n(n.rain*t);l>0;l--){let[c,h]=a(),d=this.W.y(c,h);e.puff(c,d+Q(2,5),h,{vx:1.2,vy:-13,L:.34,s:.035,st:13,c:n.rc||"#cfe0e8",a:.5,k:25,an:-.09,fi:0,fo:.1}),gt()<.3&&e.puff(c,d+.06,h,{L:.24,s:.06,s1:.16,c:"#d8e6ec",a:.5,k:10,an:0,fi:0})}if(n.mote&&gt()<t*n.mote*o){let[l,c]=a();e.puff(l,this.W.y(l,c)+Q(.3,2.4),c,{vx:Q(-.2,.2),vy:Q(-.05,.2),L:5,s:.03,c:n.mc||"#ffe2a0",k:27,add:1,sway:.3,a:.8,fi:.3})}if(n.mist&&gt()<t*n.mist){let[l,c]=a();e.puff(l,this.W.y(l,c)+.4,c,{vx:.3,L:9,s:1.6,s1:3,c:n.mistc||"#dfe8ea",a:.16,k:qi(gt()*4),sp:.05,fi:.4,fo:.5})}if(n.fw&&(this.fwT=(this.fwT??2)-t)<0&&(this.fwT=Q(1.6,5)/n.fw,this.firework(Q(-15,15),Q(7,10),Q(-19,-15),.9)),n.bolt&&(this.blT=(this.blT??5)-t)<0){this.blT=Q(6,15)/n.bolt,this.G.post.flash=[.16,.18,.24],this.after.push({t:.07,f:()=>this.G.post.flash=[.02,.02,.03]},{t:.14,f:()=>this.G.post.flash=[.12,.13,.18]},{t:.22,f:()=>this.G.post.flash=[0,0,0]}),this.after.push({t:Q(.3,1.4),f:()=>this.sfx("thunder",0,-10,.6)});let l=Q(-22,22);e.bolt([l,17,-26],[l+Q(-4,4),4,-24],"#dff0ff",.16)}if(this.birds.length){let l=Pe.crow?"crow":"swift",c=this.batch(l,24),h=this.strip(l,"walk");for(let d of this.birds){d.row??=this.G.row(),d.a+=t*d.s*2;let u=d.cx+Oe(d.a)*d.r,f=d.cz+Dt(d.a)*d.r*.5,p=d.h+Dt(d.a*3)*.7;Jl(this.G,d.row,h,this.t*.8+d.r),this.put(c,u,p,f,1.1,ri(-Dt(d.a)*d.r,Oe(d.a)*d.r*.5),0,d.row,[0,0,0,0])}}for(let l of this.folk){if(l.px=l.x,l.pz=l.z,l.cheer>0&&(l.cheer-=t),(l.look=(l.look??gt())-t)<0){l.look=.4;let c=this.o.live&&this.s.E.some(h=>h.hp>0&&!h.fly&&Wi(h.x-l.hx,h.z-l.hz)<3.4);c!==!!l.scared&&(l.scared=c,l.wait=c?0:Q(.5,2),c&&(l.gx=l.hx-(l.hx-l.x)*0,l.gz=l.hz,l.cheer=0))}if(l.scared){let c=l.hx-l.x,h=l.hz-l.z,d=Wi(c,h);if(d<.1)l.vis=mi(0,(l.vis??1)-t*4),l.yaw=Ms(l.yaw,l.home+Dn,1-Xe(-t*9)),l.go("idle",t,1,0);else{let u=Re(d,t*1.7);l.x+=c/d*u,l.z+=h/d*u,l.yaw=Ms(l.yaw,ri(c,h),1-Xe(-t*10)),l.go("walk",t,1.6,u)}if(l.y=this.W.y(l.x,l.z),(l.vis??1)>.02){let u=l.s;l.s*=l.vis??1,l.draw(t,[0,0,0,0]),l.s=u}continue}else(l.vis??1)<1&&(l.vis=Re(1,l.vis+t*3));if(l.wait>0){if(l.wait-=t,l.go(l.cheer>0?"cheer":"idle",t,1,0),l.wait<=0){let c=gt()*6.28,h=Q(.3,1.3);l.gx=l.hx+Oe(c)*h,l.gz=l.hz+Dt(c)*h*.7,hc(this.W.y(l.gx,l.gz)-this.W.y(l.hx,l.hz))>.35&&(l.gx=l.hx,l.gz=l.hz)}}else{let c=l.gx-l.x,h=l.gz-l.z,d=Wi(c,h);if(d<.06)l.wait=Q(2,8);else{let u=Re(d,t*.62);l.x+=c/d*u,l.z+=h/d*u,l.yaw=Ms(l.yaw,ri(c,h),1-Xe(-t*7)),l.go("walk",t,1,u)}}l.y=this.W.y(l.x,l.z),l.draw(t,[0,0,0,0])}if(this.bellP){this.bellV+=(-this.bellA*22-this.bellV*.55)*t,this.bellA+=this.bellV*t;let[l,c,h,d,u]=this.bellP;this.spin(this.bellRow,0,0,1,this.bellA),this.put(this.batch("bell",2),l,c,h,d,u,0,this.bellRow,[0,0,0,0])}}firework(t,e,i,n=1){let r=["#ff8a5a","#ffd86a","#8ae0a0","#7ac8f0","#ff9ab0"][qi(gt()*5)],a=this.fx.n(34);this.sfx("firework",t,i,.5*n),this.fx.flash(t,e,i,1.4*n,r,.25);for(let o=0;o<a;o++){let l=gt()*$s,c=Math.acos(Q(-1,1)),h=Q(3.4,4.2)*n;this.fx.puff(t,e,i,{vx:Oe(l)*Dt(c)*h,vy:Oe(c)*h,vz:Dt(l)*Dt(c)*h,g:2.2,d:1.5,L:Q(.9,1.5),s:.07*n,s1:.02,c:r,c1:"#fff2c8",k:27,add:1,fi:0,st:1})}this.G.lamp(t,1,mi(i,-9),9,.5,.4,.3)}kick(t){this.shake=Re(.5,mi(this.shake,t))}proj(t,e,i){let n=this.G.cam.matrixWorldInverse.elements,r=this.G.cam.projectionMatrix.elements,a=n[0]*t+n[4]*e+n[8]*i+n[12],o=n[1]*t+n[5]*e+n[9]*i+n[13],l=n[2]*t+n[6]*e+n[10]*i+n[14];return l>-.5?null:[(r[0]*a/-l*.5+.5)*this.G.w,(.5-r[5]*o/-l*.5)*this.G.h,-l]}ground(t,e){let i=this.G.cam,n=i.matrixWorld.elements,r=i.projectionMatrix.elements,a=(t/this.G.w*2-1)/r[0],o=(1-e/this.G.h*2)/r[5],l=n[0]*a+n[4]*o-n[8],c=n[1]*a+n[5]*o-n[9],h=n[2]*a+n[6]*o-n[10];if(c>-.02)return null;let d=1,u,f;for(let b=0;b<7;b++){let m=(d-n[13])/c;u=n[12]+l*m,f=n[14]+h*m,d=d*.35+this.y(u,f)*.65}let p=this.W.h.bounds;return[ge(u,p[0],p[1]),ge(f,p[2],p[3])]}focus(t,e){this.foc={id:t,t:e,d:this.cam.td,x:this.cam.tx,z:this.cam.tz}}_cam(t){let e=this.cam,i=this.G.cam,n=1-Xe(-t*9),r=this.W.h.bounds;this.shake*=Xe(-t*6);let a=this.shake*(this.o.noShake?0:1);if(this.view){let m=this.view,g=m.snap?1:1-Xe(-t*(m.k||2.2));m.snap=0;let v=this.ve??={p:[...m.p],l:[...m.l],f:m.f||30};for(let _=0;_<3;_++)v.p[_]=F(v.p[_],m.p[_],g),v.l[_]=F(v.l[_],m.l[_],g);v.f=F(v.f,m.f||30,g),i.fov=v.f,i.updateProjectionMatrix(),i.position.set(v.p[0]+Q(-a,a)*.3,v.p[1]+Q(-a,a)*.3,v.p[2]),i.lookAt(v.l[0],v.l[1],v.l[2]),e.x=v.l[0],e.z=v.l[2],e.d=Wi(v.p[0]-v.l[0],v.p[1]-v.l[1],v.p[2]-v.l[2])+9;return}let o=this.foc;if(o){o.t-=t;let m=this.fig.get(o.id);o.t>0&&m?(e.tx=m.x,e.tz=m.z,e.td=Re(o.d,17)):(this.foc=null,e.tx=o.x,e.tz=o.z,e.td=o.d)}let l=F(.7,.84,ge((e.td-11)/20)),c=.268*e.td*i.aspect-1.6,h=.268*e.td/Dt(l),d=r[0]+c,u=r[1]-c,f=r[2]+h*1.02-.8,p=r[3]-h*.86+1.4;e.tx=d>u?(r[0]+r[1])/2:ge(e.tx,d,u),e.tz=f>p?(f+p)/2:ge(e.tz,f,p),e.x=F(e.x,e.tx,n),e.z=F(e.z,e.tz,n),e.d=F(e.d,e.td,n),e.p=F(.7,.84,ge((e.d-11)/20));let b=1.4;i.fov!==30&&(i.fov=30,i.updateProjectionMatrix()),i.position.set(e.x+Q(-a,a)*.4,b+Dt(e.p)*e.d+Q(-a,a)*.4,e.z+Oe(e.p)*e.d),i.lookAt(e.x,b,e.z)}event(t){if(this.o.on?.(t,this),t.ev==="soon"||t.ev==="won"||t.ev==="kill"&&Nt[t.k]?.boss)for(let a of this.folk)a.scared||(a.cheer=a.wait=t.ev==="soon"?2.2+gt():7);let e=this.fx,i=t.id&&this.fig.get(t.id),n=this.sfx.bind(this),r=(a,o)=>this.y(a,o);switch(t.ev){case"shot":this.shot(t);{let a=t.tw!==void 0&&!t.low&&this.tw[t.tw];a&&a.shoot(t),t.from&&this.fig.get(t.from)?.once(t.k==="jar"?"jar":t.k==="coal"?"coal":"cast")}break;case"atk":if(i){let a=this.fig.get(t.to);a&&(i.face=ri(a.x-i.x,a.z-i.z)),i.once(t.fan?"cast":i.alt&&i.has("atk2")?"atk2":"atk",i.u.cd),i.alt=!i.alt,t.fan&&n("fan",i.x,i.z,.4)}break;case"hit":{let a=this.fig.get(t.to),o=t.k;if(!a)break;let l=a.y+.55*a.s;/kalpe|shade|mae|fangirl/.test(o)?(e.slash(a.x,l,a.z,gt()*6,.55,"#fff6e0"),n("cut",a.x,a.z,.5)):/dog|greg|bear/.test(o)?(e.slash(a.x,l*.9,a.z,gt()*6,.4,"#ffe0c0"),n("bite",a.x,a.z,.4)):(e.sparks(a.x,l,a.z,3,"#ffe2a8",2.4),e.puff(a.x,l,a.z,{L:.12,s:.14,s1:.34,c:"#ffffff",k:6,add:.8,fi:0}),n(o==="emman"?"chop":o==="bourbon"||o==="henry"?"thump":"clash",a.x,a.z,i?.u.hero?.55:.3)),i?.u.hero&&this.kick(.03);break}case"eatk":i&&(i.once(i.alt&&i.has("atk2")?"atk2":"atk",Nt[i.u.k]?.cd),i.alt=!i.alt);break;case"uhurt":i&&(i.flash=1,n(i.u.hero?"hurt":"clang",i.x,i.z,.25),gt()<.5&&e.sparks(i.x,i.y+.6,i.z,2,"#fff0d0",2));break;case"miss":i&&e.dust(i.x,i.z,3,.6,"#d8d0c4");break;case"hurt":i&&(i.flash=1,t.big&&t.type==="phys"&&this.debris(i.x,i.y+.5,i.z,2,"b_splint",.5),t.type==="magic"&&e.ink(i.x,i.y+.5*i.s,i.z,2,.6));break;case"dodge":n("poof",t.x,t.z,.6),e.burst(t.x,r(t.x,t.z)+.5,t.z,12,{v0:.2,v1:1.1,u0:.1,u1:.8,L:.8,s:.3,s1:.6,c:"#cfcad4",a:.8,k:0,k2:4,d:3,sp:1,r:.2}),i&&i.once("dodge");break;case"kill":this._kill(t,i);break;case"spawn":break;case"split":break;case"boss":this.say(t),this.kick(.3);break;case"stormwarn":e.mark(t.x,t.z,{k:4,s:t.r,c:"#cfe4ff",a:.9,L:t.t});for(let a=0;a<9;a++)this.after.push({t:a*t.t/9,f:()=>e.sparks(t.x+Q(-.5,.5),this.y(t.x,t.z)+Q(.2,1),t.z+Q(-.5,.5),2,"#d8ecff",2.4)});n("zap",t.x,t.z,.4);break;case"storm":e.bolt([t.x+Q(-3,3),18,t.z-6],[t.x,this.y(t.x,t.z)+(t.i>=0?1.6:.1),t.z],"#eaf6ff",.24),nd(this,t.x,t.z,.9);break;case"gust":n("blow",t.x,t.z,.8);for(let a=0;a<12;a++)e.puff(t.x+Q(-2,0),this.y(t.x,t.z)+Q(.4,1.8),t.z+Q(-1,1),{vx:Q(3,6),L:.7,s:.3,s1:.7,c:"#c8d4e0",a:.3,k:0});break;case"rage":i&&(i.once("roar"),n("roar_"+i.u.k,i.x,i.z,1),this.kick(.2),e.mark(i.x,i.z,{k:4,s:3.2,c:"#ffb070",a:.7,L:.7})),this.say(t);break;case"bwarn":{let a="#ff5a3a";if(t.is)for(let o of t.is){let l=this.s.towers[o];e.mark(l.x,l.z,{k:2,s:1.4,c:a,a:.9,L:t.t})}else e.mark(t.x,t.z,{k:2,s:t.r,c:a,a:.95,L:t.t});n("warn",t.x,t.z,.8),i&&(i.face=ri(t.x-i.x,t.z-i.z),(!t.i||t.k==="hammer")&&i.once({throw:"throw",jar:"jar",snap:"snap",stomp:"stomp",hammer:"hammer",ground:"hammer",dark:"dark",grind:"grind",coal:"coal"}[t.k]||"atk",0,1)),this.say(t);break}case"smash":this._smash(t);break;case"shell":i&&i.once("shell",0,1),n("shell",i.x,i.z,.9),this.say(t);break;case"overheat":i&&i.once("heat",0,1),n("steam",i.x,i.z,1),this.say(t),e.mark(i.x,i.z,{k:3,s:2,c:"#ffc45a",a:.9,L:4.2});break;case"brood":i&&n("flutter",i.x,i.z,.8);break;case"jar":e.boom(t.x,r(t.x,t.z),t.z,.5+t.r*.4),this.kick(.22),n("boom",t.x,t.z,.8);break;case"gulp":i&&i.once("gulp"),n("gulp",i.x,i.z,.7);{let a=this.fig.get(t.u);a&&(a.vis=0)}break;case"tossed":i&&(i.once("d1"),e.dust(i.x,i.z,5,.9));break;case"ram":n("ram",t.x,t.z,.8),e.dust(t.x,t.z,9,1.2),this.kick(.12);break;case"hop":i&&(i.once("hop"),n("monkey",i.x,i.z,.5));break;case"dig":n("dig",t.x,t.z,.6);break;case"dug":e.dust(t.x,t.z,10,1.1,"#8a7458"),this.debris(t.x,r(t.x,t.z),t.z,5),n("dig",t.x,t.z,.6);break;case"dogs":i&&(i.once("cast"),n("whistle",i.x,i.z,.6));break;case"ecast":i&&i.once("cast");break;case"heal":i&&(i.once("cast"),n("heal",i.x,i.z,.5));for(let a of t.ids){let o=this.fig.get(a);if(o)for(let l=0;l<3;l++)e.puff(o.x+Q(-.25,.25),o.y+Q(.2,.7),o.z+Q(-.2,.2),{L:.8,s:.08,s1:.05,c:"#ffd27a",k:23,add:.9,vy:.8,an:0})}break;case"steal":n("coins",t.x,t.z,.8);for(let a=0;a<6;a++)e.puff(t.x,r(t.x,t.z)+.5,t.z,{L:.9,s:.1,c:"#ffffff",k:18,vx:Q(-1,1),vy:Q(2,3.4),vz:Q(-1,1),g:9,sp:6,floor:1});this.say(t);break;case"robbed":this.say(t);break;case"leak":this.kick(.18),n("leak",t.x,t.z,1),e.dust(t.x,t.z,8,1),this.say(t);break;case"net":n("net",t.x,t.z,.5),e.dust(t.x,t.z,4,.7),this.drop("b_net",t.x,r(t.x,t.z)+.03,t.z,{s:t.r*1.05,L:1.1,yaw:gt()*6});break;case"netbig":n("net",t.x,t.z,.9),e.dust(t.x,t.z,10,1.1),this.drop("b_net",t.x,r(t.x,t.z)+.1,t.z,{s:t.r*1.1,L:t.t,yaw:gt()*6});break;case"held":i&&(i.held=t.t),n("net",i?.x??0,i?.z??0,.8);break;case"rooted":i&&(i.root=t.t);break;case"roots":{let a=this.s.towers[t.i];n("roots",a.x,a.z,.7),this.tw[t.i]?.pulse?.();break}case"snared":i&&(i.netted=t.t),n("net",i?.x??0,i?.z??0,.6);break;case"down":i&&(n("flap",i.x,i.z,.4),e.burst(i.x,i.y+.2,i.z,5,{L:1,s:.07,c:"#e8e0cc",k:15,g:1.4,sp:3,v0:.3,v1:1,u0:0,u1:1}));break;case"crash":n("crash",t.x,t.z,.7),e.dust(t.x,t.z,9,1.1),e.chips(t.x,r(t.x,t.z)+.2,t.z,5,"#8a8274",.08),this.debris(t.x,r(t.x,t.z)+.2,t.z,5,"b_chip",1.1),e.mark(t.x,t.z,{k:4,s:t.r*1.1,c:"#e8dcc0",a:.5,L:.45}),e.mark(t.x,t.z,{k:1,s:.6,c:"#4a3c2c",a:.5,L:5}),this.kick(.05+.02*t.r);break;case"after":n("crash",t.x,t.z,.4),e.dust(t.x,t.z,9,1.2),this.debris(t.x,r(t.x,t.z)+.1,t.z,4);break;case"spike":{let a=this.drop("b_spike",t.x,r(t.x,t.z)-.1,t.z,{L:1.3,s:Q(.8,1.05),yaw:gt()*6,pop:1});n("crash",t.x,t.z,.35),e.dust(t.x,t.z,5,.9),this.kick(.06);break}case"boom":e.dust(t.x,t.z,9,t.r),n("thump",t.x,t.z,.6),this.kick(.1);break;case"cogh":n("cogh",t.x,t.z,.45),e.sparks(t.x,r(t.x,t.z)+.6,t.z,5,"#ffcf7a",3.4);break;case"cogdrop":this.drop("b_cog",t.x,r(t.x,t.z)+.4,t.z,{v:[Q(-1,1),2.4,Q(-1,1)],w:16,L:1.1,s:.9});break;case"inkh":n("inkhit",t.x,t.z,.5),e.ink(t.x,r(t.x,t.z)+.5,t.z,7,.9),e.mark(t.x,t.z,{k:1,s:.5,c:"#10131f",a:.7,L:3});break;case"zap":{let a=this.tw[t.i],o=a.fire(),l=o;a.shoot({}),t.pts.forEach(([c,h,d],u)=>{let f=[c,r(c,h)+d,h];e.bolt(l,f,t.ov?"#fff2c0":"#cfeaff",t.ov?.1:.07),e.puff(f[0],f[1],f[2],{L:.22,s:.3,s1:.5,c:"#bfe0ff",k:24,add:1,fi:0}),e.sparks(f[0],f[1],f[2],4,"#cfeaff",3),this.G.lamp(f[0],f[1],f[2],2.4,.4,.7,1.1),l=f}),this.G.lamp(o[0],o[1],o[2],5,.7,1.1,1.7),n("zap",o[0],o[2],t.ov?.9:.6);break}case"peck":{this.tw[t.i]?.peck(t),e.burst(t.x,(i?.y??r(t.x,t.z))+.5,t.z,2,{L:.8,s:.06,c:"#1a1a22",k:15,g:1.5,sp:3,v0:.3,v1:.9,u0:.2,u1:1}),gt()<.4&&n("crow",t.x,t.z,.35);break}case"settrap":n("set",t.x,t.z,.3),e.dust(t.x,t.z,3,.5),this.tw[t.i]?.shoot({});break;case"snap":n("snap",t.x,t.z,t.big?.9:.6),e.sparks(t.x,r(t.x,t.z)+.3,t.z,6,"#fff0d0",3),e.dust(t.x,t.z,5,.7),this.drop(t.big?"b_trapbs":"b_traps",t.x,r(t.x,t.z),t.z,{L:t.t,s:t.big?1.05:.82,yaw:gt()*6}),t.big&&this.kick(.08);break;case"line":n("rope",t.x,t.z,.5),this.tw[t.i]?.shoot({});break;case"trip":n("twang",t.x,t.z,.4),e.dust(t.x,t.z,4,.7);break;case"slide":this.tw[t.i]?.gate(),n("gate",this.s.towers[t.i].x,this.s.towers[t.i].z,.7);break;case"babies":n("little",this.s.towers[t.i].x,this.s.towers[t.i].z,.6);break;case"rollhit":n(t.kind==="baby"?"bonk":t.kind==="rock"?"crash":t.kind==="ink"?"inkhit":"splash",t.x,t.z,.45),t.kind==="rock"||t.kind==="baby"?e.dust(t.x,t.z,5,.9):t.kind==="ink"?e.ink(t.x,r(t.x,t.z)+.4,t.z,6):e.splash(t.x,r(t.x,t.z)+.1,t.z,7,"#dff2f6",1.2);break;case"rollend":if(t.x===void 0)break;t.kind==="rock"?(this.debris(t.x,r(t.x,t.z)+.4,t.z,9,"b_chip",1.7),e.dust(t.x,t.z,10,1.2),n("crash",t.x,t.z,.5)):t.kind==="baby"&&e.dust(t.x,t.z,7,.9);break;case"bear":n("bear",0,0,.8);break;case"maul":e.dust(t.x,t.z,6,1),e.slash(t.x,r(t.x,t.z)+.6,t.z,gt()*6,.8,"#ffe0c0"),n("maul",t.x,t.z,.6),this.kick(.08);break;case"rise":n("rise",t.x,t.z,.5),e.mark(t.x,t.z,{k:1,s:.7,c:"#0d1019",a:.9,L:1.6});break;case"fall":i&&(n(i.u.hero?"herofall":"fall",t.x,t.z,i.u.hero?.9:.35),i.fall=i.u.hero?"dieh":void 0,t.k==="log"&&this.debris(t.x,r(t.x,t.z)+.4,t.z,9,"b_splint",1)),i?.u.hero&&this.say(t);break;case"back2":i?.u.hero&&(this.say(t),n("heroback",t.x,t.z,.6));break;case"leave":i&&(t.k==="log"?(this.debris(t.x,r(t.x,t.z)+.4,t.z,7,"b_splint",1),n("chop",t.x,t.z,.5)):e.dust(t.x,t.z,7,1));break;case"level":i&&(n("level",t.x,t.z,.7),e.burst(t.x,i.y+.3,t.z,14,{L:1,s:.07,c:"#ffd873",k:6,add:1,u0:1,u1:3,v0:.2,v1:.8,g:1.4,r:.3}),e.mark(t.x,t.z,{k:4,s:1.3,c:"#ffd873",a:.9,L:.7})),this.say(t);break;case"go":e.mark(t.x,t.z,{k:4,s:.7,c:"#ffe08a",a:.9,L:.5}),e.mark(t.x,t.z,{k:3,s:.42,c:"#ffd873",a:.9,L:.8}),n("go",t.x,t.z,.5);break;case"rally":e.mark(t.x,t.z,{k:3,s:.6,c:"#ffd873",a:1,L:1}),n("go",t.x,t.z,.5);break;case"build":case"up":{let a=this.s.towers[t.i];this.tower(a),n("build",a.x,a.z,.8),e.dust(a.x,a.z,12,1.4);break}case"skill":{let a=this.s.towers[t.i];n("skill",a.x,a.z,.8),e.burst(a.x,a.y+1,a.z,14,{L:1,s:.07,c:"#ffd873",k:6,add:1,u0:1,u1:3,v0:.4,v1:1.2,g:1.4,r:.6});break}case"sell":{let a=this.tw[t.i];a&&(a.free(),this.tw[t.i]=null);let o=this.s.towers[t.i];e.dust(o.x,o.z,18,1.6),this.debris(o.x,o.y+.8,o.z,12,"b_splint",1.2,1.2),n("sell",o.x,o.z,.8),this._spotsHide();break}case"towerout":{let a=this.tw[t.i],o=this.s.towers[t.i];n("towerout",o.x,o.z,.8),e.dust(o.x,o.z,14,1.6),this.debris(o.x,o.y+1.2,o.z,8,"b_splint",1,1.1),e.sparks(o.x,o.y+1.4,o.z,12,"#ffb050",4),this.say(t);break}case"towerup":{let a=this.s.towers[t.i];n("fixed",a.x,a.z,.6);break}case"fix":{let a=this.s.towers[t.i];n("hammer",a.x,a.z,.6),e.sparks(a.x+Q(-.5,.5),a.y+Q(.5,1.5),a.z+.6,5,"#ffd27a",3);break}case"dark":{let a=this.s.towers[t.i];n("blow",a.x,a.z,.6),e.burst(a.x,a.y+1.6,a.z,10,{L:1.2,s:.2,s1:.5,c:"#3a3430",a:.7,k:0,k2:4,u0:.3,u1:1}),this.say(t);break}case"relit":{let a=this.s.towers[t.i];n("relight",a.x,a.z,.7),e.flash(a.x,a.y+1.6,a.z,1.6,"#ffd27a",.3);break}case"men":n("horn_s",t.x,t.z,.7);for(let a=0;a<2;a++)e.dust(t.x+Q(-.5,.5),t.z+Q(-.3,.3),5,.9);break;case"rain":n("bows",t.x,t.z,.8),e.mark(t.x,t.z,{k:2,s:t.r,c:"#ffd873",a:.8,L:.7+t.n*.32});break;case"volley":{n("arrows",t.x,t.z,.5);for(let a=this.fx.n(9)+2;a>0;a--){let o=gt()*$s,l=op(gt())*t.r,c=t.x+Oe(o)*l,h=t.z+Dt(o)*l,d=r(c,h),u=Q(0,.22);this.after.push({t:u,f:()=>{e.ribbon([[c-1.1,d+5,h-.5],[c-.5,d+2.4,h-.25],[c,d+.1,h]],.014,"#fff2d0",.14,{add:.4}),this.drop("b_arrow",c-.06,d+.22,h-.03,{d:[.24,-1,.12],L:Q(.8,1.4)}),gt()<.5&&e.dust(c,h,1,.4)}})}break}case"cast":this._cast(t,i);break;case"long":{let a=r(t.x,t.z)+.62,o=[];for(let c=0;c<=12;c++)o.push([t.x+t.dx*t.len*c/12,F(a,r(t.x+t.dx*t.len*c/12,t.z+t.dz*t.len*c/12)+.5,Re(1,c/3)),t.z+t.dz*t.len*c/12]);let l=[...o].reverse();e.ribbon(l,.1,"#fff4d8",.4,{taper:0}),e.ribbon(l.map(c=>[...c]),.34,"#ffb85a",.26,{a:.5,taper:0}),e.flash(o[0][0]+t.dx*.8,a,o[0][2]+t.dz*.8,1.3);for(let c=1;c<12;c++)e.dust(o[c][0],o[c][2],2,.8);this.kick(.22),n("longshot",t.x,t.z,1),this.G.lamp(t.x,a,t.z,4,1.4,1.1,.6);break}case"reel":{this.reel={id:t.id,src:t.src,t:0},n("reel",i?.x??0,i?.z??0,.9);break}case"strike":i&&(i.x=i.nx=i.ox=t.x,i.z=i.nz=i.oz=t.z,i.vis=1),e.slash(t.x,r(t.x,t.z)+.7,t.z,.4,1.3,"#dff0ff"),e.slash(t.x,r(t.x,t.z)+.7,t.z,2.2,1.3,"#dff0ff"),e.burst(t.x,r(t.x,t.z)+.5,t.z,12,{L:1.2,s:.09,c:"#15151c",k:15,g:1.6,sp:4,v0:.8,v1:2.4,u0:.5,u1:2.4}),this.kick(.16),n("strike",t.x,t.z,1);break;case"mland":i&&(i.hop=null),e.dust(t.x,t.z,14,1.4),e.mark(t.x,t.z,{k:4,s:t.r*1.2,c:"#ffd0c0",a:.9,L:.5});for(let a=0;a<4;a++)e.slash(t.x+Oe(a*1.6)*.8,r(t.x,t.z)+.4,t.z+Dt(a*1.6)*.8,a*1.6,.8,"#ffe0d8");e.burst(t.x,r(t.x,t.z)+.4,t.z,12,{L:1.6,s:.07,c:"#f4a8ac",k:17,g:1.4,sp:4,v0:.8,v1:2.4,u0:.6,u1:2}),this.kick(.16),n("land",t.x,t.z,.9);break;case"cut":{e.slash(t.x,r(t.x,t.z)+.6,t.z,t.i*1.9,1,"#eef6ff"),e.burst(t.x,r(t.x,t.z)+.4,t.z,5,{L:.5,s:.2,s1:.4,c:"#c8c4d0",a:.6,k:0,k2:4}),i&&(i.vis=.6),n("cut",t.x,t.z,.8,1+t.i*.06);break}case"back":i&&(i.nx=i.ox=t.x,i.nz=i.oz=t.z),t.ink?(e.ink(t.x,r(t.x,t.z)+.2,t.z,14,1.2),n("inkhit",t.x,t.z,.8)):(e.burst(t.x,r(t.x,t.z)+.5,t.z,12,{v0:.3,v1:1.2,L:.8,s:.3,s1:.6,c:"#c8c4d0",a:.8,k:0,k2:4,d:3}),n("poof",t.x,t.z,.7));break;case"wall":n("wall",t.x,t.z,1),this.kick(.25),e.dust(t.x,t.z,20,1.8,"#9a8868"),this.debris(t.x,r(t.x,t.z)+.2,t.z,12,"b_chip",1.5,1.2);break;case"wallhit":{let a=this.wv?.get(t.id);a&&(a.h=1);let o=this.s.walls.find(l=>l.id===t.id);o&&(e.chips(o.x+Q(-.8,.8),r(o.x,o.z)+.6,o.z+Q(-.3,.3),2),n("chop",o.x,o.z,.3));break}case"wallend":{let a=this.wv?.get(t.id);break}case"wave":this.say(t),n("horn",0,0,.9);break;case"early":this.say(t);break;case"soon":this.say(t);break;case"turn":this._turn(),this.say(t);break;case"poor":this.say(t);break;case"bash":n("clang",i?.x??0,i?.z??0,.5);break;case"sweep":e.mark(t.x,t.z,{k:4,s:1.6,c:"#ffe0b0",a:.6,L:.35}),e.dust(t.x,t.z,7,1),this.kick(.08),n("thump",t.x,t.z,.7);break;case"dust":break;case"tap":this._tap(t);break;case"tapfx":this._tapfx(t);break;case"won":for(let a of this.fig.values())a.u?.hero&&a.once("win",0,0,1);for(let a of this.tw)a?.cheer();this.say(t);break;case"lost":this.say(t);break}}_kill(t,e){let i=this.fx,n=this.y(t.x,t.z);if(this.say(t),!e)return;e.dying=0,this.fig.delete(t.id),this.corpses.push(e),this.corpses.length>26&&this.corpses.shift().free(),e.fly=t.fly;let r=Nt[t.k].boss;e.once(t.how==="fly"&&e.has("dfly")?"dfly":gt()<.5?"d1":"d2",0,1,1),(t.k==="blot"||t.k==="blotlet")&&i.ink(t.x,n+.3,t.z,14,1.2),e.hop=null;let a=t.how==="fly"?5:t.how==="wash"?4:t.how==="cut"||t.how==="shot"?2.4:1.4;e.kx=-t.dx,e.kz=-t.dz,e.kv=r?0:a,t.type==="storm"&&(e.burn=1),t.type==="magic"&&(i.ink(t.x,n+.4,t.z,5,.7),e.ink=.55),i.dust(t.x,t.z,4,.8),this.after.push({t:.42,f:()=>{i.dust(e.x,e.z,5,.9),this.sfx("thud",e.x,e.z,.3)}}),this.sfx(r?"bossdie":"die_"+(Nt[t.k].fly||/hound|croc|goat|toad|monkey|blot/.test(t.k)?"beast":/brute|shield/.test(t.k)?"big":"man"),t.x,t.z,r?1:.35);for(let o=0;o<Re(4,1+(t.g/12|0));o++)i.puff(t.x+Q(-.1,.1),n+.5,t.z,{L:.75,s:.1,s1:.08,c:"#ffffff",k:18,vx:Q(-.7,.7),vy:Q(2.2,3.4),vz:Q(-.5,.5),g:7,sp:5,fi:0,fo:.25});if(r){this.kick(.5);for(let o=0;o<6;o++)this.after.push({t:o*.24,f:()=>{i.boom(e.x+Q(-.8,.8),n+Q(.2,1),e.z+Q(-.8,.8),.8),this.kick(.2)}});this.debris(t.x,n+1,t.z,20,"b_chip",1.6,1.6)}}_smash(t){let e=this.fx,i=this.sfx,n=this.y(t.x,t.z);if(t.k==="dark"){e.burst(t.x,n+1.4,t.z,20,{L:1.4,s:.1,c:"#e8c888",k:27,add:1,v0:1,v1:4,u0:0,u1:2}),i("flutter",t.x,t.z,1);return}this.kick(.3),e.mark(t.x,t.z,{k:4,s:t.r*1.25,c:"#ffd0a0",a:.9,L:.5}),e.mark(t.x,t.z,{k:1,s:t.r*.7,c:"#2a2018",a:.6,L:6}),e.dust(t.x,t.z,22,1.2+t.r*.25),this.debris(t.x,n+.2,t.z,12,"b_chip",1.5,1.4),t.k==="hammer"&&(e.boom(t.x,n+.4,t.z,1),e.sparks(t.x,n+.6,t.z,22,"#ffa040",7)),i(t.k==="throw"?"throwbig":t.k==="snap"?"chomp":"slam",t.x,t.z,1)}_cast(t,e){if(!e)return;let i=this.fx,n=this.sfx;if(e.once(t.s?"cast2":"cast",0,1),t.dx!==void 0)e.face=ri(t.dx,t.dz);else if(t.to){let r=this.fig.get(t.to);r&&(e.face=ri(r.x-e.x,r.z-e.z))}else t.x!==void 0&&Wi(t.x-e.x,t.z-e.z)>.3&&(e.face=ri(t.x-e.x,t.z-e.z));if(i.mark(e.x,e.z,{k:3,s:.8,c:"#ffd873",a:.8,L:.5}),n("cast_"+t.k,e.x,e.z,.9),this.say(t),t.k==="canopy"&&(e.hop={t:0,T:.95,x0:t.x0,z0:t.z0,x:t.x,z:t.z}),(t.k==="vanish"||t.k==="smoke")&&(i.burst(e.x,e.y+.5,e.z,16,{v0:.3,v1:1.4,u0:.1,u1:1,L:.9,s:.3,s1:.7,c:t.k==="vanish"?"#2a2832":"#c8c4d0",a:.85,k:0,k2:4,d:3,sp:1}),t.k==="vanish"&&i.burst(e.x,e.y+.6,e.z,10,{L:1.4,s:.09,c:"#15151c",k:15,g:1.2,sp:4,v0:.5,v1:1.8,u0:.4,u1:2})),t.k==="slip"&&i.ink(e.x,e.y+.3,e.z,16,1.2),t.k==="decree"){i.mark(e.x,e.z,{k:4,s:5,c:"#ffd873",a:.9,L:.9});for(let r of this.fig.values())r.u?.pow>0&&i.burst(r.x,r.y+.3,r.z,5,{L:.9,s:.07,c:"#ffd873",k:23,add:1,u0:.6,u1:1.6,v0:.1,v1:.4})}if(t.k==="over"){let r=this.s.towers[t.i];i.burst(r.x,r.y+1,r.z,18,{L:1,s:.07,c:"#ffc45a",k:6,add:1,u0:1,u1:3,v0:.5,v1:1.6,r:.5})}if(t.k==="wall"&&this.kick(.1),t.k==="cataract"){this.kick(.3);for(let r=0;r<24;r++)i.puff(e.x+Q(-1.6,1.6),e.y+Q(2,5),e.z+Q(-.6,.6),{L:.8,s:.3,s1:.7,c:"#dff2f6",a:.8,k:qi(gt()*4),vy:-6})}}_turn(){this.turnT=0,this.turning=1,this.turned=1}turnStep(t){if(!this.turning)return;let e=this.W;this.turnT+=t/7;let i=$(this.turnT);if(this.turnT>=1){this.turning=0,e.apply(e.look.turn);return}(this.frame&3)===0&&e.blend(e.look.base,e.look.turn,i)}_tap(t){let e=this.fx,i=this.sfx;if(t.k==="bell"){this.bellV=6,i("bell",t.x,t.z,1);for(let n=0;n<3;n++)this.after.push({t:n*.5,f:()=>{e.mark(t.x,t.z,{k:4,s:t.r*(.6+.2*n),c:"#ffe0a0",a:.8,L:1}),this.bellV+=n?4:0}});this.kick(.1)}this.o.tap?.(t,this),this.say(t)}_tapfx(t){this.o.tapfx?.(t,this)}free(){if(this.o.stop?.(this),this.heap)for(let t of this.heap.list)this.G.drop(t);this.W.lampK=1;for(let t of this.fig.values())t.free();for(let t in this.b)this.G.drop(this.b[t]);this.G.drop(this.spotB),this.fx.dispose(),this.G.free.length=0;for(let t=Ma-1;t>=0;t--)this.G.free.push(t)}},qx=(s,t,e)=>{s.fx.mark(t,e,{k:4,s:.7,c:"#dff0f0",a:.4,L:.8})},Es=class{constructor(t,e,i,n){this.B=t,this.n=e,this.m=Pe[e],this.b=cp(e),this.s=n,this.mo=Ut[this.b]||{},this.row=t.G.row(),this.live=i,this.bat=t.batch(e,t.cap(e),{lod:i?t.low?1:0:t.lod}),this.ph=gt(),this.t=gt()*9,this.cur="idle",this.mix=1,this.yaw=0,this.x=this.z=this.y=0,this.one=null,this.vis=1,i&&(this.R=new kr(this.m),this.out=new Float32Array(this.R.n*12),this.from=new Float32Array(this.R.n*12),this.loose=["cape","hair","tail","skb","beard"].map(r=>[0,1,2].map(a=>r+a).filter(a=>this.R.has(a))).filter(r=>r.length),this.R.has("fea")&&this.loose.push(["fea"]))}has(t){return!!this.mo[t]?.f}free(){this.dead||(this.dead=1,this.B.G.freeRow(this.row),this.hr!==void 0&&this.B.G.freeRow(this.hr),this.rr!==void 0&&this.B.G.freeRow(this.rr))}_switch(){this.mix=0,this.live?this.from.set(this.out):(this.pv=this.playing,this.pt=this.pT)}once(t,e=0,i=0,n=0){let r=this.mo[t];!r?.f||this.one?.force&&!i&&this.one.t<1||(this._switch(),this.one={k:t,t:0,d:e?Re(r.d,e*.96):r.d,force:i,keep:n,loop:r.loop})}hold(t,e){(this.one?.k!==t||!this.one.fix)&&(this._switch(),this.one={k:t,t:e,fix:1,d:1}),this.one.t=e,this.go("idle",0,1,0,1),this.one.live=2}go(t,e,i,n,r){if(this.has(t)||(t=this.has("walk")&&t!=="idle"?"walk":"idle"),this.one&&!this.one.fix){this.one.t+=e/this.one.d;let o=this.one.keep?1e9:1;this.one.loop?!this.one.keep&&this.one.t>1&&(this.one=null):this.one.t>=o&&(this._switch(),this.one=null)}else this.one?.fix&&!r&&--this.one.live<0&&(this._switch(),this.one=null);!this.one&&t!==this.cur?(this._switch(),this.cur=t):t!==this.cur&&(this.cur=t);let a=this.mo[this.cur];this.t+=e*i,this.cur==="walk"&&a?.S>0?this.ph+=n/(a.S*this.s):this.ph+=e*i/(a?.d||1),this.mix=Re(1,this.mix+e*(this.one?11:7)),this.dt=e}draw(t,e,i,n){let r=this.B.G,a=this.one?this.one.k:this.cur,o=this.mo[a],l=this.one?this.one.loop?this.one.t%1:Re(1,this.one.t):this.ph%1;if(!o?.f)this.n==="b_log"&&this.B.mat(this.row,0,0,1,0,1,0,1);else if(this.live){let c=this.R;c.reset(),o.f(c,l,l*o.d);let h=Oe(this.yaw),d=Dt(this.yaw),u=t>0?(this.x-this.px)/t:0,f=t>0?(this.z-this.pz)/t:0,p=ge((u*d+f*h)*.55,-1.2,2),b=ge((u*h-f*d)*.55,-1.2,1.2);for(let _ of this.loose)c.sway(_,Re(.05,t||.016),b,p,{gain:_[0][0]==="b"?.15:_[0][0]==="s"?.3:.6,wind:.05+.04*Dt(this.B.t*1.7+this.x)});c.solve(this.out);let m=r.bones,g=this.row*$i*4,v=this.out.length;if(this.mix<1){let _=this.mix*this.mix*(3-2*this.mix);for(let y=0;y<v;y++)m[g+y]=this.out[y]=this.from[y]+(this.out[y]-this.from[y])*_}else m.set(this.out,g)}else{let c=this.B.strip(this.n,a);c&&(Jl(r,this.row,c,l,this.mix<1?this.pv:null,this.pt,this.mix<1?1-this.mix*this.mix*(3-2*this.mix):0),this.playing=c,this.pT=l)}this.B.put(this.bat,this.x,this.y,this.z,this.s,this.yaw,0,this.row,e,i)}world(t){let e=Oe(this.yaw),i=Dt(this.yaw),n=t[0]*this.s,r=t[1]*this.s,a=t[2]*this.s;return[this.x+n*e+a*i,this.y+r,this.z-n*i+a*e]}mark(t){let e=this.m.marks[t];if(!e)return this.world([0,.8,0]);let i=this.B.G.bones,n=this.row*$i*4+e.b*12,r=e.p;return this.world([i[n]*r[0]+i[n+1]*r[1]+i[n+2]*r[2]+i[n+3],i[n+4]*r[0]+i[n+5]*r[1]+i[n+6]*r[2]+i[n+7],i[n+8]*r[0]+i[n+9]*r[1]+i[n+10]*r[2]+i[n+11]])}bone(t,e=0){let i=this.m.bones.findIndex(h=>h.name===t);if(i<0)return this.world([0,.6,.3]);let n=this.m.bones[i].r,r=this.B.G.bones,a=this.row*$i*4+i*12,o=n[0],l=n[1],c=n[2]+e;return this.world([r[a]*o+r[a+1]*l+r[a+2]*c+r[a+3],r[a+4]*o+r[a+5]*l+r[a+6]*c+r[a+7],r[a+8]*o+r[a+9]*l+r[a+10]*c+r[a+11]])}hand(){let t=this.b;return t==="sniper"?this.bone("propR",.72):t==="harry"?this.mark("tip"):t==="calli"?this.mark("brush"):t==="william"||t==="trapper"?this.bone("propL"):this.bone("propR")}},Fa=class{constructor(t,e,i){this.B=t,this.T=e,this.n=i,this.m=Pe[i],this.bat=t.batch(i,11,{lod:t.low?1:0}),this.row=t.G.row(),this.R=new kr(this.m),this.s=.92,this.aim=0,this.ft=9,this.w=0,this.t=gt()*9,this.gt=9,this.crew=[],this.pk=[],this.lamps=Object.entries(this.m.marks).filter(([r])=>/^lamp\d*$/.test(r)&&!(r==="lamp"&&this.m.marks.lamp0)),this.fires=Object.entries(this.m.marks).filter(([r])=>/^(fire_|torch)/.test(r)),this.hgt=this.m.sz[1]*this.s,this.scr=t.G.row(),t.mat(this.scr,0,0,1,0,1,0,1);let n={net:["netboya","netboyb"],trap:["trapboy","trapboy"],cog:["tinker"],ink:["scribe"]}[e.k];if(n&&Pe[n[0]]&&!t.low)for(let r=0;r<2;r++){let a=this.m.marks["crew"+r];if(!a||!n[r])continue;let o=new Es(t,n[r],!1,ad.crew);o.at=a.p,o.x=e.x+a.p[0]*this.s,o.z=e.z+a.p[2]*this.s,o.y=e.y+a.p[1]*this.s,o.px=o.x,o.pz=o.z,o.yaw0=o.yaw=r?-.5:.5,o.idle=gt()<.5?"work":"idle",o.wt=Q(2,6),this.crew.push(o)}e.crows&&Pe.crow&&(this.birds=[])}free(){this.B.G.freeRow(this.row),this.B.G.freeRow(this.scr);for(let t of this.crew)t.free();for(let t of this.birds||[])this.B.G.freeRow(t.row)}world(t){return[this.T.x+t[0]*this.s,this.T.y+t[1]*this.s,this.T.z+t[2]*this.s]}fire(){return this.m.marks.fire?(this.pose(0),this.world(this.R.mark("fire"))):this.world([0,1.2,.4])}shoot(t){this.ft=0,t.x!==void 0&&(this.aim=ri(t.x-this.T.x,t.z-this.T.z)),this.crew.forEach((e,i)=>{e.once("haul",.9),t.x!==void 0&&(e.yaw0=this.aim)})}gate(){this.gt=0}pulse(){this.gt=0}cheer(){for(let t of this.crew)t.once("cheer",0,0,1)}peck(t){let e=this.birds?.[t.c];e&&(e.go=0,e.id=t.id,e.tx=t.x,e.tz=t.z)}pose(t){let e=this.R,i=this.T,n=i.k,r=this.ft,a=this.t;e.reset();let o=(i.out>0?0:1)*(i.buff>0?3:1)*(i.dusty>0?.4:1);if(this.w+=t*(1.2+7*Xe(-r*1.6))*o,e.t("wheel",0,0,this.w).t("wheel2",0,0,-this.w*1.45),(n==="net"||this.n==="cogb")&&(e.reset().t("wheel",this.w,0,0),this.n==="cogb"&&e.reset().t("wheel",0,0,this.w).t("wheel2",this.w,0,0),this.n==="net2"&&e.reset().t("wheel",0,0,this.w)),this.n==="cog2"&&e.t("a",0,0,this.w*1.3),this.yaw=Ms(this.yaw??0,this.aim,1-Xe(-t*9)),e.t("turn",0,this.yaw,0),this.n==="cogb"&&e.t("flag",0,Dt(a*.5)*.6+this.yaw*.3,0),n==="net")if(i.f==="b"){let l=r<.35?1:r<.42?1-(r-.35)/.07:$((r-.7)/1);e.mv("arm",0,0,-.42*l+.16)}else{let l=r<.3?.9+.3*$(r/.3):r<.4?F(1.2,-.75,(r-.3)/.1):F(-.75,.9,$((r-.5)/1.1));e.t("arm",-l,0,0)}else if(n==="moss"){let l=r<.4?.35+.35*$(r/.4):r<.5?F(.7,-.95,(r-.4)/.1):F(-.95,.35,$((r-.6)/1.6));i.f==="b"?e.t("b",Dt(a*1.1)*.03-.22*fe(r,0,.3,.45,.8),0,Dt(a*.8)*.02).t("c",0,a*.5,0).mv("c",0,Dt(a*1.6)*.04,0).sc("c",1+.35*fe(this.gt,0,.1,.3,1)):e.t("arm",-l+Dt(a*1.3)*.03,Dt(a*.9)*.05,0)}else if(n==="cog")i.f==="a"?e.t("c",0,a*1.6+6*Xe(-r*2),0).sc("c",1+.12*Xe(-r*7)):e.mv("arm",0,0,r<.2?-.12*(r/.2):r<.26?F(-.12,.42,(r-.2)/.06):F(.42,0,$((r-.3)/.7)));else if(n==="ink"){let l=1+.14*fe(r,.05,.28,.32,.7);e.mv("c",0,Dt(a*1.4)*.035,0).sc("c",l).t("c",i.f==="a"?Dt(a*1.1)*.06:0,i.f==="a"?Dt(a*.5)*.3:a*.12,Dt(a*1.2)*.03).t("a",0,a*.6,0).t("b",0,-a*.9,0)}else if(n==="bar"){let l=fe(this.gt,0,.2,1,1.4);e.t("door",0,-1.7*l,0).t("c",0,0,Dt(a*1.2)*.03)}else if(n==="trap")for(let l of["a","b","c"])e.t(l,Dt(a*1.3+l.charCodeAt(0))*.025+.3*fe(r,0,.12,.16,.9),0,0);i.f==="a"&&n==="net"&&e.t("door",-1.25*fe(this.gt,0,.15,.9,1.4),0,0).t("a",0,Dt(a*.5)*.35,0),e.solve(this.B.G.bones,this.row*$i*4)}update(t){let e=this.B,i=this.T,n=e.fx;this.t+=t,this.ft+=t,this.gt+=t;let r=this.born;this.born+=t,this.pose(t);let a=0;if(this.born<1.15){let c=this.born/1.15;a=-mi(.02,c*(this.m.sz[1]+.2));let h=Re(1,this.born*6)*(this.born>.95?1-(this.born-.95)/.2:1);e.put(e.batch("b_scaf",11,{lod:1}),i.x,i.y-.05,i.z,mi(.01,.95*h),0,0,this.scr,[0,0,0,0]),qi(this.born*7)!==qi(r*7)&&(e.sfx("hammer",i.x,i.z,.45),n.dust(i.x+Q(-.8,.8),i.z+Q(-.8,.8),3,.8),n.chips(i.x+Q(-.6,.6),i.y+c*this.hgt,i.z+.7,2,"#b08a58",.06,20)),this.born>=1.15-t*1.5&&!this.dn&&(this.dn=1,n.dust(i.x,i.z,14,1.4),n.mark(i.x,i.z,{k:4,s:2,c:"#ffe0a0",a:.8,L:.6}),n.burst(i.x,i.y+1,i.z,10,{L:.9,s:.07,c:"#ffd873",k:6,add:1,u0:1,u1:2.6,v0:.4,v1:1.4,r:.6}),e.sfx("built",i.x,i.z,.8))}let o=i.out>0,l=this.born>1.15&&this.born<1.5?1+Dt((this.born-1.15)/.35*Dn)*.05:1;if(e.put(this.bat,i.x,i.y,i.z,this.s*l,0,0,this.row,[0,a,0,0],o?[.62,.58,.56,.1]:i.dark>0?[.72,.72,.78,.06]:null),o&&gt()<t*9&&n.puff(i.x+Q(-.4,.4),i.y+Q(.6,1.6),i.z+Q(-.2,.4),{vy:.7,L:1.6,s:.2,s1:.7,c:"#3a3430",a:.7,k:qi(gt()*4),sp:.5,wind:1}),o&&gt()<t*4&&n.sparks(i.x+Q(-.4,.4),i.y+Q(.8,1.6),i.z+.4,3,"#ffb050",2),i.buff>0&&gt()<t*10&&n.puff(i.x+Q(-.8,.8),i.y+Q(.2,1.8),i.z+Q(-.8,.8),{vy:.9,L:.7,s:.06,c:"#ffc45a",k:6,add:1}),this.born>1&&!(i.dark>0)&&!o)for(let[c,h]of this.lamps){let d=this.world(h.b?this.R.mark(c):h.p),u=c==="lamp"?1.5:1;e.G.lamp(d[0],d[1],d[2],1.7*u,.5*u,.27*u,.09*u)}if(this.born>1)for(let[,c]of this.fires){let h=this.world(c.p);gt()<t*10&&n.puff(h[0]+Q(-.03,.03),h[1],h[2],{vy:Q(.3,.7),L:.45,s:.09,s1:.02,c:"#ffb04a",c1:"#d8400c",k:7+qi(gt()*2),add:.9,an:Q(-.2,.2),fi:.1}),e.G.lamp(h[0],h[1],h[2],1.8,.6,.28,.07)}if(this.m.marks.smoke&&gt()<t*1.6&&this.born>1){let c=this.world(this.m.marks.smoke.p);n.puff(c[0],c[1],c[2],{vy:.5,L:3,s:.1,s1:.5,c:"#cfc8c0",a:.4,k:qi(gt()*4),sp:.3,wind:1.4,fi:.1})}if(i.f==="a"&&i.k==="cog"&&!o&&gt()<t*5){let c=this.world([Q(-.2,.2),2.9,Q(-.2,.2)]);n.puff(c[0],c[1],c[2],{L:.14,s:.22,s1:.3,c:"#bfe0ff",k:24,add:1,fi:0})}if(i.k==="moss"&&i.f!=="b"&&this.ft>.9&&!o&&this.born>1.1){let c=this.world(this.R.mark("hold")),h=Re(1,(this.ft-.9)*2);e.put(e.batch("b_stone",40,{lod:1}),c[0],c[1],c[2],.95*h,0,0,this.scr,[0,0,0,0])}if(this.born>.9)for(let c of this.crew)c.wt-=t,c.wt<0&&(c.wt=Q(2,7),c.idle=gt()<.55?"work":"idle",c.yaw0+=Q(-.8,.8)),c.yaw=Ms(c.yaw,c.yaw0,1-Xe(-t*6)),c.go(o?"work":c.idle,t,1,0),c.draw(t,[0,0,0,0]);if(this.birds&&i.crows){for(;this.birds.length<i.crows.length;)this.birds.push({row:e.G.row(),go:9,ph:gt()*6,id:0});let c=e.strip("crow","walk"),h=e.strip("crow","idle"),d=e.batch("crow",24);this.birds.forEach((u,f)=>{let p=this.world(this.m.marks["perch"+f%5].p),b=i.crows[f];u.go+=t;let m=b?.e&&e.fig.get(b.e),g=m&&u.go<2.4,v=this.t*1.6+f*2.1,_,y,T;if(g){let C=u.go%1.3/1.3,k=Dt(C*Dn*2)*.5+.5;_=m.x+Oe(v*2)*(.3+k),T=m.z+Dt(v*2)*(.3+k),y=m.y+.6+k*1.1}else[_,y,T]=p;u.x??=p[0],u.y??=p[1],u.z??=p[2];let w=Wi(_-u.x,y-u.y,T-u.z),x=Re(w,t*7.5);w>.02&&(u.yaw=Ms(u.yaw||0,ri(_-u.x,T-u.z),1-Xe(-t*10)),u.x+=(_-u.x)/w*x,u.y+=(y-u.y)/w*x,u.z+=(T-u.z)/w*x);let E=g||w>.1;Jl(e.G,u.row,E?c:h,E?this.t*1.4+f*.3:this.t*.3+f*.27),e.put(d,u.x,u.y,u.z,.95,u.yaw||0,0,u.row,[0,0,0,0])})}}};var hp="parcastle.v1",od=()=>({maps:{},ups:{},seen:{},heroes:["sniper","ken"],set:{music:.7,sfx:.8,q:"auto",shake:!0},lesson:0,kills:0,battles:0,medals:{},met:{},taps:{}}),ot=od();try{let s=JSON.parse(localStorage.getItem(hp));if(s&&typeof s=="object"){let t=od();ot={...t,...s,set:{...t.set,...s.set}}}}catch{}var hi=()=>{try{localStorage.setItem(hp,JSON.stringify(ot))}catch{}},dp=()=>{let s=ot.set;for(let t in ot)delete ot[t];Object.assign(ot,od(),{set:s}),hi()},dc=()=>$e.filter(s=>(ot.maps[s]?.normal||0)>0).length,Dr=s=>{let t=$e.indexOf(s);return t<=0||(ot.maps[$e[t-1]]?.normal||0)>0},Qs=s=>dc()>=Js[s],ld=s=>{let t=ot.maps[s]||{};return(t.normal||0)+(t.hard?1:0)+((t.endless||0)>=20?1:0)},uc=()=>$e.reduce((s,t)=>s+ld(t),0),cd=()=>Object.entries(ot.ups).reduce((s,[t,e])=>s+zr.slice(0,e).reduce((i,n)=>i+n,0)*(za[t]?1:0),0);var Xx="wss://cvdyhnrdmsvydfilberz.supabase.co/realtime/v1/websocket",jx="sb_publishable_S2GsBaezeATRw3AAZCmkvA_UPNByZZN",up=1,fp=8,Kx=7,pp="BCDFGHJKLMNPQRSTVWXZ",{min:fc,max:hd}=Math,mp={get:s=>{try{return sessionStorage.getItem(s)}catch{return null}},set:(s,t)=>{try{sessionStorage.setItem(s,t)}catch{}}},dd=class{constructor(t,e){this.topic="realtime:"+t,this.on=e,this.ref=1,this.up=!1,this.tries=0,this.dead=!1}open(){return new Promise((t,e)=>{this.ok=t,this.no=e,this.dial(),this.t0=setTimeout(()=>{this.up||(e(new Error("No answer from the room server. Check your connection.")),this.close())},12e3)})}dial(){if(this.dead)return;let t;try{t=this.w=new WebSocket(`${Xx}?apikey=${jx}&vsn=1.0.0`)}catch{return this.again()}t.onopen=()=>{this.jr=String(this.ref++),this.raw({topic:this.topic,event:"phx_join",payload:{config:{broadcast:{self:!1,ack:!1},presence:{key:""},postgres_changes:[],private:!1}},ref:this.jr,join_ref:this.jr}),clearInterval(this.hb),this.hb=setInterval(()=>this.raw({topic:"phoenix",event:"heartbeat",payload:{},ref:String(this.ref++)}),22e3)},t.onmessage=e=>{let i;try{i=JSON.parse(e.data)}catch{return}i.topic===this.topic&&(i.event==="phx_reply"&&i.ref===this.jr?i.payload?.status==="ok"?(this.up=!0,this.tries=0,clearTimeout(this.t0),this.ok?.(),this.ok=null,this.back?.()):(this.no?.(new Error("The room server said no. Try again in a moment.")),this.no=null):i.event==="broadcast"&&i.payload?.event==="m"?this.on(i.payload.payload):(i.event==="phx_close"||i.event==="phx_error")&&t.close())},t.onclose=()=>{this.w===t&&(this.up=!1,clearInterval(this.hb),this.again())},t.onerror=()=>{}}again(){this.dead||setTimeout(()=>this.dial(),fc(8e3,400*2**this.tries++))}raw(t){this.w?.readyState===1&&this.w.send(JSON.stringify(t))}send(t){this.up&&this.raw({topic:this.topic,event:"broadcast",payload:{type:"broadcast",event:"m",payload:t},ref:String(this.ref++),join_ref:this.jr})}close(){this.dead=!0,clearInterval(this.hb),clearTimeout(this.t0);try{this.w?.close()}catch{}}},Yx=new Set(["build","up","sell","skill","turn","boss","won","lost","wave"]),Ur=class s{constructor(t){this.app=t;let e="pc.id"+(globalThis.location&&new URLSearchParams(location.search).get("p")||""),i=mp.get(e);i||mp.set(e,i=Math.random().toString(36).slice(2,9)),this.id=i,this.stage="lobby",this.lead=!1,this.epoch=0,this.reset(),this.map=ot.last||"larchfall",this.mode="normal"}reset(){this.hist=[],this.have=0,this.cur=0,this.q=[],this.out=[],this.acc=0,this.k=0,this.seen=0,this.gone=!1,this.rdy=!1,this.fr=!1,this.go=!1,this.hs={},this.stall=0,this.wentAt=0,this.sent=0}now(){return performance.now()/1e3}tell(t){this.w?.send({...t,f:this.id,e:this.epoch})}async wire(t){this.code=t,this.w=new s.Wire("parcastle-"+t.toLowerCase(),e=>this.get(e)),this.w.back=()=>{this.stage==="battle"&&!this.lead&&this.tell({k:"need",n:this.have})},await this.w.open()}async host(){this.lead=!0,this.me=0,await this.wire(Array.from({length:4},()=>pp[Math.random()*pp.length|0]).join("")),this.app.go("room",this)}async join(t){this.lead=!1,this.me=1,await this.wire(t),await new Promise((e,i)=>{this.ok=e;let n=()=>this.tell({k:"hi",v:up});n();let r=0;this.jt=setInterval(()=>{++r>5?(clearInterval(this.jt),this.leave(!0),i(new Error("Nobody is in that room. Check the four letters."))):n()},1300),this.no=a=>{clearInterval(this.jt),this.leave(!0),i(new Error(a))}})}set(t,e){this.map=t,this.mode=e}begin(){this.stage="pick",this.picks={},this.app.go("heroes",{map:this.map,mode:this.mode,net:1})}pick(t){if(this.picks[1-this.me]===t)return this.note("Your friend already has "+qe[t].name,"Choose someone else.");this.picks[this.me]=t,this.tell({k:"pick",h:t}),this.app.onPick?.(this.picks),this.start()}start(){if(!this.lead||!this.picks[0]||!this.picks[1])return;let t={...ot.ups};for(let e in this.fups||{})t[e]=hd(t[e]||0,this.fups[e]);this.args={map:this.map,mode:this.mode,heroes:[this.picks[0],this.picks[1]],seed:Math.random()*1e9|0,ups:t},this.tell({k:"go",a:this.args,you:1-this.me}),this.launch()}launch(){this.reset(),this.stage="battle",this.seen=this.now(),this.run()}run(){let t=this.args;this.app.battle(t.map,t.mode,t.heroes,{seed:t.seed,ups:t.ups,net:1,me:this.gone?-1:this.me})}note(t,e="",i){let n=this.app.hud;n?n.banner(t,e,1):this.app.say?.(t+(e?". "+e:"")),this.app.snd("horn_s")}get(t){if(!t||t.f===this.id)return;let e=this.now();if(this.fid&&t.f!==this.fid)if(t.k==="hi"&&this.lead)if(this.gone&&this.stage==="battle")this.fid=t.f;else return this.tell({k:"full",to:t.f});else return;if(!(t.to&&t.to!==this.id))switch(t.e>this.epoch&&this.stage==="battle"&&this.yield_(t.e),this.seen=e,this.gone&&t.k!=="bye"&&this.stage==="battle"&&t.k!=="hi"&&this.back(),t.k){case"hi":if(!this.lead)return;if(t.v!==up)return this.tell({k:"old",to:t.f});if(this.fid=t.f,this.stage==="battle"&&this.args){this.tell({k:"go",a:this.args,you:1-this.me});return}this.tell({k:"room",map:this.map,mode:this.mode,ups:ot.ups}),this.stage==="lobby"?this.begin():this.picks?.[this.me]&&this.tell({k:"pick",h:this.picks[this.me]});break;case"room":clearInterval(this.jt),this.fid=t.f,this.ok?.(),this.ok=null,this.map=t.map,this.mode=t.mode,this.stage==="lobby"&&(this.tell({k:"ups",u:ot.ups}),this.begin());break;case"ups":this.fups=t.u;break;case"full":this.no?.("That room already has two players.");break;case"old":this.no?.("One of you has an older version. Refresh the page on both sides.");break;case"pick":if(!this.picks)return;if(this.lead&&this.picks[this.me]===t.h){this.tell({k:"taken",h:t.h});return}this.picks[1-this.me]=t.h,this.app.onPick?.(this.picks),this.start();break;case"taken":this.picks&&(delete this.picks[this.me],this.app.onPick?.(this.picks),this.note("Your friend already has "+qe[t.h].name,"Choose someone else."));break;case"go":if(this.lead||(clearInterval(this.jt),this.ok?.(),this.ok=null,this.fid=t.f,this.epoch=hd(this.epoch,t.e||0),this.me=t.you??1,this.stage==="battle"&&this.args?.seed===t.a.seed))return;this.args=t.a,this.launch();break;case"rdy":this.lead&&(this.fr=!0,this.cur>0&&this.replay(t.n||0));break;case"c":if(this.lead)for(let i of t.c)this.q.push([1-this.me,i]);break;case"t":if(this.lead)return;this.take(t.n,t.c),this.go=!0;break;case"r":if(this.lead)return;if(t.all&&this.differs(t)){this.hist=[],this.have=0,this.load(t),this.cur=0,this.go=!0,this.run();return}this.load(t),this.go=!0;break;case"need":this.lead&&this.replay(t.n,t.all);break;case"a":this.lead&&(this.fn=t.n,t.h!==void 0&&this.hs[t.n]!==void 0&&this.hs[t.n]!==t.h&&(this.fixes=(this.fixes||0)+1)<4&&(console.warn("out of step at",t.n),this.replay(0,2)));break;case"say":this.app.hud?.friendSays?.(t.i);break;case"bye":this.stage==="battle"?this.lost("Your friend left"):(this.note("Your friend left the room"),this.leave(!0),this.app.go("coop"));break}}take(t,e){if(!(t<this.have)){if(t>this.have){(this.early??={})[t]=e,this.now()-this.sent>.6&&(this.sent=this.now(),this.tell({k:"need",n:this.have}));return}for(this.hist[t]=e,this.have++;this.early?.[this.have];)this.hist[this.have]=this.early[this.have],delete this.early[this.have],this.have++}}replay(t,e=0){let i=[];for(let n=t;n<this.cur;n++)this.hist[n]?.length&&i.push([n,this.hist[n]]);this.tell({k:"r",n:t,to_:this.cur,l:i,all:e})}load(t){for(let e=this.have;e<t.to_;e++)this.hist[e]=[];for(let[e,i]of t.l)e>=this.have&&(this.hist[e]=i);for(this.have=hd(this.have,t.to_);this.early?.[this.have];)this.hist[this.have]=this.early[this.have],delete this.early[this.have],this.have++}differs(t){if(t.all>1||t.to_<this.cur)return!0;let e=Object.fromEntries(t.l);for(let i=0;i<this.cur;i++)if(JSON.stringify(this.hist[i]||[])!==JSON.stringify(e[i]||[]))return!0;return!1}lost(t){if(this.gone||this.app.sim?.over)return;this.gone=!0,this.lead||(this.lead=!0,this.epoch++,this.me=this.me??1,this.cur=fc(this.cur,this.have));let e=this.app.hud;e&&(e.me=-1),this.note(t,`Both heroes are yours. Room ${this.code} stays open.`),this.app.hud?.netUi?.(this)}back(){this.gone=!1,this.fr=!0;let t=this.app.hud;t&&(t.me=this.me),this.note("Your friend is back","One hero each again."),this.app.hud?.netUi?.(this)}yield_(t){if(this.epoch=t,!this.lead)return;this.lead=!1,this.gone=!1,this.q=[],this.hist.length=this.cur,this.have=this.cur,this.early=null;let e=this.app.hud;e&&(e.me=this.me),this.app.hud?.netUi?.(this),this.tell({k:"need",n:0,all:1})}send(t){return this.lead?this.q.push([this.me,t]):this.out.push(t),!0}say(t){this.tell({k:"say",i:t})}apply(t){let e=this.app.sim;for(let[i,n]of t)(n.c==="hero"||n.c==="cast")&&n.h!==i&&!n.x2||e.cmd(n)}pump(t){let e=this.app,i=e.sim,n=this.now();if(this.rdy||(this.rdy=!0,this.t0=n,this.last=0),this.lead||(this.out.length&&n-this.sent>.16&&(this.tell({k:"c",c:this.out}),this.out=[],this.sent=n),!this.go&&n-this.last>1.2&&(this.last=n,this.tell({k:"rdy",n:this.have}))),n-this.seen>Kx&&!this.gone&&(this.go||this.cur>0)&&this.lost("Your friend dropped out"),this.lead&&!this.go)if(this.fr||this.gone||n-this.t0>25)this.go=!0,e.hud?.netUi?.(this);else{e.hud?.wait_?.("Waiting for your friend"),e.acc=0;return}let r=this.have-this.cur,a=1;if(!this.lead){if(r>6){let l=performance.now()+24;for(;this.cur<this.have-1&&performance.now()<l&&!i.over;)this.turn(i,1);e.acc=0,e.hud?.wait_?.("Catching up");return}a=r>3?1.3:r>1?1.06:1}e.acc+=fc(t,.1)*a;let o=0;for(;e.acc>=Ri&&o++<9;){if(this.k===0&&!this.open(i)){e.acc=fc(e.acc,Ri),this.stall+=t,this.stall>.9&&e.hud?.wait_?.("Waiting for your friend");return}this.stall=0,i.step(),e.acc-=Ri,++this.k>=fp&&(this.k=0,this.cur++)}e.acc>Ri&&(e.acc=Ri),this.stall===0&&e.hud?.wait_?.("")}open(t){let e=this.cur;if(this.lead){let i=this.q.map(([n,r])=>[n,this.gone&&(r.c==="hero"||r.c==="cast")?{...r,x2:1}:r]);this.q=[],this.hist[e]=i,this.have=e+1,e%8===0&&(this.hs[e]=t.hash()),(!this.gone||e%16===0)&&this.tell({k:"t",n:e,c:i})}else{if(e>=this.have)return this.now()-this.sent>1.4&&(this.sent=this.now(),this.tell({k:"need",n:this.have})),!1;e%8===0&&this.tell({k:"a",n:e,h:t.hash()})}return this.apply(this.hist[e]),!0}turn(t,e){for(this.k===0&&this.apply(this.hist[this.cur]);this.k<fp;)t.step(),this.k++;this.k=0,this.cur++,e&&(t.ev=t.ev.filter(i=>Yx.has(i.ev)))}done(){this.stage="over",setTimeout(()=>this.shut(),4e3)}shut(){this.w?.close(),this.w=null,this.app.net===this&&(this.app.net=null)}leave(t){clearInterval(this.jt),this.stage!=="over"&&this.tell({k:"bye"});let e=this.w;this.w=null,setTimeout(()=>e?.close(),300),this.app.net===this&&(this.app.net=null),t||this.app.go("coop")}};Ur.Wire=dd;var ud=["Over here","Well done","Hold on","Save the gold"];var{min:Oa,max:tr,abs:fd,hypot:pc,round:Un,sin:pd,cos:Jx,PI:Zx,floor:j2,ceil:Na}=Math,xn=(s,t,e)=>tr(t,Oa(e,s)),$x={long:"b_bolt",rico:"b_arrow",net:"b_net",slide:"b_rock",btrap:"b_trapbo",bear:"i_bear",wall:"b_wall",spike:"b_spike",reel:"b_hook",flood:"*wave",vanish:"*eye",crows:"i_crow",dog:"i_greg",over:"b_cog",canopy:"b_parasol",parasol:"b_fan",smoke:"b_log",caltrop:"b_caltrop",tide:"*drop",slip:"b_ink",cataract:"*wave",decree:"*crown",men:"i_villager",rain:"*rain"},Qx={more:"b_rock",heavy:"b_stone",barb:"b_hold",wide:"b_net",old:"i_bear",far:"*boot",whip:"b_roots",wire:"b_line",bash:"*shield",lock:"i_shield",twin:"b_fan",petal:"*magic",third:"i_little",head:"*skull2",deep:"b_roots",thorn:"b_spike",over:"*magic",reach:"*skull2",pack:"i_dog",jaw:"b_traps",curse:"*drop",murder:"i_crow",blind:"*eye"},Ba=(s,t,e=$x)=>{let i=e[s]||"*star";return i[0]==="*"?oe(i.slice(1),t*.72):ki(i,t*.92)},Li=(s,t,e)=>R("span.st",oe(s,4.6),t,e!==void 0&&e!==t?R("span",{style:"color:#3f7a1e"},"\u203A "+e):null),mc=s=>s?`${Un(s[0])}-${Un(s[1])}`:"",gc=class{constructor(t,e,i,n){this.app=t,this.B=e,this.s=i,this.o=n,this.t=0,this.root=R("div.hud"),t.ui.append(this.root),this.sel=-1,this.hero=-1,this.aim=null,this.pops=[],this.seenNow=new Set,this.queue=[],this.build(),this.input(),this.fit(1),this.me=n.me??-1}netUi(t){if(t&&(this.hs.forEach((e,i)=>e.box.classList.toggle("theirs",!this.hx(i))),!this.sayB)){let e=R("div.says");this.sayB=wi(oe("two",6.4),()=>{if(e.childElementCount)return void _e(e);e.append(...ud.map((i,n)=>se(i,()=>{t.say(n),_e(e),this.app.snd("ui_pick")})))},{s:11.6,cls:".i",title:"Tell your friend"}),this.root.querySelector(".tr").prepend(this.sayB),this.root.append(e)}}friendSays(t){this.banner(ud[t]||"","Your friend",0),this.app.snd("horn_s")}wait_(t){this._w!==t&&(this._w=t,this.wE?.remove(),this.wE=null,t&&(this.wE=R("div.waitn",R("span",t)),this.root.append(this.wE)))}hx(t){return this.me<0||this.me===t}build(){let{s:t,app:e}=this,i=this.root;this.eL=R("span",oe("heart",5.4),R("b.num","")),this.eG=R("span",oe("coin",5.4),R("b.num","")),this.eW=R("span",oe("strong",5.4),R("b.num","")),this.hurtE=R("div.hurt"),i.append(this.hurtE,R("div.top",R("div.card.stat",this.eL,this.eG,this.eW))),this.bSpeed=wi(oe("play",6.4),()=>e.speed(),{s:11.6,cls:".i",title:"Speed (F)"}),i.append(R("div.tr",!this.o.net&&this.bSpeed,wi(oe("pause",6.4),()=>e.pause(),{s:11.6,cls:".i",title:"Pause (Esc)"}))),this.hs=t.H.map((r,a)=>{let o=qe[r.k],l=R("span.lvl","1"),c=R("i"),h=R("span.cool",R("i")),d=wi([ki("h_"+r.k,16),h,l,R("span.hp",c),R("span.key",a+1)],()=>this.pickHero(a),{title:o.name}),u=[o.s1,o.s2].map((p,b)=>{let m=R("span.cool",R("i"));return{b:wi([Ba(p.id,11),m,R("span.key","QWER"[a*2+b])],()=>this.cast(a,b),{cls:".i.sk",title:p.name+": "+p.text}),c:m,q:p}}),f=R("div.hero",d,u.map(p=>p.b));return this.hx(a)||(f.style.opacity=.7),{box:f,face:d,lv:l,hp:c,cd:h,sk:u,last:""}}),i.append(R("div.bl",this.hs.map(r=>r.box)));let n=(r,a)=>{let o=R("span.cool",R("i"));return{b:wi([Ba(r,14),o,R("span.key",a)],()=>this.setAim(this.aim?.k===r?null:{k:r}),{s:15.6,title:ns[r].name+": "+ns[r].text}),c:o,k:r}};this.calls=[n("men","A"),n("rain","S")],i.append(R("div.br",this.calls.map(r=>r.b))),this.note=R("div.note"),i.append(this.note),this.horns=R("div"),i.append(this.horns),this.menuE=null,this.infoE=R("div.info"),i.append(this.infoE),this.ban=R("div.call"),i.append(this.ban),this.bossE=null,this.waveUi()}fit(t){let e=this.B.cam,i=this.B.G.w/this.B.G.h,n=this.B.W.h.bounds;this.dMax=xn((n[1]-n[0]-1)/(.536*i),22,35),this.dMin=11,t?(e.td=e.d=this.dMax,e.tx=e.x=0,e.tz=e.z=.6):e.td=Oa(e.td,this.dMax)}input(){let t=this.app.canvas,e=new Map,i=this.B,n=0,r=0,a=0,o=(h,d,u)=>{t.addEventListener(h,d,u),(this.offs??=[]).push(()=>t.removeEventListener(h,d,u))};o("pointerdown",h=>{if(e.set(h.pointerId,[h.clientX,h.clientY]),e.size===1)n=0,a=performance.now();else{n=99;let[d,u]=[...e.values()];r=pc(d[0]-u[0],d[1]-u[1])}document.body.classList.toggle("touch",h.pointerType!=="mouse"),this.mouse=h.pointerType==="mouse";try{t.setPointerCapture(h.pointerId)}catch{}}),o("pointermove",h=>{this.mx=h.clientX,this.my=h.clientY;let d=e.get(h.pointerId);if(!d){h.pointerType==="mouse"&&this.hover(h.clientX,h.clientY);return}let u=h.clientX-d[0],f=h.clientY-d[1];if(e.size===1&&(n+=fd(u)+fd(f),n>9)){let p=this.wpp();i.cam.tx-=u*p,i.cam.tz-=f*p/pd(i.cam.p),i.cam.x=i.cam.x*.3+i.cam.tx*.7,i.cam.z=i.cam.z*.3+i.cam.tz*.7,this.menuE&&this.close()}if(d[0]=h.clientX,d[1]=h.clientY,e.size===2){let[p,b]=[...e.values()],m=pc(p[0]-b[0],p[1]-b[1]);r>0&&this.zoom(r/tr(20,m),(p[0]+b[0])/2,(p[1]+b[1])/2),r=m;let g=this.wpp()*.5;i.cam.tx-=u*g,i.cam.tz-=f*g}});let l=h=>{e.delete(h.pointerId)&&e.size===0&&n<=9&&h.type==="pointerup"&&performance.now()-a<900&&this.tap(h.clientX,h.clientY)};o("pointerup",l),o("pointercancel",l),o("wheel",h=>{h.preventDefault(),this.zoom(Math.exp(xn(h.deltaY,-120,120)*.0016),h.clientX,h.clientY)},{passive:!1});let c=h=>{if(h.target.tagName==="INPUT"||this.app.screen!=="battle")return;let d=h.key.toLowerCase();if(d==="escape")this.aim||this.menuE||this.hero>=0?(this.close(),this.setAim(null),this.pickHero(-1)):this.app.pause();else if(d===" ")h.preventDefault(),this.next();else if(d==="f")this.app.speed();else if(d==="1"||d==="2")this.pickHero(+d-1);else if("qwer".includes(d)&&d.length===1){let u="qwer".indexOf(d);this.cast(u>>1,u&1)}else d==="a"?this.setAim({k:"men"}):d==="s"?this.setAim({k:"rain"}):d==="arrowleft"?i.cam.tx-=3:d==="arrowright"?i.cam.tx+=3:d==="arrowup"?i.cam.tz-=2.4:d==="arrowdown"&&(i.cam.tz+=2.4)};addEventListener("keydown",c),this.offs.push(()=>removeEventListener("keydown",c))}wpp(){return .536*this.B.cam.d/this.B.G.h}zoom(t,e,i){let n=this.B.cam,r=xn(n.td*t,this.dMin,this.dMax),a=this.B.ground(e,i),o=1-r/n.td;a&&(n.tx+=(a[0]-n.tx)*o,n.tz+=(a[1]-n.tz)*o),n.td=r,this.menuE&&this.close()}hover(t,e){let i=this.at(t,e);this.app.canvas.style.cursor=this.aim?"crosshair":i?"pointer":"",this.hot=i?.t==="spot"||i?.t==="tower"?i.i:-1}at(t,e){let i=this.s,n=this.B,r=null,a=1,o=(c,h,d,u,f)=>{let p=n.proj(h,d,u);if(!p)return;let b=pc(p[0]-t,p[1]-e)/tr(f,26);b<a&&(a=b,r=c)},l=1/this.wpp();for(let c of i.towers)o({t:c.k?"tower":"spot",i:c.i},c.x,c.y+(c.k?.8:.1),c.z,l*(c.k?1.15:.95));if(i.M.tap&&i.o.world.tap){let c=i.o.world.tap;o({t:"tap"},c.x,n.y(c.x,c.z)+(c.h??1.6),c.z,l*(c.r??1.3))}i.H.forEach((c,h)=>{!(c.dead>0)&&this.hx(h)&&o({t:"hero",i:h},c.x,n.y(c.x,c.z)+.6,c.z,l*.7)});for(let c of i.E){let h=n.fig.get(c.id);h&&!c.under&&o({t:"foe",e:c},h.x,h.y+.6,h.z,l*(Nt[c.k].boss?1.3:.55))}return r}tap(t,e){let i=this.s,n=this.B,r=this.aim,a=this.at(t,e),o=n.ground(t,e);if(this.tapN=(this.tapN||0)+1,r){o&&(r.k==="rally"?this.app.cmd({c:"rally",i:r.i,x:o[0],z:o[1]}):r.k==="cast"?this.app.cmd({c:"cast",h:r.h,s:r.s,x:o[0],z:o[1]}):this.app.cmd({c:r.k,x:o[0],z:o[1]})),this.setAim(null);return}if(this.menuE){let l=this.sel;if(this.close(),!a||a.i===l&&a.t!=="hero")return}if(a?.t==="spot")return this.buildMenu(a.i);if(a?.t==="tower"){let l=i.towers[a.i];if(l.out>0)return this.app.cmd({c:"fix",i:a.i});if(l.dark>0){this.app.cmd({c:"relight",i:a.i});return}return this.towerMenu(a.i)}if(a?.t==="hero")return this.pickHero(a.i);if(a?.t==="tap")return this.app.cmd({c:"tap"});if(this.hero>=0&&o){this.app.cmd({c:"hero",h:this.hero,x:o[0],z:o[1]}),this.mouse||this.pickHero(-1);return}if(a?.t==="foe")return this.foeInfo(a.e);this.close()}pickHero(t){if(!(t>=0&&(!this.hx(t)||this.s.H[t].dead>0))&&(this.close(),this.setAim(null),this.hero=t===this.hero?-1:t,this.B.selHero=this.hero,this.hs.forEach((e,i)=>e.box.classList.toggle("sel",i===this.hero)),this.hero>=0)){let e=qe[this.s.H[this.hero].k],i=this.s.H[this.hero];this.app.snd("ui_pick"),this.info(e.name,e.title,[Li("sword",mc(i.dmg)),Li("heart",Un(i.max)),Li("clock",e.cd+" s"),i.arm>0&&Li("shield",Un(i.arm*100)+"%")],"Tap the ground and "+e.name+" goes there.")}}setAim(t){this.close(),t?.k==="men"&&this.s.menCd>0&&(t=null),t?.k==="rain"&&this.s.rainCd>0&&(t=null),t&&(this.hero=-1,this.B.selHero=-1,this.hs.forEach(e=>e.box.classList.remove("sel")),this.app.snd("ui_pick")),this.aim=t,this.calls.forEach(e=>e.b.classList.toggle("armed",t?.k===e.k)),this.aimE?.remove(),this.aimE=null,t?(this.aimE=R("div.aim.card.fade",{style:"padding:0 1em"},t.k==="rally"?"Tap the road where they should stand":t.k==="men"?"Tap where they should stand":t.k==="rain"?"Tap where the arrows should fall":"Tap where to land"),this.root.append(this.aimE)):this.app.canvas.style.cursor=""}cast(t,e){if(!this.hx(t))return;let i=this.s.H[t],n=e?qe[i.k].s2:qe[i.k].s1;if(i.dead>0||i.cs[e]>0)return this.app.snd("ui_no");if(n.aim)return this.setAim(this.aim?.k==="cast"&&this.aim.h===t?null:{k:"cast",h:t,s:e});this.app.cmd({c:"cast",h:t,s:e})}next(){this.app.cmd({c:"next"})!==!1&&(this.pvE?.remove(),this.pvE=null)}close(){this.root.classList.remove("menu"),this.menuE?.remove(),this.menuE=null,this.sel=-1,this.B.W.ring(0,0,0,1,0),this.B.W.ring(1,0,0,1,0),_e(this.infoE),this.infoE.className="info"}info(t,e,i,n){_e(this.infoE),this.infoE.className="info paper fade",this.infoE.append(R("div.row.sp",R("h3",t),R("span.sm.dim",e)),R("div.row",{style:"flex-wrap:wrap;margin:.25em 0"},i),n&&R("div.sm",n))}ringAt(t,e,i=0,n){let r=this.s.towers[t];this.B.W.ring(i,r.x,r.z,e,i?.55:1,n)}menu(t,e){this.close(),this.sel=t,this.pickHeroOff();let i=this.menuE=R("div.ringm",R("div.rope"));i._i=t;let n=parseFloat(getComputedStyle(this.root).getPropertyValue("--u"))||0;for(let r of e){if(!r)continue;let a=wi([r.icon,r.lk],()=>{if(r.off){r.show?.(),this.app.snd("ui_no");return}if(r.show&&!this.mouse&&this.armed!==a){i.querySelectorAll(".armed").forEach(c=>c.classList.remove("armed")),a.classList.add("armed"),this.armed=a,r.show(),this.app.snd("ui_pick");return}this.armed=null,r.go()},{tag:r.tag,title:r.title,cls:(r.sml?".sml.i":"")+(r.no?".no":"")});a.addEventListener("pointerdown",c=>{this.mouse=c.pointerType==="mouse"}),a.addEventListener("pointerenter",c=>{c.pointerType==="mouse"&&r.show?.()});let o=r.a*Zx/180,l=r.r??18.6;a.style.left=`calc(var(--u) * ${(Jx(o)*l).toFixed(2)})`,a.style.top=`calc(var(--u) * ${(pd(o)*l).toFixed(2)})`,r.cost&&(a._cost=r.cost),i.append(a)}this.armed=null,this.root.append(i),this.root.classList.add("menu"),this.place(1),this.app.snd("ui_open")}pickHeroOff(){this.hero=-1,this.B.selHero=-1,this.hs.forEach(t=>t.box.classList.remove("sel"))}place(t){let e=this.menuE;if(!e)return;let i=this.s.towers[e._i],n=this.B.proj(i.x,i.y+(i.k?.9:.1),i.z);if(!n)return this.close();let r=this.B.G,a=this.app.u,o=xn(n[0],a*29,r.w-a*29),l=xn(n[1],a*27,tr(a*27.1,r.h-a*54));if(t&&pc(o-n[0],l-n[1])>a*3){let c=this.B.cam,h=this.wpp();c.tx-=(o-n[0])*h,c.tz-=(l-n[1])*h/pd(c.p)}e.style.transform=`translate(${o}px, ${l}px)`;for(let c of e.children)c._cost&&c.classList.toggle("no",this.s.gold<c._cost)}stats(t,e,i){let n=e,r=[],a=i||{};return n.hp&&r.push(Li("heart",n.hp,a.hp)),n.dmg&&r.push(Li("sword",mc(n.dmg),i&&mc(a.dmg))),n.cd&&r.push(Li("clock",n.cd+" s",i&&a.cd+" s")),n.r&&r.push(Li("bow",n.r.toFixed(1),i&&a.r?.toFixed(1))),n.arm&&r.push(Li("shield",Un(n.arm*100)+"%",i&&Un(a.arm*100)+"%")),r}buildMenu(t){let e=this.s,i=e.M.towers||Ia,n=e.towers[t];this.menu(t,Ia.map((r,a)=>{let o=gn[r],l=e.price(r,0),c=i.includes(r)&&(!this.only||this.only===r);return{a:-90+a*60,icon:c?ki("t_"+r+"0",13.4):oe("lock",7),tag:c?l:void 0,cost:c?l:0,title:o.name,off:!c,show:()=>{if(!c)return this.info(o.name,"Not yet",[],this.only?"Follow the ring first.":"You will learn this one on the road ahead.");this.info(o.name,o.role,this.stats(r,o.lv[0]),(o.air?"Reaches flyers. ":"Ground only. ")+"By "+o.who+"."),this.ringAt(t,o.lv[0].r)},go:()=>{this.app.cmd({c:"build",i:t,k:r}),(e.gold>=l||this.o.net)&&this.close()}}})),this.B.W.ring(0,n.x,n.z,1.1,1)}towerMenu(t){let e=this.s,i=e.towers[t],n=gn[i.k],r=e.st(i),a=[],o=(h,d)=>{let u=e.nextUp(i,h);u&&a.push({a:d,icon:ki("t_"+i.k+(h||i.lv+1),13.4),tag:u.cost,cost:u.cost,title:u.name||n.name,lk:R("span",{style:"position:absolute;right:-6%;top:-6%;z-index:3"},oe("up",5)),show:()=>{this.info(u.name||`${n.name} ${i.lv+2}`,u.role||n.role,this.stats(i.k,r,u),u.sk?u.sk.map(f=>f.name).join(", ")+" to learn later.":""),this.ringAt(t,u.r,1,[.6,1,.5])},go:()=>{this.app.cmd({c:"up",i:t,b:h}),(e.gold>=u.cost||this.o.net)&&this.close()}})};i.lv<2?o(void 0,-90):i.f?r.sk.forEach((h,d)=>{let u=i.sk[h.id]||0,f=u>=h.max,p=h.cost[u];a.push({a:d?-52:-128,icon:Ba(h.id,13,Qx),tag:f?R("span",oe("check",3.6)):p,cost:f?0:p,off:f,title:h.name,show:()=>this.info(h.name,f?"Learned":h.max>1?`Step ${u+1} of ${h.max}`:"One step",[],h.text+"."),go:()=>{this.app.cmd({c:"skill",i:t,k:h.id}),e.gold>=p&&this.towerMenu(t)}})}):(o("a",-128),o("b",-52));let l=e.refund(i);a.push({a:90,sml:1,icon:oe("sell",7),tag:"+"+l,title:"Sell",show:()=>this.info("Sell",n.name,[],`Take it down and get ${l} gold back.`),go:()=>{this.app.cmd({c:"sell",i:t}),this.close()}});let c=i.k==="cog"&&i.f==="b";if((i.k==="bar"||c)&&a.push({a:28,sml:1,icon:oe("flag",7),title:"Where they stand",show:()=>this.info("Rally",n.name,[],"Choose where on the road they stand."),go:()=>{this.setAim({k:"rally",i:t}),this.ringAt(t,r.r)}}),["net","ink","cog","moss"].includes(i.k)){let h=["first","strong","fly"].filter(u=>u!=="fly"||n.air),d={first:"Who is furthest",strong:"Who is strongest",fly:"Flyers first"};a.push({a:152,sml:1,icon:oe(i.aim||"first",7),title:"Aim",show:()=>this.info("Aim: "+d[i.aim||"first"].toLowerCase(),n.name,[],"Tap again to change who it goes for."),go:()=>{this.app.cmd({c:"aim",i:t,m:h[(h.indexOf(i.aim||"first")+1)%h.length]}),this.towerMenu(t),this.info("Aim: "+d[i.aim].toLowerCase(),n.name,[],"Tap again to change who it goes for.")}})}this.menu(t,a),this.info(r.name||`${n.name} ${i.lv+1}`,r.role||n.role,this.stats(i.k,r)),this.ringAt(t,r.r)}foeInfo(t){let e=Nt[t.k];this.info(e.name,e.boss?e.title:e.fly?"Flies":"",[Li("heart",`${Na(t.hp)}`),e.dmg[1]>0&&Li("sword",mc(e.dmg)),e.arm>0&&Li("shield",Un(t.arm*100)+"%"),e.mr>0&&Li("magic",Un(t.mr*100)+"%"),Li("boot",e.sp<.8?"slow":e.sp<1.4?"steady":"fast")],e.text),this.foe=t.id}roads(){let t=this.s.waves[this.s.wn+1];return t?[...new Set(t.map(e=>e[3]||"a"))]:[]}waveUi(){_e(this.horns),this.hn=[];let t=this.s;if(!(t.q.length||t.wn>=t.waves.length-1||t.over))for(let e of this.roads()){let i=t.routes[e],n=i.at(Oa(2.6,i.L)),a=wi([oe(this.bossNext()?"strong":"horn",7.6),R("span",{html:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" stroke-dasharray="289" stroke-dashoffset="0"/></svg>',style:"position:absolute;inset:0"})],()=>{this.mouse||this.pvR===e?this.next():this.preview(e)},{cls:".wv.pop",title:"Next wave (Space)"});a.addEventListener("pointerdown",o=>{this.mouse=o.pointerType==="mouse"}),a.addEventListener("pointerenter",o=>{o.pointerType==="mouse"&&this.preview(e)}),a.addEventListener("pointerleave",o=>{o.pointerType==="mouse"&&(this.pvE?.remove(),this.pvE=null,this.pvR=null)}),a.style.position="absolute",this.horns.append(a),this.hn.push({el:a,p:n,c:a.querySelector("circle")})}}bossNext(){return this.s.waves[this.s.wn+1]?.some(t=>Nt[t[0]].boss)}preview(t){this.pvE?.remove();let e=this.s.waves[this.s.wn+1];if(!e)return;this.pvR=t;let i={};for(let r of e)(r[3]||"a")===t&&(i[r[0]]=(i[r[0]]||0)+r[1]);let n=this.hn.find(r=>r.el);this.pvE=R("div.pv.paper.pop",R("div.row",Object.entries(i).map(([r,a])=>R("span.row",{style:"gap:.1em"},ki("e_"+r,10),R("b.num",a)))),R("div.sm.dim",{style:"text-align:center"},this.s.wait>0?`Tap again to call now for ${Un(this.s.wait)} gold`:"Tap again to start")),this.pvE.style.pointerEvents="none",this.root.append(this.pvE),this.pvN=this.hn[this.roads().indexOf(t)]}say(t){let e=this.s,i=this.app;switch(t.ev){case"poor":this.eG.classList.remove("bad"),this.eG.offsetWidth,this.eG.classList.add("bad"),i.snd("ui_no");break;case"kill":if(t.g){let n=this.B.proj(t.x,this.B.y(t.x,t.z)+1.1,t.z);n&&this.pop(n[0],n[1],"+"+t.g)}ot.kills++,this.foe===t.id&&this.close();break;case"leak":this.hurtE.classList.remove("go"),this.hurtE.offsetWidth,this.hurtE.classList.add("go"),this.eL.classList.remove("bump"),this.eL.offsetWidth,this.eL.classList.add("bump");break;case"steal":this.toast("e_monkey","Your gold!","Catch the monkey before it gets home.");break;case"robbed":this.toast("e_monkey","Gone","The monkey got away with it.");break;case"wave":{this.pvE?.remove(),this.pvE=null,this.pvR=null,this.waveUi();let n=e.waves[t.n].some(r=>Nt[r[0]].boss);n||this.banner(`Wave ${t.n+1}`,t.n===e.waves.length-1&&e.mode!=="endless"?"The last one":"",1);for(let r of e.waves[t.n])this.meet(r[0]);i.music?.(t.n/tr(1,e.waves.length-1),n);break}case"early":t.g&&this.pop(i.canvas.clientWidth/2,i.canvas.clientHeight*.3,"+"+t.g);break;case"soon":this.waveUi();break;case"boss":{let n=Nt[t.k];this.banner(n.name,n.title,2),this.bossId=t.id,this.bossUi(t),this.B.focus?.(t.id,2.6),i.snd("boss_in"),i.music?.(1,!0),this.meet(t.k);break}case"rage":case"shell":case"overheat":{let n={rage:["Now he is angry",""],shell:["Into the shell","Nothing gets through. Wait for the neck."],overheat:["Overheating","Plates open. Hit it now!"]}[t.ev];this.banner(...n,0);break}case"turn":{let n=ni[e.o.map].turn;n&&this.banner(n[0],n[1],1);break}case"level":{let n=e.H.findIndex(r=>r.id===t.id);n>=0&&this.hs[n].face.animate([{transform:"scale(1.25)"},{transform:"none"}],{duration:400});break}case"fall":break;case"towerout":ot.seen.out||(ot.seen.out=1,this.toast("b_keg","A tower is down","Tap it again and again to get it working."));break;case"dark":ot.seen.dark||(ot.seen.dark=1,this.toast("t_ink0","The light is out","A dark tower sees half as far. Tap it to light the lamp."));break;case"bwarn":break;case"tap":break;case"won":case"lost":this.close(),this.setAim(null),setTimeout(()=>i.finish(t.ev==="won",e),t.ev==="won"?2600:1500);break}}bossUi(t){this.bossE?.remove();let e=R("i");this.bossE=R("div.boss.fade",R("div.ti.gold",Nt[t.k].name),R("div.bb",e)),this.bossE._i=e,this.root.append(this.bossE)}banner(t,e,i){_e(this.ban).append(R("h2.gold",t),R("p",e||"")),i!==void 0&&clearTimeout(this.bt),this.bt=setTimeout(()=>_e(this.ban),2700)}meet(t){if(this.seenNow.has(t)||(this.seenNow.add(t),ot.seen[t]||this.o.lesson))return;ot.seen[t]=1,hi();let e=Nt[t];e.boss||this.toast("e_"+t,e.name,e.text)}toast(t,e,i){if(this.note.childElementCount>(this.B.G.h<this.app.u*125?0:1)){this.queue.push([t,e,i]);return}let n=R("button.new.paper",{tap:()=>r()},ki(t,13),R("span",R("b",e),R("br"),R("span.sm",i))),r=()=>{n._x||(n._x=1,n.classList.add("bye"),setTimeout(()=>{n.remove(),this.queue.length&&this.toast(...this.queue.shift())},420))};this.note.append(n),this.app.snd("ui_paper"),setTimeout(r,6500)}pop(t,e,i){if(this.pops.length>14)return;let n=R("div.pf",i);this.root.append(n),this.pops.push({e:n,x:t,y:e,t:0})}pins(){let t=this.s,e=this.B,i=t.o.world.tap,n=(r,a,o,l)=>{let c=e.proj(a,o,l);if(!c){r.style.opacity=0;return}r.style.opacity="";let h=this.app.u;c[1]>e.G.h-h*27&&(c[0]<h*112||c[0]>e.G.w-h*52)&&(c[1]=e.G.h-h*31),r.style.transform=`translate(${c[0].toFixed(1)}px, ${c[1].toFixed(1)}px)`};if(i&&t.M.tap&&!this.o.lesson){if(!this.tapE){let r=t.M.tap;this.tapC=R("div.cool",R("i")),this.tapE=R("div.pinw",wi([oe({bell:"bell",dam:"wave",cart:"cart",rocket:"rocket",rod:"bolt"}[r]||"star",6.2),this.tapC],()=>this.app.cmd({c:"tap"}),{s:11,title:{bell:"Ring the bell",dam:"Open the dam",cart:"Send the cart",rocket:"Light the rockets",rod:"Call the lightning"}[r]})),this.root.append(this.tapE)}n(this.tapE,i.x,e.W.y(i.x,i.z)+(i.h??2.6)+.5,i.z),this.cool(this.tapC,t.tapCd/(t.tapMax||1),Na(t.tapCd)),this.tapE.classList.toggle("ready",!(t.tapCd>0)&&t.wn>=0)}this.fixE??={};for(let r of t.towers){let a=r.k&&r.out>0?"hammer":r.k&&r.dark>0?"lantern":"",o=this.fixE[r.i];o&&o._k!==a&&(o.remove(),o=this.fixE[r.i]=null),a&&(o||(o=this.fixE[r.i]=R("div.pinw.fix.ready",wi(oe(a,5.2),()=>this.app.cmd({c:a==="hammer"?"fix":"relight",i:r.i}),{s:9.4,title:a==="hammer"?"Tap to mend":"Tap to light"})),o._k=a,this.root.append(o)),n(o,r.x,r.y+2.3,r.z))}}update(t){let e=this.s,i=this.B;this.t+=t;let n=(o,l)=>{let c=o.lastChild;c.textContent!==l&&(c.textContent=l)};n(this.eL,String(tr(0,e.lives)));let r=this.gs===void 0?e.gold:this.gs+(e.gold-this.gs)*Oa(1,t*12);this.gs=fd(r-e.gold)<1?e.gold:r,n(this.eG,String(Un(this.gs))),n(this.eW,e.mode==="endless"?String(e.wn+1):`${tr(0,e.wn+1)}/${e.waves.length}`),e.H.forEach((o,l)=>{let c=this.hs[l],h=o.dead>0?0:xn(o.hp/o.max,0,1);c.hp.style.transform=`scaleX(${h.toFixed(3)})`,c.lv.textContent!==String(o.lv)&&(c.lv.textContent=o.lv);let d=o.dead>0,u=d?o.dead/(o.deadMax||qe[o.k].back):0;this.cool(c.cd,u,d?Na(o.dead):0),c.sk.forEach((f,p)=>{let b=f.q.cd,m=o.cs[p];this.cool(f.c,d?1:xn(m/b,0,1),d?0:Na(m)),f.b.classList.toggle("ready",!d&&m<=0)})});let a=[e.menCd/(e.menMax||ns.men.cd),e.rainCd/(e.rainMax||ns.rain.cd)];this.calls.forEach((o,l)=>{this.cool(o.c,a[l],Na(l?e.rainCd:e.menCd)),o.b.classList.toggle("ready",a[l]<=0&&this.aim?.k!==o.k)});for(let o of this.hn){let l=i.proj(o.p.x,i.y(o.p.x,o.p.z)+.6,o.p.z),c=this.app.u,h=xn(l?.[0]??0,c*11,i.G.w-c*11),d=xn(l?.[1]??0,c*22,i.G.h-c*28);o.el.style.left=h+"px",o.el.style.top=d+"px",o.c.style.strokeDashoffset=e.wait>0?289*(1-e.wait/e.waitMax):0,o.x=h,o.y=d,o.c.style.opacity=e.wait>0?1:0}if(this.pvE&&this.pvN){let o=this.pvE.offsetWidth,l=this.app.u;this.pvE.style.left=xn(this.pvN.x-o/2,6,i.G.w-o-6)+"px",this.pvE.style.top=this.pvN.y+(this.pvN.y>i.G.h*.5?-l*9-this.pvE.offsetHeight:l*9)+"px"}if(this.pins(),this.menuE&&this.place(),this.bossE){let o=e.E.find(l=>l.id===this.bossId);this.bossE._i.style.transform=`scaleX(${o?xn(o.hp/o.max,0,1):0})`,!o&&!this.bossE._x&&(this.bossE._x=1,setTimeout(()=>{this.bossE?.remove(),this.bossE=null},1500))}if(this.pops=this.pops.filter(o=>(o.t+=t,o.t>.9?(o.e.remove(),!1):(o.e.style.transform=`translate(${o.x-10}px, ${o.y-o.t*34}px)`,o.e.style.opacity=Oa(1,(.9-o.t)*3),!0))),this.aim&&this.mx!==void 0&&this.mouse){let o=i.ground(this.mx,this.my);o&&i.W.ring(2,o[0],o[1],this.aim.k==="rain"?ns.rain.r:.8,1)}else i.W.ring(2,0,0,1,0);if(this.o.lesson?.update?.(this,t),this.hot>=0&&!this.menuE&&this.mouse){let o=e.towers[this.hot];i.W.ring(0,o.x,o.z,o.k?e.st(o).r:1.1,.7),this.hotOn=1}else this.hotOn&&!this.menuE&&(this.hotOn=0,i.W.ring(0,0,0,1,0))}cool(t,e,i){let n=e>0?(e*100).toFixed(1)+"%":"0%";t._v!==n&&(t._v=n,t.style.setProperty("--a",n));let r=i>0?String(i):"";t.firstChild.textContent!==r&&(t.firstChild.textContent=r)}free(){this.offs?.forEach(t=>t()),this.root.remove()}};var{round:Ts,min:tv,max:ev}=Math,bc=s=>`${Ts(s[0])}-${Ts(s[1])}`,di=(s,t)=>R("span.row",{style:"gap:.25em;font-weight:700"},oe(s,5),t),iv=(s,t,e)=>R("div.row.sp",{style:"width:100%"},R("div.row",t&&se("",t,{sq:1,sign:"back",title:"Back"}),R("h2.gold",{style:"font-size:calc(var(--u)*9)"},s)),R("div.row",e)),gp=()=>R("span.card.row",{style:"padding:0 .5em;gap:.3em;font-weight:700"},oe("star",5.4),`${uc()-cd()}`),xc={home(s){let t=$e.find(i=>!(ot.maps[i]?.normal>0))||"larchfall",e=R("div.full",R("div.vig",{style:"position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,6,4,.74),rgba(8,6,4,.12) 52%,transparent)"}),R("div.col.rise",{style:"position:absolute;left:calc(var(--u)*9 + var(--sl));top:50%;translate:0 -50%;gap:calc(var(--u)*3.4)"},R("div",R("h1.logo.gold","Parcastle"),R("p.dim",{style:"margin-top:.3em;color:#d8c9a4;text-shadow:0 1px 4px #000"},"Eleven heroes. One road. Hold the gate.")),R("div.row",{style:"margin-top:calc(var(--u)*2)"},se(ot.lesson?"Play":"Start",()=>ot.lesson?s.go("map"):s.lesson(),{g:1,big:1,sign:"play"}),se("Two players",()=>s.go("coop"),{big:1,sign:"two"})),R("div.row",se("Upgrades",()=>s.go("ups"),{sign:"hammer"}),se("The book",()=>s.go("book"),{sign:"book"}),se("",()=>s.go("set","home"),{sq:1,sign:"gear",title:"Settings"}))),R("div.sm.dim",{style:"position:absolute;right:calc(var(--u)*5 + var(--sr));bottom:calc(var(--u)*4 + var(--sb));text-align:right"},R("span.row",Vl(1,1,5),`${uc()} of ${$e.length*5}`)));return s.view("home"),e},map(s,t){let e=t||ot.last||$e.filter(Dr).pop(),i=R("div.full.shade.fade.sea",{style:"padding:0"}),n=R("div.realm");i.append(n);let r=R("div"),a=$e.map(c=>{let h=ni[c],d=h&&Dr(c);return R("button.pin"+(d?"":".off"),{tap:()=>d?o(c):null,css:{left:md[c][0]+"%",top:md[c][1]+"%"},"aria-label":h?.name||c},R("span.pinr",R("i.pimg",{style:`background-image:url(assets/place_${c}.webp)`})),d?Vl(ot.maps[c]?.normal||0,3,4.6):oe("lock",6),R("span.pinn",h?.name||""))});n.append(...a);let o=c=>{ot.last=c,a.forEach((h,d)=>h.classList.toggle("sel",$e[d]===c)),_e(r).append(nv(s,c)),l()},l=()=>{let c=s.u,h=innerWidth,d=innerHeight,u=Math.max(h+34*c,d*16/9+4*c),f=u*9/16,[p,b]=md[ot.last],m=(g,v,_)=>ev(v,tv(_,g));n.style.width=u+"px",n.style.height=f+"px",n.style.transform=`translate(${Ts(m(h*.33-u*p/100,h*.82-u,0))}px, ${Ts(m(d*.5-f*b/100,d-f,0))}px)`};return i._size=l,i.append(R("div",{style:"position:absolute;left:calc(var(--u)*4 + var(--sl));top:calc(var(--u)*3 + var(--st))"},R("div.row",se("",()=>s.go("home"),{sq:1,sign:"back",title:"Back"}),R("h2.gold",{style:"font-size:calc(var(--u)*9);margin-right:.2em"},"The road"),gp(),se("Upgrades",()=>s.go("ups"),{sign:"hammer"}))),r),o(Dr(e)?e:"larchfall"),s.view("home"),i},heroes(s,t){let e=(ot.heroes||[]).filter(Qs).slice(0,t.net?1:2);t.net&&(e=[Qs(ot.heroes[0])?ot.heroes[0]:"sniper"]),e.length||(e=["sniper"]);let i=e[e.length-1],n=t.net?1:2,r=R("div"),a=R("div.scroll",{style:"display:flex;gap:calc(var(--u)*4.4);overflow-x:auto;overflow-y:hidden;touch-action:pan-x;padding:calc(var(--u)*6) calc(var(--u)*5) calc(var(--u)*3)"}),o=se(t.net?"Ready":"To the road",()=>{ot.heroes=t.net?[e[0],...ot.heroes.filter(d=>d!==e[0])].slice(0,2):e,hi(),t.net?s.net.pick(e[0]):s.battle(t.map,t.mode,e)},{g:1,big:1,sign:"flag"}),l=R("p.row",{style:"color:var(--gold);justify-content:flex-end;margin-bottom:.5em;min-height:1.4em"});t.net&&(s.onPick=d=>{let u=s.net;if(!u)return;let f=d[1-u.me],p=d[u.me];_e(l).append(...f?[ki("h_"+f,9),R("span",`Your friend takes ${qe[f].name}`)]:[R("span",p?"Waiting for your friend to choose":"Your friend is choosing")]),o.lastChild.textContent=p?"Ready!":"Ready"},s.onPick(s.net.picks||{}));let c=()=>{let d=qe[i],u=Qs(i);_e(r).append(R("h2.gold",{style:"font-size:calc(var(--u)*11)"},d.name),R("p.dim",{style:"color:#d8c9a4;margin:.2em 0 .6em"},d.title+". "+d.look+"."),R("div.row",{style:"flex-wrap:wrap;margin-bottom:.7em"},di("heart",d.hp),di("sword",bc(d.dmg)),di("clock",d.cd+" s"),di("bow",d.r>2?d.r.toFixed(1):"close")),[d.s1,d.s2].map((p,b)=>R("div.row",{style:"margin:.35em 0;align-items:flex-start"},wi(Ba(p.id,10),null,{s:11,cls:".i"}),R("span",{style:"max-width:calc(var(--u)*62)"},R("b",p.name),R("span.dim.sm","  "+p.cd+" s"),R("br"),R("span.sm",p.text)))),!u&&R("p.row",{style:"color:var(--gold);margin-top:.5em"},oe("lock",5),Js[i]===5?"Joins when all five places are held":`Joins after ${ni[$e[Js[i]-1]]?.name||"the road"}`)),o.disabled=e.length<n,s.stage(i,"h_"+i),_e(a).append(...lc.map(p=>{let b=wi(ki("h_"+p,15),()=>{i=p,Qs(p)&&(e.includes(p)?e.length>1&&i===p&&c._l===p&&(e=e.filter(m=>m!==p)):(e.length>=n&&e.shift(),e.push(p))),c._l=p,s.snd("hello_"+p),c()},{s:16,cls:(Qs(p)?"":".off")+".pick"+(i===p?".armed":""),title:qe[p].name});return e.includes(p)&&b.append(R("span.in",oe("check",6.4))),Qs(p)||b.append(R("span.in",oe("lock",5.6))),b}));let f=a.querySelector(".armed");f&&setTimeout(()=>f.scrollIntoView({inline:"nearest",block:"nearest"}),0)};c();let h=ni[t.map];return R("div.full.fade",R("div.vig",{style:"position:absolute;inset:0;background:linear-gradient(90deg,rgba(8,6,4,.8),rgba(8,6,4,.1) 55%,transparent),linear-gradient(0deg,rgba(8,6,4,.8),transparent 34%)"}),R("div",{style:"position:absolute;left:calc(var(--u)*5 + var(--sl));top:calc(var(--u)*4 + var(--st))"},R("div.row",se("",()=>t.net?s.net.leave():s.go("map",t.map),{sq:1,sign:"back",title:"Back"}),R("span.dim",t.net?"Choose your hero":"Choose two heroes"),h&&R("b",{style:"color:var(--gold)"},h.name+(t.mode==="hard"?", hard":t.mode==="endless"?", endless":""))),R("div",{style:"margin-top:calc(var(--u)*3)"},r)),R("div",{style:"position:absolute;left:calc(var(--u)*2 + var(--sl));right:calc(var(--u)*60 + var(--sr));bottom:calc(var(--u)*1.5 + var(--sb))"},a),R("div",{style:"position:absolute;right:calc(var(--u)*5 + var(--sr));bottom:calc(var(--u)*5 + var(--sb));display:flex;flex-direction:column;align-items:flex-end"},t.net&&l,o))},ups(s){let t=R("div.grid",{style:"grid-template-columns:repeat(8,1fr);gap:calc(var(--u)*1.4);flex:1"}),e=R("div.paper",{style:"width:calc(var(--u)*56);align-self:center;padding:calc(var(--u)*6) calc(var(--u)*5)"}),i=R("div.full.shade.fade.col",{style:"background:rgba(8,6,4,.78)"}),n={net:"t_net2",trap:"t_trap2",bar:"t_bar2",moss:"t_moss2",cog:"t_cog2",ink:"t_ink2",call:"i_villager",hero:"h_henry"},r=null,a=R("span"),o=R("span"),l=()=>{_e(a).append(gp()),_e(t).append(...Object.entries(za).map(([h,d])=>R("div.col.ctr",{style:"align-items:center;gap:calc(var(--u)*2.7)"},d.it.map((u,f)=>3-f).map(u=>{let f=ot.ups[h]||0,p=u<f,b=u===f;return wi(oe(d.it[u][2],7.4),()=>{r=[h,u],s.snd("ui_pick"),l()},{s:12.6,cls:(p?"":".i")+(r?.[0]===h&&r[1]===u?".armed":"")+(p||b?"":".pick.off"),title:d.it[u][0],tag:p?void 0:zr[u]},p&&R("span.in",oe("check",6)))}),ki(n[h],13),R("b.sm",{style:"margin-top:calc(var(--u)*-2.4);text-shadow:0 1px 3px #000"},d.name))));let c=uc()-cd();if(_e(e),_e(o),r){let[h,d]=r,u=za[h],f=ot.ups[h]||0;e.append(R("div.col",{style:"gap:calc(var(--u)*3)"},R("div",R("h3",{style:"font-size:calc(var(--u)*5.6)"},u.it[d][0]),R("p",u.it[d][1]+".")),d<f?R("b","Learned"):d>f?R("span.dim","Learn the one below first"):se(`Learn for ${zr[d]}`,()=>{ot.ups[h]=f+1,hi(),s.snd("ui_buy"),l()},{g:1,sign:"star",off:c<zr[d]})))}else e.append(R("p",c>0?"Tap one to see what it does. You can take everything back at any time.":"Stars come from the road: three for a clean win, one for the hard challenge, one for twenty endless waves."))};return l(),i.append(iv("Upgrades",()=>s.go(s.prev==="home"?"home":"map"),[a,se("Take back",()=>{ot.ups={},hi(),r=null,s.snd("ui_paper"),l()},{sign:"retry"})]),R("div.row",{style:"flex:1;gap:calc(var(--u)*4);align-items:center"},t,e)),i},book(s,t="towers"){let e=null,i=["towers","enemies","heroes","medals"],n=f=>ot.seen[f],r={towers:Ia.flatMap(f=>["0","1","2","a","b"].map(p=>[f+p,"t_"+f+p,"t_"+f])),enemies:Object.keys(Nt).filter(f=>f!=="blotlet").map(f=>[f,"e_"+f,"f_"+f]),heroes:lc.map(f=>[f,"h_"+f,"h_"+f])},a=R("div.scroll.grid",{style:"grid-template-columns:repeat(5,1fr);gap:calc(var(--u)*4.2) calc(var(--u)*3.4);padding:calc(var(--u)*4);margin:0 calc(var(--u)*-1);align-content:start;height:100%"}),o=R("div.paper",{style:"position:absolute;right:calc(var(--u)*4 + var(--sr));bottom:calc(var(--u)*4 + var(--sb));width:min(calc(var(--u)*104),46vw)"}),l=R("div.tabs"),c=f=>{if(t==="towers"){let b=f.slice(0,-1),m=f.slice(-1),g=gn[b],v=m<"3"?g.lv[+m]:g[m];return[v.name||`${g.name} ${+m+1}`,v.role||g.role,[v.hp&&di("heart",v.hp),v.dmg&&di("sword",bc(v.dmg)),v.cd&&di("clock",v.cd+" s"),di("bow",v.r.toFixed(1)),di("coin",v.cost)],(g.dmgType==="magic"?"Ink is magic, and armour cannot stop it. ":"")+(v.sk?v.sk.map(_=>`${_.name}: ${_.text}.`).join(" "):`Kept by ${g.who}. ${g.air?"Reaches flyers.":"Ground only."}`)]}if(t==="heroes"){let b=qe[f];return[b.name,b.title,[di("heart",b.hp),di("sword",bc(b.dmg)),di("clock",b.cd+" s"),b.arm>0&&di("shield",Ts(b.arm*100)+"%")],`${b.s1.name}: ${b.s1.text} ${b.s2.name}: ${b.s2.text}`]}let p=Nt[f];return n(f)?[p.name,p.boss?p.title:p.fly?"Flies":"",[di("heart",p.hp),p.dmg[1]>0&&di("sword",bc(p.dmg)),p.arm>0&&di("shield",Ts(p.arm*100)+"%"),p.mr>0&&di("magic",Ts(p.mr*100)+"%"),di("coin",p.gold)],p.text]:["Not met yet","",[],"Walk further down the road."]},h=f=>{e=f[0];let[p,b,m,g]=c(f[0]);_e(o).append(R("div.row.sp",R("h3",{style:"font-size:calc(var(--u)*6.4)"},p),R("span.dim.sm",b)),R("div.row",{style:"flex-wrap:wrap;margin:.35em 0;gap:calc(var(--u)*3)"},m),R("div.sm",g)),t!=="enemies"||n(f[0])?s.stage(f[0],f[2],t):s.stage(null)},d=()=>{if(_e(l).append(...i.map(f=>se(f[0].toUpperCase()+f.slice(1),()=>{t=f,e=null,d()},{g:f===t}))),o.style.display=t==="medals"?"none":"",u.style.background=t==="medals"?"rgba(8,6,4,.84)":"linear-gradient(90deg,rgba(8,6,4,.86) 40%,rgba(8,6,4,.1) 62%)",a.classList.toggle("mgrid",t==="medals"),t==="medals"){s.stage(null),_e(a).append(...Object.keys(Ss).map(f=>{let p=Ss[f],b=ot.medals[f];return R("div.mcard"+(b?".y":""),R("span.medal",oe(p[0],6.4)),R("span",R("b",p[1]),R("br"),R("span.sm.dim",p[2])))}));return}_e(a).append(...r[t].map(f=>{let p=t!=="enemies"||n(f[0]),b=wi(p?ki(f[1],13.6):oe("lock",6),()=>{a.querySelectorAll(".armed").forEach(m=>m.classList.remove("armed")),b.classList.add("armed"),h(f)},{s:15,cls:(p?"":".pick.off")+(e===f[0]?".armed":""),title:p?void 0:"Not met yet"});return b})),e||(a.firstChild.classList.add("armed"),h(r[t][0]))},u=R("div.vig",{style:"position:absolute;inset:0"});return d(),R("div.full.fade",u,R("div.col",{style:"position:absolute;left:calc(var(--u)*5 + var(--sl));top:calc(var(--u)*3 + var(--st));bottom:calc(var(--u)*2 + var(--sb));width:46vw"},R("div.row",se("",()=>s.go("home"),{sq:1,sign:"back",title:"Back"}),R("h2.gold",{style:"font-size:calc(var(--u)*9)"},"The book"),l),R("div",{style:"flex:1;min-height:0"},a)),o)},set(s,t){let e=h=>{let d=R("button.sw"+(ot.set[h]?".y":""),{role:"switch","aria-label":h,tap:()=>{ot.set[h]=!ot.set[h],d.classList.toggle("y",ot.set[h]),hi(),s.applySet()}});return d},i=h=>{let d=R("input",{type:"range",min:0,max:100,value:Ts(ot.set[h]*100),"aria-label":h,css:{"--v":ot.set[h]*100+"%"}});return d.addEventListener("input",()=>{ot.set[h]=d.value/100,d.style.setProperty("--v",d.value+"%"),s.applySet()}),d.addEventListener("change",()=>{hi(),h==="sfx"&&s.snd("ui_buy")}),d},n=(h,d,u)=>R("div.row.sp",{style:"min-height:calc(var(--u)*12)"},R("span.row",oe(h,6),d),u),r=R("div.tabs"),a=[["auto","Auto"],[0,"Low"],[1,"Medium"],[2,"High"]],o=()=>_e(r).append(...a.map(([h,d])=>se(d,()=>{ot.set.q=h,hi(),s.applySet(!0),o()},{g:ot.set.q===h})));o();let l=0,c=se("Erase my progress",()=>{if(!l){l=1,c.lastChild.textContent="Tap again to erase everything",setTimeout(()=>{l=0,c.lastChild.textContent="Erase my progress"},3e3);return}dp(),s.go("home")},{});return R("div.full.shade.fade",{style:"display:grid;place-items:center"},R("div.panel.rise",{style:"width:min(calc(var(--u)*130),92vw)"},R("div.row.sp",R("h2.gold",{style:"font-size:calc(var(--u)*8)"},"Settings"),se("",()=>t==="battle"?s.pause():s.go(t||"home"),{sq:1,sign:"close",title:"Close"})),n("music","Music",i("music")),n("sound","Sounds",i("sfx")),n("quality","Picture",r),n("shake","Screen shake",e("shake")),t!=="battle"&&R("div.row.sp",{style:"margin-top:.5em"},c,se("Play the lesson again",()=>s.lesson(),{sign:"info"}))))},pause(s){return R("div.full.shade.fade",{style:"display:grid;place-items:center"},R("div.panel.rise.col.ctr",{style:"min-width:calc(var(--u)*78)"},R("h2.gold",{style:"font-size:calc(var(--u)*9)"},"Paused"),se("Go on",()=>s.resume(),{g:1,big:1,sign:"play"}),!s.net&&se("Start again",()=>s.again(),{sign:"retry"}),se("Settings",()=>s.overlay("set","battle"),{sign:"gear"}),se("Leave the battle",()=>s.leave(),{sign:"home"})))},result(s,t){let e=ni[t.map],i=(a,o,l)=>R("span.rstat",R("span.row",{style:"gap:.35em"},oe(a,6),R("b.num",String(l))),R("span.sm.dim",o)),n=R("div.row.ctr",{style:"gap:calc(var(--u)*2);height:calc(var(--u)*21)"});if(t.won&&t.mode!=="endless")for(let a=0;a<3;a++){let o=oe("star",a===1?22:18);a>=t.stars?o.style.filter="grayscale(1) brightness(.3)":(o.style.animation=`pop .5s ${.5+a*.35}s cubic-bezier(.2,.9,.3,1.5) both`,setTimeout(()=>s.snd("star"),550+a*350)),n.append(o)}let r=$e[$e.indexOf(t.map)+1];return R("div.full.shade.fade",{style:"display:grid;place-items:center"},R("div.col.rise",{style:"align-items:center"},R("div.rib",R("h2.gold",t.won?"The gate holds":t.mode==="endless"?`Wave ${t.wave}`:"They got through")),R("div.panel.col",{style:"align-items:center;margin-top:calc(var(--u)*-4);padding-top:calc(var(--u)*3)"},t.won&&t.mode!=="endless"?n:R("p",{style:"padding:.4em 0"},t.mode==="endless"?t.best?"Your best on this road.":`Your best is ${t.top}.`:t.tip),R("div.row.ctr",{style:"gap:calc(var(--u)*9)"},i("heart","Lives left",t.lives),i("strong","Beaten",t.kills),i("coin","Gold earned",t.gold)),t.news?.length>0&&R("div.rnews",t.news.map(a=>R("span.row",{style:"gap:.5em"},ki(a[0],10),a[1]))),t.medals?.length>0&&R("div.row.ctr.medalr",t.medals.slice(0,4).map(a=>R("span.medal",oe(Ss[a][0],5.4))),R("span",t.medals.length===1?`Medal: ${Ss[t.medals[0]][1]}`:`${t.medals.length} new medals`)),R("div.row.ctr",{style:"margin-top:.4em"},!s.net&&se("Again",()=>s.again(),{sign:"retry",g:!t.won}),se("The road",()=>s.go("map",t.won&&r&&Dr(r)&&t.first?r:t.map),{g:t.won,sign:"map"}),!t.won&&se("Upgrades",()=>s.go("ups"),{sign:"hammer"})))))},room(s,t){let e=R("div.code",...t.code.split("").map(l=>R("span",l))),i=$e.filter(l=>ni[l]&&Dr(l));i.includes(t.map)||(t.map=i[0]);let n=R("div.row.ctr",{style:"gap:calc(var(--u)*3)"}),r=R("div.tabs"),a=()=>{_e(n).append(...i.map(c=>R("button.mpick"+(t.map===c?".on":""),{tap:()=>{t.set(c,t.mode),a()},"aria-label":ni[c].name},R("i.pimg",{style:`background-image:url(assets/place_${c}.webp)`}),R("span",ni[c].name))));let l=ld(t.map)>0;l||(t.mode="normal"),_e(r).append(...[["normal","Normal"],["hard","Hard"],["endless","Endless"]].map(([c,h])=>{let d=se(h,()=>{t.set(t.map,c),a()},{g:t.mode===c});return d.disabled=c!=="normal"&&!l,d}))};a();let o=se("Copy",()=>{navigator.clipboard?.writeText(t.code).then(()=>o.lastChild.textContent="Copied").catch(()=>{})},{sign:"copy"});return R("div.full.shade.fade",{style:"display:grid;place-items:center"},R("div.panel.rise.col",{style:"width:min(calc(var(--u)*134),94vw);align-items:center"},R("div.row.sp",{style:"width:100%"},R("h2.gold",{style:"font-size:calc(var(--u)*7)"},"Your room"),se("",()=>t.leave(),{sq:1,sign:"close",title:"Close the room"})),R("div.row.ctr",e,o),R("p.dim","Give your friend these four letters. The battle starts when they arrive."),n,r,R("p.wt","Waiting for your friend")))},coop(s){let t=R("input.inp",{maxlength:4,placeholder:"CODE",autocomplete:"off",autocapitalize:"characters",spellcheck:"false","aria-label":"Room code"}),e=R("p.sm",{style:"min-height:1.4em;color:var(--gold)"}),i=()=>{let n=t.value.trim().toUpperCase();if(n.length<4){e.textContent="The code has four letters.";return}e.textContent="Looking for the room...",s.net_join(n).catch(r=>e.textContent=r.message)};return t.addEventListener("keydown",n=>{n.key==="Enter"&&i()}),R("div.full.shade.fade",{style:"display:grid;place-items:center"},R("div.panel.rise.col",{style:"width:min(calc(var(--u)*134),94vw)"},R("div.row.sp",R("h2.gold",{style:"font-size:calc(var(--u)*8)"},"Two players"),se("",()=>s.go("home"),{sq:1,sign:"close",title:"Close"})),R("p","One hero each, one purse between you. If one of you drops out, the other fights on with both."),R("div.row.sp",{style:"align-items:stretch"},R("div.col.ctr",{style:"flex:1;align-items:center"},R("b","Open a room"),se("New room",()=>{e.textContent="Opening a room...",s.net_host().catch(n=>e.textContent=n.message)},{g:1,big:1,sign:"two"})),R("div.col.ctr",{style:"flex:1;align-items:center"},R("b","Join a friend"),R("div.row",t,se("Join",i,{sign:"next"})))),e))}},md={larchfall:[14,46],rootwater:[33,67],mine:[41,51],row:[51,73],keep:[73,46]};function nv(s,t){let e=ni[t],i=ot.maps[t]||{},n="normal",r=R("div"),a=R("div.tabs",{style:"margin:.5em 0"}),o={normal:["The road",`Hold for ${e.waves.length} waves.`,"Lose no more than two lives for three stars."],hard:["Hard","10 harder waves, five lives.","Worth one more star."],endless:["Endless","They keep coming.","Twenty waves are worth one more star."]},l=()=>{_e(a).append(...Object.keys(o).map(c=>se(o[c][0],()=>{if(c!=="normal"&&!(i.normal>0))return s.snd("ui_no");n=c,l()},{g:c===n,sign:c!=="normal"&&!(i.normal>0)?"lock":void 0,ss:4.4}))),_e(r).append(R("p",o[n][1]),R("p.sm.dim",n==="endless"&&i.endless?`Your best: ${i.endless} waves.`:n==="hard"&&i.hard?"Done.":(!(i.normal>0)&&n==="normal",o[n][2])))};return l(),R("div.panel.rise",{style:"position:absolute;right:calc(var(--u)*4 + var(--sr));top:50%;translate:0 -50%;width:calc(var(--u)*82)"},R("div.row.sp",R("h2.gold",{style:"font-size:calc(var(--u)*7.6);white-space:nowrap"},e.name),Vl(i.normal||0,3,4.4)),R("p",{style:"margin:.5em 0"},e.line),R("div.row",{style:"gap:calc(var(--u)*1)"},[...new Set(e.waves.flat().map(c=>c[0]))].filter(c=>!Nt[c].boss).slice(0,6).map(c=>{let h=ki("e_"+c,8.4);return ot.seen[c]||(h.style.filter="brightness(0) opacity(.6)"),h}),R("span",{style:"margin-left:auto"},(()=>{let c=ki("e_"+e.boss,13);return ot.seen[e.boss]||(c.style.filter="brightness(.12) sepia(1)"),c})())),a,r,R("div",{style:"margin-top:.6em;text-align:right"},se("Choose heroes",()=>s.go("heroes",{map:t,mode:n}),{g:1,big:1,sign:"next"})))}var bp={shot_sniper:[[.1,.26],[.43,.26],[.7599,.26]],shot_ken:[[1.0899,.236],[1.3956,.236]],shot_harry:[[1.7012,.31],[2.0811,.31]],shot_william:[[2.4611,.415],[2.9458,.394]],shot_calli:[[3.4099,.27],[3.7498,.27]],throw:[[4.0897,.253],[4.4127,.251],[4.7335,.26]],lob:[[5.0635,.462],[5.5953,.459]],cog:[[6.1245,.4],[6.5945,.4],[7.0645,.4]],inkshot:[[7.5345,.31],[7.9141,.31],[8.294,.31]],boil:[[8.674,.583]],hit_bolt:[[9.3269,.209],[9.6062,.208],[9.8844,.208]],ping:[[10.1621,.7],[10.9321,.7],[11.7021,.7]],inkhit:[[12.4721,.276],[12.8178,.273],[13.1611,.274]],boom:[[13.5047,1.404],[14.9791,1.418],[16.4673,1.358]],cut:[[17.8957,.169],[18.1348,.165],[18.3693,.167]],bite:[[18.6066,.21],[18.8868,.212],[19.1687,.212]],chop:[[19.4505,.286],[19.8069,.298],[20.1752,.308]],thump:[[20.5534,.5],[21.1234,.5],[21.6934,.5]],clash:[[22.2634,.48],[22.813,.488],[23.3708,.483],[23.9234,.483]],clang:[[24.476,.548],[25.0942,.558],[25.7226,.594]],fan:[[26.3867,.336],[26.7922,.334]],hurt:[[27.1966,.26],[27.5266,.26],[27.8565,.26]],poof:[[28.1865,.778],[29.0348,.773]],warn:[[29.8781,1.516]],roar_juno:[[31.4641,2.004]],roar_snapper:[[33.538,2.838]],roar_otto:[[36.4464,2]],roar_vesper:[[38.5164,2.715]],roar_boiler:[[41.3009,2.3]],steam:[[43.6709,2.069]],shell:[[45.8102,1.65]],flutter:[[47.5304,.766],[48.3667,.767]],flap:[[49.2035,.356],[49.6296,.357]],gulp:[[50.0562,.53]],ram:[[50.656,.66],[51.386,.659]],monkey:[[52.1152,.4],[52.5851,.4]],dig:[[53.0549,.759],[53.8837,.752]],whistle:[[54.7054,.497]],crow:[[55.2729,.27],[55.6129,.27],[55.9528,.27]],bear:[[56.2928,2.143],[58.5053,2.118]],maul:[[60.6934,.7],[61.4634,.7]],little:[[62.2334,.46],[62.7634,.46]],die_man:[[63.2933,.339],[63.7019,.353],[64.1249,.336],[64.5306,.342],[64.9426,.329]],die_big:[[65.3416,1],[66.4116,1]],die_beast:[[67.4816,.299],[67.8509,.299],[68.2204,.298],[68.5884,.296]],thud:[[68.9543,.4],[69.4243,.4],[69.8943,.4]],fall:[[70.3643,.668],[71.1027,.67]],herofall:[[71.8427,2.466]],bossdie:[[74.3785,3.63]],coins:[[78.0788,.545],[78.6937,.62]],leak:[[79.3835,1.757]],net:[[81.2107,.29],[81.5707,.289],[81.9297,.289]],roots:[[82.2887,.632],[82.9904,.666]],crash:[[83.7264,.706],[84.5026,.71],[85.2825,.699],[86.051,.707]],cogh:[[86.8279,.314],[87.2123,.318],[87.6,.319],[87.9886,.313]],zap:[[88.3717,.41],[88.8517,.41],[89.3317,.409]],thunder:[[89.8106,3.46],[93.3406,3.458]],set:[[96.869,.375],[97.3142,.385]],snap:[[97.7692,.461],[98.3002,.456],[98.8263,.424]],rope:[[99.3208,.399]],twang:[[99.7902,.51],[100.3702,.51]],gate:[[100.9501,.941]],roll:[[101.9612,1.81],[103.8412,1.81]],bonk:[[105.7212,.258],[106.0491,.26],[106.379,.255]],splash:[[106.7037,.712],[107.4852,.683],[108.2383,.68]],rise:[[108.9884,.71],[109.7682,.709]],level:[[110.5467,1.704]],heroback:[[112.3212,1.4]],go:[[113.7912,.184],[114.0452,.184]],heal:[[114.2996,1.808],[116.1778,1.634]],star:[[117.882,2.042]],build:[[119.9942,.513],[120.5775,.519]],hammer:[[121.1662,.181],[121.4174,.188],[121.6753,.184],[121.929,.184]],built:[[122.1831,1.17]],skill:[[123.4229,1.596]],sell:[[125.0886,.83]],towerout:[[125.9885,1.378]],fixed:[[127.4364,1.292]],blow:[[128.7989,.377]],relight:[[129.2461,1]],horn_s:[[130.3161,1.716]],horn:[[132.1018,2.692]],boss_in:[[134.8633,4.835]],bows:[[139.7681,.481]],arrows:[[140.3193,.405],[140.7947,.431],[141.2959,.42]],longshot:[[141.7861,1.236]],reel:[[143.0924,1.195]],strike:[[144.3578,1.209]],land:[[145.6372,.608]],wall:[[146.3148,1.601]],throwbig:[[147.9859,1]],chomp:[[149.0559,.503]],slam:[[149.6292,1.733],[151.4326,1.553]],bell:[[153.0558,5.766]],firework:[[158.8918,2.251],[161.2129,2.303],[163.5863,2.357]],dam:[[166.0131,3.622]],cart:[[169.7051,2.855]],rocket:[[172.6302,1.093]],cast_long:[[173.7935,.456]],cast_rico:[[174.3193,.619]],cast_net:[[175.0083,.9]],cast_slide:[[175.9783,1.065]],cast_btrap:[[177.113,.7]],cast_bear:[[177.883,1.989]],cast_wall:[[179.9416,.8]],cast_spike:[[180.8116,.63]],cast_reel:[[181.5115,.505]],cast_flood:[[182.0864,1.493]],cast_vanish:[[183.6496,.41]],cast_crows:[[184.13,1.159]],cast_dog:[[185.3595,.375]],cast_over:[[185.8044,1.1]],cast_canopy:[[186.9744,.76]],cast_parasol:[[187.8039,.713]],cast_smoke:[[188.5868,.685]],cast_caltrop:[[189.3415,.56]],cast_tide:[[189.9715,1.593]],cast_slip:[[191.6344,.38]],cast_cataract:[[192.0843,2.084]],cast_decree:[[194.2383,2.275]],hello_sniper:[[196.583,.321]],hello_ken:[[196.9737,.357]],hello_emman:[[197.4007,.436]],hello_bourbon:[[197.9066,.582]],hello_harry:[[198.559,.401]],hello_shade:[[199.0304,.402]],hello_william:[[199.5019,.363]],hello_mae:[[199.9346,.341]],hello_kalpe:[[200.346,.242]],hello_calli:[[200.6585,.419]],hello_henry:[[201.1475,.555]],ui_tap:[[201.773,.109],[201.9524,.11]],ui_no:[[202.1324,.277]],ui_pick:[[202.4792,.223],[202.7723,.21]],ui_open:[[203.0528,.176],[203.2988,.168]],ui_paper:[[203.5368,.36],[203.9668,.36]],ui_buy:[[204.3967,.874]],win:[[205.3405,5.154]],lose:[[210.5644,5.444]]};var{min:vc,max:gd,random:bd}=Math,xp={home:[80,1],larchfall:[68.5714,4],rootwater:[70.4348,4],mine:[61.5385,4],row:[64.6154,4],keep:[65.4545,4]},sv={hit_bolt:3,clash:4,clang:3,thud:3,die_man:4,inkhit:3,cogh:3,crash:3,net:3,hammer:2,ui_tap:2,fall:2,hurt:2,bite:3,cut:3},yc=class{constructor(t){this.v={...t},this.live={},this.n=0,this.last={},this.tr=null,this.lv=0,this.boss=0,this.buf={},this.t=0}wake(){if(this.c){this.c.state!=="running"&&!this.asleep&&this.c.resume().catch(()=>{});return}let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return;try{this.c=new t({sampleRate:32e3,latencyHint:"interactive"})}catch{this.c=new t}let e=this.c;this.out=e.createDynamicsCompressor(),Object.assign(this.out.threshold,{value:-15}),this.out.ratio.value=5,this.out.attack.value=.004,this.out.release.value=.18,this.out.connect(e.destination),this.sg=e.createGain(),this.mg=e.createGain(),this.mf=e.createBiquadFilter(),this.mf.type="lowpass",this.mf.frequency.value=15e3,this.sg.connect(this.out),this.mg.connect(this.mf),this.mf.connect(this.out),this.set(this.v),e.resume?.().catch(()=>{}),this.get("sfx.mp3").then(i=>this.sheet=i).catch(()=>{}),this.want&&this.music(this.want,this.lv)}async get(t){return this.buf[t]??=Me.bytes(t).then(e=>new Promise((i,n)=>this.c.decodeAudioData(e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength),i,n)))}set(t){if(this.v={...t},!this.c)return;let e=this.c.currentTime;this.sg.gain.setTargetAtTime(t.sfx*t.sfx*1.1,e,.05),this.mg.gain.setTargetAtTime(t.music*t.music*(this.dk?.4:.85),e,.1)}play(t,e=1,i=1,n=0){let r=bp[t];if(!r||!this.sheet||this.c.state!=="running"||this.v.sfx<=0||e<.02)return;let a=this.c.currentTime,o=this.live[t]??=[];for(;o.length&&o[0]<a;)o.shift();let l=sv[t]??4;if(o.length>=l||(this.last[t]||0)>a-.035||this.n>30&&e<.5)return;this.last[t]=a;let c=bd()*r.length|0;r.length>1&&c===o._i&&(c=(c+1)%r.length),o._i=c;let[h,d]=r[c],u=i*(.95+bd()*.1),f=this.c.createBufferSource(),p=this.c.createGain();if(f.buffer=this.sheet,f.playbackRate.value=u,p.gain.value=vc(1.2,e)*(.88+bd()*.2)*(1/(1+o.length*.35)),f.connect(p),n&&this.c.createStereoPanner){let b=this.c.createStereoPanner();b.pan.value=gd(-1,vc(1,n)),p.connect(b),b.connect(this.sg)}else p.connect(this.sg);f.start(a,h+(this.lead||0),d+.05),o.push(a+d/u),this.n++,f.onended=()=>{this.n--,p.disconnect()}}async music(t,e=0){if(this.want=t,this.lv=e,this.boss=0,!this.c||!xp[t])return;if(this.tr?.name===t){this.mix(1.5);return}let[i,n]=xp[t],r=this.tr,a=this.tr={name:t,g:[],s:[]},o=this.c;r&&this.end(r,1.8);try{let l=await this.get(`m_${t}_0.mp3`);if(this.tr!==a)return;let c=o.currentTime+.08;a.t0=c,a.len=i;let h=(d,u,f)=>{let p=o.createBufferSource(),b=o.createGain();p.buffer=d,p.loop=!0,p.loopStart=.25,p.loopEnd=.25+i,b.gain.value=0,p.connect(b),b.connect(this.mg),p.start(f.t,.25+f.o),a.g[u]=b,a.s[u]=p};h(l,0,{t:c,o:0}),this.mix(1.2);for(let d=1;d<n;d++){let u=await this.get(`m_${t}_${d}.mp3`);if(this.tr!==a)return;let f=o.currentTime+.1;h(u,d,{t:f,o:(f-c)%i}),this.mix(1.5)}for(let d of Object.keys(this.buf))d.startsWith("m_")&&!d.startsWith("m_"+t)&&!d.startsWith("m_home")&&delete this.buf[d]}catch{}}end(t,e){let i=this.c.currentTime;t.g.forEach(n=>{n.gain.cancelScheduledValues(i),n.gain.setTargetAtTime(0,i,e/3)}),setTimeout(()=>t.s.forEach(n=>{try{n.stop()}catch{}}),e*1500)}level(t,e){this.lv=t,this.boss=e?1:0,this.mix(e?.8:3)}mix(t){let e=this.tr;if(!e||!this.c)return;let i=this.c.currentTime,n=this.lv,r=this.boss&&e.g[3],a=[r?.15:1,r?0:e.name==="home"?1:vc(1,gd(0,n-.02)*5),r?0:vc(1,gd(0,n-.42)*3),r?1:0];e.g.forEach((o,l)=>{o.gain.cancelScheduledValues(i),o.gain.setTargetAtTime(a[l],i,t/2)})}sting(t){this.play(t,1),this.tr&&(this.lv=0,this.boss=0,this.tr.g.forEach((i,n)=>i.gain.setTargetAtTime(n?0:.35,this.c.currentTime,.5)))}duck(t){this.dk=t,this.set(this.v),this.c&&this.mf.frequency.setTargetAtTime(t?700:15e3,this.c.currentTime,.12)}sleep(t){this.asleep=t,this.c&&(t?this.c.suspend().catch(()=>{}):this.c.resume().catch(()=>{}))}tick(){}async need(){}};var vp=[{at:s=>s.spot(5),text:"This ring of stones is an empty plot. Tap it.",ok:s=>s.hud.menuE&&s.hud.sel===5},{only:"bar",at:s=>s.item("Barracks"),text:"Choose the Barracks. Three soldiers will hold the road.",ok:s=>s.s.towers[5].k,back:s=>!s.hud.menuE},{only:"net",at:s=>s.hud.menuE&&s.hud.sel===3?s.item("Net Post"):s.spot(3),text:"Now a Net Post up here. Nets slow a whole group.",ok:s=>s.s.towers[3].k},{at:s=>s.horn(),text:"Ready? Sound the horn and the first ones come.",ok:s=>s.s.wn>=0},{at:s=>s.hero(0),text:"This is the Sniper. Tap him, then tap the road near your soldiers.",ok:s=>s.s.H[0].ord},{at:s=>s.skill(0),text:"When a skill glows it is ready. Long Shot goes through everyone on the road.",ok:s=>s.cast,wait:s=>s.s.E.length>1},{at:s=>s.call(0),text:"Two villagers will help whenever you ask. Tap this, then the road.",ok:s=>s.men},{at:s=>s.hud.menuE?s.item("up"):s.spot(3),text:"Gold comes from everyone you beat. Tap your Net Post and make it stronger.",ok:s=>s.s.towers[3].lv>0,wait:s=>s.s.gold>=100},{text:"That is all there is to know. Beat the last wave and the road is yours.",ok:()=>!1}],_c=class{constructor(t,e,i){this.app=t,this.hud=e,this.s=i,this.i=-1,this.box=R("div.tut.paper.rise",{style:"left:50%;translate:-50% 0;top:calc(var(--u)*3 + var(--st))"}),this.sp=R("div.spot"),e.root.append(this.sp,this.box),this.next();let n=t.cmd.bind(t);t.cmd=a=>{let o=n(a);return o!==!1&&(a.c==="cast"&&(this.cast=1),a.c==="men"&&(this.men=1)),o},this.undo=()=>t.cmd=r.bind(t);let r=Object.getPrototypeOf(t).cmd}next(){this.i++;let t=vp[this.i];_e(this.box).append(R("div.row.sp",R("span",t.text),se("Skip",()=>this.end(),{title:"Skip the lesson"}))),this.hud.only=t.only,this.box.classList.remove("rise"),this.box.offsetWidth,this.box.classList.add("rise")}spot(t){let e=this.s.towers[t];return this.hud.B.proj(e.x,e.y+.3,e.z)}mid(t){if(!t)return null;let e=t.getBoundingClientRect();return[e.left+e.width/2,e.top+e.height/2]}item(t){let e=this.hud.menuE;return e?this.mid(t==="up"?e.querySelector("button"):e.querySelector(`[title="${t}"]`)):null}horn(){return this.mid(this.hud.hn[0]?.el)}hero(t){return this.mid(this.hud.hs[t].face)}skill(t){return this.mid(this.hud.hs[t].sk[0].b)}call(t){return this.mid(this.hud.calls[t].b)}update(){let t=vp[this.i];if(!t||this.done)return;if(t.back?.(this)&&this.i>0&&!t.ok(this)){this.i-=2,this.next();return}let e=t.wait&&!t.wait(this);this.box.style.opacity=e?0:1;let i=!e&&t.at?.(this);this.sp.style.display=i?"":"none",i&&(this.sp.style.left=i[0]+"px",this.sp.style.top=i[1]+"px"),!e&&t.ok(this)&&(this.app.snd("ui_buy"),this.next())}end(){this.done||(this.done=1,ot.lesson=1,hi(),this.undo(),this.app.go("map","larchfall"))}};var Fr=s=>document.querySelector(s),{min:As,max:ss,round:TS,sin:xd,cos:AS}=Math,Ga={},yp={},Nr=s=>Ga[s]??=Sa(s+".pc").catch(t=>{throw delete Ga[s],t}),_p=()=>["f_crew","f_villager","f_crow","bits","h_"+ot.heroes[0],"h_"+ot.heroes[1],...Ep],rv=s=>Me.detail?Nr(s):yp[s]??=Sa(s+".pc",!0).then(t=>(Ga[s]=Promise.resolve(t),t)).catch(t=>{throw delete yp[s],t}),Ep=["net","trap","bar","moss","cog","ink"].map(s=>"t_"+s),wp=["f_crew","f_villager","f_soldier","f_shieldman","f_fangirl","f_crow","f_little","f_bear","f_towerdog","bits"],wc=class{constructor(){this.canvas=Fr("#c"),this.ui=Fr("#ui"),this.screen="",this.sp=1,this.snds=new yc(ot.set),R.click=t=>this.snd(t||"ui_tap"),this.u=4,this.err=0}snd(t,e=1){this.snds.play(t,e)}async boot(){let t=matchMedia("(pointer: coarse)").matches,e=navigator.deviceMemory||8;this.mobile=t;let i=ot.set.q==="auto"?ot.autoQ??(t?e<=3?0:1:2):ot.set.q;this.q=i;let n=Fr(".lb i"),r=b=>n.style.transform=`scaleX(${b})`;r(.06);let a;if(window.app&&!document.createElement("canvas").getContext("webgl2")){let b="nogl.js";a=(await import(new URL("tools/"+b,location.href.split("?")[0]).href)).fake(this.canvas),this.flat=1,this.canvas.style.background="url(docs/pictures/battle.jpg) center / cover"}try{this.G=new Xl(this.canvas,{context:a,quality:i,width:innerWidth,height:innerHeight,ratio:this.maxRatio()})}catch(b){throw Fr(".load p").textContent="This browser cannot draw in 3D (WebGL 2). Try another one.",b}this.canvas.addEventListener("webglcontextlost",b=>{b.preventDefault();let m=9;try{m=+(sessionStorage.lost||0)+1,sessionStorage.lost=m}catch{}ot.set.q==="auto"?ot.autoQ=ss(0,this.q-1):ot.set.q=ss(0,this.q-1),hi(),m<4&&location.reload()}),Me.detail=i>=2;let o=0,l=_p(),c=l.length+4,h=b=>b.then(m=>(r(.06+.9*++o/c),m)),d=h(jh(i>1?512:256)),u=h(Me.rgba("puff.webp")),f=h(new Ea(this.G).load("larchfall"));await Promise.all([...l.map(b=>h(Nr(b))),d,u,f]),this.G.U.tM.value=await d;{let b=await u,m=new yi(b);m.minFilter=un,m.magFilter=Se,m.flipY=!1,m.premultiplyAlpha=!1,m.needsUpdate=!0,this.G.U.tP.value=m}this.W=await f,this.resize(),addEventListener("resize",()=>this.resize()),document.addEventListener("visibilitychange",()=>{this.snds.sleep(document.hidden),document.hidden&&this.screen==="battle"&&!this.net&&this.pause()}),r(1),this.menuWorld(),this.go("home"),Fr(".load").classList.add("bye"),setTimeout(()=>Fr(".load").remove(),800),this.last=performance.now(),requestAnimationFrame(b=>this.frame(b)),addEventListener("pointerdown",()=>this.snds.wake(),{capture:!0}),addEventListener("keydown",()=>this.snds.wake(),{capture:!0});let p=[...wp];for(let b of p)await Nr(b).catch(()=>{})}maxRatio(){let t=devicePixelRatio||1,e=[1,1.35,1.6,2][this.q];return As(t,e)*(ot.set.q==="auto"?this.rk??1:1)}resize(){let t=innerWidth,e=innerHeight;!t||!e||(setTimeout(()=>this.cur?._size?.(),0),this.G.resize(t,e,this.maxRatio()),this.u=parseFloat(getComputedStyle(this.ui).fontSize)/3.3||4,this.hud&&this.hud.fit())}applySet(t){if(this.snds.set(ot.set),this.B&&(this.B.o.noShake=!ot.set.shake),t){let e=ot.set.q==="auto"?ot.autoQ??(this.mobile?1:2):ot.set.q;e!==this.q&&(this.reQ=e),this.rk=1,this.resize()}}async world(t){if(this.W?.name===t&&!this.reQ)return this.W;let e=this.reQ;if(this.B?.free(),this.B=null,this.W?.dispose(),this.W=null,e!=null){if(this.q=e,this.reQ=null,Me.detail!==e>=2){Me.detail=e>=2;for(let n in Ga)delete Ga[n];await Promise.all(_p().map(Nr))}this.G.setQuality(e),this.G.resize(innerWidth,innerHeight,this.maxRatio());let i=await jh(e>1?512:256);this.G.U.tM.value.dispose(),this.G.U.tM.value=i}return this.W=await new Ea(this.G).load(t),this.W}worldFor(t){let e=t.h;return{roads:e.roads,routes:e.routes,spots:e.spots,gate:e.gate,bounds:e.bounds,swims:e.swims,wets:e.wets,tap:e.tap||(t.name==="larchfall"?{x:-8.6,z:-1.9}:null)}}menuWorld(){this.B?.free();let t=this.W,e=t.name,i=new Da({map:e,world:this.worldFor(t),mode:"normal",heroes:ot.heroes,seed:3,gold:99999}),n=["bar","net","moss","ink","cog","trap"];i.towers.forEach((r,a)=>{let o=n[(a*5+2)%6];i.cmd({c:"build",i:a,k:o});for(let l=0;l<a*7%4;l++)i.cmd({c:"up",i:a,b:a%2?"a":"b"})}),i.U=i.U.filter(r=>r.hero),i.ev.length=0,i.H.forEach((r,a)=>{let o=Fn[e]?.heroes[a]||Fn.larchfall.heroes[a];r.x=o[0],r.z=o[1],r.dx=o[2],r.dz=o[3]}),this.idle=i,this.B=new Ua(this.G,t,i,{noShake:!0,live:0,sfx:()=>{}}),this.B.still=1,this.B.extra=r=>this.stageStep(r);for(let r of this.B.tw)r&&(r.born=9);t.apply(t.look.base),this.stg=null,this.view(this.vw||"home")}view(t){this.vw=t;let e=this.B;if(!e)return;let i=Fn[this.W.name]||Fn.larchfall,n=t==="home"?i.home:i.stage;e.view={...n,p:[...n.p],l:[...n.l],snap:!e.view||e.viewK!==t?1:0,k:2.4},e.viewK=t,this.idle.H.forEach((r,a)=>{let o=i.heroes[a];r.x=o[0]-(t==="home"?0:60)}),t==="home"&&this.stage(null)}async stage(t,e,i="heroes"){let n=this.stgN=(this.stgN||0)+1;if(!t){this.stg?.free?.(),this.stg=null;return}if(this.vw!=="stage"&&this.view("stage"),await rv(e),await Nr("bits"),n!==this.stgN||!this.B||this.B.viewK!=="stage")return;this.stg?.free?.();let r=this.B,a=(Fn[this.W.name]||Fn.larchfall).at,o=r.y(a[0],a[1])+.02,l,c=1;if(i==="towers"){let h=t.slice(0,-1),d=t.slice(-1),u={i:99,k:h,lv:d<"3"?+d:2,f:d<"3"?null:d,x:a[0],y:o+.33,z:a[1],sk:{},out:0,dark:0,buff:0,dusty:0,crows:d==="b"&&h==="ink"?[{},{},{}]:null};l=new Fa(r,u,h+d),l.born=9,l.tower=1,l.s=.74}else l=new Es(r,t==="runner"?"runnera":t,!0,1.25*(i==="heroes"?1.06:As(1.05,1.35/ss(Pe[t==="runner"?"runnera":t].sz[1],Pe[t==="runner"?"runnera":t].sz[0]*.8)))),l.x=l.px=a[0],l.z=l.pz=a[1],l.y=o+.36;l.yaw=.5,l.spin=0,l.next=2.5,l.tab=i,this.stg=l,r.fx.burst(a[0],o+.5,a[1],10,{L:.9,s:.07,c:"#ffd873",k:6,add:1,u0:.6,u1:2,v0:.4,v1:1,g:1.2,r:.5})}stageStep(t){let e=this.stg,i=this.B;if(!i)return;let n=Fn[this.W.name]||Fn.larchfall,r=n.at;if(this.vw==="stage"&&Pe.b_plinth){this.plRow??=0;let a=i.batch("b_plinth",1);e&&(this.plA=(this.plA||0)+t*.35),i.spin(i.G.free[0]??0,0,1,0,0),i.put(a,r[0],i.y(r[0],r[1])+0,r[1],1.02,this.plA||0,0,i.G.free[0]??0,[0,0,0,0])}if(e){if(e.tower){e.aim=0,e.update(t),(e.next-=t)<0&&(e.next=2.6,e.shoot({}),e.gate());return}if(e.yaw+=t*.35,e.px=e.x,e.pz=e.z,(e.next-=t)<0){let a=["atk","cast","atk2","cast2","roar","win"].filter(o=>e.has(o));e.next=4,e.once(a[(e.i=(e.i??-1)+1)%a.length])}e.go(i.wantWalk?"walk":"idle",t,1,0),e.draw(t,[0,0,0,0]),e.b==="harry"&&i.lampAt(e,"lamp",2,.5,.32,.1),e.b==="boiler"&&i.lampAt(e,"fire",2,.8,.3,.06),e.b==="lantern"&&i.lampAt(e,"lamp",1.6,.55,.26,.07)}}async go(t,e){if(this.prev=this.screen,this.hud&&(this.hud.free(),this.hud=null,this.sim=null,this.les=null),this.over?.remove(),this.over=null,this.cur?.remove(),this.cur=null,t!=="result"&&(this.W?.name!=="larchfall"||!this.B||this.B.o.live||this.reQ)){let i=this.wait();await this.world("larchfall"),this.menuWorld(),i()}this.screen=t,this.paused=!1,this.vw=null,this.cur=xc[t](this,e),t!=="heroes"&&t!=="book"&&this.view("home"),this.ui.append(this.cur),this.snds.music("home",.4)}overlay(t,e){this.over?.remove(),this.over=xc[t](this,e),this.ui.append(this.over)}wait(t=""){let e=R("div.load",R("div.col.ctr",{style:"align-items:center"},R("h2.gold",{style:"font-size:calc(var(--u)*10)"},t||"Parcastle"),R("div.lb",R("i")),R("p.dim.sm",Sp[Math.random()*Sp.length|0]))),i=e.querySelector("i");document.body.append(e);let n=.1,r=setInterval(()=>{n+=(.95-n)*.12,i.style.transform=`scaleX(${n})`},120);return()=>{clearInterval(r),i.style.transform="scaleX(1)",e.classList.add("bye"),setTimeout(()=>e.remove(),650)}}async battle(t,e,i,n={}){this.args=[t,e,i,n],this.cur?.remove(),this.cur=null,this.over?.remove(),this.over=null,this.hud?.free(),this.hud=null,this.screen="loading";let r=this.wait(ni[t].name);this.snds.wake();try{let a=ni[t],o=new Set([...wp,...Ep,...i.map(h=>"h_"+h)]);i.includes("william")&&o.add("f_greg");for(let h of a.waves)for(let d of h)o.add("f_"+(d[0]==="blotlet"?"blot":d[0])),d[0]==="kennel"&&o.add("f_hound");for(let h of a.also||[])o.add(h);this.stg=null;let l=await Promise.all([this.world(t),this.snds.need(t),...[...o].map(h=>Nr(h))]).then(h=>h[0]);this.B?.free(),l.apply(l.look.base);let c=this.sim=new Da({map:t,world:this.worldFor(l),mode:e,heroes:i,ups:{...n.ups||ot.ups},seed:n.seed||Math.random()*1e9|0,...n.sim});(e==="hard"||e==="endless")&&(c.waitMax=1),this.B=new Ua(this.G,l,c,{live:1,noShake:!ot.set.shake,sfx:(h,d,u,f=1,p=1)=>this.at(h,d,u,f,p),say:h=>this.hud?.say(h),paused:()=>this.paused,...sp[t]||{}}),this.B.prewarm([...new Set(c.waves.flat().map(h=>h[0]))].filter(h=>!Nt[h].boss).flatMap(h=>h==="runner"?["runnera","runnerb"]:h==="blotlet"?[]:[h])),this.hud=new gc(this,this.B,c,{mode:e,...n}),this.acc=0,this.paused=!1,this.screen="battle",this.net&&this.hud.netUi(this.net),this.finishd=0,this.sp=this.net?1:this.sp,this.setSp(),this.snds.music(t,0),this.B.update(0,1),n.lesson?this.les=this.hud.o.lesson=new _c(this,this.hud,c):this.hud.banner(a.name,a.line.split(". ")[0].replace(/\.$/,"")+".",1)}catch(a){console.error(a),r(),this.go("home");return}r(),this.last=performance.now(),!this.net&&this.mobile&&document.fullscreenEnabled&&!document.fullscreenElement&&document.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.("landscape").catch(()=>{})).catch(()=>{})}lesson(){this.battle("larchfall","normal",["sniper","ken"],{lesson:1,sim:{lesson:1}})}cmd(t){return this.net?this.net.send(t):this.sim.cmd(t)}at(t,e,i,n,r){let a=this.B;if(!a)return;let o=a.proj(e,1,i),l=0,c=1;o&&(l=o[0]/a.G.w*2-1,c=1/(1+ss(0,Math.abs(l)-1)*2+ss(0,Math.abs(o[1]/a.G.h-.5)-.6)*2)*As(1.15,24/(a.cam.d+4))),this.snds.play(t,n*c,r,l*.7)}music(t,e){this.snds.level(t,e)}speed(){this.sp=this.sp===1?2:1,this.setSp(),this.snd("ui_tap")}setSp(){let t=this.hud?.bSpeed;t&&(t.firstChild.remove(),t.prepend(oe(this.sp===2?"fast":"play",6.4)))}pause(){this.screen!=="battle"||this.finishd||(this.paused=!this.net,this.overlay("pause"),this.snds.duck(1))}resume(){this.over?.remove(),this.over=null,this.paused=!1,this.snds.duck(0),this.last=performance.now()}again(){this.snds.duck(0);let[t,e,i,n]=this.args;this.battle(t,e,i,{...n,seed:0})}leave(){this.snds.duck(0),this.net?.leave(!0),this.go(this.args[3]?.lesson?"home":"map",this.args[0])}finish(t,e){if(this.finishd||this.sim!==e)return;this.finishd=1;let[i,n,r,a]=this.args,o=ot.maps[i]??={},l={map:i,mode:n,won:t||n==="endless",stars:e.stars(),lives:ss(0,e.lives),kills:e.kills,gold:e.earned,wave:e.wn+1,news:[]},c=dc();if(ot.battles++,a.lesson){ot.lesson=1,hi(),this.les?.end();return}if(n==="endless")l.top=ss(o.endless||0,e.wn),l.best=e.wn>(o.endless||0),o.endless=l.top;else if(t){n==="normal"?(l.first=!o.normal,o.normal=ss(o.normal||0,l.stars)):o.hard=1;let h=dc();if(h>c){for(let u in qe)Js[u]===h&&l.news.push(["h_"+u,`${qe[u].name} joins you.`]);let d=$e[h];d&&ni[d]&&l.news.push(["e_"+ni[d].boss,`The road to ${ni[d].name} is open.`])}}else l.tip=Mp[Math.random()*Mp.length|0];l.net=!!this.net,l.won=t,ot.kills=(ot.kills||0)+e.kills;for(let h of r)ot.met[h]=1;e.stats.tap&&(ot.taps[i]=1),l.medals=Object.keys(Ss).filter(h=>!ot.medals[h]&&Ss[h][3](l,e,ot));for(let h of l.medals)ot.medals[h]=1;l.won=t||n==="endless",hi(),this.snds.sting(l.won?"win":"lose"),this.over?.remove(),this.over=null,this.hud.root.classList.add("fade"),this.hud.root.style.display="none",this.cur=xc.result(this,l),this.ui.append(this.cur),l.medals.length&&setTimeout(()=>this.snd("star"),1900),this.net?.done()}frame(t){requestAnimationFrame(n=>this.frame(n));let e=As(.1,(t-this.last)/1e3);if(this.last=t,!(e>0)||document.hidden)return;this.adapt(e);let i=this.B;if(i)try{if(this.sim&&this.screen==="battle"){if(this.paused)i.update(0,this.acc/Ri);else{let n=this.net?1:this.sp;if(this.net)this.net.pump(e);else{this.acc+=As(e,.07)*n;let r=0;for(;this.acc>=Ri&&r++<6;)this.sim.step(),this.acc-=Ri,this.les?.step?.();this.acc>Ri&&(this.acc=Ri)}i.turnStep(e*n),i.update(As(e,.07)*n,As(1,this.acc/Ri)),this.hud?.update(e)}this.snds.tick(e)}else{let n=i.view;if(n&&this.vw==="home"){let r=t/1e3,a=(Fn[this.W.name]||Fn.larchfall).home;n.p[0]=a.p[0]+xd(r*.11)*1.1,n.p[1]=a.p[1]+xd(r*.17)*.25,n.l[0]=a.l[0]+xd(r*.09)*.5}i.update(e,1),this.snds.tick(e)}}catch(n){this.err++<5&&console.error(n)}}adapt(t){let e=this.ad??={t:0,n:0,bad:0,good:0};if(ot.set.q!=="auto"||this.screen==="loading"||t>.6||(e.t+=t,e.n++,e.t<2))return;let i=e.n/e.t;if(e.t=e.n=0,this.fps=i,i<14&&this.q>0&&this.screen!=="battle"){ot.autoQ=0,hi(),this.reQ=0,this.rk=.7,e.bad=0,this.go(this.screen==="result"?"map":this.screen);return}if(i<48){if(e.good=0,++e.bad>=2){e.bad=0;let n=this.rk??1;n>.62?(this.rk=ss(.6,n*(i<34?.8:.88)),this.resize()):this.q>0&&i<40&&(ot.autoQ=this.q-1,hi(),this.screen!=="battle"?(this.reQ=this.q-1,this.rk=.9,this.go(this.screen==="result"?"map":this.screen)):this.lite||(this.lite=1,this.G.noMsaa=1,this.resize()))}}else e.bad=0,i>57&&++e.good>6&&(this.rk??1)<1&&(e.good=0,this.rk=As(1,(this.rk??1)*1.08),this.resize())}say(t){let e=R("div.waitn.top",R("span",t));this.ui.append(e),setTimeout(()=>e.remove(),3200)}async net_host(){this.net=new Ur(this),await this.net.host()}async net_join(t){this.net=new Ur(this),await this.net.join(t)}},Fn={larchfall:{home:{p:[1.2,2.7,7.9],l:[-1.9,1.9,-2],f:38},stage:{p:[-.4,3.1,8.6],l:[-1.5,2.7,0],f:34},at:[.2,1.9],heroes:[[.2,2.2,.1,1],[1.5,1.7,-.1,1]]}};var Sp=["Nets do little harm, but a slowed crowd is a crowd in range.","Ink goes through armour as if it were not there.","Call a wave early and the horn pays you for the time.","Soldiers hold the road. Everything else kills on it.","Brutes hit everyone in front of them. Send one man, not three.","Set where your soldiers stand: just past a bend is best.","Flyers pass every soldier. Nets pull them down.","Heroes heal when nobody is hitting them.","Each place has something you can use. Look for what glints.","A tower sold in the first seconds gives back all of its gold.","Traps wait. Fill the road before the horn."],Mp=["Hold them longer in one place, and more towers get to hit them.","Ink for armour, nets for flyers, boulders for crowds.","Two strong towers beat four weak ones.","Spend your stars on the bench before you try again.","Your heroes can stand where the road is thin."];Me.v="?"+(document.documentElement.dataset.v||"0");var Tp=new wc;new URLSearchParams(location.search).has("dev")&&(window.app=Tp,window.S=ot);Tp.boot().catch(s=>{console.error(s);let t=document.querySelector(".load p");t&&(t.textContent=(/webgl/i.test(s.message||"")?"This browser has 3D drawing switched off. Turn on hardware acceleration, or open the page in Chrome, Edge, Firefox or Safari.":"Something did not load. Check your connection and open the page again.")+(window.app?" "+s.message+" "+(s.stack||"").slice(0,600):""))});

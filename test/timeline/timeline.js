(()=>{var ch=0,Ac=1,uh=2;var ur=1,hh=2,Zr=3,Ki=0,An=1,Ve=2,yi=0,Qr=1,xn=2,xc=3,vc=4,fh=5;var hr=100,dh=101,ph=102,mh=103,gh=104,Ah=200,xh=201,vh=202,yh=203,yc=204,Sc=205,Sh=206,Mh=207,bh=208,wh=209,Th=210,Rh=211,Ph=212,Uh=213,Eh=214,Xo=0,Jo=1,Zo=2,Nr=3,Qo=4,Yo=5,$o=6,ta=7,Mc=0,Fh=1,Ch=2,Bn=0,bc=1,wc=2,Tc=3,Rc=4,Pc=5,Uc=6,Ec=7;var Fc=300,fr=301,Yr=302,Pa=303,Ua=304,_r=1e3,Qn=1001,ea=1002,Je=1003,Ih=1004;var $s=1005;var Ze=1006,Ea=1007;var Si=1008;var Mn=1009,Cc=1010,Ic=1011,$r=1012,Fa=1013,Cn=1014,bn=1015,rn=1016,Ca=1017,Ia=1018,dr=1020,Dc=35902,Nc=35899,_c=1021,Lc=1022,In=1023,mi=1026,Mi=1027,Da=1028,Na=1029,Oi=1030,_a=1031;var La=1033,to=33776,eo=33777,no=33778,io=33779,Ba=35840,Ha=35841,Ka=35842,Oa=35843,za=36196,ka=37492,Va=37496,Ga=37488,Wa=37489,ro=37490,qa=37491,ja=37808,Xa=37809,Ja=37810,Za=37811,Qa=37812,Ya=37813,$a=37814,tl=37815,el=37816,nl=37817,il=37818,rl=37819,sl=37820,ol=37821,al=36492,ll=36494,cl=36495,ul=36283,hl=36284,so=36285,fl=36286;var vs=2300,na=2301,qo=2302,ic=2303,rc=2400,sc=2401,oc=2402;var Dh=3200;var dl=0,Nh=1,Xn="",$e="srgb",tr="srgb-linear",ys="linear",ye="srgb";var jo=7680;var _h=519,Lh=512,Bh=513,Hh=514,Bc=515,Kh=516,Oh=517,Hc=518,Kc=519,Oc=35044;var zc="300 es",Ln=2e3,Lr=2001;function cd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ud(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zh(){let i=Ss("canvas");return i.style.display="block",i}var Tu={},Br=null;function Ms(...i){let t="THREE."+i.shift();Br?Br("log",t,...i):console.log(t,...i)}function kh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=kh(i);let t="THREE."+i.shift();if(Br)Br("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function jt(...i){i=kh(i);let t="THREE."+i.shift();if(Br)Br("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $i(...i){let t=i.join(" ");t in Tu||(Tu[t]=!0,Wt(...i))}function Vh(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Gh={[Xo]:Xo,[Zo]:$o,[Qo]:Qo,[Nr]:Yo,[Jo]:Jo,[$o]:Zo,[ta]:ta,[Yo]:Nr},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cl=Math.PI/180,bs=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function Il(i,t,e){return(1-e)*i+e*t}function Wh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qh(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jh(i,t){if(t.constructor===Float32Array)return i;let e=pl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jc=class jc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jc.prototype.isVector2=!0;var ot=jc,$n=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],A=s[o+3];if(u!==A||c!==f||l!==d||h!==g){let p=c*f+l*d+h*g+u*A;p<0&&(f=-f,d=-d,g=-g,A=-A,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),w=Math.sin(v);m=Math.sin(m*v)/w,a=Math.sin(a*v)/w,c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+A*a}else{c=c*m+f*a,l=l*m+d*a,h=h*m+g*a,u=u*m+A*a;let v=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=v,l*=v,h*=v,u*=v}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xc=class Xc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),u=2*(s*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Dl.copy(this).projectOnVector(t),this.sub(Dl)}reflect(t){return this.sub(Dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xc.prototype.isVector3=!0;var B=Xc,Dl=new B,Ru=new $n,Jc=class Jc{constructor(t,e,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],A=r[0],p=r[3],m=r[6],v=r[1],w=r[4],y=r[7],T=r[2],b=r[5],x=r[8];return s[0]=o*A+a*v+c*T,s[3]=o*p+a*w+c*b,s[6]=o*m+a*y+c*x,s[1]=l*A+h*v+u*T,s[4]=l*p+h*w+u*b,s[7]=l*m+h*y+u*x,s[2]=f*A+d*v+g*T,s[5]=f*p+d*w+g*b,s[8]=f*m+d*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=e*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/g;return t[0]=u*A,t[1]=(r*l-h*n)*A,t[2]=(a*n-r*o)*A,t[3]=f*A,t[4]=(h*e-r*c)*A,t[5]=(r*s-a*e)*A,t[6]=d*A,t[7]=(n*c-l*e)*A,t[8]=(o*e-n*s)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jc.prototype.isMatrix3=!0;var Jt=Jc,Nl=new Jt,Pu=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){let i={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ye&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(r.r=Dr(r.r),r.g=Dr(r.g),r.b=Dr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xn?ys:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[tr]:{primaries:t,whitePoint:n,transfer:ys,toXYZ:Pu,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Pu,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}var he=fd();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Ss("canvas")),mr.width=t.width,mr.height=t.height;let r=mr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dd=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(_l(r[o].image)):s.push(_l(r[o]))}else s=_l(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var pd=0,Ll=new B,en=class i extends Yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qn,r=Qn,s=Ze,o=Si,a=In,c=Mn,l=i.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=zi(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ll).x}get height(){return this.source.getSize(Ll).y}get depth(){return this.source.getSize(Ll).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _r:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _r:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Fc;en.DEFAULT_ANISOTROPY=1;var Zc=class Zc{constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],A=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-A)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+A)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,y=(d+1)/2,T=(m+1)/2,b=(h+f)/4,x=(u+A)/4,M=(g+p)/4;return w>y&&w>T?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=b/n,s=x/n):y>T?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=b/r,s=M/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=x/s,r=M/s),this.set(n,r,s,e),this}let v=Math.sqrt((p-g)*(p-g)+(u-A)*(u-A)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(u-A)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;var Ne=Zc,ra=class extends Yn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new en({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ws=class extends en{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends en{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ra=class Ra{constructor(t,e,n,r,s,o,a,c,l,h,u,f,d,g,A,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,u,f,d,g,A,p)}set(t,e,n,r,s,o,a,c,l,h,u,f,d,g,A,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=A,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ra().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/gr.setFromMatrixColumn(t,0).length(),s=1/gr.setFromMatrixColumn(t,1).length(),o=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,A=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-A*l,e[9]=-a*c,e[2]=A-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,A=l*u;e[0]=f+A*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=A+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,A=l*u;e[0]=f-A*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=A-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,A=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+A,e[1]=c*u,e[5]=A*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,A=a*l;e[0]=c*h,e[4]=A-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-A*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,A=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+A,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=A*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(md,t,gd)}lookAt(t,e,n){let r=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Ei.crossVectors(n,Rn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Ei.crossVectors(n,Rn)),Ei.normalize(),xo.crossVectors(Rn,Ei),r[0]=Ei.x,r[4]=xo.x,r[8]=Rn.x,r[1]=Ei.y,r[5]=xo.y,r[9]=Rn.y,r[2]=Ei.z,r[6]=xo.z,r[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],A=n[6],p=n[10],m=n[14],v=n[3],w=n[7],y=n[11],T=n[15],b=r[0],x=r[4],M=r[8],D=r[12],P=r[1],N=r[5],C=r[9],F=r[13],U=r[2],I=r[6],O=r[10],z=r[14],G=r[3],k=r[7],Q=r[11],H=r[15];return s[0]=o*b+a*P+c*U+l*G,s[4]=o*x+a*N+c*I+l*k,s[8]=o*M+a*C+c*O+l*Q,s[12]=o*D+a*F+c*z+l*H,s[1]=h*b+u*P+f*U+d*G,s[5]=h*x+u*N+f*I+d*k,s[9]=h*M+u*C+f*O+d*Q,s[13]=h*D+u*F+f*z+d*H,s[2]=g*b+A*P+p*U+m*G,s[6]=g*x+A*N+p*I+m*k,s[10]=g*M+A*C+p*O+m*Q,s[14]=g*D+A*F+p*z+m*H,s[3]=v*b+w*P+y*U+T*G,s[7]=v*x+w*N+y*I+T*k,s[11]=v*M+w*C+y*O+T*Q,s[15]=v*D+w*F+y*z+T*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],A=t[7],p=t[11],m=t[15],v=c*d-l*f,w=a*d-l*u,y=a*f-c*u,T=o*d-l*h,b=o*f-c*h,x=o*u-a*h;return e*(A*v-p*w+m*y)-n*(g*v-p*T+m*b)+r*(g*w-A*T+m*x)-s*(g*y-A*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(s*h-a*c)+r*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],A=t[13],p=t[14],m=t[15],v=e*a-n*o,w=e*c-r*o,y=e*l-s*o,T=n*c-r*a,b=n*l-s*a,x=r*l-s*c,M=h*A-u*g,D=h*p-f*g,P=h*m-d*g,N=u*p-f*A,C=u*m-d*A,F=f*m-d*p,U=v*F-w*C+y*N+T*P-b*D+x*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/U;return t[0]=(a*F-c*C+l*N)*I,t[1]=(r*C-n*F-s*N)*I,t[2]=(A*x-p*b+m*T)*I,t[3]=(f*b-u*x-d*T)*I,t[4]=(c*P-o*F-l*D)*I,t[5]=(e*F-r*P+s*D)*I,t[6]=(p*y-g*x-m*w)*I,t[7]=(h*x-f*y+d*w)*I,t[8]=(o*C-a*P+l*M)*I,t[9]=(n*P-e*C-s*M)*I,t[10]=(g*b-A*y+m*v)*I,t[11]=(u*y-h*b-d*v)*I,t[12]=(a*D-o*N-c*M)*I,t[13]=(e*N-n*D+r*M)*I,t[14]=(A*w-g*T-p*v)*I,t[15]=(h*T-u*w+f*v)*I,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,A=o*h,p=o*u,m=a*u,v=c*l,w=c*h,y=c*u,T=n.x,b=n.y,x=n.z;return r[0]=(1-(A+m))*T,r[1]=(d+y)*T,r[2]=(g-w)*T,r[3]=0,r[4]=(d-y)*b,r[5]=(1-(f+m))*b,r[6]=(p+v)*b,r[7]=0,r[8]=(g+w)*x,r[9]=(p-v)*x,r[10]=(1-(f+A))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=gr.set(r[0],r[1],r[2]).length(),a=gr.set(r[4],r[5],r[6]).length(),c=gr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),kn.copy(this);let l=1/o,h=1/a,u=1/c;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=Ln,c=!1){let l=this.elements,h=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),d=(n+r)/(n-r),g,A;if(c)g=s/(o-s),A=o*s/(o-s);else if(a===Ln)g=-(o+s)/(o-s),A=-2*o*s/(o-s);else if(a===Lr)g=-o/(o-s),A=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Ln,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-r),f=-(e+t)/(e-t),d=-(n+r)/(n-r),g,A;if(c)g=1/(o-s),A=o/(o-s);else if(a===Ln)g=-2/(o-s),A=-(o+s)/(o-s);else if(a===Lr)g=-1/(o-s),A=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=A,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ra.prototype.isMatrix4=!0;var Se=Ra,gr=new B,kn=new Se,md=new B(0,0,0),gd=new B(1,1,1),Ei=new B,xo=new B,Rn=new B,Eu=new Se,Fu=new $n,gi=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ad=0,Cu=new B,Ar=new $n,ai=new Se,vo=new B,as=new B,xd=new B,vd=new $n,Iu=new B(1,0,0),Du=new B(0,1,0),Nu=new B(0,0,1),_u={type:"added"},yd={type:"removed"},xr={type:"childadded",child:null},Bl={type:"childremoved",child:null},ke=class i extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new gi,n=new $n,r=new B(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Se},normalMatrix:{value:new Jt}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Iu,t)}rotateY(t){return this.rotateOnAxis(Du,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Iu,t)}translateY(t){return this.translateOnAxis(Du,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(as,vo,this.up):ai.lookAt(vo,as,this.up),this.quaternion.setFromRotationMatrix(ai),r&&(ai.extractRotation(r.matrixWorld),Ar.setFromRotationMatrix(ai),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),xr.child=t,this.dispatchEvent(xr),xr.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),Bl.child=t,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),xr.child=t,this.dispatchEvent(xr),xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new B(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var le=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sd={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let A of t.hand.values()){let p=e.getJointPose(A,n),m=this._getHandJoint(l,A);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},yo={h:0,s:0,l:0};function Hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=he.workingColorSpace){if(t=hd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Hl(o,s,t+1/3),this.g=Hl(o,s,t),this.b=Hl(o,s,t-1/3)}return he.colorSpaceToWorking(this,r),this}setStyle(t,e=$e){function n(s){s!==void 0&&parseFloat(s)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return he.workingToColorSpace(cn.copy(this),t),Math.round(ae(cn.r*255,0,255))*65536+Math.round(ae(cn.g*255,0,255))*256+Math.round(ae(cn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(cn.copy(this),e);let n=cn.r,r=cn.g,s=cn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=$e){he.workingToColorSpace(cn.copy(this),t);let e=cn.r,n=cn.g,r=cn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(yo);let n=Il(Fi.h,yo.h,e),r=Il(Fi.s,yo.s,e),s=Il(Fi.l,yo.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new pt;pt.NAMES=Xh;var Rs=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Or=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new B,li=new B,Kl=new B,ci=new B,vr=new B,yr=new B,Lu=new B,Ol=new B,zl=new B,kl=new B,Vl=new Ne,Gl=new Ne,Wl=new Ne,di=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Vn.subVectors(t,e),r.cross(Vn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Vn.subVectors(r,e),li.subVectors(n,e),Kl.subVectors(t,e);let o=Vn.dot(Vn),a=Vn.dot(li),c=Vn.dot(Kl),l=li.dot(li),h=li.dot(Kl),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Vl.setScalar(0),Gl.setScalar(0),Wl.setScalar(0),Vl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Vl,s.x),o.addScaledVector(Gl,s.y),o.addScaledVector(Wl,s.z),o}static isFrontFacing(t,e,n,r){return Vn.subVectors(n,e),li.subVectors(t,e),Vn.cross(li).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Vn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;vr.subVectors(r,n),yr.subVectors(s,n),Ol.subVectors(t,n);let c=vr.dot(Ol),l=yr.dot(Ol);if(c<=0&&l<=0)return e.copy(n);zl.subVectors(t,r);let h=vr.dot(zl),u=yr.dot(zl);if(h>=0&&u<=h)return e.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(vr,o);kl.subVectors(t,s);let d=vr.dot(kl),g=yr.dot(kl);if(g>=0&&d<=g)return e.copy(s);let A=d*l-c*g;if(A<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(yr,a);let p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Lu.subVectors(s,r),a=(u-h)/(u-h+(d-g)),e.copy(r).addScaledVector(Lu,a);let m=1/(p+A+f);return o=A*m,a=f*m,e.copy(n).addScaledVector(vr,o).addScaledVector(yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),Mo.subVectors(this.max,ls),Sr.subVectors(t.a,ls),Mr.subVectors(t.b,ls),br.subVectors(t.c,ls),Ci.subVectors(Mr,Sr),Ii.subVectors(br,Mr),Ji.subVectors(Sr,br);let e=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-Ji.z,Ji.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,Ji.z,0,-Ji.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-Ji.y,Ji.x,0];return!ql(e,Sr,Mr,br,Mo)||(e=[1,0,0,0,1,0,0,0,1],!ql(e,Sr,Mr,br,Mo))?!1:(bo.crossVectors(Ci,Ii),e=[bo.x,bo.y,bo.z],ql(e,Sr,Mr,br,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ui),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ui=[new B,new B,new B,new B,new B,new B,new B,new B],Gn=new B,So=new ti,Sr=new B,Mr=new B,br=new B,Ci=new B,Ii=new B,Ji=new B,ls=new B,Mo=new B,bo=new B,Zi=new B;function ql(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Zi.fromArray(i,s);let a=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Oe=new B,wo=new ot,Md=0,xe=class extends Yn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Md++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?pl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var Ps=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},bd=new ti,cs=new B,jl=new B,Ai=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bd.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);let e=cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(cs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(jl)),this.expandByPoint(cs.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wd=0,_n=new Se,Xl=new ke,wr=new B,Pn=new ti,us=new ti,Xe=new B,ge=class i extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?Us:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return Xl.lookAt(t),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];us.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(Pn.min,us.min),Pn.expandByPoint(Xe),Xe.addVectors(Pn.max,us.max),Pn.expandByPoint(Xe)):(Pn.expandByPoint(us.min),Pn.expandByPoint(us.max))}Pn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Xe.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Xe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(wr.fromBufferAttribute(t,l),Xe.add(wr)),r=Math.max(r,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new B,c[D]=new B;let h=new B,u=new B,f=new B,d=new ot,g=new ot,A=new ot,p=new B,m=new B;function v(D,P,N){l[D]=l[P]=l[N]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,N),d.fromBufferAttribute(s,D),g.fromBufferAttribute(s,P),A.fromBufferAttribute(s,N),u.sub(h),f.sub(h),g.sub(d),A.sub(d);let C=1/(g.x*A.y-A.x*g.y);isFinite(C)&&(p.copy(u).multiplyScalar(A.y).addScaledVector(f,-g.y).multiplyScalar(C),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-A.x).multiplyScalar(C),a[D].add(p),a[P].add(p),a[N].add(p),c[D].add(m),c[P].add(m),c[N].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,P=w.length;D<P;++D){let N=w[D],C=N.start,F=N.count;for(let U=C,I=C+F;U<I;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new B,T=new B,b=new B,x=new B;function M(D){b.fromBufferAttribute(r,D),x.copy(b);let P=a[D];y.copy(P),y.sub(b.multiplyScalar(b.dot(P))).normalize(),T.crossVectors(x,P);let C=T.dot(c[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,C)}for(let D=0,P=n.count;D<P;++D)l[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new B,s=new B,o=new B,a=new B,c=new B,l=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),A=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,A),o.fromBufferAttribute(e,p),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let A=0,p=c.length;A<p;A++){a.isInterleavedBufferAttribute?d=c[A]*a.data.stride+a.offset:d=c[A]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new xe(f,h,u)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new B,zr=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?pl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){Ms("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ms("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.data.array)}},Jl=new B,Td=new B,Rd=new Jt,Wn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Jl.subVectors(n,e).cross(Td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Jl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rd.getNormalMatrix(t),r=this.coplanarPoint(Jl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Pd=0,ei=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Qr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=Sc,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},kr=class extends ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Tr,hs=new B,Rr=new B,Pr=new B,Ur=new ot,fs=new ot,Jh=new Se,To=new B,ds=new B,Ro=new B,Hu=new ot,Zl=new ot,Ku=new ot,Fs=class extends ke{constructor(t=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Es(e,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new zr(n,3,0,!1)),Tr.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Tr,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Jh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Pr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Po(To.set(-.5,-.5,0),Pr,o,Rr,r,s),Po(ds.set(.5,-.5,0),Pr,o,Rr,r,s),Po(Ro.set(.5,.5,0),Pr,o,Rr,r,s),Hu.set(0,0),Zl.set(1,0),Ku.set(1,1);let a=t.ray.intersectTriangle(To,ds,Ro,!1,hs);if(a===null&&(Po(ds.set(-.5,.5,0),Pr,o,Rr,r,s),Zl.set(0,1),a=t.ray.intersectTriangle(To,Ro,ds,!1,hs),a===null))return;let c=t.ray.origin.distanceTo(hs);c<t.near||c>t.far||e.push({distance:c,point:hs.clone(),uv:di.getInterpolation(hs,To,ds,Ro,Hu,Zl,Ku,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Po(i,t,e,n,r,s){Ur.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(fs.x=s*Ur.x-r*Ur.y,fs.y=r*Ur.x+s*Ur.y):fs.copy(Ur),i.copy(t),i.x+=fs.x,i.y+=fs.y,i.applyMatrix4(Jh)}var hi=new B,Ql=new B,Uo=new B,Eo=new B,Cs=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Ql.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(Ql);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Uo),a=Eo.dot(this.direction),c=-Eo.dot(Uo),l=Eo.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){let A=1/h;u*=A,f*=A,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ql).addScaledVector(Uo,f),d}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),r=hi.dot(hi)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),h>=0?(s=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,g=e.x-o.x,A=e.y-o.y,p=e.z-o.z,m=n.x-o.x,v=n.y-o.y,w=n.z-o.z,y=Math.abs(c),T=Math.abs(l),b=Math.abs(h),x,M,D,P,N,C,F,U,I,O,z,G;if(y>=T&&y>=b?(D=c,C=u,I=g,G=m,c>=0?(x=l,M=h,P=f,N=d,F=A,U=p,O=v,z=w):(x=h,M=l,P=d,N=f,F=p,U=A,O=w,z=v)):T>=b?(D=l,C=f,I=A,G=v,l>=0?(x=h,M=c,P=d,N=u,F=p,U=g,O=w,z=m):(x=c,M=h,P=u,N=d,F=g,U=p,O=m,z=w)):(D=h,C=d,I=p,G=w,h>=0?(x=c,M=l,P=u,N=f,F=g,U=A,O=m,z=v):(x=l,M=c,P=f,N=u,F=A,U=g,O=v,z=m)),D===0)return null;let k=x/D,Q=M/D,H=1/D,it=P-k*C,ct=N-Q*C,J=F-k*I,ft=U-Q*I,ut=O-k*G,Et=z-Q*G,lt=ut*ft-Et*J,Dt=it*Et-ct*ut,oe=J*ct-ft*it;if(r){if(lt<0||Dt<0||oe<0)return null}else if((lt<0||Dt<0||oe<0)&&(lt>0||Dt>0||oe>0))return null;let zt=lt+Dt+oe;if(zt===0)return null;let qt=H*(lt*C+Dt*I+oe*G);return(zt>0?qt<0:qt>0)?null:this.at(qt/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ou=new Se,Qi=new Cs,Fo=new Ai,zu=new B,Co=new B,Io=new B,Do=new B,Yl=new B,No=new B,ku=new B,_o=new B,re=class extends ke{constructor(t=new ge,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){No.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Yl.fromBufferAttribute(u,t),o?No.addScaledVector(Yl,h):No.addScaledVector(Yl.sub(e),h))}e.add(No)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),Qi.copy(t.ray).recast(t.near),!(Fo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Fo,zu)===null||Qi.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Ou.copy(s).invert(),Qi.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,T=w;y<T;y+=3){let b=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);r=Lo(this,m,t,n,l,h,u,b,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),A=Math.min(a.count,d.start+d.count);for(let p=g,m=A;p<m;p+=3){let v=a.getX(p),w=a.getX(p+1),y=a.getX(p+2);r=Lo(this,o,t,n,l,h,u,v,w,y),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,A=f.length;g<A;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let y=v,T=w;y<T;y+=3){let b=y,x=y+1,M=y+2;r=Lo(this,m,t,n,l,h,u,b,x,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{let g=Math.max(0,d.start),A=Math.min(c.count,d.start+d.count);for(let p=g,m=A;p<m;p+=3){let v=p,w=p+1,y=p+2;r=Lo(this,o,t,n,l,h,u,v,w,y),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}};function Ud(i,t,e,n,r,s,o,a){let c;if(t.side===An?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Ki,a),c===null)return null;_o.copy(a),_o.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(_o);return l<e.near||l>e.far?null:{distance:l,point:_o.clone(),object:i}}function Lo(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Co),i.getVertexPosition(c,Io),i.getVertexPosition(l,Do);let h=Ud(i,t,e,n,Co,Io,Do,ku);if(h){let u=new B;di.getBarycoord(ku,Co,Io,Do,u),r&&(h.uv=di.getInterpolatedAttribute(r,a,c,l,u,new ot)),s&&(h.uv1=di.getInterpolatedAttribute(s,a,c,l,u,new ot)),o&&(h.normal=di.getInterpolatedAttribute(o,a,c,l,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};di.getNormal(Co,Io,Do,f.normal),h.face=f,h.barycoord=u}return h}var er=class extends en{constructor(t=null,e=1,n=1,r,s,o,a,c,l=Je,h=Je,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class extends xe{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new Se,Vu=new Se,Bo=[],Gu=new ti,Ed=new Se,ps=new re,ms=new Ai,vn=class extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ed)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),Gu.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(Gu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Er),ms.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),Vu.multiplyMatrices(n,Er),ps.matrixWorld=Vu,ps.raycast(t,Bo);for(let o=0,a=Bo.length;o<a;o++){let c=Bo[o];c.instanceId=s,c.object=this,e.push(c)}Bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new er(new Float32Array(r*this.count),r,this.count,Da,bn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yi=new Ai,Fd=new ot(.5,.5),Ho=new B,_i=class{constructor(t=new Wn,e=new Wn,n=new Wn,r=new Wn,s=new Wn,o=new Wn){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],A=s[9],p=s[10],m=s[11],v=s[12],w=s[13],y=s[14],T=s[15];if(r[0].setComponents(l-o,d-h,m-g,T-v).normalize(),r[1].setComponents(l+o,d+h,m+g,T+v).normalize(),r[2].setComponents(l+a,d+u,m+A,T+w).normalize(),r[3].setComponents(l-a,d-u,m-A,T-w).normalize(),n)r[4].setComponents(c,f,p,y).normalize(),r[5].setComponents(l-c,d-f,m-p,T-y).normalize();else if(r[4].setComponents(l-c,d-f,m-p,T-y).normalize(),e===Ln)r[5].setComponents(l+c,d+f,m+p,T+y).normalize();else if(e===Lr)r[5].setComponents(c,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Fd.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Ho.x=r.normal.x>0?t.max.x:t.min.x,Ho.y=r.normal.y>0?t.max.y:t.min.y,Ho.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wu=new Se,oa=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Wu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new _i),n[r].setFromProjectionMatrix(Wu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new _i),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var aa=class extends ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qu=new Se,ac=new Cs,Ko=new Ai,Oo=new B,xi=class extends ke{constructor(t=new ge,e=new aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Ko.radius+=s,t.ray.intersectsSphere(Ko)===!1)return;qu.copy(r).invert(),ac.copy(t.ray).applyMatrix4(qu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,A=d;g<A;g++){let p=l.getX(g);Oo.fromBufferAttribute(u,p),ju(Oo,p,c,r,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,A=d;g<A;g++)Oo.fromBufferAttribute(u,g),ju(Oo,g,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ju(i,t,e,n,r,s,o){let a=ac.distanceSqToPoint(i);if(a<e){let c=new B;ac.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Is=class extends en{constructor(t=[],e=fr,n,r,s,o,a,c,l,h){super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vr=class extends en{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends en{constructor(t,e,n=Cn,r,s,o,a=Je,c=Je,l,h=mi,u=1){if(h!==mi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ds=class extends jn{constructor(t,e=Cn,n=fr,r,s,o=Je,a=Je,c,l=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,r,s,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ns=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},nn=class i extends ge{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,r,o,2),g("x","z","y",1,-1,t,n,-e,r,o,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(A,p,m,v,w,y,T,b,x,M,D){let P=y/x,N=T/M,C=y/2,F=T/2,U=b/2,I=x+1,O=M+1,z=0,G=0,k=new B;for(let Q=0;Q<O;Q++){let H=Q*N-F;for(let it=0;it<I;it++){let ct=it*P-C;k[A]=ct*v,k[p]=H*w,k[m]=U,l.push(k.x,k.y,k.z),k[A]=0,k[p]=0,k[m]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(it/x),u.push(1-Q/M),z+=1}}for(let Q=0;Q<M;Q++)for(let H=0;H<x;H++){let it=f+H+I*Q,ct=f+H+I*(Q+1),J=f+(H+1)+I*(Q+1),ft=f+(H+1)+I*Q;c.push(it,ct,ft),c.push(ct,J,ft),G+=6}a.addGroup(d,G,D),d+=G,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_s=class i extends ge{constructor(t=1,e=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:r,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+s,A=r+1,p=new B,m=new B;for(let v=0;v<=g;v++){let w=0,y=0,T=0,b=0;if(v<=n){let D=v/n,P=D*Math.PI/2;y=-h-t*Math.cos(P),T=t*Math.sin(P),b=-t*Math.cos(P),w=D*u}else if(v<=n+s){let D=(v-n)/s;y=-h+D*e,T=t,b=0,w=u+D*f}else{let D=(v-n-s)/n,P=D*Math.PI/2;y=h+t*Math.sin(P),T=t*Math.cos(P),b=t*Math.sin(P),w=u+f+D*u}let x=Math.max(0,Math.min(1,w/d)),M=0;v===0?M=.5/r:v===g&&(M=-.5/r);for(let D=0;D<=r;D++){let P=D/r,N=P*Math.PI*2,C=Math.sin(N),F=Math.cos(N);m.x=-T*F,m.y=y,m.z=T*C,a.push(m.x,m.y,m.z),p.set(-T*F,b,T*C),p.normalize(),c.push(p.x,p.y,p.z),l.push(P+M,x)}if(v>0){let D=(v-1)*A;for(let P=0;P<r;P++){let N=D+P,C=D+P+1,F=v*A+P,U=v*A+P+1;o.push(N,C,F),o.push(C,U,F)}}}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Gr=class i extends ge{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new B,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*r;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},yn=class i extends ge{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,A=[],p=n/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function v(){let y=new B,T=new B,b=0,x=(e-t)/n;for(let M=0;M<=s;M++){let D=[],P=M/s,N=P*(e-t)+t;for(let C=0;C<=r;C++){let F=C/r,U=F*c+a,I=Math.sin(U),O=Math.cos(U);T.x=N*I,T.y=-P*n+p,T.z=N*O,u.push(T.x,T.y,T.z),y.set(I,x,O).normalize(),f.push(y.x,y.y,y.z),d.push(F,1-P),D.push(g++)}A.push(D)}for(let M=0;M<r;M++)for(let D=0;D<s;D++){let P=A[D][M],N=A[D+1][M],C=A[D+1][M+1],F=A[D][M+1];(t>0||D!==0)&&(h.push(P,N,F),b+=3),(e>0||D!==s-1)&&(h.push(N,C,F),b+=3)}l.addGroup(m,b,0),m+=b}function w(y){let T=g,b=new ot,x=new B,M=0,D=y===!0?t:e,P=y===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,p*P,0),f.push(0,P,0),d.push(.5,.5),g++;let N=g;for(let C=0;C<=r;C++){let U=C/r*c+a,I=Math.cos(U),O=Math.sin(U);x.x=D*O,x.y=p*P,x.z=D*I,u.push(x.x,x.y,x.z),f.push(0,P,0),b.x=I*.5+.5,b.y=O*.5*P+.5,d.push(b.x,b.y),g++}for(let C=0;C<r;C++){let F=T+C,U=N+C;y===!0?h.push(U,U+1,F):h.push(U+1,U,F),M+=3}l.addGroup(m,M,y===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ot:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,r=[],s=[],o=[],a=new B,c=new Se;for(let d=0;d<=t;d++){let g=d/t;r[d]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ae(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(ae(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends Un{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},la=class extends Wr{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kc(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Xu=new B,Ju=new B,$l=new kc,tc=new kc,ec=new kc,un=class extends Un{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new B){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Ju.subVectors(r[0],r[1]).add(r[0]),l=Ju);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Xu.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Xu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),A=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);A<1e-4&&(A=1),g<1e-4&&(g=A),p<1e-4&&(p=A),$l.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,A,p),tc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,A,p),ec.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,A,p)}else this.curveType==="catmullrom"&&($l.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),tc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ec.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set($l.calc(c),tc.calc(c),ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new B().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zu(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Cd(i,t){let e=1-i;return e*e*t}function Id(i,t){return 2*(1-i)*i*t}function Dd(i,t){return i*i*t}function As(i,t,e,n){return Cd(i,t)+Id(i,e)+Dd(i,n)}function Nd(i,t){let e=1-i;return e*e*e*t}function _d(i,t){let e=1-i;return 3*e*e*i*t}function Ld(i,t){return 3*(1-i)*i*i*t}function Bd(i,t){return i*i*i*t}function xs(i,t,e,n,r){return Nd(i,t)+_d(i,e)+Ld(i,n)+Bd(i,r)}var Ls=class extends Un{constructor(t=new ot,e=new ot,n=new ot,r=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ot){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,r.x,s.x,o.x,a.x),xs(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vi=class extends Un{constructor(t=new B,e=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new B){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xs(t,r.x,s.x,o.x,a.x),xs(t,r.y,s.y,o.y,a.y),xs(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bs=class extends Un{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Un{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hs=class extends Un{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(As(t,r.x,s.x,o.x),As(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends Un{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(As(t,r.x,s.x,o.x),As(t,r.y,s.y,o.y),As(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nr=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Zu(a,c.x,l.x,h.x,u.x),Zu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new ot().fromArray(r))}return this}},ua=Object.freeze({__proto__:null,ArcCurve:la,CatmullRomCurve3:un,CubicBezierCurve:Ls,CubicBezierCurve3:vi,EllipseCurve:Wr,LineCurve:Bs,LineCurve3:ca,QuadraticBezierCurve:Hs,QuadraticBezierCurve3:Ks,SplineCurve:nr}),ha=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ua[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new ua[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ir=class extends ha{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Bs(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new Hs(this.currentPoint.clone(),new ot(t,e),new ot(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new Ls(this.currentPoint.clone(),new ot(t,e),new ot(n,r),new ot(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new nr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new Wr(t,e,n,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rr=class extends ir{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new ir().fromJSON(r))}return this}};function Hd(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Zh(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Vd(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<r;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Os(s,o,e,a,c,l,0),o}function Zh(i,t,e,n,r){let s;if(r===tp(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Qu(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Qu(o/n|0,i[o],i[o+1],s);return s&&qr(s,s.next)&&(ks(s),s=s.next),s}function sr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qr(e,e.next)||Le(e.prev,e,e.next)===0)){if(ks(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Os(i,t,e,n,r,s,o){if(!i)return;!o&&s&&Xd(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Od(i,n,r,s):Kd(i)){t.push(c.i,i.i,l.i),ks(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=zd(sr(i),t),Os(i,t,e,n,r,s,2)):o===2&&kd(i,t,e,n,r,s):Os(sr(i),t,e,n,r,s,1);break}}}function Kd(i){let t=i.prev,e=i,n=i.next;if(Le(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&gs(r,a,s,c,o,l,g.x,g.y)&&Le(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Od(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Le(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),A=Math.max(a,c,l),p=Math.max(h,u,f),m=lc(d,g,t,e,n),v=lc(A,p,t,e,n),w=i.prevZ,y=i.nextZ;for(;w&&w.z>=m&&y&&y.z<=v;){if(w.x>=d&&w.x<=A&&w.y>=g&&w.y<=p&&w!==r&&w!==o&&gs(a,h,c,u,l,f,w.x,w.y)&&Le(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=d&&y.x<=A&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&gs(a,h,c,u,l,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=A&&w.y>=g&&w.y<=p&&w!==r&&w!==o&&gs(a,h,c,u,l,f,w.x,w.y)&&Le(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=A&&y.y>=g&&y.y<=p&&y!==r&&y!==o&&gs(a,h,c,u,l,f,y.x,y.y)&&Le(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zd(i,t){let e=i;do{let n=e.prev,r=e.next.next;!qr(n,r)&&Yh(n,e,e.next,r)&&zs(n,r)&&zs(r,n)&&(t.push(n.i,e.i,r.i),ks(e),ks(e.next),e=i=r),e=e.next}while(e!==i);return sr(e)}function kd(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qd(o,a)){let c=$h(o,a);o=sr(o,o.next),c=sr(c,c.next),Os(o,t,e,n,r,s,0),Os(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Vd(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Zh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Zd(l))}r.sort(Gd);for(let s=0;s<r.length;s++)e=Wd(r[s],e);return e}function Gd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Wd(i,t){let e=qd(i,t);if(!e)return t;let n=$h(e,i);return sr(n,n.next),sr(e,e.next)}function qd(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(qr(i,e))return e;do{if(qr(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>s&&(s=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Qh(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let u=Math.abs(r-e.y)/(n-e.x);zs(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&jd(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function jd(i,t){return Le(i.prev,i,t.prev)<0&&Le(t.next,i,i.next)<0}function Xd(i,t,e,n){let r=i;do r.z===0&&(r.z=lc(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Jd(r)}function Jd(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function lc(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qh(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function gs(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&Qh(i,t,e,n,r,s,o,a)}function Qd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yd(i,t)&&(zs(i,t)&&zs(t,i)&&$d(i,t)&&(Le(i.prev,i,t.prev)||Le(i,t.prev,t))||qr(i,t)&&Le(i.prev,i,i.next)>0&&Le(t.prev,t,t.next)>0)}function Le(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qr(i,t){return i.x===t.x&&i.y===t.y}function Yh(i,t,e,n){let r=ko(Le(i,t,e)),s=ko(Le(i,t,n)),o=ko(Le(e,n,i)),a=ko(Le(e,n,t));return!!(r!==s&&o!==a||r===0&&zo(i,e,t)||s===0&&zo(i,n,t)||o===0&&zo(e,i,n)||a===0&&zo(e,t,n))}function zo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ko(i){return i>0?1:i<0?-1:0}function Yd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return Le(i.prev,i,i.next)<0?Le(i,t,i.next)>=0&&Le(i,i.prev,t)>=0:Le(i,t,i.prev)<0||Le(i,i.next,t)<0}function $d(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $h(i,t){let e=cc(i.i,i.x,i.y),n=cc(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Qu(i,t,e,n){let r=cc(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ks(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tp(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var uc=class{static triangulate(t,e,n=2){return Hd(t,e,n)}},Ni=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];Yu(t),$u(n,t);let o=t.length;e.forEach(Yu);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,$u(n,e[c]);let a=uc.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Yu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vs=class i extends ge{constructor(t=new rr([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new $t(r,3)),this.setAttribute("uv",new $t(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ep,w,y=!1,T,b,x,M;if(m){w=m.getSpacedPoints(h),y=!0,f=!1;let nt=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,nt),b=new B,x=new B,M=new B}f||(p=0,d=0,g=0,A=0);let D=a.extractPoints(l),P=D.shape,N=D.holes;if(!Ni.isClockWise(P)){P=P.reverse();for(let nt=0,gt=N.length;nt<gt;nt++){let mt=N[nt];Ni.isClockWise(mt)&&(N[nt]=mt.reverse())}}function F(nt){let mt=10000000000000001e-36,V=nt[0];for(let q=1;q<=nt.length;q++){let at=q%nt.length,Y=nt[at],St=Y.x-V.x,Nt=Y.y-V.y,Zt=St*St+Nt*Nt,L=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(V.x),Math.abs(V.y)),be=mt*L*L;if(Zt<=be){nt.splice(at,1),q--;continue}V=Y}}F(P),N.forEach(F);let U=N.length,I=P;for(let nt=0;nt<U;nt++){let gt=N[nt];P=P.concat(gt)}function O(nt,gt,mt){return gt||jt("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(gt,mt)}let z=P.length;function G(nt,gt,mt){let V,q,at,Y=nt.x-gt.x,St=nt.y-gt.y,Nt=mt.x-nt.x,Zt=mt.y-nt.y,L=Y*Y+St*St,be=Y*Zt-St*Nt;if(Math.abs(be)>Number.EPSILON){let Xt=Math.sqrt(L),fe=Math.sqrt(Nt*Nt+Zt*Zt),At=gt.x-St/Xt,pe=gt.y+Y/Xt,Ht=mt.x-Zt/fe,kt=mt.y+Nt/fe,E=((Ht-At)*Zt-(kt-pe)*Nt)/(Y*Zt-St*Nt);V=At+Y*E-nt.x,q=pe+St*E-nt.y;let S=V*V+q*q;if(S<=2)return new ot(V,q);at=Math.sqrt(S/2)}else{let Xt=!1;Y>Number.EPSILON?Nt>Number.EPSILON&&(Xt=!0):Y<-Number.EPSILON?Nt<-Number.EPSILON&&(Xt=!0):Math.sign(St)===Math.sign(Zt)&&(Xt=!0),Xt?(V=-St,q=Y,at=Math.sqrt(L)):(V=Y,q=St,at=Math.sqrt(L/2))}return new ot(V/at,q/at)}let k=[];for(let nt=0,gt=I.length,mt=gt-1,V=nt+1;nt<gt;nt++,mt++,V++)mt===gt&&(mt=0),V===gt&&(V=0),k[nt]=G(I[nt],I[mt],I[V]);let Q=[],H,it=k.concat();for(let nt=0,gt=U;nt<gt;nt++){let mt=N[nt];H=[];for(let V=0,q=mt.length,at=q-1,Y=V+1;V<q;V++,at++,Y++)at===q&&(at=0),Y===q&&(Y=0),H[V]=G(mt[V],mt[at],mt[Y]);Q.push(H),it=it.concat(H)}let ct;if(p===0)ct=Ni.triangulateShape(I,N);else{let nt=[],gt=[];for(let mt=0;mt<p;mt++){let V=mt/p,q=d*Math.cos(V*Math.PI/2),at=g*Math.sin(V*Math.PI/2)+A;for(let Y=0,St=I.length;Y<St;Y++){let Nt=O(I[Y],k[Y],at);Dt(Nt.x,Nt.y,-q),V===0&&nt.push(Nt)}for(let Y=0,St=U;Y<St;Y++){let Nt=N[Y];H=Q[Y];let Zt=[];for(let L=0,be=Nt.length;L<be;L++){let Xt=O(Nt[L],H[L],at);Dt(Xt.x,Xt.y,-q),V===0&&Zt.push(Xt)}V===0&&gt.push(Zt)}}ct=Ni.triangulateShape(nt,gt)}let J=ct.length,ft=g+A;for(let nt=0;nt<z;nt++){let gt=f?O(P[nt],it[nt],ft):P[nt];y?(x.copy(T.normals[0]).multiplyScalar(gt.x),b.copy(T.binormals[0]).multiplyScalar(gt.y),M.copy(w[0]).add(x).add(b),Dt(M.x,M.y,M.z)):Dt(gt.x,gt.y,0)}for(let nt=1;nt<=h;nt++)for(let gt=0;gt<z;gt++){let mt=f?O(P[gt],it[gt],ft):P[gt];y?(x.copy(T.normals[nt]).multiplyScalar(mt.x),b.copy(T.binormals[nt]).multiplyScalar(mt.y),M.copy(w[nt]).add(x).add(b),Dt(M.x,M.y,M.z)):Dt(mt.x,mt.y,u/h*nt)}for(let nt=p-1;nt>=0;nt--){let gt=nt/p,mt=d*Math.cos(gt*Math.PI/2),V=g*Math.sin(gt*Math.PI/2)+A;for(let q=0,at=I.length;q<at;q++){let Y=O(I[q],k[q],V);Dt(Y.x,Y.y,u+mt)}for(let q=0,at=N.length;q<at;q++){let Y=N[q];H=Q[q];for(let St=0,Nt=Y.length;St<Nt;St++){let Zt=O(Y[St],H[St],V);y?Dt(Zt.x,Zt.y+w[h-1].y,w[h-1].x+mt):Dt(Zt.x,Zt.y,u+mt)}}}ut(),Et();function ut(){let nt=r.length/3;if(f){let gt=0,mt=z*gt;for(let V=0;V<J;V++){let q=ct[V];oe(q[2]+mt,q[1]+mt,q[0]+mt)}gt=h+p*2,mt=z*gt;for(let V=0;V<J;V++){let q=ct[V];oe(q[0]+mt,q[1]+mt,q[2]+mt)}}else{for(let gt=0;gt<J;gt++){let mt=ct[gt];oe(mt[2],mt[1],mt[0])}for(let gt=0;gt<J;gt++){let mt=ct[gt];oe(mt[0]+z*h,mt[1]+z*h,mt[2]+z*h)}}n.addGroup(nt,r.length/3-nt,0)}function Et(){let nt=r.length/3,gt=0;lt(I,gt),gt+=I.length;for(let mt=0,V=N.length;mt<V;mt++){let q=N[mt];lt(q,gt),gt+=q.length}n.addGroup(nt,r.length/3-nt,1)}function lt(nt,gt){let mt=nt.length;for(;--mt>=0;){let V=mt,q=mt-1;q<0&&(q=nt.length-1);for(let at=0,Y=h+p*2;at<Y;at++){let St=z*at,Nt=z*(at+1),Zt=gt+V+St,L=gt+q+St,be=gt+q+Nt,Xt=gt+V+Nt;zt(Zt,L,be,Xt)}}}function Dt(nt,gt,mt){c.push(nt),c.push(gt),c.push(mt)}function oe(nt,gt,mt){qt(nt),qt(gt),qt(mt);let V=r.length/3,q=v.generateTopUV(n,r,V-3,V-2,V-1);Qt(q[0]),Qt(q[1]),Qt(q[2])}function zt(nt,gt,mt,V){qt(nt),qt(gt),qt(V),qt(gt),qt(mt),qt(V);let q=r.length/3,at=v.generateSideWallUV(n,r,q-6,q-3,q-2,q-1);Qt(at[0]),Qt(at[1]),Qt(at[3]),Qt(at[1]),Qt(at[2]),Qt(at[3])}function qt(nt){r.push(c[nt*3+0]),r.push(c[nt*3+1]),r.push(c[nt*3+2])}function Qt(nt){s.push(nt.x),s.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return np(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new ua[r.type]().fromJSON(r)),new i(n,t.options)}},ep={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],h=t[r*3+1];return[new ot(s,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[r*3],d=t[r*3+1],g=t[r*3+2],A=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(f,1-g),new ot(A,1-m)]:[new ot(a,1-c),new ot(h,1-u),new ot(d,1-g),new ot(p,1-m)]}};function np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var or=class i extends ge{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=ae(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,u=new B,f=new ot,d=new B,g=new B,A=new B,p=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,A.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:A.normalize(),c.push(A.x,A.y,A.z);break;default:p=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=A.x,d.y+=A.y,d.z+=A.z,d.normalize(),c.push(d.x,d.y,d.z),A.copy(g)}for(let v=0;v<=e;v++){let w=n+v*h*r,y=Math.sin(w),T=Math.cos(w);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*T,o.push(u.x,u.y,u.z),f.x=v/e,f.y=b/(t.length-1),a.push(f.x,f.y);let x=c[3*b+0]*y,M=c[3*b+1],D=c[3*b+0]*T;l.push(x,M,D)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let y=w+v*t.length,T=y,b=y+t.length,x=y+t.length+1,M=y+1;s.push(T,b,M),s.push(x,M,b)}this.setIndex(s),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Qe=class i extends ge{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],A=[],p=[];for(let m=0;m<h;m++){let v=m*f-o;for(let w=0;w<l;w++){let y=w*u-s;g.push(y,-v,0),A.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let w=v+l*m,y=v+l*(m+1),T=v+1+l*(m+1),b=v+1+l*m;d.push(w,y,b),d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(A,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var En=class i extends ge{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new B,f=new B,d=[],g=[],A=[],p=[];for(let m=0;m<=n;m++){let v=[],w=m/n,y=o+w*a,T=t*Math.cos(y),b=Math.sqrt(t*t-T*T),x=0;m===0&&o===0?x=.5/e:m===n&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let D=M/e,P=r+D*s;u.x=-b*Math.cos(P),u.y=T,u.z=b*Math.sin(P),g.push(u.x,u.y,u.z),f.copy(u).normalize(),A.push(f.x,f.y,f.z),p.push(D+x,1-w),v.push(l++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=h[m][v+1],y=h[m][v],T=h[m+1][v],b=h[m+1][v+1];(m!==0||o>0)&&d.push(w,y,b),(m!==n-1||c<Math.PI)&&d.push(y,T,b)}this.setIndex(d),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(A,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Sn=class i extends ge{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),r=Math.floor(r);let c=[],l=[],h=[],u=[],f=new B,d=new B,g=new B;for(let A=0;A<=n;A++){let p=o+A/n*a;for(let m=0;m<=r;m++){let v=m/r*s;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(m/r),u.push(A/n)}}for(let A=1;A<=n;A++)for(let p=1;p<=r;p++){let m=(r+1)*A+p-1,v=(r+1)*(A-1)+p-1,w=(r+1)*(A-1)+p,y=(r+1)*A+p;c.push(m,v,y),c.push(v,w,y)}this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ar=class i extends ge{constructor(t=new Ks(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new ot,h=new B,u=[],f=[],d=[],g=[];A(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function A(){for(let w=0;w<e;w++)p(w);p(s===!1?e:0),v(),m()}function p(w){h=t.getPointAt(w/e,h);let y=o.normals[w],T=o.binormals[w];for(let b=0;b<=r;b++){let x=b/r*Math.PI*2,M=Math.sin(x),D=-Math.cos(x);c.x=D*y.x+M*T.x,c.y=D*y.y+M*T.y,c.z=D*y.z+M*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let w=1;w<=e;w++)for(let y=1;y<=r;y++){let T=(r+1)*(w-1)+(y-1),b=(r+1)*w+(y-1),x=(r+1)*w+y,M=(r+1)*(w-1)+y;g.push(T,b,M),g.push(b,x,M)}}function v(){for(let w=0;w<=e;w++)for(let y=0;y<=r;y++)l.x=w/e,l.y=y/r,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ua[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function pr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(th(r))r.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(th(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function hn(i){let t={};for(let e=0;e<i.length;e++){let n=pr(i[e]);for(let r in n)t[r]=n[r]}return t}function th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var oo={clone:pr,merge:hn},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=pr(t.uniforms),this.uniformsGroups=ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(r.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ne().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jr=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dl,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gs=class extends jr{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var da=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends Li{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case sc:s=t,a=2*e-n;break;case oc:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sc:o=t,c=2*n-e;break;case oc:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(r-e),A=g*g,p=A*g,m=-f*p+2*f*A-f*g,v=(1+f)*p+(-1.5-2*f)*A+(-.5+f)*g+1,w=(-1-d)*p+(1.5+d)*A+.5*g,y=d*p-d*A;for(let T=0;T!==a;++T)s[T]=m*o[h+T]+v*o[l+T]+w*o[c+T]+y*o[u+T];return s}},ga=class extends Li{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(r-e),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},Aa=class extends Li{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends Li{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(r-e),A=1-g;for(let p=0;p!==a;++p)s[p]=o[l+p]*A+o[c+p]*g;return s}let f=a*2,d=t-1;for(let g=0;g!==a;++g){let A=o[l+g],p=o[c+g],m=d*f+g*2,v=u[m],w=u[m+1],y=t*f+g*2,T=h[y],b=h[y+1],x=ap(n,e,v,T,r);s[g]=tf(x,A,w,b,p)}return s}};function tf(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function op(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function ap(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=tf(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let c=op(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Fn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fr(e,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fr(t.times,Array),values:Fr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Vo(t.settings)&&(n.settings={inTangents:Fr(t.settings.inTangents,Array),outTangents:Fr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vs:e=this.InterpolantFactoryMethodDiscrete;break;case na:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break;case ic:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return qo;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Vo(this.settings)&&(eh(this.settings.inTangents,t),eh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Vo(this.settings)&&(nh(this.settings.inTangents,t),nh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){jt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&ud(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qo,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let A=e[u+g];if(A!==e[f+g]||A!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Vo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function eh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=na;var Bi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=vs;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends Fn{constructor(t,e,n,r){super(t,e,n,r)}};va.prototype.ValueTypeName="color";var ya=class extends Fn{constructor(t,e,n,r){super(t,e,n,r)}};ya.prototype.ValueTypeName="number";var Sa=class extends Li{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)$n.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ws=class extends Fn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=vs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Fn{constructor(t,e,n,r){super(t,e,n,r)}};Ma.prototype.ValueTypeName="vector";var hc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(ih(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!ih(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ih(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ba=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ef=new ba,lr=class{constructor(t){this.manager=t!==void 0?t:ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},fc=class extends Error{constructor(t,e){super(t),this.response=e}},qs=class extends lr{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=hc.get(`file:${t}`);if(s!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0);return}if(fi[t]!==void 0){fi[t].push({onLoad:e,onProgress:n,onError:r});return}fi[t]=[],fi[t].push({onLoad:e,onProgress:n,onError:r});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Wt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=fi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,A=0,p=new ReadableStream({start(m){v();function v(){u.read().then(({done:w,value:y})=>{if(w)m.close();else{A+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:A,total:d});for(let b=0,x=h.length;b<x;b++){let M=h[b];M.onProgress&&M.onProgress(T)}m.enqueue(y),v()}},w=>{m.error(w)})}}});return new Response(p)}else throw new fc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(g=>d.decode(g))}}}).then(l=>{hc.add(`file:${t}`,l);let h=fi[t];delete fi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=fi[t];if(h===void 0)throw this.manager.itemError(t),l;delete fi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=class extends ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var nc=new Se,rh=new B,sh=new B,Xs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Go=new B,Wo=new $n,Zn=new B,Js=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Go,Wo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Go,Wo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Wo,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Di=new B,oh=new ot,ah=new ot,tn=class extends Js{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,oh,ah),e.subVectors(ah,oh)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cl*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dc=class extends Xs{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=bs*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Zs=class extends js{constructor(t,e,n=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new dc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},pc=class extends Xs{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},cr=class extends js{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Xr=class extends Js{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qs=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cr=-90,Ir=1,Jr=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tn(Cr,Ir,t,e);r.layers=this.layers,this.add(r);let s=new tn(Cr,Ir,t,e);s.layers=this.layers,this.add(s);let o=new tn(Cr,Ir,t,e);o.layers=this.layers,this.add(o);let a=new tn(Cr,Ir,t,e);a.layers=this.layers,this.add(a);let c=new tn(Cr,Ir,t,e);c.layers=this.layers,this.add(c);let l=new tn(Cr,Ir,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,r),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},wa=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gc="\\[\\]\\.:\\/",lp=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",cp="[^"+Gc.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",Wc),hp=/(WCOD+)?/.source.replace("WCOD",cp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),pp=new RegExp("^"+up+hp+fp+dp+"$"),mp=["material","materials","bones","map"],mc=class{constructor(t,e,n){let r=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lp,"")}static parseTrackName(t){let e=pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);mp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=mc;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sx=new Float32Array(1);var Qc=class Qc{constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};Qc.prototype.isMatrix2=!0;var gc=Qc,lh=new ot,Ta=class{constructor(t=new ot(1/0,1/0),e=new ot(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=lh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,lh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Ys=class{constructor(){this.type="ShapePath",this.color=new pt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new ir,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,r){return this.currentPath.quadraticCurveTo(t,e,n,r),this}bezierCurveTo(t,e,n,r,s,o){return this.currentPath.bezierCurveTo(t,e,n,r,s,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(c,l){let h=!1,u=l.length;for(let f=0,d=u-1;f<u;d=f++){let g=l[f],A=l[d];g.y>c.y!=A.y>c.y&&c.x<(A.x-g.x)*(c.y-g.y)/(A.y-g.y)+g.x&&(h=!h)}return h}function e(c,l){let h=l.getCenter(new ot);if(t(h,c))return h;let u=h.y,f=[],d=c.length;for(let g=0;g<d;g++){let A=c[g],p=c[(g+1)%d];if(A.y>u!=p.y>u){let m=A.x+(u-A.y)*(p.x-A.x)/(p.y-A.y);f.push(m)}}return f.length>1&&(f.sort((g,A)=>g-A),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Wt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let r=n==="nonzero"?(c=>c!==0):(c=>(c&1)!==0),s=[];for(let c of this.subPaths){let l=c.getPoints();if(l.length<3)continue;let h=Ni.area(l);if(h===0)continue;let u=new Ta;for(let f=0;f<l.length;f++)u.expandByPoint(l[f]);s.push({subPath:c,points:l,boundingBox:u,interiorPoint:e(l,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}s.sort((c,l)=>l.absArea-c.absArea);for(let c=0;c<s.length;c++){let l=s[c],h=0;for(let u=c-1;u>=0;u--){let f=s[u];if(f.boundingBox.containsBox(l.boundingBox)&&t(l.interiorPoint,f.points)){l.container=f.exclude?f.container:f,h=f.winding,l.winding+=h;break}}r(l.winding)===r(h)&&(l.exclude=!0)}for(let c of s)c.exclude||(c.role=c.container===null||c.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let c of s){if(c.exclude||c.role!=="outer")continue;let l=new rr;l.curves=c.subPath.curves,o.push(l),a.set(c,l)}for(let c of s){if(c.exclude||c.role!=="hole")continue;let l=a.get(c.container);if(!l)continue;let h=new ir;h.curves=c.subPath.curves,l.holes.push(h)}return o}};function qc(i,t,e,n){let r=gp(n);switch(e){case _c:return i*t;case Da:return i*t/r.components*r.byteLength;case Na:return i*t/r.components*r.byteLength;case Oi:return i*t*2/r.components*r.byteLength;case _a:return i*t*2/r.components*r.byteLength;case Lc:return i*t*3/r.components*r.byteLength;case In:return i*t*4/r.components*r.byteLength;case La:return i*t*4/r.components*r.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ha:case Oa:return Math.max(i,16)*Math.max(t,8)/4;case Ba:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case za:case ka:case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:case ro:case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case al:case ll:case cl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case so:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gp(i){switch(i){case Mn:case Cc:return{byteLength:1,components:1};case $r:case Ic:case rn:return{byteLength:2,components:1};case Ca:case Ia:return{byteLength:2,components:4};case Cn:case Fa:case bn:return{byteLength:4,components:1};case Dc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function wf(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Mp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],A=u[d];A.start<=g.start+g.count+1?g.count=Math.max(g.count,A.start+A.count-g.start):(++f,u[f]=A)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let A=u[d];i.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Cp=`#ifdef USE_BATCHING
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Bp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qp=`#define PI 3.141592653589793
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
} // validated`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,A0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,S0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,I0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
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
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Km=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,km=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Gm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,qm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,Jm=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,eg=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:bp,alphahash_pars_fragment:wp,alphamap_fragment:Tp,alphamap_pars_fragment:Rp,alphatest_fragment:Pp,alphatest_pars_fragment:Up,aomap_fragment:Ep,aomap_pars_fragment:Fp,batching_pars_vertex:Cp,batching_vertex:Ip,begin_vertex:Dp,beginnormal_vertex:Np,bsdfs:_p,iridescence_fragment:Lp,bumpmap_pars_fragment:Bp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Kp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:zp,color_fragment:kp,color_pars_fragment:Vp,color_pars_vertex:Gp,color_vertex:Wp,common:qp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Xp,displacementmap_vertex:Jp,emissivemap_fragment:Zp,emissivemap_pars_fragment:Qp,colorspace_fragment:Yp,colorspace_pars_fragment:$p,envmap_fragment:t0,envmap_common_pars_fragment:e0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:r0,fog_vertex:s0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:u0,lights_lambert_fragment:h0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:A0,lights_phong_pars_fragment:x0,lights_physical_fragment:v0,lights_physical_pars_fragment:y0,lights_fragment_begin:S0,lights_fragment_maps:M0,lights_fragment_end:b0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:U0,map_fragment:E0,map_pars_fragment:F0,map_particle_fragment:C0,map_particle_pars_fragment:I0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:N0,morphinstance_vertex:_0,morphcolor_vertex:L0,morphnormal_vertex:B0,morphtarget_pars_vertex:H0,morphtarget_vertex:K0,normal_fragment_begin:O0,normal_fragment_maps:z0,normal_pars_fragment:k0,normal_pars_vertex:V0,normal_vertex:G0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:j0,clearcoat_pars_fragment:X0,iridescence_pars_fragment:J0,opaque_fragment:Z0,packing:Q0,premultiplied_alpha_fragment:Y0,project_vertex:$0,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:sm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:lm,skinning_pars_vertex:cm,skinning_vertex:um,skinnormal_vertex:hm,specularmap_fragment:fm,specularmap_pars_fragment:dm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:Am,uv_pars_fragment:xm,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Sm,background_vert:Mm,background_frag:bm,backgroundCube_vert:wm,backgroundCube_frag:Tm,cube_vert:Rm,cube_frag:Pm,depth_vert:Um,depth_frag:Em,distance_vert:Fm,distance_frag:Cm,equirect_vert:Im,equirect_frag:Dm,linedashed_vert:Nm,linedashed_frag:_m,meshbasic_vert:Lm,meshbasic_frag:Bm,meshlambert_vert:Hm,meshlambert_frag:Km,meshmatcap_vert:Om,meshmatcap_frag:zm,meshnormal_vert:km,meshnormal_frag:Vm,meshphong_vert:Gm,meshphong_frag:Wm,meshphysical_vert:qm,meshphysical_frag:jm,meshtoon_vert:Xm,meshtoon_frag:Jm,points_vert:Zm,points_frag:Qm,shadow_vert:Ym,shadow_frag:$m,sprite_vert:tg,sprite_frag:eg},Ct={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},ii={basic:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:hn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:hn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:hn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new pt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:hn([Ct.points,Ct.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:hn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:hn([Ct.common,Ct.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:hn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:hn([Ct.sprite,Ct.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:hn([Ct.common,Ct.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:hn([Ct.lights,Ct.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ii.physical={uniforms:hn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var ml={r:0,b:0,g:0},ng=new Se,Tf=new Jt;Tf.set(-1,0,0,0,1,0,0,0,1);function ig(i,t,e,n,r,s){let o=new pt(0),a=r===!0?0:1,c,l,h=null,u=0,f=null;function d(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let y=v.backgroundBlurriness>0;w=t.get(w,y)}return w}function g(v){let w=!1,y=d(v);y===null?p(o,a):y&&y.isColor&&(p(y,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(v,w){let y=d(w);y&&y.isCubeTexture?(l===void 0&&(l=new re(new nn(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:pr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tf),l.material.toneMapped=he.getTransfer(y.colorSpace)!==ye,(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new re(new Qe(2,2),new de({name:"BackgroundMaterial",uniforms:pr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=he.getTransfer(y.colorSpace)!==ye,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,w){v.getRGB(ml,Vc(i)),e.buffers.color.setClear(ml.r,ml.g,ml.b,w,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:A,dispose:m}}function rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(N,C,F,U,I){let O=!1,z=u(N,U,F,C);s!==z&&(s=z,l(s.object)),O=d(N,U,F,I),O&&g(N,U,F,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,y(N,C,F,U),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,C,F,U){let I=U.wireframe===!0,O=n[C.id];O===void 0&&(O={},n[C.id]=O);let z=N.isInstancedMesh===!0?N.id:0,G=O[z];G===void 0&&(G={},O[z]=G);let k=G[F.id];k===void 0&&(k={},G[F.id]=k);let Q=k[I];return Q===void 0&&(Q=f(c()),k[I]=Q),Q}function f(N){let C=[],F=[],U=[];for(let I=0;I<e;I++)C[I]=0,F[I]=0,U[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:U,object:N,attributes:{},index:null}}function d(N,C,F,U){let I=s.attributes,O=C.attributes,z=0,G=F.getAttributes();for(let k in G)if(G[k].location>=0){let H=I[k],it=O[k];if(it===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(it=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(it=N.instanceColor)),H===void 0||H.attribute!==it||it&&H.data!==it.data)return!0;z++}return s.attributesNum!==z||s.index!==U}function g(N,C,F,U){let I={},O=C.attributes,z=0,G=F.getAttributes();for(let k in G)if(G[k].location>=0){let H=O[k];H===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(H=N.instanceColor));let it={};it.attribute=H,H&&H.data&&(it.data=H.data),I[k]=it,z++}s.attributes=I,s.attributesNum=z,s.index=U}function A(){let N=s.newAttributes;for(let C=0,F=N.length;C<F;C++)N[C]=0}function p(N){m(N,0)}function m(N,C){let F=s.newAttributes,U=s.enabledAttributes,I=s.attributeDivisors;F[N]=1,U[N]===0&&(i.enableVertexAttribArray(N),U[N]=1),I[N]!==C&&(i.vertexAttribDivisor(N,C),I[N]=C)}function v(){let N=s.newAttributes,C=s.enabledAttributes;for(let F=0,U=C.length;F<U;F++)C[F]!==N[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function w(N,C,F,U,I,O,z){z===!0?i.vertexAttribIPointer(N,C,F,I,O):i.vertexAttribPointer(N,C,F,U,I,O)}function y(N,C,F,U){A();let I=U.attributes,O=F.getAttributes(),z=C.defaultAttributeValues;for(let G in O){let k=O[G];if(k.location>=0){let Q=I[G];if(Q===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let H=Q.normalized,it=Q.itemSize,ct=t.get(Q);if(ct===void 0)continue;let J=ct.buffer,ft=ct.type,ut=ct.bytesPerElement,Et=ft===i.INT||ft===i.UNSIGNED_INT||Q.gpuType===Fa;if(Q.isInterleavedBufferAttribute){let lt=Q.data,Dt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,oe=Q.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let zt=0;zt<k.locationSize;zt++)m(k.location+zt,lt.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<k.locationSize;zt++)p(k.location+zt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let zt=0;zt<k.locationSize;zt++)w(k.location+zt,it/k.locationSize,ft,H,Dt*ut,(oe+it/k.locationSize*zt)*ut,Et)}else{if(Q.isInstancedBufferAttribute){for(let lt=0;lt<k.locationSize;lt++)m(k.location+lt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let lt=0;lt<k.locationSize;lt++)w(k.location+lt,it/k.locationSize,ft,H,it*ut,it/k.locationSize*lt*ut,Et)}}else if(z!==void 0){let H=z[G];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(k.location,H);break;case 3:i.vertexAttrib3fv(k.location,H);break;case 4:i.vertexAttrib4fv(k.location,H);break;default:i.vertexAttrib1fv(k.location,H)}}}}v()}function T(){D();for(let N in n){let C=n[N];for(let F in C){let U=C[F];for(let I in U){let O=U[I];for(let z in O)h(O[z].object),delete O[z];delete U[I]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let C=n[N.id];for(let F in C){let U=C[F];for(let I in U){let O=U[I];for(let z in O)h(O[z].object),delete O[z];delete U[I]}}delete n[N.id]}function x(N){for(let C in n){let F=n[C];for(let U in F){let I=F[U];if(I[N.id]===void 0)continue;let O=I[N.id];for(let z in O)h(O[z].object),delete O[z];delete I[N.id]}}}function M(N){for(let C in n){let F=n[C],U=N.isInstancedMesh===!0?N.id:0,I=F[U];if(I!==void 0){for(let O in I){let z=I[O];for(let G in z)h(z[G].object),delete z[G];delete I[O]}delete F[U],Object.keys(F).length===0&&delete n[C]}}}function D(){P(),o=!0,s!==r&&(s=r,l(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:A,enableAttribute:p,disableUnusedAttributes:v}}function sg(i,t,e){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function og(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==In&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==bn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:A,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:T,samples:b}}function ag(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Wn,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,A=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!r||g===null||g.length===0||s&&!p)s?h(null):l();else{let v=s?0:n,w=v*4,y=m.clippingState||null;c.value=y,y=h(g,f,w,d);for(let T=0;T!==w;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let A=u!==null?u.length:0,p=null;if(A!==0){if(p=c.value,g!==!0||p===null){let m=d+A*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,y=d;w!==A;++w,y+=4)o.copy(u[w]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,p}}var co=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Is(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nn(5,5,5),s=new de({name:"CubemapFromEquirect",uniforms:pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:yi});s.uniforms.tEquirect.value=e;let o=new re(r,s),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=Ze),new Jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},nf=256,lg=3,cg=20,Rf=256,Pf=16,ug=3,hg=new B,fg=new pt,es=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new re(new nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=hg}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,A=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,A===null&&(t.background=c.getClearColor(fg));let p=new Jr(n,r,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,t.background=A,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,Wh(t))}_fromTexture(t,e){t.mapping===fr||t.mapping===Yr?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=rf(t,!1,!1),n=Math.log2(t)-lg;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===fr||t.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dg(),this._integrationMaterial=pg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Pf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ug)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Rf*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function rf(i,t,e){return new co(i,{minFilter:Si,generateMipmaps:t,type:rn,colorSpace:tr,depthBuffer:e})}function uo(i,t,e){return new de({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:An,blending:yi,depthTest:!1,depthWrite:!1})}function dg(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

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
	`)}function pg(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pf}},`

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
	`)}function mg(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cg}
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
	`)}function sf(){return uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gg(i){let t=new WeakMap,e=new WeakMap,n=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Pa||d===Ua)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let A=new co(g.height);return A.fromEquirectangularTexture(i,f),t.set(f,A),f.addEventListener("dispose",l),a(A.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Pa||d===Ua,A=d===fr||d===Yr;if(g||A){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new es(i)),p=g?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let v=f.image;return g&&v&&v.height>0||A&&v&&c(v)?(n===null&&(n=new es(i)),p=g?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===Pa?f.mapping=fr:d===Ua&&(f.mapping=Yr),f}function c(f){let d=0,g=6;for(let A=0;A<g;A++)f[A]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:u}}function Ag(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&$i("WebGLRenderer: "+n+" extension not supported."),r}}}function xg(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);let A=s.get(g);A&&(t.remove(A),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,A){return r[A.id]!==void 0||(A.addEventListener("dispose",a),r[A.id]=new WeakRef(A),o.register(A,A.id,A),e.memory.geometries++),A}function h(g){let A=g.attributes;for(let p in A)t.update(A[p],i.ARRAY_BUFFER)}function u(g){let A=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=A!==null?A.array.length:p.array.length/3-1,w=p.count>=65535?Us:Ps,y=new w(Math.ceil(v/3)*6,1),T=y.array;if(A!==null){let x=A.array;m=A.version;for(let M=0,D=0;M<v;M+=3){let P=x[M+0],N=x[M+1],C=x[M+2];T[D++]=P,T[D++]=N,T[D++]=N,T[D++]=C,T[D++]=C,T[D++]=P}}else{m=p.version;for(let x=0,M=0;x<v;x+=3){let D=x+0,P=x+1,N=x+2;T[M++]=D,T[M++]=P,T[M++]=P,T[M++]=N,T[M++]=N,T[M++]=D}}y.version=m;let b=s.get(g);b&&t.remove(b),s.set(g,y)}function f(g){let A=s.get(g);if(A){let p=g.index;p!==null&&A.version<p.version&&u(g)}else u(g);return s.get(g)}function d(){for(let g in r){let A=r[g].deref();A!==void 0&&c(A)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function vg(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,s,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,s,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,u,0,d);let A=0;for(let p=0;p<d;p++)A+=f[p];e.update(A,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function yg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:jt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Sg(i,t,e){let n=new WeakMap,r=new Ne;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),A===!0&&(w=3);let y=a.attributes.position.count*w,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*T*4*u),x=new ws(b,y,T,u);x.type=bn,x.needsUpdate=!0;let M=w*4;for(let P=0;P<u;P++){let N=p[P],C=m[P],F=v[P],U=y*T*4*P;for(let I=0;I<N.count;I++){let O=I*M;d===!0&&(r.fromBufferAttribute(N,I),b[U+O+0]=r.x,b[U+O+1]=r.y,b[U+O+2]=r.z,b[U+O+3]=0),g===!0&&(r.fromBufferAttribute(C,I),b[U+O+4]=r.x,b[U+O+5]=r.y,b[U+O+6]=r.z,b[U+O+7]=0),A===!0&&(r.fromBufferAttribute(F,I),b[U+O+8]=r.x,b[U+O+9]=r.y,b[U+O+10]=r.z,b[U+O+11]=F.itemSize===4?r.w:1)}}f={count:u,texture:x,size:new ot(y,T)},n.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let A=0;A<l.length;A++)d+=l[A];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Mg(i,t,e,n,r){let s=new WeakMap;function o(l){let h=r.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var bg={[bc]:"LINEAR_TONE_MAPPING",[wc]:"REINHARD_TONE_MAPPING",[Tc]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Ec]:"NEUTRAL_TONE_MAPPING",[Pc]:"CUSTOM_TONE_MAPPING"};function wg(i,t,e,n,r,s){let o=new Be(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ge;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new re(h,u),d=new Xr(-1,1,1,-1,0,1),g=null,A=null,p=!1,m,v=null,w=[],y=!1;this.setSize=function(T,b){o.setSize(T,b),a!==null&&a.setSize(T,b),c!==null&&c.setSize(T,b);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(T,b)}},this.setEffects=function(T){w=T,y=w.length>0&&w[0].isRenderPass===!0;let b=o.width,x=o.height;w.length>0&&a===null&&(a=new Be(b,x,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new Be(b,x,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&w.some(D=>D.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new jn(b,x),s===!0&&(l.format=Mi,l.type=dr)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let D=0;D<w.length;D++){let P=w[D];P.setSize&&P.setSize(b,x),M&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(T,b){if(p||T.toneMapping===Bn&&w.length===0)return!1;if(v=b,b!==null){let x=b.width,M=b.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=Bn,!0},this.hasRenderPass=function(){return y},this.end=function(T,b){T.toneMapping=m,p=!0;let x=o,M=a;for(let D=0;D<w.length;D++){let P=w[D];P.enabled!==!1&&(P.render(T,M,x,b),P.needsSwap!==!1&&(x=M,M=M===a?c:a))}if(g!==T.outputColorSpace||A!==T.toneMapping){g=T.outputColorSpace,A=T.toneMapping,u.defines={},he.getTransfer(g)===ye&&(u.defines.SRGB_TRANSFER="");let D=bg[A];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(f,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Uf=new en,Ef=new jn(1,1),Ff=new Ds(1),Cf=new ws,If=new sa,Df=new Is,af=[],lf=[],cf=new Float32Array(16),uf=new Float32Array(9),hf=new Float32Array(4);function ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=af[r];if(s===void 0&&(s=new Float32Array(r),af[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xl(i,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function Pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function Ug(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function Eg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;hf.set(n),i.uniformMatrix2fv(this.addr,!1,hf),We(e,n)}}function Fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),We(e,n)}}function Cg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ge(e,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),We(e,n)}}function Ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function Ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function Lg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function vl(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function Og(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=vl(Ef):s=Uf,e.setTexture2D(t||s,r)}function zg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||If,r)}function kg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=vl(Ff):s=Df,e.setTextureCube(t||s,r)}function Vg(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Cf,r)}function Gg(i){switch(i){case 5126:return Tg;case 35664:return Rg;case 35665:return Pg;case 35666:return Ug;case 35674:return Eg;case 35675:return Fg;case 35676:return Cg;case 5124:case 35670:return Ig;case 35667:case 35671:return Dg;case 35668:case 35672:return Ng;case 35669:case 35673:return _g;case 5125:return Lg;case 36294:return Bg;case 36295:return Hg;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Wg(i,t){i.uniform1fv(this.addr,t)}function qg(i,t){let e=ns(t,this.size,2);i.uniform2fv(this.addr,e)}function jg(i,t){let e=ns(t,this.size,3);i.uniform3fv(this.addr,e)}function Xg(i,t){let e=ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Jg(i,t){let e=ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zg(i,t){let e=ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qg(i,t){let e=ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yg(i,t){i.uniform1iv(this.addr,t)}function $g(i,t){i.uniform2iv(this.addr,t)}function tA(i,t){i.uniform3iv(this.addr,t)}function eA(i,t){i.uniform4iv(this.addr,t)}function nA(i,t){i.uniform1uiv(this.addr,t)}function iA(i,t){i.uniform2uiv(this.addr,t)}function rA(i,t){i.uniform3uiv(this.addr,t)}function sA(i,t){i.uniform4uiv(this.addr,t)}function oA(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=vl(Ef):o=Uf;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function aA(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||If,s[o])}function lA(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=vl(Ff):o=Df;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function cA(i,t,e){let n=this.cache,r=t.length,s=xl(e,r);Ge(n,s)||(i.uniform1iv(this.addr,s),We(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||Cf,s[o])}function uA(i){switch(i){case 5126:return Wg;case 35664:return qg;case 35665:return jg;case 35666:return Xg;case 35674:return Jg;case 35675:return Zg;case 35676:return Qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return tA;case 35669:case 35673:return eA;case 5125:return nA;case 36294:return iA;case 36295:return rA;case 36296:return sA;case 35678:case 36198:case 36298:case 36306:case 35682:return oA;case 35679:case 36299:case 36307:return aA;case 35680:case 36300:case 36308:case 36293:return lA;case 36289:case 36303:case 36311:case 36292:return cA}}var tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gg(e.type)}},eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uA(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Yc=/(\w+)(\])?(\[|\.)?/g;function ff(i,t){i.seq.push(t),i.map[t.id]=t}function hA(i,t,e){let n=i.name,r=n.length;for(Yc.lastIndex=0;;){let s=Yc.exec(n),o=Yc.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){ff(e,l===void 0?new tu(a,i,t):new eu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new nu(a),ff(e,u)),e=u}}}var ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);hA(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function df(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fA=37297,dA=0;function pA(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pf=new Jt;function mA(i){he._getMatrix(pf,he.workingColorSpace,i);let t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case ys:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+pA(i.getShaderSource(t),a)}else return s}function gA(i,t){let e=mA(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AA={[bc]:"Linear",[wc]:"Reinhard",[Tc]:"Cineon",[Rc]:"ACESFilmic",[Uc]:"AgX",[Ec]:"Neutral",[Pc]:"Custom"};function xA(i,t){let e=AA[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new B;function vA(){he.getLuminanceCoefficients(gl);let i=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function SA(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function MA(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function gf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bA=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(bA,wA)}function wA(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return iu(e)}var TA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(TA,RA)}function RA(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var PA={[ur]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function UA(i){return PA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var EA={[Yr]:"ENVMAP_MODE_REFRACTION"};function FA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":EA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CA={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[Fh]:"ENVMAP_BLENDING_MIX",[Ch]:"ENVMAP_BLENDING_ADD"};function IA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":CA[i.combine]||"ENVMAP_BLENDING_NONE"}function DA(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=UA(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=FA(e),u=IA(e),f=yA(e),d=SA(s),g=r.createProgram(),A,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lo).join(`
`),A.length>0&&(A+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(lo).join(`
`),p.length>0&&(p+=`
`)):(A=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),p=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?se.tonemapping_pars_fragment:"",e.toneMapping!==Bn?xA("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,gA("linearToOutputTexel",e.outputColorSpace),vA(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=iu(o),o=gf(o,e),o=Af(o,e),a=iu(a),a=gf(a,e),a=Af(a,e),o=xf(o),a=xf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,A=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,p=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+A+o,w=m+p+a,y=df(r,r.VERTEX_SHADER,v),T=df(r,r.FRAGMENT_SHADER,w);r.attachShader(g,y),r.attachShader(g,T),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function b(P){if(i.debug.checkShaderErrors){let N=r.getProgramInfoLog(g)||"",C=r.getShaderInfoLog(y)||"",F=r.getShaderInfoLog(T)||"",U=N.trim(),I=C.trim(),O=F.trim(),z=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,y,T);else{let k=mf(r,y,"vertex"),Q=mf(r,T,"fragment");jt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+k+`
`+Q)}else U!==""?Wt("WebGLProgram: Program Info Log:",U):(I===""||O==="")&&(G=!1);G&&(P.diagnostics={runnable:z,programLog:U,vertexShader:{log:I,prefix:A},fragmentShader:{log:O,prefix:p}})}r.deleteShader(y),r.deleteShader(T),x=new ts(r,g),M=MA(r,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(g,fA)),D},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dA++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var NA=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new su(t),e.set(t,n)),n}},su=class{constructor(t){this.id=NA++,this.code=t,this.usedTimes=0}};function _A(i){return i===Oi||i===ro||i===so}function LA(i,t,e,n,r,s){let o=new Ts,a=new ru,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,M,D,P,N,C){let F=P.fog,U=N.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||I,O),G=f[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Q=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,H=Q!==void 0?Q.length:0,it=0;U.morphAttributes.position!==void 0&&(it=1),U.morphAttributes.normal!==void 0&&(it=2),U.morphAttributes.color!==void 0&&(it=3);let ct,J,ft,ut;if(G){let Ft=ii[G];ct=Ft.vertexShader,J=Ft.fragmentShader}else{ct=x.vertexShader,J=x.fragmentShader;let Ft=a.getVertexShaderStage(x),we=a.getFragmentShaderStage(x);a.update(x,Ft,we),ft=Ft.id,ut=we.id}let Et=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Dt=N.isInstancedMesh===!0,oe=N.isBatchedMesh===!0,zt=!!x.map,qt=!!x.matcap,Qt=!!z,nt=Qt&&z.isPMREMTexture===!0,gt=!!x.aoMap,mt=!!x.lightMap,V=!!x.bumpMap&&x.wireframe===!1,q=!!x.normalMap,at=!!x.displacementMap,Y=!!x.emissiveMap,St=!!x.metalnessMap,Nt=!!x.roughnessMap,Zt=x.anisotropy>0,L=x.clearcoat>0,be=x.diffuseRoughness>0,Xt=x.dispersion>0,fe=x.retroreflectivity>0,At=x.iridescence>0,pe=x.sheen>0,Ht=x.transmission>0,kt=Zt&&!!x.anisotropyMap,E=L&&!!x.clearcoatMap,S=L&&!!x.clearcoatNormalMap,W=L&&!!x.clearcoatRoughnessMap,ht=be&&!!x.diffuseRoughnessMap,st=At&&!!x.iridescenceMap,xt=At&&!!x.iridescenceThicknessMap,bt=pe&&!!x.sheenColorMap,$=pe&&!!x.sheenRoughnessMap,et=!!x.specularMap,vt=!!x.specularColorMap,_=!!x.specularIntensityMap,rt=Ht&&!!x.transmissionMap,tt=Ht&&!!x.thicknessMap,Rt=!!x.gradientMap,Mt=!!x.alphaMap,Tt=x.alphaTest>0,Vt=!!x.alphaHash,ie=!!x.extensions,dt=Bn;x.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Gt=nt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ee={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:J,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:oe,batchingColor:oe&&N._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&N.instanceColor!==null,instancingMorph:Dt&&N.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:qt,envMap:Qt,envMapMode:Qt&&z.mapping,envMapPMREM:nt,envMapMaxLod:nt?Gt.length-1:null,envMapSize:nt?Gt[0].width:null,aoMap:gt,lightMap:mt,bumpMap:V,normalMap:q,displacementMap:at,emissiveMap:Y,normalMapObjectSpace:q&&x.normalMapType===Nh,normalMapTangentSpace:q&&x.normalMapType===dl,packedNormalMap:q&&x.normalMapType===dl&&_A(x.normalMap.format),metalnessMap:St,roughnessMap:Nt,anisotropy:Zt,anisotropyMap:kt,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:be,diffuseRoughnessMap:ht,dispersion:Xt,retroreflection:fe,iridescence:At,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:pe,sheenColorMap:bt,sheenRoughnessMap:$,specularMap:et,specularColorMap:vt,specularIntensityMap:_,transmission:Ht,transmissionMap:rt,thicknessMap:tt,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===Qr&&x.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Tt,alphaHash:Vt,combine:x.combine,mapUv:zt&&d(x.map.channel),aoMapUv:gt&&d(x.aoMap.channel),lightMapUv:mt&&d(x.lightMap.channel),bumpMapUv:V&&d(x.bumpMap.channel),normalMapUv:q&&d(x.normalMap.channel),displacementMapUv:at&&d(x.displacementMap.channel),emissiveMapUv:Y&&d(x.emissiveMap.channel),metalnessMapUv:St&&d(x.metalnessMap.channel),roughnessMapUv:Nt&&d(x.roughnessMap.channel),anisotropyMapUv:kt&&d(x.anisotropyMap.channel),clearcoatMapUv:E&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:vt&&d(x.specularColorMap.channel),specularIntensityMapUv:_&&d(x.specularIntensityMap.channel),transmissionMapUv:rt&&d(x.transmissionMap.channel),thicknessMapUv:tt&&d(x.thicknessMap.channel),alphaMapUv:Mt&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(q||Zt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!U.attributes.uv&&(zt||Mt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:lt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:it,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:C.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&he.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:Y&&x.emissiveMap.isVideoTexture===!0&&he.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ve,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ee.vertexUv1s=c.has(1),ee.vertexUv2s=c.has(2),ee.vertexUv3s=c.has(3),c.clear(),ee}function A(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(p(M,x),m(M,x),M.push(i.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=f[x.type],D;if(M){let P=ii[M];D=oo.clone(P.uniforms)}else D=x.uniforms;return D}function w(x,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new DA(i,M,x,r),l.push(D),h.set(M,D)),D}function y(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:A,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:b}}function BA(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function HA(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function yf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sf(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,A,p,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:A,renderOrder:f.renderOrder,z:p,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=A,v.renderOrder=f.renderOrder,v.z=p,v.group=m),t++,v}function c(f,d,g,A,p,m,v){v.reversedDepth===!0&&(p=-p);let w=a(f,d,g,A,p,m);g.transmission>0?n.push(w):g.transparent===!0?r.push(w):e.push(w)}function l(f,d,g,A,p,m){let v=a(f,d,g,A,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?r.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||HA),n.length>1&&n.sort(d||yf),r.length>1&&r.sort(d||yf)}function u(){for(let f=t,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:u,sort:h}}function KA(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new Sf,i.set(n,[o])):r>=s.length?(o=new Sf,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function OA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new pt};break;case"SpotLight":e={position:new B,direction:new B,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function zA(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var kA=0;function VA(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function GA(i){let t=new OA,e=zA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let r=new B,s=new Se,o=new Se;function a(l){let h=0,u=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,g=0,A=0,p=0,m=0,v=0,w=0,y=0,T=0,b=0,x=0,M=0,D=0,P=0;l.sort(VA);for(let C=0,F=l.length;C<F;C++){let U=l[C],I=U.color,O=U.intensity,z=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Oi?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=I.r*O,u+=I.g*O,f+=I.b*O;else if(U.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(U.sh.coefficients[k],O);P++}else if(U.isSunLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,H=e.get(U);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=H,n.sunShadowMap[g]=G;let it=Q.getViewportCount();for(let ct=0;ct<it;ct++)n.sunShadowMatrix[A+ct]=Q.getMatrix(ct),n.sunShadowCascade[A+ct]=Q._cascadeData[ct];A+=it,g++}n.sun[d]=k,d++}else if(U.isDirectionalLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Q=U.shadow,H=e.get(U);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=U.shadow.matrix,T++}n.directional[p]=k,p++}else if(U.isSpotLight){let k=t.get(U);k.position.setFromMatrixPosition(U.matrixWorld),k.color.copy(I).multiplyScalar(O),k.distance=z,k.coneCos=Math.cos(U.angle),k.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),k.decay=U.decay,n.spot[v]=k;let Q=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,Q.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[v]=Q.matrix,U.castShadow){let H=e.get(U);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=G,x++}v++}else if(U.isRectAreaLight){let k=t.get(U);k.color.copy(I).multiplyScalar(O),k.halfWidth.set(U.width*.5,0,0),k.halfHeight.set(0,U.height*.5,0),n.rectArea[w]=k,w++}else if(U.isPointLight){let k=t.get(U);if(k.color.copy(U.color).multiplyScalar(U.intensity),k.distance=U.distance,k.decay=U.decay,U.castShadow){let Q=U.shadow,H=e.get(U);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=U.shadow.matrix,b++}n.point[m]=k,m++}else if(U.isHemisphereLight){let k=t.get(U);k.skyColor.copy(U.color).multiplyScalar(O),k.groundColor.copy(U.groundColor).multiplyScalar(O),n.hemi[y]=k,y++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let N=n.hash;(N.sunLength!==d||N.directionalLength!==p||N.pointLength!==m||N.spotLength!==v||N.rectAreaLength!==w||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==T||N.numPointShadows!==b||N.numSpotShadows!==x||N.numSpotMaps!==M||N.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=p,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,N.sunLength=d,N.directionalLength=p,N.pointLength=m,N.spotLength=v,N.rectAreaLength=w,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=T,N.numPointShadows=b,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=P,n.version=kA++)}function c(l,h){let u=0,f=0,d=0,g=0,A=0,p=0,m=h.matrixWorldInverse;for(let v=0,w=l.length;v<w;v++){let y=l[v];if(y.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),f++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let T=n.rectArea[A];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),A++}else if(y.isPointLight){let T=n.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:c,state:n}}function Mf(i){let t=new GA(i),e=[],n=[],r=[];function s(u){h.camera=u,e.length=0,n.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function WA(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Mf(i),t.set(r,[a])):s>=o.length?(a=new Mf(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var qA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jA=`uniform sampler2D shadow_pass;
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
}`,XA=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],JA=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],bf=new Se,ao=new B,$c=new B;function ZA(i,t,e){let n=new _i,r=new ot,s=new ot,o=new Ne,a=new da,c=new pa,l={},h=e.maxTextureSize,u={[Ki]:An,[An]:Ki,[Ve]:Ve},f=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:qA,fragmentShader:jA}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ge;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new re(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let m=this.type;this.render=function(b,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===hh&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),C=i.state;C.setBlending(yi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let F=m!==this.type;F&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(I=>I.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,I=b.length;U<I;U++){let O=b[U],z=O.shadow;if(z===void 0){Wt("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let G=z.getFrameExtents();r.multiply(G),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,z.mapSize.y=s.y));let k=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=k,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zr){if(O.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Be(r.x,r.y,{format:Oi,type:rn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new jn(r.x,r.y,bn),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=mi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Je,z.map.depthTexture.magFilter=Je}else O.isPointLight?(z.map=new co(r.x),z.map.depthTexture=new Ds(r.x,Cn)):(z.map=new Be(r.x,r.y),z.map.depthTexture=new jn(r.x,r.y,Cn)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=mi,this.type===ur?(z.map.depthTexture.compareFunction=k?Hc:Bc,z.map.depthTexture.minFilter=Ze,z.map.depthTexture.magFilter=Ze):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Je,z.map.depthTexture.magFilter=Je);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,M);let H=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let it=0;it<Q;it++){let ct=z.getCamera(it);if(O.isPointLight){let J=z.camera,ft=z.matrix,ut=O.distance||J.far;ut!==J.far&&(J.far=ut,J.updateProjectionMatrix()),ao.setFromMatrixPosition(O.matrixWorld),J.position.copy(ao),$c.copy(J.position),$c.add(XA[it]),J.up.copy(JA[it]),J.lookAt($c),J.updateMatrixWorld(),ft.makeTranslation(-ao.x,-ao.y,-ao.z),bf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(bf,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,it),i.clear();else{it===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(it);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),C.viewport(o)}n=z.getFrustum(it),y(x,M,ct,O,H,this.type)}z.isPointLightShadow!==!0&&this.type===Zr&&v(z,M),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(D,P,N)};function v(b,x){let M=t.update(A);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Be(r.x,r.y,{format:Oi,type:rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,A,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,M,d,A,null)}function w(b,x,M,D){let P=null,N=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)P=N;else if(P=M.isPointLight===!0?c:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let C=P.uuid,F=x.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let I=U[F];I===void 0&&(I=P.clone(),U[F]=I,x.addEventListener("dispose",T)),P=I}if(P.visible=x.visible,P.wireframe=x.wireframe,D===Zr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=i.properties.get(P);C.light=M}return P}function y(b,x,M,D,P,N){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Zr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let U=t.update(b),I=b.material;if(Array.isArray(I)){let O=U.groups;for(let z=0,G=O.length;z<G;z++){let k=O[z],Q=I[k.materialIndex];if(Q&&Q.visible){let H=w(b,Q,D,N);b.onBeforeShadow(i,b,x,M,U,H,k),i.renderBufferDirect(M,null,U,H,b,k),b.onAfterShadow(i,b,x,M,U,H,k)}}}else if(I.visible){let O=w(b,I,D,N);b.onBeforeShadow(i,b,x,M,U,O,null),i.renderBufferDirect(M,null,U,O,b,null),b.onAfterShadow(i,b,x,M,U,O,null)}}let F=b.children;for(let U=0,I=F.length;U<I;U++)y(F[U],x,M,D,P,N)}function T(b){b.target.removeEventListener("dispose",T);for(let M in l){let D=l[M],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function QA(i,t){function e(){let _=!1,rt=new Ne,tt=null,Rt=new Ne(0,0,0,0);return{setMask:function(Mt){tt!==Mt&&!_&&(i.colorMask(Mt,Mt,Mt,Mt),tt=Mt)},setLocked:function(Mt){_=Mt},setClear:function(Mt,Tt,Vt,ie,dt){dt===!0&&(Mt*=ie,Tt*=ie,Vt*=ie),rt.set(Mt,Tt,Vt,ie),Rt.equals(rt)===!1&&(i.clearColor(Mt,Tt,Vt,ie),Rt.copy(rt))},reset:function(){_=!1,tt=null,Rt.set(-1,0,0,0)}}}function n(){let _=!1,rt=!1,tt=null,Rt=null,Mt=null;return{setReversed:function(Tt){if(rt!==Tt){let Vt=t.get("EXT_clip_control");Tt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),rt=Tt;let ie=Mt;Mt=null,this.setClear(ie)}},getReversed:function(){return rt},setTest:function(Tt){Tt?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(Tt){tt!==Tt&&!_&&(i.depthMask(Tt),tt=Tt)},setFunc:function(Tt){if(rt&&(Tt=Gh[Tt]),Rt!==Tt){switch(Tt){case Xo:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Qo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case ta:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Tt}},setLocked:function(Tt){_=Tt},setClear:function(Tt){Mt!==Tt&&(Mt=Tt,rt&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){_=!1,tt=null,Rt=null,Mt=null,rt=!1}}}function r(){let _=!1,rt=null,tt=null,Rt=null,Mt=null,Tt=null,Vt=null,ie=null,dt=null;return{setTest:function(Gt){_||(Gt?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Gt){rt!==Gt&&!_&&(i.stencilMask(Gt),rt=Gt)},setFunc:function(Gt,ee,Ft){(tt!==Gt||Rt!==ee||Mt!==Ft)&&(i.stencilFunc(Gt,ee,Ft),tt=Gt,Rt=ee,Mt=Ft)},setOp:function(Gt,ee,Ft){(Tt!==Gt||Vt!==ee||ie!==Ft)&&(i.stencilOp(Gt,ee,Ft),Tt=Gt,Vt=ee,ie=Ft)},setLocked:function(Gt){_=Gt},setClear:function(Gt){dt!==Gt&&(i.clearStencil(Gt),dt=Gt)},reset:function(){_=!1,rt=null,tt=null,Rt=null,Mt=null,Tt=null,Vt=null,ie=null,dt=null}}}let s=new e,o=new n,a=new r,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],A=null,p=!1,m=null,v=null,w=null,y=null,T=null,b=null,x=null,M=new pt(0,0,0),D=0,P=!1,N=null,C=null,F=null,U=null,I=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,G=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=G>=2);let Q=null,H={},it=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),J=new Ne().fromArray(it),ft=new Ne().fromArray(ct);function ut(_,rt,tt,Rt){let Mt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(_,Tt),i.texParameteri(_,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(_,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<tt;Vt++)_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(rt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Tt}let Et={};Et[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(Nr),V(!1),q(Ac),lt(i.CULL_FACE),gt(yi);function lt(_){h[_]!==!0&&(i.enable(_),h[_]=!0)}function Dt(_){h[_]!==!1&&(i.disable(_),h[_]=!1)}function oe(_,rt){return f[_]!==rt?(i.bindFramebuffer(_,rt),f[_]=rt,_===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=rt),_===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function zt(_,rt){let tt=g,Rt=!1;if(_){tt=d.get(rt),tt===void 0&&(tt=[],d.set(rt,tt));let Mt=_.textures;if(tt.length!==Mt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Vt=Mt.length;Tt<Vt;Tt++)tt[Tt]=i.COLOR_ATTACHMENT0+Tt;tt.length=Mt.length,Rt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(tt)}function qt(_){return A!==_?(i.useProgram(_),A=_,!0):!1}let Qt={[hr]:i.FUNC_ADD,[dh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};Qt[mh]=i.MIN,Qt[gh]=i.MAX;let nt={[Ah]:i.ZERO,[xh]:i.ONE,[vh]:i.SRC_COLOR,[yc]:i.SRC_ALPHA,[Th]:i.SRC_ALPHA_SATURATE,[bh]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[yh]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[wh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Rh]:i.CONSTANT_COLOR,[Ph]:i.ONE_MINUS_CONSTANT_COLOR,[Uh]:i.CONSTANT_ALPHA,[Eh]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(_,rt,tt,Rt,Mt,Tt,Vt,ie,dt,Gt){if(_===yi){p===!0&&(Dt(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),_!==fh){if(_!==m||Gt!==P){if((v!==hr||T!==hr)&&(i.blendEquation(i.FUNC_ADD),v=hr,T=hr),Gt)switch(_){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:jt("WebGLState: Invalid blending: ",_);break}else switch(_){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case xc:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vc:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",_);break}w=null,y=null,b=null,x=null,M.set(0,0,0),D=0,m=_,P=Gt}return}Mt=Mt||rt,Tt=Tt||tt,Vt=Vt||Rt,(rt!==v||Mt!==T)&&(i.blendEquationSeparate(Qt[rt],Qt[Mt]),v=rt,T=Mt),(tt!==w||Rt!==y||Tt!==b||Vt!==x)&&(i.blendFuncSeparate(nt[tt],nt[Rt],nt[Tt],nt[Vt]),w=tt,y=Rt,b=Tt,x=Vt),(ie.equals(M)===!1||dt!==D)&&(i.blendColor(ie.r,ie.g,ie.b,dt),M.copy(ie),D=dt),m=_,P=!1}function mt(_,rt){_.side===Ve?Dt(i.CULL_FACE):lt(i.CULL_FACE);let tt=_.side===An;rt&&(tt=!tt),V(tt),_.blending===Qr&&_.transparent===!1?gt(yi):gt(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),o.setFunc(_.depthFunc),o.setTest(_.depthTest),o.setMask(_.depthWrite),s.setMask(_.colorWrite);let Rt=_.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(_.stencilWriteMask),a.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),a.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),Y(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(_){N!==_&&(_?i.frontFace(i.CW):i.frontFace(i.CCW),N=_)}function q(_){_!==ch?(lt(i.CULL_FACE),_!==C&&(_===Ac?i.cullFace(i.BACK):_===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),C=_}function at(_){_!==F&&(z&&i.lineWidth(_),F=_)}function Y(_,rt,tt){_?(lt(i.POLYGON_OFFSET_FILL),(U!==rt||I!==tt)&&(U=rt,I=tt,o.getReversed()&&(rt=-rt,tt=-tt),i.polygonOffset(rt,tt))):Dt(i.POLYGON_OFFSET_FILL)}function St(_){_?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function Nt(_){_===void 0&&(_=i.TEXTURE0+O-1),Q!==_&&(i.activeTexture(_),Q=_)}function Zt(_,rt,tt){tt===void 0&&(Q===null?tt=i.TEXTURE0+O-1:tt=Q);let Rt=H[tt];Rt===void 0&&(Rt={type:void 0,texture:void 0},H[tt]=Rt),(Rt.type!==_||Rt.texture!==rt)&&(Q!==tt&&(i.activeTexture(tt),Q=tt),i.bindTexture(_,rt||Et[_]),Rt.type=_,Rt.texture=rt)}function L(){let _=H[Q];_!==void 0&&_.type!==void 0&&(i.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(_){jt("WebGLState:",_)}}function Xt(){try{i.compressedTexImage3D(...arguments)}catch(_){jt("WebGLState:",_)}}function fe(){try{i.texSubImage2D(...arguments)}catch(_){jt("WebGLState:",_)}}function At(){try{i.texSubImage3D(...arguments)}catch(_){jt("WebGLState:",_)}}function pe(){try{i.compressedTexSubImage2D(...arguments)}catch(_){jt("WebGLState:",_)}}function Ht(){try{i.compressedTexSubImage3D(...arguments)}catch(_){jt("WebGLState:",_)}}function kt(){try{i.texStorage2D(...arguments)}catch(_){jt("WebGLState:",_)}}function E(){try{i.texStorage3D(...arguments)}catch(_){jt("WebGLState:",_)}}function S(){try{i.texImage2D(...arguments)}catch(_){jt("WebGLState:",_)}}function W(){try{i.texImage3D(...arguments)}catch(_){jt("WebGLState:",_)}}function ht(_){return u[_]!==void 0?u[_]:i.getParameter(_)}function st(_,rt){u[_]!==rt&&(i.pixelStorei(_,rt),u[_]=rt)}function xt(_){J.equals(_)===!1&&(i.scissor(_.x,_.y,_.z,_.w),J.copy(_))}function bt(_){ft.equals(_)===!1&&(i.viewport(_.x,_.y,_.z,_.w),ft.copy(_))}function $(_,rt){let tt=l.get(rt);tt===void 0&&(tt=new WeakMap,l.set(rt,tt));let Rt=tt.get(_);Rt===void 0&&(Rt=i.getUniformBlockIndex(rt,_.name),i.uniformBlockBinding(rt,Rt,Rt),tt.set(_,Rt))}function et(_,rt,tt){let Mt=l.get(rt).get(_);c[Mt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,tt),c[Mt]=tt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,H={},f={},c={},d=new WeakMap,g=[],A=null,p=!1,m=null,v=null,w=null,y=null,T=null,b=null,x=null,M=new pt(0,0,0),D=0,P=!1,N=null,C=null,F=null,U=null,I=null,J.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:Dt,bindFramebuffer:oe,drawBuffers:zt,useProgram:qt,setBlending:gt,setMaterial:mt,setFlipSided:V,setCullFace:q,setLineWidth:at,setPolygonOffset:Y,setScissorTest:St,activeTexture:Nt,bindTexture:Zt,unbindTexture:L,compressedTexImage2D:be,compressedTexImage3D:Xt,texImage2D:S,texImage3D:W,pixelStorei:st,getParameter:ht,updateUBOMapping:$,uniformBlockBinding:et,texStorage2D:kt,texStorage3D:E,texSubImage2D:fe,texSubImage3D:At,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ht,scissor:xt,viewport:bt,reset:vt}}function YA(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,A=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,S){return p?new OffscreenCanvas(E,S):Ss("canvas")}function v(E,S,W){let ht=1,st=kt(E);if((st.width>W||st.height>W)&&(ht=W/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let xt=Math.floor(ht*st.width),bt=Math.floor(ht*st.height);f===void 0&&(f=m(xt,bt));let $=S?m(xt,bt):f;return $.width=xt,$.height=bt,$.getContext("2d").drawImage(E,0,0,xt,bt),Wt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+xt+"x"+bt+")."),$}else return"data"in E&&Wt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),E;return E}function w(E){return E.generateMipmaps}function y(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,S,W,ht,st,xt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let bt;ht&&(bt=t.get("EXT_texture_norm16"),bt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8),W===i.UNSIGNED_SHORT&&bt&&($=bt.R16_EXT),W===i.SHORT&&bt&&($=bt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),S===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8),W===i.UNSIGNED_SHORT&&bt&&($=bt.RG16_EXT),W===i.SHORT&&bt&&($=bt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&bt&&($=bt.RGB16_EXT),W===i.SHORT&&bt&&($=bt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),S===i.RGBA){let et=xt?ys:he.getTransfer(st);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=et===ye?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&bt&&($=bt.RGBA16_EXT),W===i.SHORT&&bt&&($=bt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(E,S){let W;return E?S===null||S===Cn||S===dr?W=i.DEPTH24_STENCIL8:S===bn?W=i.DEPTH32F_STENCIL8:S===$r&&(W=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Cn||S===dr?W=i.DEPTH_COMPONENT24:S===bn?W=i.DEPTH_COMPONENT32F:S===$r&&(W=i.DEPTH_COMPONENT16),W}function M(E,S){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Je&&E.minFilter!==Ze?Math.log2(Math.max(S.width,S.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?S.mipmaps.length:1}function D(E){let S=new WeakRef(E);n.get(E).__ref=S,g.add(S),A.register(E,S,S)}function P(E){let S=n.get(E).__ref;S!==void 0&&(g.delete(S),A.unregister(S))}function N(E){F(E.target)}function C(E){U(E.target)}function F(E){E.removeEventListener("dispose",N),P(E),O(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function U(E){E.removeEventListener("dispose",C),P(E),G(E)}function I(){for(let E of g){let S=E.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):F(S))}g.clear(),u.clear()}function O(E){let S=n.get(E);if(S.__webglInit===void 0)return;let W=E.source,ht=d.get(W);if(ht){let st=ht[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&z(E),Object.keys(ht).length===0&&d.delete(W)}n.remove(E)}function z(E){let S=n.get(E);i.deleteTexture(S.__webglTexture);let W=E.source,ht=d.get(W);delete ht[S.__cacheKey],o.memory.textures--}function G(E){let S=n.get(E);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=E.depthTexture;if(W&&W.renderTarget===E&&F(W),E.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let xt=0;xt<S.__webglFramebuffer[st].length;xt++)i.deleteFramebuffer(S.__webglFramebuffer[st][xt]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=E.textures;for(let st=0,xt=ht.length;st<xt;st++){let bt=n.get(ht[st]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ht[st])}n.remove(E)}let k=0;function Q(){k=0}function H(){return k}function it(E){k=E}function ct(){let E=k;return E>=r.maxTextures&&Wt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,E}function J(E){let S=[];return S.push(E.wrapS),S.push(E.wrapT),S.push(E.wrapR||0),S.push(E.magFilter),S.push(E.minFilter),S.push(E.anisotropy),S.push(E.internalFormat),S.push(E.format),S.push(E.type),S.push(E.generateMipmaps),S.push(E.mipmapsAutoUpdate),S.push(E.premultiplyAlpha),S.push(E.flipY),S.push(E.unpackAlignment),S.push(E.colorSpace),S.join()}function ft(E,S){let W=n.get(E);if(E.isVideoTexture&&pe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){let ht=E.image;if(ht===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(W,E,S);return}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function ut(E,S){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){mt(W,E,S);return}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function Et(E,S){let W=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){mt(W,E,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function lt(E,S){let W=n.get(E);if(E.version>0&&W.__version!==E.version){V(W,E,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let Dt={[_r]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},oe={[Je]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[$s]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},zt={[Lh]:i.NEVER,[Kc]:i.ALWAYS,[Bh]:i.LESS,[Bc]:i.LEQUAL,[Hh]:i.EQUAL,[Hc]:i.GEQUAL,[Kh]:i.GREATER,[Oh]:i.NOTEQUAL};function qt(E,S){if(S.type===bn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Ze||S.magFilter===Ea||S.magFilter===$s||S.magFilter===Si||S.minFilter===Ze||S.minFilter===Ea||S.minFilter===$s||S.minFilter===Si)&&Wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Dt[S.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Dt[S.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Dt[S.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,oe[S.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,oe[S.minFilter]),S.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Je||S.minFilter!==$s&&S.minFilter!==Si||S.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Qt(E,S){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,S.addEventListener("dispose",N),D(S));let ht=S.source,st=d.get(ht);st===void 0&&(st={},d.set(ht,st));let xt=J(S);if(xt!==E.__cacheKey){st[xt]===void 0&&(st[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[xt].usedTimes++;let bt=st[E.__cacheKey];bt!==void 0&&(st[E.__cacheKey].usedTimes--,bt.usedTimes===0&&z(S)),E.__cacheKey=xt,E.__webglTexture=st[xt].texture}return W}function nt(E,S,W){return Math.floor(Math.floor(E/W)/S)}function gt(E,S,W,ht){let xt=E.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,ht,S.data);else{xt.sort((_,rt)=>_.start-rt.start);let bt=0;for(let _=1;_<xt.length;_++){let rt=xt[bt],tt=xt[_],Rt=rt.start+rt.count,Mt=nt(tt.start,S.width,4),Tt=nt(rt.start,S.width,4);tt.start<=Rt+1&&Mt===Tt&&nt(tt.start+tt.count-1,S.width,4)===Mt?rt.count=Math.max(rt.count,tt.start+tt.count-rt.start):(++bt,xt[bt]=tt)}xt.length=bt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let _=0,rt=xt.length;_<rt;_++){let tt=xt[_],Rt=Math.floor(tt.start/4),Mt=Math.ceil(tt.count/4),Tt=Rt%S.width,Vt=Math.floor(Rt/S.width),ie=Mt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Vt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Vt,ie,dt,W,ht,S.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function mt(E,S,W){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);let st=Qt(E,S),xt=S.source;e.bindTexture(ht,E.__webglTexture,i.TEXTURE0+W);let bt=n.get(xt);if(xt.version!==bt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let dt=he.getPrimaries(he.workingColorSpace),Gt=S.colorSpace===Xn?null:he.getPrimaries(S.colorSpace),ee=S.colorSpace===Xn||dt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let et=v(S.image,!1,r.maxTextureSize);et=Ht(S,et);let vt=s.convert(S.format,S.colorSpace),_=s.convert(S.type),rt=b(S.internalFormat,vt,_,S.normalized,S.colorSpace,S.isVideoTexture);qt(ht,S);let tt,Rt=S.mipmaps,Mt=S.isVideoTexture!==!0,Tt=bt.__version===void 0||st===!0,Vt=xt.dataReady,ie=M(S,et);if(S.isDepthTexture)rt=x(S.format===Mi,S.type),Tt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,rt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,rt,et.width,et.height,0,vt,_,null));else if(S.isDataTexture)if(Rt.length>0){Mt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,Rt[0].width,Rt[0].height);for(let dt=0,Gt=Rt.length;dt<Gt;dt++)tt=Rt[dt],Mt?Vt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,vt,_,tt.data):e.texImage2D(i.TEXTURE_2D,dt,rt,tt.width,tt.height,0,vt,_,tt.data);S.generateMipmaps=!1}else Mt?(Tt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,et.width,et.height),Vt&&gt(S,et,vt,_)):e.texImage2D(i.TEXTURE_2D,0,rt,et.width,et.height,0,vt,_,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,Rt[0].width,Rt[0].height,et.depth);for(let dt=0,Gt=Rt.length;dt<Gt;dt++)if(tt=Rt[dt],S.format!==In)if(vt!==null)if(Mt){if(Vt)if(S.layerUpdates.size>0){let ee=qc(tt.width,tt.height,S.format,S.type);for(let Ft of S.layerUpdates){let we=tt.data.subarray(Ft*ee/tt.data.BYTES_PER_ELEMENT,(Ft+1)*ee/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Ft,tt.width,tt.height,1,vt,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,et.depth,vt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,rt,tt.width,tt.height,et.depth,0,tt.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,tt.width,tt.height,et.depth,vt,_,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,rt,tt.width,tt.height,et.depth,0,vt,_,tt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Mt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ie,rt,Rt[0].width,Rt[0].height);for(let dt=0,Gt=Rt.length;dt<Gt;dt++)tt=Rt[dt],S.format!==In?vt!==null?Mt?Vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,vt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,rt,tt.width,tt.height,0,tt.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Vt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,tt.width,tt.height,vt,_,tt.data):e.texImage2D(i.TEXTURE_2D,dt,rt,tt.width,tt.height,0,vt,_,tt.data)}else if(S.isDataArrayTexture)if(Mt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,rt,et.width,et.height,et.depth),Vt)if(S.layerUpdates.size>0){let dt=qc(et.width,et.height,S.format,S.type);for(let Gt of S.layerUpdates){let ee=et.data.subarray(Gt*dt/et.data.BYTES_PER_ELEMENT,(Gt+1)*dt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,et.width,et.height,1,vt,_,ee)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,_,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,et.width,et.height,et.depth,0,vt,_,et.data);else if(S.isData3DTexture)Mt?(Tt&&e.texStorage3D(i.TEXTURE_3D,ie,rt,et.width,et.height,et.depth),Vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,_,et.data)):e.texImage3D(i.TEXTURE_3D,0,rt,et.width,et.height,et.depth,0,vt,_,et.data);else if(S.isFramebufferTexture){if(Tt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ie,rt,et.width,et.height);else{let dt=et.width,Gt=et.height;for(let ee=0;ee<ie;ee++)e.texImage2D(i.TEXTURE_2D,ee,rt,dt,Gt,0,vt,_,null),dt>>=1,Gt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let dt=i.canvas;if(dt.hasAttribute("layoutsubtree")||dt.setAttribute("layoutsubtree","true"),et.parentNode!==dt){dt.appendChild(et),u.add(S),dt.onpaint=Gt=>{let ee=Gt.changedElements;for(let Ft of u)ee.includes(Ft.image)&&(Ft.needsUpdate=!0)},dt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,et);else{let ee=i.RGBA,Ft=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ee,Ft,we,et)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Mt&&Tt){let dt=kt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,ie,rt,dt.width,dt.height)}for(let dt=0,Gt=Rt.length;dt<Gt;dt++)tt=Rt[dt],Mt?Vt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,vt,_,tt):e.texImage2D(i.TEXTURE_2D,dt,rt,vt,_,tt);S.generateMipmaps=!1}else if(Mt){if(Tt){let dt=kt(et);e.texStorage2D(i.TEXTURE_2D,ie,rt,dt.width,dt.height)}Vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,_,et)}else e.texImage2D(i.TEXTURE_2D,0,rt,vt,_,et);w(S)&&S.mipmapsAutoUpdate===!0&&y(ht),bt.__version=xt.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function V(E,S,W){if(S.image.length!==6)return;let ht=Qt(E,S),st=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+W);let xt=n.get(st);if(st.version!==xt.__version||ht===!0){e.activeTexture(i.TEXTURE0+W);let bt=he.getPrimaries(he.workingColorSpace),$=S.colorSpace===Xn?null:he.getPrimaries(S.colorSpace),et=S.colorSpace===Xn||bt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let vt=S.isCompressedTexture||S.image[0].isCompressedTexture,_=S.image[0]&&S.image[0].isDataTexture,rt=[];for(let Ft=0;Ft<6;Ft++)!vt&&!_?rt[Ft]=v(S.image[Ft],!0,r.maxCubemapSize):rt[Ft]=_?S.image[Ft].image:S.image[Ft],rt[Ft]=Ht(S,rt[Ft]);let tt=rt[0],Rt=s.convert(S.format,S.colorSpace),Mt=s.convert(S.type),Tt=b(S.internalFormat,Rt,Mt,S.normalized,S.colorSpace),Vt=S.isVideoTexture!==!0,ie=xt.__version===void 0||ht===!0,dt=st.dataReady,Gt=M(S,tt);qt(i.TEXTURE_CUBE_MAP,S);let ee;if(S.isDepthTexture){if(Tt=x(S.format===Mi,S.type),ie)if(Vt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,tt.width,tt.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,tt.width,tt.height,0,Rt,Mt,null)}else if(vt){Vt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Tt,tt.width,tt.height);for(let Ft=0;Ft<6;Ft++){ee=rt[Ft].mipmaps;for(let we=0;we<ee.length;we++){let qe=ee[we];S.format!==In?Rt!==null?Vt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,0,0,qe.width,qe.height,Rt,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,Tt,qe.width,qe.height,0,qe.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,0,0,qe.width,qe.height,Rt,Mt,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we,Tt,qe.width,qe.height,0,Rt,Mt,qe.data)}}}else{if(ee=S.mipmaps,Vt&&ie){ee.length>0&&Gt++;let Ft=kt(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Tt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(_){Vt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,rt[Ft].width,rt[Ft].height,Rt,Mt,rt[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,rt[Ft].width,rt[Ft].height,0,Rt,Mt,rt[Ft].data);for(let we=0;we<ee.length;we++){let Pi=ee[we].image[Ft].image;Vt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,0,0,Pi.width,Pi.height,Rt,Mt,Pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,Tt,Pi.width,Pi.height,0,Rt,Mt,Pi.data)}}else{Vt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,Rt,Mt,rt[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,Rt,Mt,rt[Ft]);for(let we=0;we<ee.length;we++){let qe=ee[we];Vt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,0,0,Rt,Mt,qe.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,we+1,Tt,Rt,Mt,qe.image[Ft])}}}w(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),xt.__version=st.version,S.onUpdate&&S.onUpdate(S)}E.__version=S.version}function q(E,S,W,ht,st,xt){let bt=s.convert(W.format,W.colorSpace),$=s.convert(W.type),et=b(W.internalFormat,bt,$,W.normalized,W.colorSpace),vt=n.get(S),_=n.get(W);if(_.__renderTarget=S,!vt.__hasExternalTextures){let rt=Math.max(1,S.width>>xt),tt=Math.max(1,S.height>>xt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,xt,et,rt,tt,S.depth,0,bt,$,null):e.texImage2D(st,xt,et,rt,tt,0,bt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,st,_.__webglTexture,0,fe(S)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,st,_.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,E),S.depthBuffer){let ht=S.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,xt=x(S.stencilBuffer,st),bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(S),xt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(S),xt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,E)}else{let ht=S.textures;for(let st=0;st<ht.length;st++){let xt=ht[st],bt=s.convert(xt.format,xt.colorSpace),$=s.convert(xt.type),et=b(xt.internalFormat,bt,$,xt.normalized,xt.colorSpace);At(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(S),et,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(S),et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(E,S,W){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let xt=ht?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||xt.width!==S.width||xt.height!==S.height)&&(xt.width=S.width,xt.height=S.height,S.depthTexture.needsUpdate=!0),ht?lt(S.depthTexture,0):ft(S.depthTexture,0);let bt=st.__webglTexture,$=fe(S),et=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,vt=S.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===mi)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,et,bt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,vt,et,bt,0);else if(S.depthTexture.format===Mi)At(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,et,bt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,vt,et,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function St(E){let S=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==E.depthTexture){let ht=E.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=ht}if(E.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ht=0;ht<6;ht++)Y(S.__webglFramebuffer[ht],E,ht);else E.texture.mipmaps.length>0?Y(S.__webglFramebuffer[0],E,0):Y(S.__webglFramebuffer,E,0);else if(W){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),at(S.__webglDepthbuffer[ht],E,!1);else{let st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),at(S.__webglDepthbuffer,E,!1);else{let st=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(E,S,W){let ht=n.get(E);S!==void 0&&q(ht.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&St(E)}function Zt(E){let S=E.texture,W=n.get(E),ht=n.get(S);E.addEventListener("dispose",C),D(E);let st=E.textures,xt=E.isWebGLCubeRenderTarget===!0,bt=st.length>1;if(bt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,o.memory.textures++),xt){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let et=0;et<S.mipmaps.length;et++)W.__webglFramebuffer[$][et]=i.createFramebuffer()}else W.__webglFramebuffer[$]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)W.__webglFramebuffer[$]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(bt)for(let $=0,et=st.length;$<et;$++){let vt=n.get(st[$]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&At(E)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<st.length;$++){let et=st[$];W.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let vt=s.convert(et.format,et.colorSpace),_=s.convert(et.type),rt=b(et.internalFormat,vt,_,et.normalized,et.colorSpace,E.isXRRenderTarget===!0),tt=fe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,rt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,W.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),at(W.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),qt(i.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)q(W.__webglFramebuffer[$][et],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,et);else q(W.__webglFramebuffer[$],E,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let $=0,et=st.length;$<et;$++){let vt=st[$],_=n.get(vt),rt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(rt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,_.__webglTexture),qt(rt,vt),q(W.__webglFramebuffer,E,vt,i.COLOR_ATTACHMENT0+$,rt,0),w(vt)&&y(rt)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,ht.__webglTexture),qt($,S),S.mipmaps.length>0)for(let et=0;et<S.mipmaps.length;et++)q(W.__webglFramebuffer[et],E,S,i.COLOR_ATTACHMENT0,$,et);else q(W.__webglFramebuffer,E,S,i.COLOR_ATTACHMENT0,$,0);w(S)?y($):S.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&St(E)}function L(E){let S=E.textures;for(let W=0,ht=S.length;W<ht;W++){let st=S[W];if(w(st)&&st.mipmapsAutoUpdate===!0){let xt=T(E),bt=n.get(st).__webglTexture;e.bindTexture(xt,bt),y(xt),e.unbindTexture()}}}let be=[];function Xt(E){if(E.samples>0){if(At(E)===!1){let S=E.textures,W=E.width,ht=E.height,st=i.COLOR_BUFFER_BIT,xt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(E),$=S.length>1;if($)for(let vt=0;vt<S.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<S.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let _=n.get(S[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_,0)}i.blitFramebuffer(0,0,W,ht,0,0,W,ht,st,i.NEAREST),c===!0&&(be.length=0,be.push(i.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&be.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let vt=0;vt<S.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let _=n.get(S[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,_,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let S=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function fe(E){return Math.min(r.maxSamples,E.samples)}function At(E){let S=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pe(E){let S=o.render.frame;h.get(E)!==S&&(h.set(E,S),E.update())}function Ht(E,S){let W=E.colorSpace,ht=E.format,st=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==tr&&W!==Xn&&(he.getTransfer(W)===ye?(ht!==In||st!==Mn)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",W)),S}function kt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=ct,this.resetTextureUnits=Q,this.getTextureUnits=H,this.setTextureUnits=it,this.setTexture2D=ft,this.setTexture2DArray=ut,this.setTexture3D=Et,this.setTextureCube=lt,this.rebindTextures=Nt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=q,this.useMultisampledRTT=At,this.dispose=I}function $A(i,t){function e(n,r=Xn){let s,o=he.getTransfer(r);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Ca)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===Fa)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===Lc)return i.RGB;if(n===In)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Da)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Oi)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===La)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(o===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ba||n===Ha||n===Ka||n===Oa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ha)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===za||n===ka||n===Va||n===Ga||n===Wa||n===ro||n===qa)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===za||n===ka)return o===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Va)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ga)return s.COMPRESSED_R11_EAC;if(n===Wa)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return s.COMPRESSED_RG11_EAC;if(n===qa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ja||n===Xa||n===Ja||n===Za||n===Qa||n===Ya||n===$a||n===tl||n===el||n===nl||n===il||n===rl||n===sl||n===ol)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ja)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ya)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sl)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===al)return o===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===hl||n===so||n===fl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ex=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ns(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:tx,fragmentShader:ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Yn{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,A=typeof XRWebGLBinding<"u",p=new ou,m={},v=e.getContextAttributes(),w=null,y=null,T=[],b=[],x=new ot,M=null,D=null,P=new tn;P.viewport=new Ne;let N=new tn;N.viewport=new Ne;let C=[P,N],F=new wa,U=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ft=T[J];return ft===void 0&&(ft=new Kr,T[J]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(J){let ft=T[J];return ft===void 0&&(ft=new Kr,T[J]=ft),ft.getGripSpace()},this.getHand=function(J){let ft=T[J];return ft===void 0&&(ft=new Kr,T[J]=ft),ft.getHandSpace()};function O(J){let ft=b.indexOf(J.inputSource);if(ft===-1)return;let ut=T[ft];ut!==void 0&&(ut.update(J.inputSource,J.frame,l||o),ut.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",G);for(let J=0;J<T.length;J++){let ft=b[J];ft!==null&&(b[J]=null,T[J].disconnect(ft))}U=null,I=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(w),d=null,f=null,u=null,r=null,y=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&A&&(u=new XRWebGLBinding(r,e)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",z),r.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Et=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?Mi:mi,Et=v.stencil?dr:Cn);let Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Dt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Be(f.textureWidth,f.textureHeight,{format:In,type:Mn,depthTexture:new jn(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,ut),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Be(d.framebufferWidth,d.framebufferHeight,{format:In,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(J){for(let ft=0;ft<J.removed.length;ft++){let ut=J.removed[ft],Et=b.indexOf(ut);Et>=0&&(b[Et]=null,T[Et].disconnect(ut))}for(let ft=0;ft<J.added.length;ft++){let ut=J.added[ft],Et=b.indexOf(ut);if(Et===-1){for(let Dt=0;Dt<T.length;Dt++)if(Dt>=b.length){b.push(ut),Et=Dt;break}else if(b[Dt]===null){b[Dt]=ut,Et=Dt;break}if(Et===-1)break}let lt=T[Et];lt&&lt.connect(ut)}}function k(J,ft){ft===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ft.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ft=J.near,ut=J.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),F.near=N.near=P.near=ft,F.far=N.far=P.far=ut,(U!==F.near||I!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,I=F.far),F.layers.mask=J.layers.mask|6,P.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let Et=J.parent,lt=F.cameras;k(F,Et);for(let Dt=0;Dt<lt.length;Dt++)k(lt[Dt],Et);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,F,Et)};function Q(J,ft,ut){ut===null?J.matrix.copy(ft.matrixWorld):(J.matrix.copy(ut.matrixWorld),J.matrix.invert(),J.matrix.multiply(ft.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ft.projectionMatrix),J.projectionMatrixInverse.copy(ft.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=bs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(J){return m[J]};let H=null;function it(J,ft){if(h=ft.getViewerPose(l||o),g=ft,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Et=!1;ut.length!==F.cameras.length&&(F.cameras.length=0,Et=!0);for(let zt=0;zt<ut.length;zt++){let qt=ut[zt],Qt=null;if(d!==null)Qt=d.getViewport(qt);else{let gt=u.getViewSubImage(f,qt);Qt=gt.viewport,zt===0&&(t.setRenderTargetTextures(y,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(y))}let nt=C[zt];nt===void 0&&(nt=new tn,nt.layers.enable(zt),nt.viewport=new Ne,C[zt]=nt),nt.matrix.fromArray(qt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(qt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),zt===0&&(F.matrix.copy(nt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Et===!0&&F.cameras.push(nt)}let lt=r.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){u=n.getBinding();let zt=u.getDepthInformation(ut[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,r.renderState)}if(lt&&lt.includes("camera-access")&&A){t.state.unbindTexture(),u=n.getBinding();for(let zt=0;zt<ut.length;zt++){let qt=ut[zt].camera;if(qt){let Qt=m[qt];Qt||(Qt=new Ns,m[qt]=Qt);let nt=u.getCameraImage(qt);Qt.sourceTexture=nt}}}}for(let ut=0;ut<T.length;ut++){let Et=b[ut],lt=T[ut];Et!==null&&lt!==void 0&&lt.update(Et,ft,l||o)}H&&H(J,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let ct=new wf;ct.setAnimationLoop(it),this.setAnimationLoop=function(J){H=J},this.dispose=function(){}}},nx=new Se,Nf=new Jt;Nf.set(-1,0,0,0,1,0,0,0,1);function ix(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Vc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,v,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(p,m):m.isMeshLambertMaterial?(s(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(p,m),u(p,m)):m.isMeshPhongMaterial?(s(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),A(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,y=v.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function A(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function rx(i,t,e,n){let r={},s={};function o(v,w){let y=w.program;n.uniformBlockBinding(v,y,r[v.id])}function a(v,w){let y=r[v.id];y===void 0&&(g(v),y=c(v),r[v.id]=y,v.addEventListener("dispose",p));let T=w.program;n.updateUBOMapping(v,T);let b=t.render.frame;s[v.id]!==b&&(l(v),s[v.id]=b)}function c(v){let w=i.createBuffer(),y=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(v){let w=r[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,x=y.length;b<x;b++){let M=y[b];if(Array.isArray(M))for(let D=0,P=M.length;D<P;D++)h(M[D],b,D,T);else h(M,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,y,T){if(f(v,w,y,T)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let P=x[D],N=A(P,!0);u(P,v.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function f(v,w,y,T){let b=v.value,x=w+"_"+y;if(Array.isArray(b)){T[x]===void 0&&(T[x]=[]);let M=T[x],D=!1;for(let P=0;P<b.length;P++)d(b[P],M,P)===!0&&(D=!0);return D}return d(b,T,x)}function d(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let T=w[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function g(v){let w=v.uniforms,y=0,T=16;for(let x=0,M=w.length;x<M;x++){let D=Array.isArray(w[x])?w[x]:[w[x]];for(let P=0,N=D.length;P<N;P++){let C=D[P],F=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(w[x])||Array.isArray(C.value),I=y;for(let z=0,G=F.length;z<G;z++){let k=F[z],Q=A(k,U),H=y%T,it=H%Q.boundary,ct=H+it;y+=it,ct!==0&&T-ct<Q.storage&&(y+=T-ct),z===0&&(I=y),y+=Q.storage}let O=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new O((y-I)/Float32Array.BYTES_PER_ELEMENT),C.__offset=I}}let b=y%T;return b>0&&(y+=T-b),v.__size=y,v.__cache={},this}function A(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let w=v.target;w.removeEventListener("dispose",p),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let v in r)i.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:m}}var sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function ox(){return ni===null&&(ni=new er(sx,16,16,Oi,rn),ni.name="DFG_LUT",ni.minFilter=Ze,ni.magFilter=Ze,ni.wrapS=Qn,ni.wrapT=Qn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Al=class{constructor(t={}){let{canvas:e=zh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let A=d,p=new Set([La,_a,Na]),m=new Set([Mn,Cn,$r,dr,Ca,Ia]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,b=null,x=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,C=null,F=null,U=null,I=null;this._outputColorSpace=$e;let O=0,z=0,G=null,k=-1,Q=null,H=new Ne,it=new Ne,ct=null,J=new pt(0),ft=0,ut=e.width,Et=e.height,lt=1,Dt=null,oe=null,zt=new Ne(0,0,ut,Et),qt=new Ne(0,0,ut,Et),Qt=!1,nt=new _i,gt=new oa,mt=!1,V=!1,q=new Se,at=new B,Y=new Ne,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Zt(){return G===null?lt:1}let L=n;function be(R,K){return e.getContext(R,K)}let Xt,fe,At,pe,Ht,kt,E,S,W,ht,st,xt,bt,$,et,vt,_,rt,tt,Rt,Mt,Tt,Vt;try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),L===null){let K="webgl2";if(L=be(K,R),L===null)throw be(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),jt("WebGLRenderer: "+R.message),R}function ie(){Xt=new Ag(L),Xt.init(),Mt=new $A(L,Xt),fe=new og(L,Xt,t,Mt),At=new QA(L,Xt),fe.reversedDepthBuffer&&f&&At.buffers.depth.setReversed(!0),F=L.createFramebuffer(),U=L.createFramebuffer(),I=L.createFramebuffer(),pe=new yg(L),Ht=new BA,kt=new YA(L,Xt,At,Ht,fe,Mt,pe),E=new gg(P),S=new Mp(L),Tt=new rg(L,S),W=new xg(L,S,pe,Tt),ht=new Mg(L,W,S,Tt,pe),rt=new Sg(L,fe,kt),et=new ag(Ht),st=new LA(P,E,Xt,fe,Tt,et),xt=new ix(P,Ht),bt=new KA,$=new WA(Xt),_=new ig(P,E,At,ht,g,c),vt=new ZA(P,ht,fe),Vt=new rx(L,pe,fe,At),tt=new sg(L,Xt,pe),Rt=new vg(L,Xt,pe),pe.programs=st.programs,P.capabilities=fe,P.extensions=Xt,P.properties=Ht,P.renderLists=bt,P.shadowMap=vt,P.state=At,P.info=pe}A!==Mn&&(D=new wg(A,e.width,e.height,a,r,s));let dt=new au(P,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let R=Xt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Xt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(R){R!==void 0&&(lt=R,this.setSize(ut,Et,!1))},this.getSize=function(R){return R.set(ut,Et)},this.setSize=function(R,K,Z=!0){if(dt.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=R,Et=K,e.width=Math.floor(R*lt),e.height=Math.floor(K*lt),Z===!0&&(e.style.width=R+"px",e.style.height=K+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(ut*lt,Et*lt).floor()},this.setDrawingBufferSize=function(R,K,Z){ut=R,Et=K,lt=Z,e.width=Math.floor(R*Z),e.height=Math.floor(K*Z),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(A===Mn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(zt)},this.setViewport=function(R,K,Z,j){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,K,Z,j),At.viewport(H.copy(zt).multiplyScalar(Zt()).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,K,Z,j){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,K,Z,j),At.scissor(it.copy(qt).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(R){At.setScissorTest(Qt=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){oe=R},this.getClearColor=function(R){return R.copy(_.getClearColor())},this.setClearColor=function(){_.setClearColor(...arguments)},this.getClearAlpha=function(){return _.getClearAlpha()},this.setClearAlpha=function(){_.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,Z=!0){let j=0;if(R){let X=!1;if(G!==null){let Ut=G.texture.format;X=p.has(Ut)}if(X){let Ut=G.texture.type,_t=m.has(Ut),Pt=_.getClearColor(),It=_.getClearAlpha(),Ot=Pt.r,Yt=Pt.g,ce=Pt.b;_t?(v[0]=Ot,v[1]=Yt,v[2]=ce,v[3]=It,L.clearBufferuiv(L.COLOR,0,v)):(w[0]=Ot,w[1]=Yt,w[2]=ce,w[3]=It,L.clearBufferiv(L.COLOR,0,w))}else j|=L.COLOR_BUFFER_BIT}K&&(j|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),C=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),_.dispose(),bt.dispose(),$.dispose(),kt.dispose(),Ht.dispose(),E.dispose(),ht.dispose(),W.dispose(),Tt.dispose(),Vt.dispose(),st.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",mu),dt.removeEventListener("sessionend",gu),qi.stop()};function Gt(R){R.preventDefault(),Ms("WebGLRenderer: Context Lost."),N=!0}function ee(){Ms("WebGLRenderer: Context Restored."),N=!1;let R=pe.autoReset,K=vt.enabled,Z=vt.autoUpdate,j=vt.needsUpdate,X=vt.type;ie(),pe.autoReset=R,vt.enabled=K,vt.autoUpdate=Z,vt.needsUpdate=j,vt.type=X}function Ft(R){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function we(R){let K=R.target;K.removeEventListener("dispose",we),qe(K)}function qe(R){Pi(R),Ht.remove(R)}function Pi(R){let K=Ht.get(R).programs;K!==void 0&&(K.forEach(function(Z){st.releaseProgram(Z)}),R.isShaderMaterial&&st.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,Z,j,X,Ut){K===null&&(K=St);let _t=X.isMesh&&X.matrixWorld.determinantAffine()<0,Pt=od(R,K,Z,j,X);At.setMaterial(j,_t);let It=Z.index,Ot=1;if(j.wireframe===!0){if(It=W.getWireframeAttribute(Z),It===void 0)return;Ot=2}let Yt=Z.drawRange,ce=Z.attributes.position,Lt=Yt.start*Ot,ue=(Yt.start+Yt.count)*Ot;Ut!==null&&(Lt=Math.max(Lt,Ut.start*Ot),ue=Math.min(ue,(Ut.start+Ut.count)*Ot)),It!==null?(Lt=Math.max(Lt,0),ue=Math.min(ue,It.count)):ce!=null&&(Lt=Math.max(Lt,0),ue=Math.min(ue,ce.count));let Ke=ue-Lt;if(Ke<0||Ke===1/0)return;Tt.setup(X,j,Pt,Z,It);let Ue,Pe=tt;if(It!==null&&(Ue=S.get(It),Pe=Rt,Pe.setIndex(Ue)),X.isMesh)j.wireframe===!0?(At.setLineWidth(j.wireframeLinewidth*Zt()),Pe.setMode(L.LINES)):Pe.setMode(L.TRIANGLES);else if(X.isLine){let on=j.linewidth;on===void 0&&(on=1),At.setLineWidth(on*Zt()),X.isLineSegments?Pe.setMode(L.LINES):X.isLineLoop?Pe.setMode(L.LINE_LOOP):Pe.setMode(L.LINE_STRIP)}else X.isPoints?Pe.setMode(L.POINTS):X.isSprite&&Pe.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let on=X._multiDrawStarts,Bt=X._multiDrawCounts,mn=X._multiDrawCount,Ae=It?S.get(It).bytesPerElement:1,ji=Ht.get(j).currentProgram.getUniforms();for(let an=0;an<mn;an++)ji.setValue(L,"_gl_DrawID",an),Pe.render(on[an]/Ae,Bt[an])}else if(X.isInstancedMesh)Pe.renderInstances(Lt,Ke,X.count);else if(Z.isInstancedBufferGeometry){let on=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Bt=Math.min(Z.instanceCount,on);Pe.renderInstances(Lt,Ke,Bt)}else Pe.render(Lt,Ke)};function pu(R,K,Z,j){C!==null&&R.isNodeMaterial&&C.setObject(j,R),mt===!0&&et.setState(R,Z,!1),R.transparent===!0&&R.side===Ve&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,os(R,K,j),R.side=Ki,R.needsUpdate=!0,os(R,K,j),R.side=Ve):os(R,K,j)}this.compile=function(R,K,Z=null){Z===null&&(Z=R),C!==null&&C.renderStart(R,K,Z),b=$.get(Z),b.init(K),M.push(b),Z.traverseVisible(function(X){X.isLight&&X.layers.test(K.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),R!==Z&&R.traverseVisible(function(X){X.isLight&&X.layers.test(K.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),V=this.localClippingEnabled,mt=et.init(this.clippingPlanes,V),mt===!0&&et.setGlobalState(this.clippingPlanes,K),C!==null&&vt.render(b.state.shadowsArray,Z,K);let j=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Ut=X.material;if(Ut)if(Array.isArray(Ut))for(let _t=0;_t<Ut.length;_t++){let Pt=Ut[_t];pu(Pt,Z,K,X),j.add(Pt)}else pu(Ut,Z,K,X),j.add(Ut)}),b=M.pop(),C!==null&&C.renderEnd(),j},this.compileAsync=function(R,K,Z=null){let j=this.compile(R,K,Z);return new Promise(X=>{function Ut(){if(j.forEach(function(_t){let It=Ht.get(_t).currentProgram;(It===void 0||It.isReady())&&j.delete(_t)}),j.size===0){X(R);return}setTimeout(Ut,10)}Xt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let El=null;function rd(R){El&&El(R)}function mu(){qi.stop()}function gu(){qi.start()}let qi=new wf;qi.setAnimationLoop(rd),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(R){El=R,dt.setAnimationLoop(R),R===null?qi.stop():qi.start()},dt.addEventListener("sessionstart",mu),dt.addEventListener("sessionend",gu),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;C!==null&&C.renderStart(R,K);let Z=dt.enabled===!0&&dt.isPresenting===!0,j=D!==null&&(G===null||Z)&&D.begin(P,G);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(K),K=dt.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,K,G),b=$.get(R,M.length),b.init(K),b.state.textureUnits=kt.getTextureUnits(),M.push(b),q.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?gt.setFromArrayCamera(K):nt.setFromProjectionMatrix(q,Ln,K.reversedDepth),V=this.localClippingEnabled,mt=et.init(this.clippingPlanes,V),T=bt.get(R,x.length),T.init(),x.push(T),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let _t=P.xr.getDepthSensingMesh();_t!==null&&Fl(_t,K,-1/0,P.sortObjects)}Fl(R,K,0,P.sortObjects),T.finish(),C!==null&&C.updateLights(b.state.lightsArray),P.sortObjects===!0&&T.sort(Dt,oe),Nt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Nt&&_.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),mt===!0&&et.beginShadows();let X=b.state.shadowsArray;if(vt.render(X,R,K),mt===!0&&et.endShadows(),(j&&D.hasRenderPass())===!1){let _t=T.opaque,Pt=T.transmissive;if(b.setupLights(),K.isArrayCamera){let It=K.cameras;if(Pt.length>0)for(let Ot=0,Yt=It.length;Ot<Yt;Ot++){let ce=It[Ot];xu(_t,Pt,R,ce)}Nt&&_.render(R);for(let Ot=0,Yt=It.length;Ot<Yt;Ot++){let ce=It[Ot];Au(T,R,ce,ce.viewport)}}else Pt.length>0&&xu(_t,Pt,R,K),Nt&&_.render(R),Au(T,R,K)}G!==null&&z===0&&(kt.updateMultisampleRenderTarget(G),kt.updateRenderTargetMipmap(G)),j&&D.end(P),R.isScene===!0&&R.onAfterRender(P,R,K),Tt.resetDefaultState(),k=-1,Q=null,M.pop(),M.length>0?(b=M[M.length-1],kt.setTextureUnits(b.state.textureUnits),mt===!0&&et.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,C!==null&&C.renderEnd()};function Fl(R,K,Z,j){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let _t=K.isArrayCamera?gt:nt;if(!R.frustumCulled||R.intersectsFrustum(_t)){j&&Y.setFromMatrixPosition(R.matrixWorld).applyMatrix4(q);let Pt=ht.update(R),It=R.material;It.visible&&T.push(R,Pt,It,Z,Y.z,null,K)}}else if(R.isMesh||R.isLine||R.isPoints){let _t=K.isArrayCamera?gt:nt;if(!R.frustumCulled||R.intersectsFrustum(_t)){let Pt=ht.update(R),It=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Y.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Y.copy(Pt.boundingSphere.center)),Y.applyMatrix4(R.matrixWorld).applyMatrix4(q)),Array.isArray(It)){let Ot=Pt.groups;for(let Yt=0,ce=Ot.length;Yt<ce;Yt++){let Lt=Ot[Yt],ue=It[Lt.materialIndex];ue&&ue.visible&&T.push(R,Pt,ue,Z,Y.z,Lt,K)}}else It.visible&&T.push(R,Pt,It,Z,Y.z,null,K)}}}let Ut=R.children;for(let _t=0,Pt=Ut.length;_t<Pt;_t++)Fl(Ut[_t],K,Z,j)}function Au(R,K,Z,j){let{opaque:X,transmissive:Ut,transparent:_t}=R;b.setupLightsView(Z),mt===!0&&et.setGlobalState(P.clippingPlanes,Z),j&&At.viewport(H.copy(j)),X.length>0&&go(X,K,Z),Ut.length>0&&go(Ut,K,Z),_t.length>0&&go(_t,K,Z),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function xu(R,K,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let Lt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Be(1,1,{generateMipmaps:!0,type:Lt?rn:Mn,minFilter:Si,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Ut=b.state.transmissionRenderTarget[j.id],_t=j.viewport||H;Ut.setSize(_t.z*P.transmissionResolutionScale,_t.w*P.transmissionResolutionScale);let Pt=P.getRenderTarget(),It=P.getActiveCubeFace(),Ot=P.getActiveMipmapLevel();P.setRenderTarget(Ut),P.getClearColor(J),ft=P.getClearAlpha(),ft<1&&P.setClearColor(16777215,.5),P.clear(),Nt&&_.render(Z);let Yt=P.toneMapping;P.toneMapping=Bn;let ce=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),mt===!0&&et.setGlobalState(P.clippingPlanes,j),go(R,Z,j),kt.updateMultisampleRenderTarget(Ut),kt.updateRenderTargetMipmap(Ut),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ue=0,Ke=K.length;ue<Ke;ue++){let Ue=K[ue],{object:Pe,geometry:on,material:Bt,group:mn}=Ue;if(Bt.side===Ve&&Pe.layers.test(j.layers)){let Ae=Bt.side;Bt.side=An,Bt.needsUpdate=!0,vu(Pe,Z,j,on,Bt,mn),Bt.side=Ae,Bt.needsUpdate=!0,Lt=!0}}Lt===!0&&(kt.updateMultisampleRenderTarget(Ut),kt.updateRenderTargetMipmap(Ut))}P.setRenderTarget(Pt,It,Ot),P.setClearColor(J,ft),ce!==void 0&&(j.viewport=ce),P.toneMapping=Yt}function go(R,K,Z){let j=K.isScene===!0?K.overrideMaterial:null;for(let X=0,Ut=R.length;X<Ut;X++){let _t=R[X],{object:Pt,geometry:It,group:Ot}=_t,Yt=_t.material;Yt.allowOverride===!0&&j!==null&&(Yt=j),Pt.layers.test(Z.layers)&&vu(Pt,K,Z,It,Yt,Ot)}}function vu(R,K,Z,j,X,Ut){C!==null&&X.isNodeMaterial&&C.setObject(R,X),R.onBeforeRender(P,K,Z,j,X,Ut),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(P,K,Z,j,R,Ut),X.transparent===!0&&X.side===Ve&&X.forceSinglePass===!1?(X.side=An,X.needsUpdate=!0,P.renderBufferDirect(Z,K,j,X,R,Ut),X.side=Ki,X.needsUpdate=!0,P.renderBufferDirect(Z,K,j,X,R,Ut),X.side=Ve):P.renderBufferDirect(Z,K,j,X,R,Ut),R.onAfterRender(P,K,Z,j,X,Ut)}function yu(R){let K=0;for(let Z of R)Z.texture!==null&&K++;return K}function os(R,K,Z){K.isScene!==!0&&(K=St);let j=Ht.get(R),X=b.state.lights,Ut=b.state.shadowsArray,_t=X.state.version,Pt=st.getParameters(R,X.state,Ut,K,Z,b.state.lightProbeGridArray),It=st.getProgramCacheKey(Pt),Ot=j.programs;j.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,j.fog=K.fog;let Yt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;j.envMap=E.get(R.envMap||j.environment,Yt),j.envMapRotation=j.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",we),Ot=new Map,j.programs=Ot,j.programVariants=new Map);let ce=Ot.get(It);if(ce!==void 0){if(j.currentProgram===ce&&j.lightsStateVersion===_t)return Mu(R,Pt),ce}else Pt.uniforms=st.getUniforms(R),C!==null&&R.isNodeMaterial&&C.build(R,Z,Pt),R.onBeforeCompile(Pt,P),ce=st.acquireProgram(Pt,It),Ot.set(It,ce),j.uniforms=Pt.uniforms;let Lt=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=et.uniform),Mu(R,Pt),j.needsLights=ld(R),j.lightsStateVersion=_t,j.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.lightProbe.value=X.state.probe,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.numLightProbeGrids=yu(b.state.lightProbeGridArray),j.currentProgram=ce,j.uniformsList=null,ce}function sd(R,K,Z,j,X){let Ut=Ht.get(R),_t=Ut.currentProgram.id+","+j+","+X,Pt=Ut.programVariants.get(_t);return Pt===void 0?(Pt=os(R,K,Z),Ut.programVariants.set(_t,Pt)):(Ut.currentProgram=Pt,Ut.uniformsList=null,Ut.outputColorSpace=j,Ut.toneMapping=X),Pt}function Su(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=ts.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function Mu(R,K){let Z=Ht.get(R);Z.outputColorSpace=K.outputColorSpace,Z.batching=K.batching,Z.batchingColor=K.batchingColor,Z.instancing=K.instancing,Z.instancingColor=K.instancingColor,Z.instancingMorph=K.instancingMorph,Z.skinning=K.skinning,Z.morphTargets=K.morphTargets,Z.morphNormals=K.morphNormals,Z.morphColors=K.morphColors,Z.morphTargetsCount=K.morphTargetsCount,Z.numClippingPlanes=K.numClippingPlanes,Z.numIntersection=K.numClipIntersection,Z.vertexAlphas=K.vertexAlphas,Z.vertexTangents=K.vertexTangents,Z.toneMapping=K.toneMapping}function od(R,K,Z,j,X){K.isScene!==!0&&(K=St),kt.resetTextureUnits();let Ut=K.fog,_t=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?K.environment:null,Pt=G===null?P.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:he.workingColorSpace,It=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ot=E.get(j.envMap||_t,It),Yt=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ce=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Lt=!!Z.morphAttributes.position,ue=!!Z.morphAttributes.normal,Ke=!!Z.morphAttributes.color,Ue=Bn;j.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ue=P.toneMapping);let Pe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,on=Pe!==void 0?Pe.length:0,Bt=Ht.get(j),mn=b.state.lights;if(mt===!0&&(V===!0||R!==Q)){let _e=R===Q&&j.id===k;et.setState(j,R,_e)}let Ae=!1,ji=!1;j.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==mn.state.version||X.isBatchedMesh&&Bt.batching===!1||!X.isBatchedMesh&&Bt.batching===!0||X.isBatchedMesh&&Bt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Bt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Bt.instancing===!1||!X.isInstancedMesh&&Bt.instancing===!0||X.isSkinnedMesh&&Bt.skinning===!1||!X.isSkinnedMesh&&Bt.skinning===!0||X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null||Bt.envMap!==Ot||j.fog===!0&&Bt.fog!==Ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==et.numPlanes||Bt.numIntersection!==et.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==ce||Bt.morphTargets!==Lt||Bt.morphNormals!==ue||Bt.morphColors!==Ke||Bt.morphTargetsCount!==on||Bt.numLightProbeGrids!==yu(b.state.lightProbeGridArray)?Ae=!0:(Bt.outputColorSpace!==Pt||Bt.toneMapping!==Ue)&&(ji=!0):(Ae=!0,Bt.__version=j.version);let an=Bt.currentProgram;(Ae===!0||ji===!0)&&(an=ji===!0?sd(j,K,X,Pt,Ue):os(j,K,X),C&&j.isNodeMaterial&&C.onUpdateProgram(j,an,Bt));let Ao=!1,Ui=!1,Xi=!1,me=an.getUniforms(),Ye=Bt.uniforms;if(At.useProgram(an.program)&&(Ao=!0,Ui=!0,Xi=!0),j.id!==k&&(k=j.id,Ui=!0),Ao||Q!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),me.setValue(L,"projectionMatrix",R.projectionMatrix),me.setValue(L,"viewMatrix",R.matrixWorldInverse);let je=me.map.cameraPosition;je!==void 0&&je.setValue(L,at.setFromMatrixPosition(R.matrixWorld)),fe.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&me.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,Ui=!0,Xi=!0)}if(Bt.needsLights&&(mn.state.sunShadowMap.length>0&&me.setValue(L,"sunShadowMap",mn.state.sunShadowMap,kt),mn.state.directionalShadowMap.length>0&&me.setValue(L,"directionalShadowMap",mn.state.directionalShadowMap,kt),mn.state.spotShadowMap.length>0&&me.setValue(L,"spotShadowMap",mn.state.spotShadowMap,kt),mn.state.pointShadowMap.length>0&&me.setValue(L,"pointShadowMap",mn.state.pointShadowMap,kt)),X.isSkinnedMesh){me.setOptional(L,X,"bindMatrix"),me.setOptional(L,X,"bindMatrixInverse");let _e=X.skeleton;_e&&(_e.boneTexture===null&&_e.computeBoneTexture(),me.setValue(L,"boneTexture",_e.boneTexture,kt))}X.isBatchedMesh&&(me.setOptional(L,X,"batchingTexture"),me.setValue(L,"batchingTexture",X._matricesTexture,kt),me.setOptional(L,X,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",X._indirectTexture,kt),me.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",X._colorsTexture,kt));let zn=Z.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&rt.update(X,Z,an),(Ui||Bt.receiveShadow!==X.receiveShadow)&&(Bt.receiveShadow=X.receiveShadow,me.setValue(L,"receiveShadow",X.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&K.environment!==null&&(Ye.envMapIntensity.value=K.environmentIntensity),Ye.dfgLUT!==void 0&&(Ye.dfgLUT.value=ox()),Ui){if(me.setValue(L,"toneMappingExposure",P.toneMappingExposure),Bt.needsLights&&ad(Ye,Xi),Ut&&j.fog===!0&&xt.refreshFogUniforms(Ye,Ut),xt.refreshMaterialUniforms(Ye,j,lt,Et,b.state.transmissionRenderTarget[R.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let _e=y,je=0;for(let oi of b.state.lightProbeGridArray)oi.texture!==null&&(_e.textures[je]=oi.texture,_e.min[je]=oi.boundingBox.min,_e.max[je]=oi.boundingBox.max,_e.resolution[je]=oi.resolution,je++);for(let oi in _e)_e[oi].length=je;Ye.probesSH.value=_e.textures,Ye.probesMin.value=_e.min,Ye.probesMax.value=_e.max,Ye.probesResolution.value=_e.resolution}ts.upload(L,Su(Bt),Ye,kt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ts.upload(L,Su(Bt),Ye,kt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&me.setValue(L,"center",X.center),me.setValue(L,"modelViewMatrix",X.modelViewMatrix),me.setValue(L,"normalMatrix",X.normalMatrix),me.setValue(L,"modelMatrix",X.matrixWorld),j.uniformsGroups!==void 0){let _e=j.uniformsGroups;for(let je=0,oi=_e.length;je<oi;je++){let wu=_e[je];Vt.update(wu,an),Vt.bind(wu,an)}}return an}function ad(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.sunLights.needsUpdate=K,R.sunLightShadows.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function ld(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,K,Z){let j=Ht.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ht.get(R.texture).__webglTexture=K,Ht.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let Z=Ht.get(R);Z.__webglFramebuffer=K,Z.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,Z=0){G=R,O=K,z=Z;let j=null,X=!1,Ut=!1;if(R){let Pt=Ht.get(R);if(Pt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(L.FRAMEBUFFER,Pt.__webglFramebuffer),H.copy(R.viewport),it.copy(R.scissor),ct=R.scissorTest,At.viewport(H),At.scissor(it),At.setScissorTest(ct),k=-1;return}else if(Pt.__webglFramebuffer===void 0)kt.setupRenderTarget(R);else if(Pt.__hasExternalTextures)kt.rebindTextures(R,Ht.get(R.texture).__webglTexture,Ht.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Yt=R.depthTexture;if(Pt.__boundDepthTexture!==Yt){if(Yt!==null&&Ht.has(Yt)&&(R.width!==Yt.image.width||R.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(R)}}let It=R.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Ut=!0);let Ot=Ht.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ot[K])?j=Ot[K][Z]:j=Ot[K],X=!0):R.samples>0&&kt.useMultisampledRTT(R)===!1?j=Ht.get(R).__webglMultisampledFramebuffer:Array.isArray(Ot)?j=Ot[Z]:j=Ot,H.copy(R.viewport),it.copy(R.scissor),ct=R.scissorTest}else H.copy(zt).multiplyScalar(lt).floor(),it.copy(qt).multiplyScalar(lt).floor(),ct=Qt;if(Z!==0&&(j=F),At.bindFramebuffer(L.FRAMEBUFFER,j)&&At.drawBuffers(R,j),At.viewport(H),At.scissor(it),At.setScissorTest(ct),X){let Pt=Ht.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+K,Pt.__webglTexture,Z)}else if(Ut){let Pt=K;for(let It=0;It<R.textures.length;It++){let Ot=Ht.get(R.textures[It]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+It,Ot.__webglTexture,Z,Pt)}}else if(R!==null&&Z!==0){let Pt=Ht.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pt.__webglTexture,Z)}k=-1};function bu(R){let K=Ht.get(R);return(K.__readFormat!==R.format||K.__readType!==R.type)&&(K.__readFormat=R.format,K.__readType=R.type,K.__formatReadable=fe.textureFormatReadable(R.format),K.__typeReadable=fe.textureTypeReadable(R.type)),K}this.readRenderTargetPixels=function(R,K,Z,j,X,Ut,_t,Pt=0){if(!(R&&R.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(It=It[_t],Array.isArray(It)&&(It=It[0])),It){At.bindFramebuffer(L.FRAMEBUFFER,It);try{let Ot=R.textures[Pt],Yt=Ot.format,ce=Ot.type;R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt);let Lt=bu(Ot);if(Lt.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-j&&Z>=0&&Z<=R.height-X&&L.readPixels(K,Z,j,X,Mt.convert(Yt),Mt.convert(ce),Ut)}finally{let Ot=G!==null?Ht.get(G).__webglFramebuffer:null;At.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,K,Z,j,X,Ut,_t,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Ht.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(It=It[_t],Array.isArray(It)&&(It=It[0])),It)if(K>=0&&K<=R.width-j&&Z>=0&&Z<=R.height-X){At.bindFramebuffer(L.FRAMEBUFFER,It);let Ot=R.textures[Pt],Yt=Ot.format,ce=Ot.type;R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Pt);let Lt=bu(Ot);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.bufferData(L.PIXEL_PACK_BUFFER,Ut.byteLength,L.STREAM_READ),L.readPixels(K,Z,j,X,Mt.convert(Yt),Mt.convert(ce),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let Ke=G!==null?Ht.get(G).__webglFramebuffer:null;At.bindFramebuffer(L.FRAMEBUFFER,Ke);let Ue=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Vh(L,Ue,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ut),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ue),L.deleteSync(Ue),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,Z=0){let j=Math.pow(2,-Z),X=Math.floor(R.image.width*j),Ut=Math.floor(R.image.height*j),_t=K!==null?K.x:0,Pt=K!==null?K.y:0;kt.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,Z,0,0,_t,Pt,X,Ut),At.unbindTexture()},this.copyTextureToTexture=function(R,K,Z=null,j=null,X=0,Ut=0){let _t,Pt,It,Ot,Yt,ce,Lt,ue,Ke,Ue=R.isCompressedTexture?R.mipmaps[Ut]:R.image;if(Z!==null)_t=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,It=Z.isBox3?Z.max.z-Z.min.z:1,Ot=Z.min.x,Yt=Z.min.y,ce=Z.isBox3?Z.min.z:0;else{let me=Math.pow(2,-X);_t=Math.floor(Ue.width*me),Pt=Math.floor(Ue.height*me),R.isDataArrayTexture?It=Ue.depth:R.isData3DTexture?It=Math.floor(Ue.depth*me):It=1,Ot=0,Yt=0,ce=0}j!==null?(Lt=j.x,ue=j.y,Ke=j.z):(Lt=0,ue=0,Ke=0);let Pe=Mt.convert(K.format),on=Mt.convert(K.type),Bt;K.isData3DTexture?(kt.setTexture3D(K,0),Bt=L.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(kt.setTexture2DArray(K,0),Bt=L.TEXTURE_2D_ARRAY):(kt.setTexture2D(K,0),Bt=L.TEXTURE_2D),At.activeTexture(L.TEXTURE0),At.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,K.flipY),At.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),At.pixelStorei(L.UNPACK_ALIGNMENT,K.unpackAlignment);let mn=At.getParameter(L.UNPACK_ROW_LENGTH),Ae=At.getParameter(L.UNPACK_IMAGE_HEIGHT),ji=At.getParameter(L.UNPACK_SKIP_PIXELS),an=At.getParameter(L.UNPACK_SKIP_ROWS),Ao=At.getParameter(L.UNPACK_SKIP_IMAGES);At.pixelStorei(L.UNPACK_ROW_LENGTH,Ue.width),At.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ue.height),At.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),At.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),At.pixelStorei(L.UNPACK_SKIP_IMAGES,ce);let Ui=R.isDataArrayTexture||R.isData3DTexture,Xi=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let me=Ht.get(R),Ye=Ht.get(K),zn=Ht.get(me.__renderTarget),_e=Ht.get(Ye.__renderTarget);At.bindFramebuffer(L.READ_FRAMEBUFFER,zn.__webglFramebuffer),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let je=0;je<It;je++)Ui&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(R).__webglTexture,X,ce+je),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ht.get(K).__webglTexture,Ut,Ke+je)),L.blitFramebuffer(Ot,Yt,Ot+_t,Yt+Pt,Lt,ue,Lt+_t,ue+Pt,L.DEPTH_BUFFER_BIT,L.NEAREST);At.bindFramebuffer(L.READ_FRAMEBUFFER,null),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Ht.has(R)){let me=Ht.get(R),Ye=Ht.get(K);At.bindFramebuffer(L.READ_FRAMEBUFFER,U),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,I);for(let zn=0;zn<It;zn++)Ui?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,me.__webglTexture,X,ce+zn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,me.__webglTexture,X),Xi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,Ut,Ke+zn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,Ut),X!==0?L.blitFramebuffer(Ot,Yt,Ot+_t,Yt+Pt,Lt,ue,Lt+_t,ue+Pt,L.COLOR_BUFFER_BIT,L.NEAREST):Xi?L.copyTexSubImage3D(Bt,Ut,Lt,ue,Ke+zn,Ot,Yt,_t,Pt):L.copyTexSubImage2D(Bt,Ut,Lt,ue,Ot,Yt,_t,Pt);At.bindFramebuffer(L.READ_FRAMEBUFFER,null),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xi?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Bt,Ut,Lt,ue,Ke,_t,Pt,It,Pe,on,Ue.data):K.isCompressedArrayTexture?L.compressedTexSubImage3D(Bt,Ut,Lt,ue,Ke,_t,Pt,It,Pe,Ue.data):L.texSubImage3D(Bt,Ut,Lt,ue,Ke,_t,Pt,It,Pe,on,Ue):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ut,Lt,ue,_t,Pt,Pe,on,Ue.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ut,Lt,ue,Ue.width,Ue.height,Pe,Ue.data):L.texSubImage2D(L.TEXTURE_2D,Ut,Lt,ue,_t,Pt,Pe,on,Ue);At.pixelStorei(L.UNPACK_ROW_LENGTH,mn),At.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ae),At.pixelStorei(L.UNPACK_SKIP_PIXELS,ji),At.pixelStorei(L.UNPACK_SKIP_ROWS,an),At.pixelStorei(L.UNPACK_SKIP_IMAGES,Ao),Ut===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&L.generateMipmap(Bt),At.unbindTexture()},this.initRenderTarget=function(R){Ht.get(R).__webglFramebuffer===void 0&&kt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?kt.setTextureCube(R,0):R.isData3DTexture?kt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?kt.setTexture2DArray(R,0):kt.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){O=0,z=0,G=null,At.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var yl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ax=new Xr(-1,1,1,-1,0,1),lu=class extends ge{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},lx=new lu,ri=class{constructor(t){this._mesh=new re(lx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,ax)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Sl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var _f={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var is=class i extends yl{constructor(t,e=1,n,r){super(),this.strength=e,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new pt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Be(s,o,{type:rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Be(s,o,{type:rn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Be(s,o,{type:rn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=_f;this.highPassUniforms=oo.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ot(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=oo.clone(Sl.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:Sl.vertexShader,fragmentShader:Sl.fragmentShader,premultipliedAlpha:!0,blending:xn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new pt,this._oldClearAlpha=1,this._basic=new Ee,this._fsQuad=new ri(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ot(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let r=[],s=[];for(let o=1;o<t;o+=2){let a=e[o],c=o+1<t?e[o+1]:0,l=a+c;r.push((o*a+(o+1)*c)/l),s.push(l)}return new de({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};is.BlurDirectionX=new ot(1,0);is.BlurDirectionY=new ot(0,1);var Ce={bg:new pt(394266),purple:new pt(10639871),blue:new pt(4172287),violet:new pt(6962431),pale:new pt(15129855),pink:new pt(14715903),mint:new pt(8257488)},wt=(i=0,t=0,e=0)=>new B(i,t,e),fn=(i,t=0,e=1)=>i<t?t:i>e?e:i,dn=(i,t,e)=>i+(t-i)*e,Te=(i,t=0,e=1)=>(i=fn((i-t)/(e-t)),i*i*(3-2*i)),uu=(i,t,e)=>Te(1-Math.abs(i-t)/e),cu=7,yt=()=>(cu=cu*16807%2147483647,(cu-1)/2147483646),Kt=(i,t)=>i+(t-i)*yt(),Ie=()=>(yt()+yt()+yt()+yt()-2)*1,te=matchMedia("(max-width: 820px)").matches||matchMedia("(pointer: coarse)").matches&&Math.min(innerWidth,innerHeight)<700,Vi=matchMedia("(prefers-reduced-motion: reduce)").matches;function Lf(i){let t=new Al({canvas:i,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1});t.toneMapping=Bn,t.outputColorSpace=tr,t.shadowMap.enabled=!te,t.shadowMap.type=ur;let e=new Or;e.background=Ce.bg.clone(),e.fog=new Rs(Ce.bg.clone(),.03);let n=new tn(38,1,.05,400),r={ratio:1,dof:!te,samples:4},s={type:rn,minFilter:Ze,magFilter:Ze},o=new Be(4,4,{...s,samples:r.samples});o.depthTexture=new jn(4,4),o.depthTexture.type=Cn;let a=new Be(4,4,{...s,depthBuffer:!1}),c=new Be(4,4,{...s,depthBuffer:!1}),l=new Be(4,4,{...s,depthBuffer:!1}),h=new is(new ot(4,4),.42,.7,.85),u="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",f=`uniform sampler2D tDepth; uniform float near, far, focus, aperture, maxBlur;
    float viewZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return near * far / (far - d * (far - near)); }
    float coc(vec2 uv){ float z = viewZ(uv); if (z > 220.0) return 0.0; return clamp(aperture * abs(z - focus) / max(z, 0.05), 0.0, 1.0); }
`,d={tDepth:{value:o.depthTexture},near:{value:.05},far:{value:400},focus:{value:5},aperture:{value:.5},maxBlur:{value:.012}},g=new ri(new de({uniforms:{tMap:{value:null},px:{value:new ot}},vertexShader:u,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px;
      vec4 t(vec2 o){ vec3 c = texture2D(tMap, vUv + o * px).rgb; if (!(c.r + c.g + c.b < 1e5)) c = vec3(0.0); c = min(c, vec3(16.0)); float w = 1.0 / (1.0 + max(c.r, max(c.g, c.b))); return vec4(c * w, w); }
      void main(){ vec4 a = t(vec2(-1.0, -1.0)) + t(vec2(1.0, -1.0)) + t(vec2(-1.0, 1.0)) + t(vec2(1.0, 1.0)) + 2.0 * t(vec2(0.0)); gl_FragColor = vec4(a.rgb / a.a, 1.0); }`})),A=new ri(new de({uniforms:{...d,tMap:{value:null},aspect:{value:1}},vertexShader:u,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap; uniform float aspect; ${f}
      void main(){
        float z0 = viewZ(vUv), c0 = coc(vUv); vec3 sum = texture2D(tMap, vUv).rgb; float w = 1.0, cov = 0.0;
        float rot = 6.2832 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        for (int i = 1; i < 38; i++) {
          float r = sqrt((float(i) - 0.5) / 37.0), t = float(i) * 2.39996 + rot;
          vec2 uv = vUv + vec2(cos(t), sin(t) * aspect) * r * maxBlur;
          float cs = coc(uv), zs = viewZ(uv);
          float reach = zs < z0 ? cs : min(cs, c0);
          float k = smoothstep(r - 0.14, r + 0.05, reach);
          sum += texture2D(tMap, uv).rgb * k; w += k; cov += k * cs;
        }
        gl_FragColor = vec4(sum / w, cov / 37.0);
      }`})),p=new ri(new de({uniforms:{tMap:{value:null},px:{value:new ot}},vertexShader:u,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 px; void main(){ vec4 a = texture2D(tMap, vUv) * 0.25; a += (texture2D(tMap, vUv + px * vec2(1.0, 0.0)) + texture2D(tMap, vUv - px * vec2(1.0, 0.0)) + texture2D(tMap, vUv + px * vec2(0.0, 1.0)) + texture2D(tMap, vUv - px * vec2(0.0, 1.0))) * 0.125;
      a += (texture2D(tMap, vUv + px) + texture2D(tMap, vUv - px) + texture2D(tMap, vUv + px * vec2(1.0, -1.0)) + texture2D(tMap, vUv + px * vec2(-1.0, 1.0))) * 0.0625; gl_FragColor = a; }`})),m=new ri(new de({uniforms:{...d,tMap:{value:null},tBlur:{value:null},on:{value:1}},vertexShader:u,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap, tBlur; uniform float on; ${f}
      void main(){ vec3 a = texture2D(tMap, vUv).rgb; if (!(a.r + a.g + a.b < 1e5)) a = vec3(0.0);
        if (on > 0.5) { vec4 b = texture2D(tBlur, vUv); a = mix(a, b.rgb, smoothstep(0.03, 0.22, max(coc(vUv), b.a * 1.7))); }
        gl_FragColor = vec4(clamp(a, 0.0, 40.0), 1.0); }`})),v=new ri(new de({uniforms:{tMap:{value:null},time:{value:0},flash:{value:0},exposure:{value:1},rush:{value:0},grain:{value:.03},aspect:{value:1},center:{value:new ot(.5,.5)}},vertexShader:u,depthTest:!1,depthWrite:!1,fragmentShader:`varying vec2 vUv; uniform sampler2D tMap; uniform float time, flash, exposure, rush, grain, aspect; uniform vec2 center;
      float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
      vec3 tap(vec2 uv, float s){ vec2 d = uv - 0.5; float k = 0.0016 + s;
        return vec3(texture2D(tMap, uv + d * k).r, texture2D(tMap, uv).g, texture2D(tMap, uv - d * k * 1.2).b); }
      void main(){
        vec2 d = vUv - center; float r2 = dot(d * vec2(aspect, 1.0) * 0.8, d * vec2(aspect, 1.0) * 0.8);
        vec3 c = vec3(0.0);
        if (rush > 0.01) { float n = hash(vUv * 913.0 + time) * 0.12;
          for (int i = 0; i < 9; i++) { float s = (float(i) / 9.0 + n) * rush * 0.16; c += tap(center + d * (1.0 - s), rush * 0.012); } c /= 9.0; }
        else c = tap(vUv, r2 * 0.0035);
        c *= exposure;
        c += vec3(0.86, 0.78, 1.0) * flash * flash * 3.2 + vec3(0.42, 0.2, 1.0) * flash * 0.9;
        { float m = max(max(c.r, c.g), max(c.b, 1e-4)); vec3 keep = c / m * aces(vec3(m * 0.82)); c = mix(aces(c * 0.82), keep, 0.55); }   // strong light stays purple instead of turning white
        c = pow(c, vec3(1.0 / 2.2));
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);                       // a little more contrast
        c *= 1.0 - smoothstep(0.18, 1.05, r2) * 0.62;                    // darker corners
        float g = hash(vUv * vec2(1920.0, 1080.0) + fract(time) * 61.0) - 0.5;
        c += g * grain * (1.0 - 0.5 * dot(c, vec3(0.333)));
        gl_FragColor = vec4(c, 1.0); }`})),w={renderer:t,scene:e,camera:n,q:r,flash:0,rush:0,exposure:1,focus:5,aperture:.5,blurSize:.012,pxScale:{value:500},size(y,T,b){r.ratio=b,t.setPixelRatio(b),t.setSize(y,T,!1);let x=Math.max(2,Math.floor(y*b)),M=Math.max(2,Math.floor(T*b));o.setSize(x,M),l.setSize(x,M),a.setSize(x>>1,M>>1),c.setSize(x>>1,M>>1),h.setSize(x>>1,M>>1),n.aspect=y/T,v.material.uniforms.aspect.value=A.material.uniforms.aspect.value=y/T,g.material.uniforms.px.value.set(1/x,1/M),p.material.uniforms.px.value.set(2/x,2/M),w.H=M},draw(y){n.updateProjectionMatrix(),w.pxScale.value=w.H/(2*Math.tan(n.fov*Math.PI/360)),d.focus.value=w.focus,d.aperture.value=w.aperture,d.maxBlur.value=w.blurSize,t.setRenderTarget(o),t.render(e,n),r.dof&&(g.material.uniforms.tMap.value=o.texture,t.setRenderTarget(a),g.render(t),A.material.uniforms.tMap.value=a.texture,t.setRenderTarget(c),A.render(t),p.material.uniforms.tMap.value=c.texture,t.setRenderTarget(a),p.render(t));let T=m.material.uniforms;T.tMap.value=o.texture,T.tBlur.value=a.texture,T.on.value=r.dof?1:0,t.setRenderTarget(l),m.render(t),h.render(t,null,l,0,!1);let b=v.material.uniforms;b.tMap.value=l.texture,b.time.value=y%100,b.flash.value=w.flash,b.rush.value=Vi?0:w.rush,b.exposure.value=w.exposure,t.setRenderTarget(null),v.render(t)},bloom:h};return w.uniformsLast=v.material.uniforms,e.environment=cx(t),e.environmentIntensity=.55,w}function cx(i){let t=new Or;t.background=new pt(460060);let e=(s,o,a,c,l,h,u)=>{let f=new re(new Qe(h,u),new Ee({color:new pt(s).multiplyScalar(o),side:Ve}));f.position.set(a,c,l),f.lookAt(0,0,0),t.add(f)};e(15327999,7,0,7,1,6,2),e(9063935,9,-7,1,1,2,7),e(4165119,8,7,1.5,-1,2,6),e(13154559,3,2,1,7,5,1.4),e(5909759,3,0,-4,-7,9,2),e(16751336,2,-4,4,-6,2,2);let n=new es(i),r=n.fromScene(t,.035).texture;return n.dispose(),r}var ux=(()=>{let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)");for(let n=1;n<=16;n++){let r=n/16;e.addColorStop(r,`rgba(255,255,255,${(Math.exp(-r*r*7)*(1-r)**1.5).toFixed(4)})`)}return t.fillStyle=e,t.fillRect(0,0,128,128),new Vr(i)})();function pn(i,t,e=1){let n=new Fs(new kr({map:ux,color:new pt(i).multiplyScalar(e),transparent:!0,blending:xn,depthWrite:!1,fog:!1}));return n.scale.setScalar(t),n}function Dn(i,t,e,n={}){let r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);let s=new Vr(r);return s.colorSpace=n.linear?Xn:$e,s.anisotropy=8,n.repeat&&(s.wrapS=s.wrapT=_r,s.repeat.set(n.repeat[0],n.repeat[1])),s}var wn='"Outfit","Segoe UI",system-ui,sans-serif',ze={time:{value:0},px:{value:500}},ki=class{constructor(t,e={}){let n=t.length,r=t[0].length,s=new Float32Array(n*r*4),o=new Float32Array(n*r*2),a=new Float32Array(n*r*2),c=new Float32Array(n*r*2),l=new Float32Array(n*r*6),h=new Float32Array(n*r*6),u=new Float32Array(n*r*6),f=[];for(let m=0;m<n;m++){let v=e.color?e.color(m):Ce.purple,w=e.width?e.width(m):.01,y=yt(),T=e.gain?e.gain(m):1;for(let b=0;b<r;b++){let x=t[m][b],M=(m*r+b)*4;s[M]=x.x,s[M+1]=x.y,s[M+2]=x.z,s[M+3]=e.taper?e.taper(m,b/(r-1)):1;for(let D=0;D<2;D++){let P=(m*r+b)*2+D;o[P]=b/(r-1),a[P]=D*2-1,c[P]=m,h.set([v.r*T,v.g*T,v.b*T],P*3),u.set([w,y,e.start?e.start(m):0],P*3)}if(b<r-1){let D=(m*r+b)*2;f.push(D,D+1,D+2,D+1,D+3,D+2)}}}let d=new er(s,r,n,In,bn);d.needsUpdate=!0;let g=new ge;g.setAttribute("position",new xe(l,3)),g.setAttribute("aT",new xe(o,1)),g.setAttribute("aS",new xe(a,1)),g.setAttribute("aR",new xe(c,1)),g.setAttribute("aC",new xe(h,3)),g.setAttribute("aI",new xe(u,3)),g.setIndex(f),this.u={tP:{value:d},uM:{value:r},uTime:ze.time,uPx:ze.px,uHead:{value:e.head??9},uWob:{value:e.wobble??.02},uGain:{value:1},uFlow:{value:e.flow??1},uFreq:{value:e.freq??6},uNear:{value:e.near??.6},uFade:{value:e.fade??.012}},this.mesh=new re(g,new de({uniforms:this.u,transparent:!0,depthWrite:!1,side:Ve,blending:xn,vertexShader:`uniform highp sampler2D tP; uniform float uM, uTime, uPx, uWob, uNear, uFade; attribute float aT, aS, aR; attribute vec3 aC, aI;
        varying vec3 vC; varying float vT, vS, vP, vF, vSt;
        vec4 at(float i){ return texelFetch(tP, ivec2(int(clamp(i, 0.0, uM - 1.0)), int(aR)), 0); }
        vec3 wob(vec3 p, float s){ return p + uWob * vec3(sin(s * 23.0 + uTime * 1.7 + aI.y * 40.0), cos(s * 19.0 - uTime * 1.3 + aI.y * 70.0), sin(s * 17.0 + uTime * 1.1 + aI.y * 90.0)); }
        void main(){
          float i = aT * (uM - 1.0);
          vec4 c = at(i); vec3 p = wob(c.xyz, aT), a = wob(at(i - 1.0).xyz, aT - 1.0 / uM), b = wob(at(i + 1.0).xyz, aT + 1.0 / uM);
          vec3 P = (modelMatrix * vec4(p, 1.0)).xyz, tan = normalize((modelMatrix * vec4(b - a, 0.0)).xyz + 1e-6), view = cameraPosition - P;
          float d = length(view);
          vec3 side = normalize(cross(tan, view) + 1e-6);
          float w = aI.x * c.w, wmin = 0.75 * d / uPx;
          float thin = min(1.0, w / wmin); w = max(w, wmin);
          P += side * aS * w * 2.2;
          vC = aC; vT = aT; vS = aS; vP = aI.y; vSt = aI.z;
          vF = thin * smoothstep(uNear * 0.25, uNear, d) * exp(-d * uFade) * smoothstep(0.0, 0.02, c.w);
          gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.0);
        }`,fragmentShader:`uniform float uTime, uHead, uFlow, uFreq, uGain; varying vec3 vC; varying float vT, vS, vP, vF, vSt;
        float h(float n){ return fract(sin(n) * 43758.5453); }
        float ns(float x){ float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(h(i), h(i + 1.0), f); }
        void main(){
          float head = uHead - vSt; if (vT > head) discard;
          float x = abs(vS), body = exp(-x * x * 9.0) - 0.0001, core = exp(-x * x * 70.0);
          float s = vT * uFreq * 6.0 + vP * 60.0;
          float f = 0.45 + 0.9 * ns(s - uTime * 1.6 * uFlow) + 1.6 * pow(ns(s * 0.37 - uTime * 2.3 * uFlow + 9.0), 7.0) * 3.0;
          float tip = exp(-(head - vT) * 60.0) * 4.0 * step(head, 1.0);
          vec3 c = vC * body * (f + tip) * 0.34 + mix(vC, vec3(1.0), 0.45) * core * (f + tip) * 0.75;
          gl_FragColor = vec4(c * vF * uGain * 0.62, 1.0);
        }`})),this.mesh.frustumCulled=!1;let A=this.mesh.material.clone();A.uniforms=this.u,A.blending=yi,A.transparent=!0,A.depthWrite=!0,A.colorWrite=!1,A.fragmentShader="uniform float uHead; varying float vT, vS, vF, vSt; varying vec3 vC; void main(){ if (vT > uHead - vSt || abs(vS) > 0.55 || vF < 0.35 || dot(vC, vec3(1.0)) < 1.1) discard; gl_FragColor = vec4(0.0); }";let p=new re(g,A);p.frustumCulled=!1,p.renderOrder=50,te||this.mesh.add(p)}};function bi(i,t={}){let e=t.points||260,n=t.threads||26,r=t.radius||.16,s=[],o=i.computeFrenetFrames(e-1),a=i.getPoints(e-1),c=[];for(let l=0;l<n+1;l++){let h=l===0,u=l<n*.45,f=h?0:r*(u?Kt(.12,.45):Kt(.5,1.5)),d=yt()*6.28,g=Kt(2,7)*(yt()<.5?-1:1),A=Kt(1,4);c.push(h?0:u?1:2),s.push(a.map((p,m)=>{let v=m/(e-1),w=d+v*g*6.28*(t.twist||1),y=f*(.65+.35*Math.sin(v*6.28*A+d));return p.clone().addScaledVector(o.normals[m],Math.cos(w)*y).addScaledVector(o.binormals[m],Math.sin(w)*y)}))}return new ki(s,{width:l=>(c[l]===0?.034:c[l]===1?Kt(.006,.013):Kt(.002,.005))*(t.scale||1),gain:l=>(c[l]===0?2.6:c[l]===1?Kt(.8,1.7):Kt(.35,.9))*(t.power||1),color:l=>c[l]===0?new pt(11893759):new pt().copy(Ce.violet).lerp(yt()<.35?Ce.blue:yt()<.25?Ce.pink:Ce.purple,yt()),wobble:t.wobble??.012,freq:t.freq??5,flow:t.flow??1,fade:t.fade,near:t.near,head:t.head,taper:t.taper})}function si(i,t,e={}){let n=new Float32Array(i*3),r=new Float32Array(i*2),s=new Float32Array(i*3),o=new pt;for(let l=0;l<i;l++)n.set([Kt(-t[0],t[0]),Kt(-t[1],t[1]),Kt(-t[2],t[2])],l*3),r.set([yt(),yt()],l*2),o.copy(Ce.purple).lerp(yt()<.4?Ce.blue:Ce.pale,yt()),s.set([o.r,o.g,o.b],l*3);let a=new ge;a.setAttribute("position",new xe(n,3)),a.setAttribute("aA",new xe(r,2)),a.setAttribute("aC",new xe(s,3));let c=new xi(a,new de({uniforms:{uTime:ze.time,uPx:ze.px,uSize:{value:e.size||.03},uGain:{value:e.gain||1},uMax:{value:te?26:46}},transparent:!0,depthWrite:!1,blending:xn,vertexShader:`uniform float uTime, uPx, uSize, uMax; attribute vec2 aA; attribute vec3 aC; varying vec3 vC; varying float vA;
      void main(){ vec3 p = position + vec3(sin(uTime * 0.17 + aA.x * 40.0), sin(uTime * 0.13 + aA.y * 50.0), cos(uTime * 0.15 + aA.x * 60.0)) * 0.35;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); float d = -mv.z; float s = uSize * (0.4 + pow(aA.x, 5.0) * 2.4) * uPx / d;
        gl_PointSize = clamp(s, 1.0, uMax); vA = min(1.0, s) * smoothstep(0.25, 1.4, d) * exp(-d * 0.045) * (0.6 + 0.4 * sin(uTime * 1.5 + aA.y * 60.0)) / (1.0 + max(0.0, s - 9.0) * 0.09);
        vC = aC; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uGain; varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard;
        float disc = smoothstep(1.0, 0.7, r) * 0.55 + exp(-r * r * 7.0) * 0.7; gl_FragColor = vec4(vC * disc * vA * uGain, 1.0); }`}));return c.frustumCulled=!1,c}var Ml=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,r,s,o=.5*(Math.sqrt(3)-1),a=(t+e)*o,c=Math.floor(t+a),l=Math.floor(e+a),h=(3-Math.sqrt(3))/6,u=(c+l)*h,f=c-u,d=l-u,g=t-f,A=e-d,p,m;g>A?(p=1,m=0):(p=0,m=1);let v=g-p+h,w=A-m+h,y=g-1+2*h,T=A-1+2*h,b=c&255,x=l&255,M=this.perm[b+this.perm[x]]%12,D=this.perm[b+p+this.perm[x+m]]%12,P=this.perm[b+1+this.perm[x+1]]%12,N=.5-g*g-A*A;N<0?n=0:(N*=N,n=N*N*this._dot(this.grad3[M],g,A));let C=.5-v*v-w*w;C<0?r=0:(C*=C,r=C*C*this._dot(this.grad3[D],v,w));let F=.5-y*y-T*T;return F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[P],y,T)),70*(n+r+s)}noise3d(t,e,n){let r,s,o,a,l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),f=Math.floor(n+l),d=1/6,g=(h+u+f)*d,A=h-g,p=u-g,m=f-g,v=t-A,w=e-p,y=n-m,T,b,x,M,D,P;v>=w?w>=y?(T=1,b=0,x=0,M=1,D=1,P=0):v>=y?(T=1,b=0,x=0,M=1,D=0,P=1):(T=0,b=0,x=1,M=1,D=0,P=1):w<y?(T=0,b=0,x=1,M=0,D=1,P=1):v<y?(T=0,b=1,x=0,M=0,D=1,P=1):(T=0,b=1,x=0,M=1,D=1,P=0);let N=v-T+d,C=w-b+d,F=y-x+d,U=v-M+2*d,I=w-D+2*d,O=y-P+2*d,z=v-1+3*d,G=w-1+3*d,k=y-1+3*d,Q=h&255,H=u&255,it=f&255,ct=this.perm[Q+this.perm[H+this.perm[it]]]%12,J=this.perm[Q+T+this.perm[H+b+this.perm[it+x]]]%12,ft=this.perm[Q+M+this.perm[H+D+this.perm[it+P]]]%12,ut=this.perm[Q+1+this.perm[H+1+this.perm[it+1]]]%12,Et=.6-v*v-w*w-y*y;Et<0?r=0:(Et*=Et,r=Et*Et*this._dot3(this.grad3[ct],v,w,y));let lt=.6-N*N-C*C-F*F;lt<0?s=0:(lt*=lt,s=lt*lt*this._dot3(this.grad3[J],N,C,F));let Dt=.6-U*U-I*I-O*O;Dt<0?o=0:(Dt*=Dt,o=Dt*Dt*this._dot3(this.grad3[ft],U,I,O));let oe=.6-z*z-G*G-k*k;return oe<0?a=0:(oe*=oe,a=oe*oe*this._dot3(this.grad3[ut],z,G,k)),32*(r+s+o+a)}noise4d(t,e,n,r){let s=this.grad4,o=this.simplex,a=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20,h,u,f,d,g,A=(t+e+n+r)*c,p=Math.floor(t+A),m=Math.floor(e+A),v=Math.floor(n+A),w=Math.floor(r+A),y=(p+m+v+w)*l,T=p-y,b=m-y,x=v-y,M=w-y,D=t-T,P=e-b,N=n-x,C=r-M,F=D>P?32:0,U=D>N?16:0,I=P>N?8:0,O=D>C?4:0,z=P>C?2:0,G=N>C?1:0,k=F+U+I+O+z+G,Q=o[k][0]>=3?1:0,H=o[k][1]>=3?1:0,it=o[k][2]>=3?1:0,ct=o[k][3]>=3?1:0,J=o[k][0]>=2?1:0,ft=o[k][1]>=2?1:0,ut=o[k][2]>=2?1:0,Et=o[k][3]>=2?1:0,lt=o[k][0]>=1?1:0,Dt=o[k][1]>=1?1:0,oe=o[k][2]>=1?1:0,zt=o[k][3]>=1?1:0,qt=D-Q+l,Qt=P-H+l,nt=N-it+l,gt=C-ct+l,mt=D-J+2*l,V=P-ft+2*l,q=N-ut+2*l,at=C-Et+2*l,Y=D-lt+3*l,St=P-Dt+3*l,Nt=N-oe+3*l,Zt=C-zt+3*l,L=D-1+4*l,be=P-1+4*l,Xt=N-1+4*l,fe=C-1+4*l,At=p&255,pe=m&255,Ht=v&255,kt=w&255,E=a[At+a[pe+a[Ht+a[kt]]]]%32,S=a[At+Q+a[pe+H+a[Ht+it+a[kt+ct]]]]%32,W=a[At+J+a[pe+ft+a[Ht+ut+a[kt+Et]]]]%32,ht=a[At+lt+a[pe+Dt+a[Ht+oe+a[kt+zt]]]]%32,st=a[At+1+a[pe+1+a[Ht+1+a[kt+1]]]]%32,xt=.6-D*D-P*P-N*N-C*C;xt<0?h=0:(xt*=xt,h=xt*xt*this._dot4(s[E],D,P,N,C));let bt=.6-qt*qt-Qt*Qt-nt*nt-gt*gt;bt<0?u=0:(bt*=bt,u=bt*bt*this._dot4(s[S],qt,Qt,nt,gt));let $=.6-mt*mt-V*V-q*q-at*at;$<0?f=0:($*=$,f=$*$*this._dot4(s[W],mt,V,q,at));let et=.6-Y*Y-St*St-Nt*Nt-Zt*Zt;et<0?d=0:(et*=et,d=et*et*this._dot4(s[ht],Y,St,Nt,Zt));let vt=.6-L*L-be*be-Xt*Xt-fe*fe;return vt<0?g=0:(vt*=vt,g=vt*vt*this._dot4(s[st],L,be,Xt,fe)),27*(h+u+f+d+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,r){return t[0]*e+t[1]*n+t[2]*r}_dot4(t,e,n,r,s){return t[0]*e+t[1]*n+t[2]*r+t[3]*s}};var fo=new B;function Hn(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let l=.5*o/(o+a),h=1-fo.angleTo(i)/c;return Math.sign(fo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var De=class i extends nn{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,h=new B(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,A=new B,p=.5/o;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*s,u[m+1]=h.y*Math.sign(c.y)+l.y*s,u[m+2]=h.z*Math.sign(c.z)+l.z*s,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:A.set(1,0,0),d[v+0]=Hn(A,l,"z","y",s,n),d[v+1]=1-Hn(A,l,"y","z",s,e);break;case 1:A.set(-1,0,0),d[v+0]=1-Hn(A,l,"z","y",s,n),d[v+1]=1-Hn(A,l,"y","z",s,e);break;case 2:A.set(0,1,0),d[v+0]=1-Hn(A,l,"x","z",s,t),d[v+1]=Hn(A,l,"z","x",s,n);break;case 3:A.set(0,-1,0),d[v+0]=1-Hn(A,l,"x","z",s,t),d[v+1]=1-Hn(A,l,"z","x",s,n);break;case 4:A.set(0,0,1),d[v+0]=1-Hn(A,l,"x","y",s,t),d[v+1]=1-Hn(A,l,"y","x",s,e);break;case 5:A.set(0,0,-1),d[v+0]=Hn(A,l,"x","y",s,t),d[v+1]=1-Hn(A,l,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var bl=class extends lr{constructor(t){super(t)}load(t,e,n,r){let s=this,o=new qs(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){let c=s.parse(JSON.parse(a));e&&e(c)},n,r)}parse(t){return new po(t)}},po=class{constructor(t){this.isFont=!0,this.type="Font",this.data=t}generateShapes(t,e=100,n="ltr"){let r=[],s=hx(t,e,this.data,n);for(let o=0,a=s.length;o<a;o++)r.push(...s[o].toShapes());return r}};function hx(i,t,e,n){let r=Array.from(i),s=t/e.resolution,o=(e.boundingBox.yMax-e.boundingBox.yMin+e.underlineThickness)*s,a=[],c=0,l=0;(n=="rtl"||n=="tb")&&r.reverse();for(let h=0;h<r.length;h++){let u=r[h];if(u===`
`)c=0,l-=o;else{let f=fx(u,s,c,l,e);n=="tb"?(c=0,l+=e.ascender*s):c+=f.offsetX,a.push(f.path)}}return a}function fx(i,t,e,n,r){let s=r.glyphs[i]||r.glyphs["?"];if(!s){console.error('THREE.Font: character "'+i+'" does not exists in font family '+r.familyName+".");return}let o=new Ys,a,c,l,h,u,f,d,g;if(s.o){let A=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let p=0,m=A.length;p<m;)switch(A[p++]){case"m":a=A[p++]*t+e,c=A[p++]*t+n,o.moveTo(a,c);break;case"l":a=A[p++]*t+e,c=A[p++]*t+n,o.lineTo(a,c);break;case"q":l=A[p++]*t+e,h=A[p++]*t+n,u=A[p++]*t+e,f=A[p++]*t+n,o.quadraticCurveTo(u,f,l,h);break;case"b":l=A[p++]*t+e,h=A[p++]*t+n,u=A[p++]*t+e,f=A[p++]*t+n,d=A[p++]*t+e,g=A[p++]*t+n,o.bezierCurveTo(u,f,d,g,l,h);break}}return{offsetX:s.ha*t,path:o}}var wl=class i extends Vs{constructor(t,e={}){let n=e.font;if(n===void 0)super();else{let r=n.generateShapes(t,e.size,e.direction);e.depth===void 0&&(e.depth=50),e.bevelThickness===void 0&&(e.bevelThickness=10),e.bevelSize===void 0&&(e.bevelSize=8),e.bevelEnabled===void 0&&(e.bevelEnabled=!1),super(r,e)}this.type="TextGeometry"}toJSON(){return super.toJSON()}static fromJSON(t){let e=t.options;return e.font=new po(e.font.data),new i(e.text,e)}};function hu(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ge;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Bf(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let A=0;A<o[h].length;++A)d.push(o[h][A][f]);let g=Bf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Bf(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let A=h.getComponent(f,g);a.setComponent(f+u,g,A)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Hf={glyphs:{"0":{ha:671,x_min:0,x_max:671,o:"m 337 -11 q 178 36 248 -11 q 68 165 108 82 q 27 356 27 248 q 67 546 27 463 q 176 674 107 628 q 334 721 246 721 q 494 674 424 721 q 604 546 564 628 q 644 354 644 463 q 604 164 644 246 q 494 35 564 81 q 337 -11 425 -11 z m 335 143 q 405 168 376 143 q 450 239 434 192 q 465 355 465 286 q 450 470 465 423 q 405 542 434 517 q 334 566 376 566 q 266 542 295 566 q 222 471 237 518 q 206 356 206 424 q 222 240 206 287 q 266 168 237 192 q 335 143 295 143 z"},"1":{ha:390,x_min:0,x_max:390,o:"m 151 0 l 151 560 l 16 560 l 16 709 l 328 709 l 328 0 z"},"2":{ha:576,x_min:0,x_max:576,o:"m 22 0 l 22 97 l 300 380 q 333 420 320 402 q 352 452 346 437 q 357 485 357 468 q 332 545 357 523 q 268 567 308 567 q 199 546 230 567 q 135 474 168 524 l 18 578 q 128 684 61 648 q 282 721 195 721 q 415 693 359 721 q 502 614 471 665 q 532 492 532 562 q 521 414 532 450 q 486 344 510 379 q 422 272 462 310 l 296 149 l 547 149 l 547 0 z"},"3":{ha:569,x_min:0,x_max:569,o:"m 256 -11 q 118 14 181 -11 q 11 87 55 40 l 125 199 q 178 156 143 173 q 253 140 214 140 q 312 152 286 140 q 352 184 337 163 q 366 236 366 206 q 351 288 366 266 q 308 320 336 309 q 243 331 281 331 q 202 328 223 331 q 167 321 180 326 l 167 419 l 288 560 l 60 560 l 60 709 l 526 709 l 526 612 l 372 437 q 448 413 413 433 q 516 340 491 387 q 541 231 541 294 q 506 104 541 159 q 406 20 471 50 q 256 -11 342 -11 z"},"4":{ha:613,x_min:0,x_max:613,o:"m 18 243 l 240 709 l 432 709 l 229 294 l 351 294 l 351 427 l 526 427 l 526 294 l 594 294 l 594 145 l 526 145 l 526 0 l 351 0 l 351 145 l 18 145 z"},"5":{ha:568,x_min:0,x_max:568,o:"m 257 -11 q 118 14 184 -11 q 8 87 51 40 l 122 199 q 176 156 140 173 q 250 140 211 140 q 310 152 285 140 q 350 188 336 165 q 365 241 365 210 q 350 295 365 272 q 309 331 336 318 q 244 344 282 344 q 182 334 210 344 q 130 308 153 325 l 60 372 l 95 709 l 502 709 l 502 560 l 238 560 l 227 462 q 240 465 233 464 q 295 470 263 470 q 430 438 376 470 q 513 352 485 405 q 541 234 541 298 q 506 106 541 162 q 408 20 471 51 q 257 -11 344 -11 z"},"6":{ha:579,x_min:0,x_max:579,o:"m 289 -11 q 152 22 213 -11 q 56 110 92 54 q 21 237 21 167 q 81 412 21 324 l 284 709 l 484 709 l 315 475 q 317 475 316 475 q 438 444 384 475 q 526 358 493 412 q 558 238 558 305 q 522 111 558 167 q 426 22 487 55 q 289 -11 366 -11 z m 289 140 q 340 153 318 140 q 374 190 362 166 q 387 242 387 213 q 374 294 387 271 q 340 331 362 318 q 289 344 318 344 q 239 330 261 344 q 204 294 217 317 q 192 242 192 271 q 204 190 192 213 q 239 153 217 166 q 289 140 261 140 z"},"7":{ha:530,x_min:0,x_max:530,o:"m 108 0 l 321 560 l 16 560 l 16 709 l 513 709 l 513 611 l 291 0 z"},"8":{ha:569,x_min:0,x_max:569,o:"m 285 -11 q 148 16 206 -11 q 57 90 89 43 q 25 198 25 137 q 44 290 25 249 q 100 358 64 331 q 132 377 115 369 q 110 393 120 384 q 67 452 82 417 q 52 526 52 488 q 82 627 52 583 q 164 696 111 671 q 285 721 216 721 q 406 696 354 721 q 488 627 458 671 q 517 526 517 583 q 502 452 517 488 q 459 393 487 417 q 437 377 449 384 q 470 358 454 369 q 524 290 505 331 q 544 198 544 249 q 512 90 544 137 q 422 16 480 43 q 285 -11 363 -11 z m 285 138 q 332 149 311 138 q 364 180 352 160 q 375 224 375 199 q 364 268 375 249 q 332 298 352 287 q 285 310 311 310 q 238 298 258 310 q 206 268 218 287 q 194 224 194 249 q 206 180 194 199 q 238 149 218 160 q 285 138 258 138 z m 285 437 q 334 456 315 437 q 354 505 354 475 q 334 556 354 536 q 285 576 315 576 q 234 556 254 576 q 215 507 215 537 q 234 457 215 477 q 285 437 254 437 z"},"9":{ha:579,x_min:0,x_max:579,o:"m 95 0 l 264 234 q 262 234 263 234 q 140 266 195 234 q 53 351 86 297 q 20 472 20 405 q 56 598 20 542 q 153 688 92 655 q 289 721 214 721 q 426 688 366 721 q 522 599 487 655 q 558 473 558 543 q 498 297 558 386 l 295 0 z m 289 366 q 340 379 318 366 q 374 415 362 392 q 387 467 387 438 q 374 520 387 497 q 340 556 362 543 q 289 569 318 569 q 239 556 261 569 q 204 520 217 543 q 192 467 192 497 q 204 415 192 438 q 239 379 217 392 q 289 366 261 366 z"},N:{ha:748,x_min:0,x_max:748,o:"m 63 0 l 63 709 l 188 709 l 506 306 l 506 709 l 685 709 l 685 0 l 552 0 l 242 394 l 242 0 z"},O:{ha:812,x_min:0,x_max:812,o:"m 408 -13 q 257 15 326 -13 q 136 93 188 43 q 56 210 85 143 q 27 356 27 278 q 56 500 27 434 q 135 617 84 567 q 255 694 186 667 q 406 722 324 722 q 557 694 488 722 q 677 617 626 667 q 756 500 728 567 q 785 355 785 433 q 756 210 785 277 q 677 92 728 143 q 558 14 626 42 q 408 -13 489 -13 z m 406 147 q 510 173 466 147 q 578 246 554 199 q 602 356 602 293 q 588 440 602 402 q 549 506 575 478 q 487 548 523 533 q 406 563 451 563 q 302 538 346 563 q 234 465 258 512 q 210 356 210 418 q 224 270 210 308 q 263 204 237 231 q 325 162 289 176 q 406 147 361 147 z"},W:{ha:1012,x_min:0,x_max:1012,o:"m 238 0 l 13 709 l 190 709 l 313 294 l 435 709 l 578 709 l 700 292 l 824 709 l 1000 709 l 774 0 l 630 0 l 506 422 l 383 0 z"},F:{ha:602,x_min:0,x_max:602,o:"m 63 0 l 63 709 l 572 709 l 572 558 l 242 558 l 242 416 l 556 416 l 556 265 l 242 265 l 242 0 z"},L:{ha:567,x_min:0,x_max:567,o:"m 63 0 l 63 709 l 242 709 l 242 154 l 547 154 l 547 0 z"},Y:{ha:694,x_min:0,x_max:694,o:"m 259 0 l 259 289 l 9 709 l 214 709 l 349 468 l 484 709 l 685 709 l 438 297 l 438 0 z"},D:{ha:761,x_min:0,x_max:761,o:"m 63 0 l 63 709 l 355 709 q 506 684 437 709 q 626 611 575 658 q 706 499 677 564 q 734 355 734 434 q 706 210 734 275 q 626 98 677 145 q 506 26 575 51 q 357 0 438 0 z m 242 555 l 242 154 l 354 154 q 458 177 414 154 q 527 246 503 200 q 551 356 551 291 q 526 464 551 420 q 458 532 502 509 q 354 555 414 555 z"},o:{ha:582,x_min:0,x_max:582,o:"m 292 -11 q 152 22 213 -11 q 54 114 90 56 q 18 246 18 173 q 54 376 18 319 q 151 468 89 434 q 291 501 213 501 q 430 468 369 501 q 528 376 492 434 q 564 246 564 319 q 528 114 564 173 q 432 22 493 56 q 292 -11 370 -11 z m 291 144 q 342 156 320 144 q 375 192 363 169 q 387 245 387 215 q 374 298 387 275 q 341 332 362 320 q 291 345 320 345 q 241 332 263 345 q 207 296 219 319 q 195 244 195 274 q 207 192 195 215 q 241 156 219 169 q 291 144 263 144 z"},w:{ha:800,x_min:0,x_max:800,o:"m 158 0 l 3 489 l 171 489 l 240 221 l 322 489 l 477 489 l 559 221 l 629 489 l 797 489 l 642 0 l 485 0 l 400 276 l 313 0 z"},l:{ha:276,x_min:0,x_max:276,o:"m 51 0 l 51 729 l 225 729 l 225 0 z"},y:{ha:541,x_min:0,x_max:541,o:"m 81 -207 l 187 25 l 1 489 l 187 489 l 271 208 l 355 489 l 541 489 l 340 -1 l 256 -207 z"},d:{ha:603,x_min:0,x_max:603,o:"m 261 -10 q 136 23 190 -10 q 52 114 82 56 q 21 244 21 171 q 52 376 21 318 q 136 466 82 434 q 261 499 189 499 q 347 483 307 499 q 378 466 364 476 l 378 729 l 552 729 l 552 0 l 381 0 l 381 28 q 347 9 365 17 q 261 -10 307 -10 z m 292 145 q 342 158 321 145 q 376 192 363 170 q 388 245 388 215 q 376 296 388 274 q 342 331 364 318 q 293 344 321 344 q 244 331 265 344 q 210 296 222 318 q 197 245 197 273 q 209 194 197 216 q 243 158 221 171 q 292 145 265 145 z"},".":{ha:304,x_min:0,x_max:304,o:"m 153 -11 q 81 18 109 -11 q 53 90 53 47 q 81 162 53 133 q 153 191 109 191 q 224 162 196 191 q 252 90 252 133 q 224 18 252 47 q 153 -11 196 -11 z"}},familyName:"Outfit",ascender:1e3,descender:-260,underlinePosition:0,underlineThickness:50,boundingBox:{xMin:0,xMax:1e3,yMin:-200,yMax:1e3},resolution:1e3,original_font_information:{}};var px=new bl().parse(Hf),He=i=>new jr(i),wi=i=>new Gs(i);function fu(i,t,e,n,r,s="0,0,0",o="255,255,255"){for(let a=0;a<n;a++)i.fillStyle=`rgba(${yt()<.5?s:o},${yt()*r})`,i.fillRect(yt()*t,yt()*e,1+yt()*5,1+yt()*1.6)}var Tl;function Kf(){if(Tl)return Tl;let i=(u,f,d)=>{u.fillStyle="#b98a5c",u.fillRect(0,0,f,d),fu(u,f,d,5200,.09,"70,40,15","255,225,185");for(let g=0;g<f;g+=9)u.fillStyle=`rgba(70,40,15,${.02+yt()*.03})`,u.fillRect(g,0,3,d)},t=(u,f,d,g,A)=>{u.fillStyle="#6f3ff0",u.fillRect(f,d,g,A),u.fillStyle="rgba(255,255,255,.16)",u.fillRect(f,d,g,3),u.fillRect(f,d+A-3,g,3),u.save(),u.beginPath(),u.rect(f,d,g,A),u.clip(),u.fillStyle="rgba(255,255,255,.92)",u.font=`800 ${Math.min(g,A)*.46}px ${wn}`,u.textBaseline="middle";let p=A>g;p?(u.translate(f+g/2,d),u.rotate(Math.PI/2)):u.translate(f,d+A/2);for(let m=-10;m<(p?A:g);m+=Math.min(g,A)*2.5)u.fillText("FLOYD.",m,0);u.restore()},e=(u,f,d)=>{u.strokeStyle="rgba(60,32,10,.5)",u.lineWidth=7,u.strokeRect(0,0,f,d)},n=Dn(512,512,(u,f,d)=>{i(u,f,d),u.fillStyle="rgba(50,25,5,.55)",u.fillRect(0,d/2-2,f,4),t(u,0,d/2-46,f,92),e(u,f,d)}),r=Dn(512,512,(u,f,d)=>{i(u,f,d),t(u,f/2-46,0,92,110),u.strokeStyle=u.fillStyle="rgba(48,24,8,.72)",u.lineWidth=11,u.lineJoin="miter",[0,92].forEach(g=>{u.beginPath(),u.moveTo(336+g,400),u.lineTo(336+g,300),u.moveTo(308+g,332),u.lineTo(336+g,298),u.lineTo(364+g,332),u.stroke()}),u.fillRect(300,416,164,10),e(u,f,d)}),s=Dn(512,512,(u,f,d)=>{i(u,f,d),t(u,f/2-46,0,92,96),u.fillStyle="#f6f3ff",u.fillRect(96,168,320,236),u.fillStyle="#17102e",u.font=`800 40px ${wn}`,u.fillText("FLOYD.",116,218),u.font=`500 19px ${wn}`,u.fillText("E-commerce sourcing",116,248);let g=116;for(;g<392;){let A=2+Math.floor(yt()*3)*2;u.fillRect(g,270,A,88),g+=A+3+yt()*5}u.font=`600 17px ${wn}`,u.fillText("2016  2020  2022  NOW",116,386),e(u,f,d)}),o=Dn(256,256,(u,f,d)=>{u.fillStyle="#808080",u.fillRect(0,0,f,d),fu(u,f,d,2600,.35);for(let g=0;g<f;g+=6)u.fillStyle="rgba(0,0,0,.16)",u.fillRect(g,0,2,d)},{linear:!0}),a=u=>He({map:u,bumpMap:o,bumpScale:.9,roughness:.78,metalness:0}),c=a(r),l=a(n),h=a(s);return Tl=[c,c,l,l,h,c],Tl}var rs;function Kn(i=1,t=.74,e=.86){rs=rs||new De(1,1,1,3,.022);let n=new re(rs,Kf());return n.scale.set(i,i*t,i*e),n.castShadow=n.receiveShadow=!0,n}function Of(i){rs=rs||new De(1,1,1,3,.022);let t=new vn(rs,Kf(),i);return t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,t}var Rl;function mx(){if(Rl)return Rl;let i=.4,t=.19,e=1,n=.02,r=(p,m,v,w,y)=>{let T=new ge;return T.setAttribute("position",new $t([...p,...m,...v,...p,...v,...w],3)),T.setAttribute("uv",new $t([y[0],y[1],y[2],y[1],y[2],y[3],y[0],y[1],y[2],y[3],y[0],y[3]],2)),T.computeVertexNormals(),T},s=i+n,o=t+n*.4,a=[0,0,.5,1],c=[.5,0,.75,1],l=[.75,0,1,1],h=[r([-i,0,t],[i,0,t],[s,e,o],[-s,e,o],a),r([i,0,-t],[-i,0,-t],[-s,e,-o],[s,e,-o],a),...[1,-1].flatMap(p=>{let m=[p*i,0,t*p],v=[p*i,0,0],w=[p*i,0,-t*p],y=[p*s,e,o*p],T=[p*(s-.085),e,0],b=[p*s,e,-o*p],x=[p*i,.3,0];return[r(m,x,T,y,c),r(x,w,b,T,l),r(m,v,x,x,c),r(v,w,x,x,l)]}),r([-i,0,-t],[i,0,-t],[i,0,t],[-i,0,t],c)],u=hu(h),f=p=>{let m=new un([wt(-.17,.9,p),wt(-.17,1,p*1.05),wt(-.13,1.24,p*1.3),wt(0,1.33,p*1.4),wt(.13,1.24,p*1.3),wt(.17,1,p*1.05),wt(.17,.9,p)]);return new ar(m,40,.013,8)},d=hu([f(t+.012),f(-t-.012)]),g=(p,m)=>Dn(1024,1024,(v,w,y)=>{let T=v.createLinearGradient(0,0,w*.5,y);p.forEach((b,x)=>T.addColorStop(x/(p.length-1),b)),v.fillStyle=T,v.fillRect(0,0,w,y),fu(v,w,y,9e3,.05),v.fillStyle="rgba(0,0,0,.13)",v.fillRect(512,0,512,y),v.fillStyle="rgba(255,255,255,.05)",v.fillRect(0,0,512,60),v.fillStyle=m,v.textAlign="center",v.font=`800 118px ${wn}`,v.fillText("Floyd.",256,590),v.font=`500 29px ${wn}`,v.fillText("stores that sell",256,646),v.strokeStyle=m,v.lineWidth=9,v.lineCap="round",v.beginPath(),v.arc(256,372,46,Math.PI,0),v.stroke(),v.strokeRect(188,372,136,92),v.fillStyle="rgba(0,0,0,.5)",[[170,100],[342,100]].forEach(b=>{v.beginPath(),v.arc(b[0],b[1],9,0,7),v.fill()})}),A=p=>He({map:p,side:Ve,roughness:.52,metalness:.05});return Rl={paper:u,ropes:d,mats:[A(g(["#8a4dff","#5a2be0","#2f6df0"],"#ffffff")),A(g(["#f3efff","#e2d8ff"],"#5a2be0")),A(g(["#1d1546","#0f0b2c"],"#b48cff"))],rope:He({color:15327999,roughness:.7})},Rl}function Jn(i=0,t=1){let e=mx(),n=new le,r=new re(e.paper,e.mats[i%3]),s=new re(e.ropes,e.rope);return r.castShadow=s.castShadow=r.receiveShadow=!0,n.add(r,s),n.scale.setScalar(t),n}function mo(i,t=.5,e=.02){let n=new le,r=new Float32Array(i*3),s=new Float32Array(i*2),o=Math.PI*(3-Math.sqrt(5)),a=Math.floor(i*.1),c=i-a;for(let A=0;A<i;A++){let p=A>=c,m=p?yt()*2-1:1-A/(c-1)*2,v=Math.sqrt(1-m*m),w=p?yt()*6.283:o*A,y=p?t*(1.04+Math.pow(yt(),2.4)*.5):t;r.set([Math.cos(w)*v*y,m*y,Math.sin(w)*v*y],A*3),s.set([yt(),p?1:0],A*2)}let l=new ge;l.setAttribute("position",new xe(r,3)),l.setAttribute("aA",new xe(s,2));let h="float wv(vec3 n, float t){ return sin(n.x * 3.1 + t * 0.7 + 1.6 * sin(n.y * 2.3 - t * 0.5)) * 0.5 + sin(n.y * 4.3 - t * 0.6 + 1.4 * sin(n.z * 3.1 + t * 0.4)) * 0.35 + sin(n.z * 6.7 + n.x * 4.0 + t) * 0.15; }",u=new de({uniforms:{uTime:ze.time,uPx:ze.px,uSize:{value:e},uLevel:{value:.12},uGain:{value:1},uR:{value:t}},transparent:!0,depthWrite:!1,blending:xn,vertexShader:`uniform float uTime, uPx, uSize, uLevel, uR; attribute vec2 aA; varying float vT, vB; ${h}
      void main(){ vec3 n = normalize(position + 1e-5); float w = wv(n, uTime);
        vec3 p = position * (1.0 + 0.015 * sin(uTime * 0.9) + uLevel * 0.55 * w) + aA.y * n * uR * 0.05 * sin(uTime * 1.3 + aA.x * 30.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv; float s = uSize * length(modelMatrix[0].xyz) * (0.75 + 0.5 * smoothstep(-0.4, 0.7, w)) * uPx / -mv.z; gl_PointSize = clamp(s, 1.5, 40.0);
        vec3 vn = normalize(normalMatrix * n); float rim = 1.0 - abs(vn.z); vT = w;
        float spark = step(0.985, aA.x) * (0.5 + 0.5 * sin(uTime * 3.0 + aA.x * 4000.0));
        vB = min(1.0, s / 1.5) * (aA.y > 0.5 ? 0.35 * (0.4 + aA.x) : (0.22 + 1.15 * smoothstep(-0.35, 0.85, w) + 0.9 * rim * rim + spark * 3.0) * smoothstep(-0.12, 0.3, vn.z)); }`,fragmentShader:`uniform float uGain; varying float vT, vB; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
        vec3 c = mix(vec3(0.10, 0.30, 1.0), vec3(0.50, 0.14, 1.0), smoothstep(-0.5, 0.15, vT)); c = mix(c, vec3(0.95, 0.62, 1.0), smoothstep(0.35, 0.95, vT));
        gl_FragColor = vec4(c * smoothstep(0.5, 0.05, d) * vB * uGain, 1.0); }`}),f=new xi(l,u);f.frustumCulled=!1;let d=new re(new En(t*.9,48,32),new de({uniforms:{uTime:ze.time},vertexShader:"varying vec3 vN, vV, vO; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vO = normalize(position); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform float uTime; varying vec3 vN, vV, vO; ${h} void main(){ float f = pow(max(0.0, 1.0 - max(0.0, dot(normalize(vN), normalize(vV)))), 2.6); float w = wv(vO, uTime); gl_FragColor = vec4(vec3(0.016, 0.006, 0.06) + vec3(0.10, 0.035, 0.34) * smoothstep(-0.2, 0.9, w) + vec3(0.42, 0.17, 1.1) * f, 1.0); }`})),g=pn(8015103,t*5.6,.3);return n.add(d,f,g),n.userData={mat:u,pts:f,halo:g},n}function ss(){let i=new le,t=wi({color:3811974,metalness:.25,roughness:.3,clearcoat:.8,clearcoatRoughness:.18}),e=wi({color:1314860,roughness:.8,sheen:.7,sheenRoughness:.5,sheenColor:6966527}),n=wi({color:12167423,metalness:1,roughness:.18}),r=He({color:460303,roughness:.6}),s=(u,f,d,g=0,A=0,p=0)=>{let m=new re(f,d);return m.position.set(g,A,p),m.castShadow=m.receiveShadow=!0,u.add(m),m},o=new le;o.position.y=.25,i.add(o);let a=.32,c=.55,l=s(o,new Sn(.86,.045,22,120,Math.PI-a*2),t);l.rotation.z=a,l.scale.z=2.7;let h=s(o,new Sn(.795,.05,20,100,Math.PI-c*2),e);return h.rotation.z=c,h.scale.z=2,[a,Math.PI-a].forEach(u=>{s(o,new En(.047,20,14),t,Math.cos(u)*.86,Math.sin(u)*.86).scale.z=2.6}),[c,Math.PI-c].forEach(u=>{s(o,new En(.05,20,14),e,Math.cos(u)*.795,Math.sin(u)*.795).scale.z=2}),[-1,1].forEach(u=>{let f=new le;f.position.set(u*.875,-.2,0),f.rotation.z=u*-.07,i.add(f);let d=wt(u*Math.cos(a)*.86,.25+Math.sin(a)*.86+.05,0).sub(f.position).applyAxisAngle(wt(0,0,1),-f.rotation.z),g=wt(0,.44,0),A=d.clone().sub(g),p=s(f,new yn(.024,.024,A.length(),18),n);p.scale.z=1.8,p.position.copy(g).addScaledVector(A,.5),p.quaternion.setFromUnitVectors(wt(0,1,0),A.normalize()),s(f,new Sn(.44,.026,16,70,Math.PI),n).rotation.y=Math.PI/2,[.44,-.44].forEach(M=>s(f,new En(.036,16,12),n,0,0,M)),s(f,new En(.045,18,12),n,0,.44,0);let m=new nr([[0,.2],[.16,.197],[.25,.183],[.32,.15],[.365,.095],[.385,.03],[.385,-.02],[.37,-.05],[.3,-.055]].map(M=>new ot(M[0],M[1]))).getPoints(44).reverse(),v=s(f,new or(m,80),t);v.rotation.z=-u*Math.PI/2,v.scale.set(1.1,1,1);let w=s(f,new Sn(.374,.011,12,90),n,u*-.035);w.rotation.y=Math.PI/2,w.scale.y=1.1;let y=s(f,new yn(.17,.18,.025,70),n,u*.198);y.rotation.z=Math.PI/2;let T=s(f,new yn(.135,.135,.03,70),t,u*.2);T.rotation.z=Math.PI/2;let b=s(f,new Sn(.265,.1,26,80),e,u*-.1);b.rotation.y=Math.PI/2,b.scale.set(1,1.12,.95);let x=s(f,new yn(.2,.2,.01,44),r,u*-.07);x.rotation.z=Math.PI/2}),i}function zf(i,t,e){let n=new wl(i,{font:px,size:t,depth:e,curveSegments:14,bevelEnabled:!0,bevelThickness:t*.028,bevelSize:t*.02,bevelSegments:5});n.computeBoundingBox();let r=n.boundingBox;return n.translate(-(r.min.x+r.max.x)/2,0,-e/2),n.userData={w:r.max.x-r.min.x,h:r.max.y-r.min.y},n}function Pl(i){let t=Dn(256,180,(s,o,a)=>{s.fillStyle="#efe9ff",s.fillRect(0,0,o,a);let c=s.createLinearGradient(0,0,0,a*.6);c.addColorStop(0,"#ffffff"),c.addColorStop(1,"#cfc2f5"),s.fillStyle=c,s.beginPath(),s.moveTo(0,0),s.lineTo(o/2,a*.6),s.lineTo(o,0),s.fill(),s.strokeStyle="rgba(90,60,190,.55)",s.lineWidth=3,s.beginPath(),s.moveTo(0,0),s.lineTo(o/2,a*.6),s.lineTo(o,0),s.moveTo(0,a),s.lineTo(o*.38,a*.46),s.moveTo(o,a),s.lineTo(o*.62,a*.46),s.stroke(),s.fillStyle="#8a4dff",s.beginPath(),s.arc(o/2,a*.57,15,0,7),s.fill()}),e=Dn(256,180,(s,o,a)=>{s.fillStyle="#efe9ff",s.fillRect(0,0,o,a),s.fillStyle="#8a4dff",s.fillRect(196,18,40,46),s.fillStyle="rgba(40,24,90,.6)",[80,100,120].forEach((c,l)=>s.fillRect(60,c,120-l*26,7))}),n=He({color:15130364,roughness:.7}),r=new vn(new De(1,.7,.035,2,.012),[n,n,n,n,He({map:t,roughness:.62}),He({map:e,roughness:.62})],i);return r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,r}var kf=[];var Nn=new Ml({random:yt}),ne=new ke,cS=wt();function Tn(i){let t=s=>[...s.p,...s.l,s.fov??38,s.f??Math.hypot(s.p[0]-s.l[0],s.p[1]-s.l[1],s.p[2]-s.l[2]),s.a??.5,s.r??0],e=i.map(s=>({u:s.u,v:t(s)})),n=e.length;e.forEach((s,o)=>{let a=e[Math.max(0,o-1)],c=e[Math.min(n-1,o+1)];s.t=s.v.map((l,h)=>i[o].stop||o===0&&!i[o].go||o===n-1&&!i[o].go?0:(c.v[h]-a.v[h])/Math.max(1e-5,c.u-a.u)),i[o].go&&o===n-1&&(s.t=s.v.map((l,h)=>(l-a.v[h])/(s.u-a.u)*1.6))});let r={p:wt(),l:wt(),fov:38,focus:5,ap:.5,roll:0};return s=>{s=fn(s,e[0].u,e[n-1].u);let o=0;for(;o<n-2&&s>e[o+1].u;)o++;let a=e[o],c=e[o+1],l=c.u-a.u,h=(s-a.u)/l,u=h*h,f=u*h,d=a.v.map((g,A)=>(2*f-3*u+1)*g+(f-2*u+h)*l*a.t[A]+(-2*f+3*u)*c.v[A]+(f-u)*l*c.t[A]);return r.p.set(d[0],d[1],d[2]),r.l.set(d[3],d[4],d[5]),r.fov=d[6],r.focus=Math.max(.15,d[7]),r.ap=Math.max(0,d[8]),r.roll=d[9],r}}var Me=(i,t,e,n,r,s,o=2)=>{let a=new cr(i,t,e,o);return a.position.set(n,r,s),a};function Gi(i,t,e,n,r=.6,s=!0,o=1024){let a=new Zs(i,t,0,r,.7,1.6);return a.position.copy(e),a.target.position.copy(n),s&&!te&&(a.castShadow=!0,a.shadow.mapSize.set(o,o),a.shadow.bias=-4e-4,a.shadow.normalBias=.02,a.shadow.radius=5,a.shadow.camera.near=.3,a.shadow.camera.far=60),a}var ve=(i,t,e=0,n=0,r=0,s=!0)=>{let o=new re(i,t);return o.position.set(e,n,r),o.castShadow=o.receiveShadow=s,o};function Gf(){let i=new le,t=He({color:723478,roughness:.42,metalness:.35}),e=He({color:1051936,roughness:.75}),n=He({color:1709104,roughness:.38,metalness:.1}),r=ve(new De(3.6,.07,1.45,4,.03),n,0,-.035,0);i.add(r);let s=ve(new nn(3.4,.012,.012),new Ee({color:new pt(9063935).multiplyScalar(5)}),0,-.085,.7,!1);i.add(s),[-1.6,1.6].forEach(H=>i.add(ve(new De(.07,.95,1.2,2,.02),t,H,-.54,0)));let o=ve(new Qe(30,30),He({color:657432,roughness:.32,metalness:.55}),0,-1.02,0);o.rotation.x=-Math.PI/2,i.add(o);let a=new vn(new De(.11,4.4,.1,2,.02),He({color:1183270,roughness:.6}),64);a.receiveShadow=!0;for(let H=0;H<64;H++)ne.position.set((H-32)*.19,1.1,-1.9),ne.rotation.set(0,0,0),ne.scale.setScalar(1),ne.updateMatrix(),a.setMatrixAt(H,ne.matrix);i.add(a);let c=(H,it,ct,J,ft,ut)=>{let Et=ve(new nn(ct,J,.03),new Ee({color:new pt(ft).multiplyScalar(ut)}),H,it,-1.83,!1);i.add(Et);let lt=pn(ft,Math.max(ct,J)*1.5,.22);lt.position.set(H,it,-1.75),J>ct?lt.scale.x*=.45:lt.scale.y*=.45,i.add(lt)};c(-2.35,1.25,.025,2.7,9063935,6),c(2.35,1.25,.025,2.7,4165119,5);let l=1.95,h=.84,u=new Qe(l,h,40,1),f=new De(l+.05,h+.05,.05,3,.02),d=H=>{let it=H.attributes.position;for(let ct=0;ct<it.count;ct++)it.setZ(ct,it.getZ(ct)+it.getX(ct)**2*.09);H.computeVertexNormals()};d(u);let g=new nn(l+.045,h+.045,.045,40,1,1);d(g);let A=Dn(1600,690,(H,it,ct)=>{let J=H.createLinearGradient(0,0,it,ct);J.addColorStop(0,"#1e1156"),J.addColorStop(.55,"#2a1874"),J.addColorStop(1,"#122266"),H.fillStyle=J,H.fillRect(0,0,it,ct),H.strokeStyle="rgba(150,130,255,.09)",H.lineWidth=1;for(let ut=0;ut<it;ut+=50)H.beginPath(),H.moveTo(ut,0),H.lineTo(ut,ct),H.stroke();for(let ut=0;ut<ct;ut+=50)H.beginPath(),H.moveTo(0,ut),H.lineTo(it,ut),H.stroke();H.lineCap="round",H.globalCompositeOperation="lighter";let ft=(ut,Et,lt)=>{[[Et*5,.1],[Et*2.2,.28],[Et,1]].forEach(([Dt,oe])=>{H.globalAlpha=oe,H.lineWidth=Dt,H.strokeStyle=lt,H.beginPath(),H.moveTo(ut[0],ut[1]),H.bezierCurveTo(...ut.slice(2)),H.stroke()}),H.globalAlpha=1};ft([0,372,300,340,520,402,800,345],7,"#c79bff");for(let ut=0;ut<46;ut++){let Et=(yt()-.5)*620,lt=800+yt()*60;ft([lt,345,960+yt()*120,345+Et*.05,1120+yt()*160,345+Et*.7,1420+yt()*200,345+Et],1+yt()*3.4,yt()<.35?"#4aa3ff":"#9a5cff")}H.globalCompositeOperation="source-over",H.fillStyle="#fff",H.font=`800 58px ${wn}`,H.fillText("Floyd.",60,104),H.font=`500 24px ${wn}`,H.fillStyle="#b9aee8",H.fillText("Timeline  2016 to now",62,144),[[112,372,"2016"],[330,362,"2020"],[560,372,"2022"],[800,345,"Now"]].forEach(([ut,Et,lt])=>{H.fillStyle="#fff",H.beginPath(),H.arc(ut,Et-6,9,0,7),H.fill(),H.font=`700 26px ${wn}`,H.fillText(lt,ut-28,Et+52)})}),p=new le;p.position.set(0,.68,-.4),i.add(p),p.add(ve(g,t,0,0,-.03));let m=new Ee({map:A,color:new pt(1.5,1.45,1.7)});{let H=new re(new Qe(l+.02,h+.02,40,1),new Ee({color:new pt(8015103).multiplyScalar(1.1)}));d(H.geometry),H.position.z=-.004,p.add(H)}p.add(ve(u,m,0,0,0,!1)),i.add(ve(new De(.09,.42,.06,2,.02),t,0,.23,-.5),ve(new De(.62,.02,.3,2,.01),t,0,.012,-.46));let v=ve(new _s(.018,.7,6,14),t,0,1.135,-.34);v.rotation.z=Math.PI/2,i.add(v);let w=new le;w.position.set(-.08,0,.32),w.rotation.x=.05,i.add(w),w.add(ve(new De(.92,.035,.32,3,.012),t,0,.018,0)),w.add(ve(new Qe(.89,.29),new Ee({color:new pt(8011007).multiplyScalar(2.2)}),0,.0365,0,!1)),w.children[1].rotation.x=-Math.PI/2;let y=new vn(new De(.05,.02,.05,2,.006),He({color:1775155,roughness:.5}),75);y.castShadow=!0;let T=0;for(let H=0;H<5;H++)for(let it=0;it<15;it++){let ct=H===4&&it>3&&it<11;ct&&it!==7||(ne.position.set((it-7)*.059,.048,(H-2)*.057),ne.rotation.set(0,0,0),ne.scale.set(ct?8:1,1,1),ne.updateMatrix(),y.setMatrixAt(T++,ne.matrix))}y.count=T,w.add(y);let b=ve(new De(1.75,.008,.56,2,.004),e,.12,.004,.32);i.add(b);let x=ve(new En(.06,32,20),t,.64,.024,.34);x.scale.set(.62,.45,1.05),i.add(x);let M=ve(new nn(.008,.006,.03),new Ee({color:new pt(9063935).multiplyScalar(5)}),.64,.051,.31,!1);i.add(M);let D=new le;D.position.set(-.86,0,.3);let P=wi({color:4860848,roughness:.25,clearcoat:.8});D.add(ve(new or([[0,0],[.05,0],[.056,.01],[.058,.13],[.054,.132],[.051,.02],[0,.015]].map(H=>new ot(H[0],H[1])),48),P));let N=ve(new Sn(.035,.009,12,30,Math.PI),P,-.056,.07,0);N.rotation.z=Math.PI/2,D.add(N),D.add(ve(new Gr(.051,40),He({color:1707016,roughness:.15}),0,.112,0,!1)),D.children[2].rotation.x=-Math.PI/2,i.add(D);let C=ss();C.scale.setScalar(.2),C.position.set(-1.22,.3,-.12),C.rotation.y=.55,i.add(C),i.add(ve(new yn(.014,.014,.46,16),t,-1.22,.23,-.12),ve(new yn(.1,.11,.016,40),t,-1.22,.008,-.12));let F=Kn(.36);F.position.set(1.25,.133,-.12),F.rotation.y=-.35;let U=Kn(.24);U.position.set(1.22,.355,-.13),U.rotation.y=.25;let I=Jn(0,.42);I.position.set(1,0,.27),I.rotation.y=-.3,i.add(F,U,I);let O=new un([wt(-.1,.7,-.45),wt(0,.7,-.25),wt(.28,.86,.25),wt(.7,1.12,.95),wt(.55,1.42,1.9),wt(-.6,1.62,3),wt(-2.6,1.7,4.4),wt(-6,2.2,6)]),z=bi(O,{radius:.075,scale:.55,power:1,threads:te?16:26,near:.35});i.add(z.mesh);let G=pn(10116351,1.5,.7);G.position.set(.02,.7,-.25),i.add(G);let k=[];for(let H=0;H<7;H++){let it=H%3===2?Jn(H,.2+yt()*.12):Kn(.13+yt()*.13),ct={o:it,p:[[-1.9,1.25,-.9],[1.85,1.45,-.9],[-1.15,1.75,-1.2],[2.35,.75,.3],[-2.5,.65,.2],[.95,1.95,-1.2],[-.35,2.1,-1.3]][H],f:yt()*6};k.push(ct),i.add(it)}return[Gi(15129855,52,wt(2.6,3.6,2.6),wt(0,0,0),.5),Me(9063935,5,6,0,.75,.15),Me(6962431,9,9,-2.6,1.4,.4),Me(4165119,8,9,2.8,1.1,-.2),Me(11832575,2.4,4,.55,1.35,1.3)].forEach(H=>{i.add(H),H.target&&i.add(H.target)}),i.add(si(te?240:700,[4,2.4,4.5],{size:.014,gain:1})),{id:"desk",name:"Start",group:i,len:1.5,fog:[656928,.05],exposure:1.05,cam:Tn([{u:0,p:[-.95,1.12,3.5],l:[.12,.66,0],fov:36,f:3.6,a:.55},{u:.3,p:[-.5,.98,2.95],l:[.05,.68,-.2],fov:36,f:3.2,a:.6},{u:.7,p:[-.05,.75,1.25],l:[0,.69,-.4],fov:36,f:1.6,a:.5},{u:1,p:[0,.69,-.12],l:[0,.69,-1.2],fov:46,f:.8,a:.25,go:!0}]),camPhone:Tn([{u:0,p:[-.7,1.35,5.4],l:[.05,.62,0],fov:42,f:5.4},{u:.35,p:[-.35,1.05,4.1],l:[.02,.66,-.2],fov:42,f:4.2},{u:.72,p:[-.03,.75,1.5],l:[0,.69,-.4],fov:44,f:1.8},{u:1,p:[0,.69,-.12],l:[0,.69,-1.2],fov:54,f:.8,a:.25,go:!0}]),guide:()=>[-1.28,1.2,.1,.55],update(H,it){k.forEach((ct,J)=>{ct.o.position.set(ct.p[0],ct.p[1]+Math.sin(it*.5+ct.f)*.07,ct.p[2]),ct.o.rotation.set(Math.sin(it*.21+ct.f)*.35,it*.12*(J%2?1:-1)+ct.f,Math.cos(it*.17+ct.f)*.25)}),m.color.setScalar(1.25+Te(H,.6,1)*1.6),z.u.uGain.value=1+H*.6},beats:[{a:-.1,b:.3,big:!0,tag:"",h:"Hi, I'm Friday.<br>This is Floyd's timeline.",p:"He's an E-commerce and AI Automation Specialist from Bataan, Philippines. Scroll and I'll show you around."},{a:.42,b:.86,tag:"Step inside",h:"It starts in here",p:""}]}}function Wf(){let i=new le,t=new le,e=new le;i.add(e,t);let n=-1.25,r=wi({color:7030217,metalness:.9,roughness:.24,clearcoat:1,clearcoatRoughness:.1,emissive:2756720,emissiveIntensity:.35,envMapIntensity:1.6}),s=wi({color:10648575,metalness:.95,roughness:.22,emissive:5907144,emissiveIntensity:.5,envMapIntensity:1.6}),o=[];0;let early=new le,jobs=[["ESL teacher","teach",4891647],["VA, cold calling","call",10639871],["Market research","ask",8257488]].map(([name,icon,colour],k)=>{let g=Xf(name,icon,colour);return g.children[3].visible=!1,g.children[2].material.color.multiplyScalar(.32),g.children[1].material.color.setScalar(.62),g.scale.setScalar(.6),g.userData={x:(k-1)*1.72,f:k*1.7},early.add(g),g}),
  num=(txt,x)=>{let g=zf(txt,1.12,.36),m=ve(g,[r,s],x,n+.02,0);early.add(m);return g.userData.w};
  {let w=num("2016",-1.72);num("2020",1.72);early.add(ve(new De(.46,.13,.3,3,.04),r,0,n+.5,0))}
  early.rotation.y=-.1;e.add(early);let earlyLow=early.clone();t.add(earlyLow);let jobsLow=earlyLow.children.slice(0,3);
  [["2022",1.75,-24],["Now",0,-37]].forEach(([A,p,m],v)=>{
    let w=v===1,y=zf(A,w?2.3:1.55,w?.6:.42),T=ve(y,[r,s],p,n+(w?.05:.02),m);T.rotation.y=-Math.sign(p)*.22,e.add(T);
    let b=T.clone();t.add(b),o.push([T,p],[b,p])});
  t.scale.y=-1,t.position.y=n*2;let c=[];for(let A=8;A>-64;A-=2){let p=(A+9)/12;c.push(wt(-3.1*uu(A,-5,10)+1.55*Math.cos(p*Math.PI)*(A<-31?Te(-A,53,31)*.2+.05:1)+.25*Nn.noise(A*.2,1),.02+.42*Math.sin(A*.31)+.25*Nn.noise(A*.17,5),A))}let l=new un(c),h=bi(l,{points:420,radius:.2,threads:te?18:34,twist:2.2,near:.9,fade:.022});i.add(h.mesh);let u=h.mesh.clone();u.scale.y=-1,u.position.y=n*2,i.add(u);let f=new re(new Qe(90,120),new de({transparent:!0,depthWrite:!0,uniforms:{uTime:ze.time},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; varying vec3 vW; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ vec3 v = normalize(cameraPosition - vW); float fr = pow(1.0 - v.y, 4.0); float r = n(vW.xz * vec2(2.2, 7.0) + uTime * 0.35) * 0.6 + n(vW.xz * vec2(6.0, 17.0) - uTime * 0.5) * 0.4;
        gl_FragColor = vec4(vec3(0.012, 0.008, 0.045) + vec3(0.10, 0.05, 0.30) * pow(r, 5.0) * fr, clamp(0.86 - 0.42 * fr + (r - 0.5) * 0.5, 0.35, 0.97)); }`}));f.rotation.x=-Math.PI/2,f.position.set(0,n,-30),i.add(f);let d=[];for(let A=0;A<(te?14:26);A++){let p=yt()<.34?Jn(Math.floor(yt()*3),Kt(.3,.55)):Kn(Kt(.25,.6)),m=yt()*6.28;p.position.set(Math.cos(m)*Kt(2.4,5.5),Math.abs(Math.sin(m))*Kt(.6,3)+.1,Kt(-56,-24)),d.push({o:p,y:p.position.y,f:yt()*6,v:Kt(-.3,.3)}),e.add(p)}let g=[Gi(15129855,60,wt(4,7,-2),wt(0,0,-12),.9,!1),Me(9063935,22,15,0,1,0),Me(4165119,26,18,-4,2,-10),Me(13214975,14,12,0,.6,0)];return g.forEach(A=>{i.add(A),A.target&&i.add(A.target)}),i.add(si(te?500:1500,[9,4,34],{size:.03})),i.children[i.children.length-1].position.z=-28,{tall(A){[early,earlyLow].forEach(q=>{q.position.set(A?1.92:2.62,A?-.42:-.06,-11),q.scale.setScalar(A?.5:.8)}),o.forEach(([p,m])=>{p.position.x=A?m*.6:m,p.scale.setScalar(A?.5:1)})},id:"years",name:"2016 to now",group:i,len:2.35,fog:[722470,.042],exposure:1.05,cam:Tn([{u:0,p:[0,.3,4.5],l:[.2,0,-6],fov:44,f:8,go:!0},{u:.15,p:[-.35,.55,-2],l:[1.75,.02,-11],f:9},{u:.31,p:[-.6,.6,-4],l:[1.85,.05,-11],f:7.6},{u:.425,p:[-1.35,.45,-11],l:[.6,-.1,-20],f:7},{u:.53,p:[-.8,.35,-17.4],l:[1.2,-.2,-24],f:6.5},{u:.72,p:[-.3,.5,-20],l:[1.1,-.15,-25],f:4.3},{u:.875,p:[0,.5,-30.2],l:[0,.1,-37],f:6.8},{u:1,p:[0,.1,-36.6],l:[0,.1,-47],fov:54,f:5,go:!0}]),guide:null,update(A,p){let m=this.cam(A).p.z;jobs.forEach((q,k)=>{let u=q.userData,h=Te(A,.03+k*.035,.12+k*.035);[q,jobsLow[k]].forEach(c=>{c.position.set(u.x,.5+Math.sin(p*.7+u.f)*.05-(1-h)*1.1,.35),c.rotation.y=Math.sin(p*.4+u.f)*.09+(1-h)*1.6,c.scale.setScalar(.6*Math.max(.001,h))})});g[1].position.set(.6,.9,m-5),g[2].position.set(-3.5,2,m-8),g[3].position.set(-.6,.4,m-9.5),g[0].position.z=m+3,g[0].target.position.z=m-8,d.forEach(v=>{v.o.position.y=v.y+Math.sin(p*.5+v.f)*.12,v.o.rotation.set(Math.sin(p*.3+v.f)*.4,p*v.v+v.f,Math.cos(p*.25+v.f)*.3)})},beats:[{a:.13,b:.35,tag:"Before Amazon",h:"Online since 2016",p:"English teacher, real estate virtual assistant, market research."},{a:.5,b:.76,tag:"2022",h:"Amazon became the focus",p:"Product research for sellers in the US and UK.",open:[["More about Floyd","about"]]},{a:.83,b:.96,tag:"Now",h:"And now it splits",p:""}]}}var Ti={ecommerce:wt(12.5,5.2,-1.5),ai:wt(15,1.7,2.5),va:wt(15,-1.9,-2.5),shop:wt(12.5,-5.3,1.5)};function qf(){let i=new le,t=110,e=[],n=[],r=[],s=[],o=[],a=[],c=(F,U,I,O,z,G)=>{let k=[],Q=new vi(F,U,I,O);for(let H=0;H<t;H++){let it=H/(t-1),ct=Q.getPoint(it),J=z*it;k.push(ct.add(wt(Nn.noise(it*3+G,1)*J,Nn.noise(it*3+G,7)*J,Nn.noise(it*3+G,13)*J)))}return k},l=(F,U,I,O,z)=>{e.push(F),n.push(U),r.push(I),s.push(O),o.push(z)},h=()=>new pt().copy(Ce.violet).lerp(yt()<.38?Ce.blue:yt()<.2?Ce.pink:Ce.purple,yt());Object.values(Ti).forEach((F,U)=>{for(let I=0;I<9;I++){let O=I===0?0:.35,z=c(wt(-.2,0,0),wt(4,0,0),wt(F.x*.5,F.y*.62,F.z*.6),F.clone().add(wt(Ie()*O,Ie()*O,Ie()*O)),.9,U*9+I*.06);l(z,I===0?.075:Kt(.008,.03),I===0?new pt(12159743):h(),I===0?2.1:Kt(.5,1.1),.05),I===0&&a.push(z)}});let u=te?90:230;for(let F=0;F<u;F++){let U=a[F%4],I=Math.floor(Kt(6,t-30)),O=U[I],z=U[Math.min(t-1,I+8)].clone().sub(O).normalize(),G=Kt(2,9)*(1-I/t*.4),k=wt(Ie(),Ie()*1.6+Math.sign(O.y||1)*.35,Ie()).normalize(),Q=O.clone().addScaledVector(z,G*.35),H=O.clone().addScaledVector(z,G*.65).addScaledVector(k,G*.18),it=O.clone().addScaledVector(z,G).addScaledVector(k,G*Kt(.3,.75));l(c(O,Q,H,it,.7,F*3.1),Kt(.004,.022),h(),Kt(.35,1),.05+I/t*.62)}for(let F=0;F<(te?24:60);F++){let U=wt(Kt(3,13),Ie()*7,Ie()*6);l(c(wt(-.1,0,0),wt(2.5,0,0),wt(U.x*.5,U.y*.35,U.z*.35),U,1.2,F*5.3),Kt(.003,.012),h(),Kt(.25,.7),.05)}let f=new ki(e,{width:F=>n[F],color:F=>r[F],gain:F=>s[F],start:F=>o[F],taper:(F,U)=>(1-U*.72)*(U>.97?(1-U)/.03:1),wobble:.03,freq:3,fade:.008,near:.8,head:0});i.add(f.mesh);let d=[];for(let F=-34;F<=.4;F+=2)d.push(wt(F,.35*Nn.noise(F*.12,3)*Te(-F,0,8),.35*Nn.noise(F*.12,9)*Te(-F,0,8)));let g=bi(new un(d),{points:260,radius:.24,threads:te?18:34,twist:2,scale:1.5,near:.8});i.add(g.mesh);let A=pn(11832575,5,1.5),p=pn(16777215,1.3,3),m=pn(5913855,16,.35);i.add(A,p,m);let v=Object.values(Ti).map((F,U)=>{let I=pn([13081599,7189247,11832575,8227839][U],2.6,1.3);return I.position.copy(F),i.add(I),I}),w=[],y=(F,U,I)=>{F.scale.multiplyScalar(I);let O=new le;O.add(F),O.position.copy(U).add(wt(.9,0,0)),i.add(O),w.push(O)},T=new le,b=Kn(1),x=Jn(0,1);b.position.set(-.45,-.3,0),x.position.set(.5,-.65,.2),T.add(b,x),y(T,Ti.ecommerce,.75);let M=new le;for(let F=0;F<14;F++){let U=Kt(.4,1.6),I=ve(new De(.22,U,.22,2,.01),He({color:1709125,roughness:.25,metalness:.7,emissive:yt()<.5?5909759:2780415,emissiveIntensity:.55}),F%4*.3-.45,U/2-.6,Math.floor(F/4)*.3-.45);M.add(I)}y(M,Ti.ai,.85);let D=Pl(6);for(let F=0;F<6;F++)ne.position.set((F%3-1)*.55,Math.floor(F/3)*.6-.3,F%2*.3),ne.rotation.set(.2*F,.5-F*.2,.15*F),ne.scale.setScalar(.55),ne.updateMatrix(),D.setMatrixAt(F,ne.matrix);let P=new le;P.add(D),y(P,Ti.va,.95),y(shopSign(),Ti.shop,.95),[Me(13214975,60,26,0,0,2),Me(4165119,50,24,14,4,7),Me(10116351,60,26,14,-3,7),Me(15129855,70,20,10,9,5),Me(15129855,26,9,15.5,5.6,1.6),Me(15129855,26,9,15.5,-5,4.6),Me(15129855,30,9,17.5,0,3.4)].forEach(F=>i.add(F));let C=si(te?600:1800,[22,11,13],{size:.05});return C.position.x=2,i.add(C),{id:"split",name:"The split",group:i,len:2,fog:[525344,.012],exposure:1,ends:Ti,cam:Tn([{u:0,p:[-13,.7,1.7],l:[-3,0,0],fov:46,f:7,go:!0},{u:.2,p:[-4.6,.75,2.2],l:[1.5,0,0],fov:46,f:6,a:.2},{u:.48,p:[3.4,1.6,18.5],l:[5.6,.1,0],fov:44,f:19,a:.02},{u:.74,p:[4.4,.6,20.5],l:[6.6,0,0],fov:44,f:21,a:.02,stop:!0},{u:.9,p:[9.4,4.3,7.5],l:[12.6,5,-1.5],fov:42,f:9.4},{u:1,p:[12.6,5.2,1.4],l:[13.4,5.2,-1.5],fov:50,f:2.6,go:!0}]),camPhone:Tn([{u:0,p:[-13,.7,1.7],l:[-3,0,0],fov:60,f:7,go:!0},{u:.2,p:[-4.6,.75,2.6],l:[1.5,0,0],fov:58,f:6},{u:.48,p:[8.2,1.6,41],l:[9.4,-4.2,0],fov:50,f:41,a:.02},{u:.74,p:[8.6,.6,43],l:[9.6,-4.6,0],fov:50,f:43,a:.02,stop:!0},{u:.9,p:[9.4,4.3,9],l:[12.9,4.7,-1.5],fov:50,f:9.4},{u:1,p:[12.6,5.2,1.4],l:[13.4,5.2,-1.5],fov:56,f:2.6,go:!0}]),labels:F=>Te(F,.42,.52)*(1-Te(F,.78,.84)),guide:null,update(F,U){f.u.uHead.value=Te(F,.1,.56)*1.75;let I=Te(F,.12,.24);A.scale.setScalar(1.5+5*I+Math.sin(U*2)*.2+uu(F,.22,.1)*6),p.scale.setScalar(.5+I*1.1+uu(F,.22,.07)*2.5),m.material.color.setRGB(.12*I,.07*I,.4*I);let O=Te(F,.36,.52);w.forEach((z,G)=>{z.scale.setScalar(Math.max(.001,O)),z.rotation.set(0,Math.sin(U*.3+G*2)*.5,0),z.position.y=Ti[Object.keys(Ti)[G]].y+Math.sin(U*.6+G)*.12,v[G].scale.setScalar(.4+O*2.6)})},beats:[{a:.42,b:.8,tag:"Now",h:"One timeline, four worlds",p:"Keep scrolling, or pick the one you need."}]}}var Re=i=>1.7*Math.sin(i*.15)+.7*Math.sin(i*.37+1),Vf="float sx(float z){ return 1.7 * sin(z * 0.15) + 0.7 * sin(z * 0.37 + 1.0); }";function jf(){let i=new le,t=(C,F)=>{let U=Math.abs(C-Re(F));return(.9*Nn.noise(C*.07,F*.055)+.35*Nn.noise(C*.17+9,F*.13))*Te(U,.6,6)*1.7+Te(U,5,24)*3.4*(.6+.4*Nn.noise(C*.05,F*.05+4))-.12*Math.exp(-U*U*1.6)},e=te?120:230,n=new Qe(84,100,e,e);n.rotateX(-Math.PI/2),n.translate(0,0,-34);let r=n.attributes.position;for(let C=0;C<r.count;C++)r.setY(C,t(r.getX(C),r.getZ(C)));n.computeVertexNormals();let s=Dn(512,512,(C,F,U)=>{let I=C.createImageData(F,U);for(let O=0;O<U;O++)for(let z=0;z<F;z++){let G=z/F*Math.PI*2,k=O/U*Math.PI*2,Q=Nn.noise4d(Math.cos(G),Math.sin(G),Math.cos(k),Math.sin(k)),H=128+70*Math.sin(O/U*Math.PI*2*13+Q*4.5)+(yt()-.5)*46,it=(O*F+z)*4;I.data[it]=I.data[it+1]=I.data[it+2]=H,I.data[it+3]=255}C.putImageData(I,0,0)},{linear:!0,repeat:[30,36]}),o=He({color:4931454,roughness:.88,metalness:.05,bumpMap:s,bumpScale:2.2});o.onBeforeCompile=C=>{C.uniforms.uTime=ze.time,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWp = position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp; uniform float uTime; ${Vf}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      { float dx = vWp.x - sx(vWp.z); vec3 toS = normalize((viewMatrix * vec4(-dx, 0.42 - vWp.y, 0.0, 0.0)).xyz); float nl = max(0.0, dot(normal, toS)); float d2 = dx * dx + 0.16; float puls = 0.8 + 0.35 * sin(vWp.z * 0.9 + uTime * 3.0);
        totalEmissiveRadiance += diffuseColor.rgb * (vec3(0.72, 0.36, 1.35) * nl * 0.75 / d2 + vec3(0.05, 0.03, 0.13) / (1.0 + d2 * 0.3)) * puls; }`)};let a=new re(n,o);a.receiveShadow=!0,i.add(a);let c=te?5e3:17e3,l=new ge;l.setAttribute("position",new $t([-.5,0,0,.5,0,0,-.32,.45,0,.32,.45,0,0,1,0],3)),l.setIndex([0,1,2,1,3,2,2,3,4]);let h=new Qs;h.index=l.index,h.setAttribute("position",l.attributes.position);let u=new Float32Array(c*4),f=new Float32Array(c*3),d=0;for(;d<c;){let C=Kt(-78,8),F=yt()<.5?-1:1,U=Re(C)+F*(.55+Math.pow(yt(),1.7)*9);Nn.noise(U*.35,C*.35)<-.05+yt()*.3||(u.set([U,t(U,C)-.02,C,yt()*6.28],d*4),f.set([Kt(.14,.5)*(1+.8*Math.max(0,Nn.noise(U*.2,C*.2))),Kt(.008,.018),yt()],d*3),d++)}h.setAttribute("aO",new qn(u,4)),h.setAttribute("aK",new qn(f,3)),h.instanceCount=c;let g=new re(h,new de({side:Ve,uniforms:{uTime:ze.time,uFog:{value:new pt(788272)}},vertexShader:`uniform float uTime; attribute vec4 aO; attribute vec3 aK; varying float vH, vL, vD, vR; ${Vf}
      void main(){ float h = position.y; vec3 p = vec3(position.x * aK.y, h * aK.x, 0.0); float bend = (0.35 + 0.5 * aK.z) * h * h * aK.x; float wind = sin(aO.x * 0.8 + aO.z * 0.6 + uTime * 1.3) * 0.5 + sin(aO.z * 1.7 + uTime * 2.1 + aK.z * 6.0) * 0.25; p.z += bend + wind * h * h * aK.x * 0.45;
        float ca = cos(aO.w), sa = sin(aO.w); p.xz = mat2(ca, -sa, sa, ca) * p.xz; vec3 w = aO.xyz + p; float dx = w.x - sx(w.z); vH = h; vR = aK.z; vL = 1.0 / (dx * dx * 0.55 + 0.35) * (0.8 + 0.35 * sin(w.z * 0.9 + uTime * 3.0)); vec4 mv = viewMatrix * vec4(w, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:"uniform vec3 uFog; varying float vH, vL, vD, vR; void main(){ vec3 base = mix(vec3(0.03, 0.018, 0.09), vec3(0.16, 0.10, 0.42), vH) * (0.6 + vR * 0.6); vec3 c = base * (0.55 + vL * vec3(2.3, 1.2, 3.2)) + vec3(0.45, 0.22, 1.1) * vL * vH * vH * 0.22; float f = 1.0 - exp(-vD * vD * 0.0011); gl_FragColor = vec4(mix(c, uFog * 0.32, f), 1.0); }"}));g.frustumCulled=!1,i.add(g);let A=[];for(let C=10;C>-84;C-=2)A.push(wt(Re(C),.36+.14*Math.sin(C*.6),C));let p=bi(new un(A),{points:460,radius:.17,threads:te?16:30,twist:3,near:.8,fade:.016});i.add(p.mesh);let m=(C,F,U,I,O,z=0,G=0)=>{let k=Re(U)+F;return C.position.set(k,t(k,U)+I,U),C.rotation.set(z,O,G),i.add(C),C};m(Jn(0,2.7),-3.3,-13,-.22,.6,-.06,.1),m(Kn(1.3),-2.3,-9.4,.3,.4,0,-.18),m(Jn(1,1.7),2.6,-16.5,-.12,-.5,.05,-.12),m(Kn(3.2,.62),5.4,-20,.7,.35,-.12,.05),m(Jn(2,2.2),-4.2,-22.5,-.15,.4,0,.14),m(Kn(1.6),-2.2,-26,.4,-.3,.15,.1);let v=te?34:80,w=Of(v),y=[];for(let C=0;C<v;C++){let F=Kt(-80,2),U=F<-35&&F>-58?F+36:F,I=yt()<.55,O=(yt()<.5?-1:1)*Kt(I?1.2:2,10),z=Kt(.22,I?.62:.9),G=Re(U)+O;y.push({x:G,z:U,y:I?t(G,U)+Kt(1.1,5):t(G,U)+z*.25,s:z,up:I,f:yt()*6,v:Kt(-.3,.3),r:[yt()*.6-.3,yt()*6,yt()*.6-.3]})}i.add(w);let T=[];for(let C=0;C<(te?7:15);C++){let F=Kt(-70,-3),U=F<-35&&F>-58?F+33:F,I=Re(U)+(yt()<.5?-1:1)*Kt(1.6,7),O=Jn(C,Kt(.35,.85));T.push({o:O,x:I,z:U,y:t(I,U)+Kt(1.2,4.2),f:yt()*6,v:Kt(-.3,.3)}),i.add(O)}let b=[].map(([C,F,U],I)=>{let O=new le,z=new Image,G=new en;z.onload=()=>{G.image=z,G.needsUpdate=!0},z.src=kf[I],G.colorSpace=$e,G.anisotropy=8,O.add(ve(new De(4.36,2.12,.16,3,.05),He({color:789020,roughness:.35,metalness:.6}),0,0,-.1),ve(new Qe(4.2,1.96),new Ee({map:G,color:new pt(.82,.8,.92)}),0,0,.002,!1));let k=new re(new De(4.44,2.2,.05,3,.05),new Ee({color:new pt(I===1?4891647:10116351).multiplyScalar(2.2)}));k.position.z=-.15,O.add(k),[-1.6,1.6].forEach(H=>O.add(ve(new yn(.05,.05,1.6,12),He({color:789020,metalness:.6,roughness:.4}),H,-1.7,-.1)));let Q=Re(F)+C;return O.position.set(Q,t(Q,F)+1.95,F),O.rotation.y=U,O.userData={dx:C,z:F,y:t(Q,F)},i.add(O),O}),x=pn(9403391,34,.22);x.position.set(-24,22,-78);let M=new re(new Gr(3.1,64),new Ee({color:new pt(.95,.88,1.25),fog:!1}));M.position.set(-24,22,-79),i.add(x,M);let D=[Gi(15327999,300,wt(-13,17,-6),wt(0,0,-14),.75,!0,2048),Me(10116351,3.2,8,0,.8,0),Me(8015103,3.2,8,0,.8,0),Me(4165119,9,16,0,4,0)];D.forEach(C=>{i.add(C),C.target&&i.add(C.target)});let P=si(te?500:1500,[11,4.5,44],{size:.03,gain:.9});P.position.set(0,3,-34),i.add(P);let clearCC=[y,T].forEach(L=>L.forEach(q=>{if(q.z>-9.5&&q.x>-2.4){let g=t(q.x,q.z);q.z-=15,q.x+=1.5,q.y+=t(q.x,q.z)-g}})),ecT=u=>u<=.14?u*3.2/3.75:(u*3.2+1.6)/3.75,cc=ccScreen(),ccBox=new le;{let w=6.2,h=w*cc.H/cc.W,rim=new re(new De(w+.24,h+.24,.05,3,.05),new Ee({color:new pt(9063935).multiplyScalar(2)}));rim.position.z=-.15,ccBox.add(ve(new De(w+.16,h+.16,.16,3,.05),He({color:789020,roughness:.35,metalness:.6}),0,0,-.1),ve(new Qe(w,h),new Ee({map:cc.tex,color:new pt(1.02,1,1.06)}),0,0,.002,!1),rim);let gl=pn(6962431,11,.16);gl.position.z=-.7,ccBox.add(gl),i.add(ccBox)}let N=Tn([{u:0,p:[Re(7),1.3,7],l:[Re(-3),.7,-3],fov:46,f:9,go:!0},{u:.14,p:[Re(0)-.4,.95,0],l:[Re(-8)+.9,.75,-8],f:7.2},{u:-.205,p:[.25,1.62,.1],l:[.75,1.42,-8.2],f:8.3,a:.25},{u:-.563,p:[.1,1.6,-.35],l:[.8,1.42,-8.2],f:7.9,a:.25},{u:.3,p:[Re(-5)+.3,1.1,-5.4],l:[Re(-13)-1,.95,-13],f:7.6},{u:.46,p:[Re(-17)-.2,1.3,-17],l:[Re(-26)+.5,1.3,-26],f:7},{u:-1,p:[Re(-31),.75,-31],l:[Re(-42),.5,-42],fov:52,f:6,go:!0}].map(k=>({...k,u:k.u<0?-k.u:ecT(k.u)})));return{id:"ecommerce",name:"Amazon",group:i,len:3.75,fog:[656936,.029],exposure:1.05,cam:N,guide:null,tall(C){this.narrow=C,ccBox.scale.setScalar(C?.54:.9),ccBox.position.set(C?.92:1.75,C?2.05:2.38,-8.2),ccBox.rotation.y=C?-.04:-.16,b.forEach(F=>{let U=F.userData,I=Re(U.z)+U.dx*(C?.42:1);F.position.set(I,t(I,U.z)+(C?1.75:1.95),U.z),F.scale.setScalar(C?.6:1),F.rotation.y=-Math.sign(U.dx)*(C?.2:.48)})},update(C,F){let U=N(C).p.z;C<.72&&cc.draw(C,F),b.forEach(I=>{I.visible=!this.narrow||I.userData.z<U-1.4}),D[0].position.set(Re(U)-11,16,U+3),D[0].target.position.set(Re(U-8),0,U-8),D[1].position.set(Re(U-5),.7,U-5),D[2].position.set(Re(U-10),.7,U-10),D[3].position.set(Re(U)+4,4,U-6),y.forEach((I,O)=>{ne.position.set(I.x,I.y+(I.up?Math.sin(F*.5+I.f)*.16:0),I.z),ne.rotation.set(I.r[0]+(I.up?Math.sin(F*.27+I.f)*.3:0),I.r[1]+(I.up?F*I.v:0),I.r[2]),ne.scale.set(I.s,I.s*.74,I.s*.86),ne.updateMatrix(),w.setMatrixAt(O,ne.matrix)}),w.instanceMatrix.needsUpdate=!0,T.forEach(I=>{I.o.position.set(I.x,I.y+Math.sin(F*.45+I.f)*.18,I.z),I.o.rotation.set(Math.sin(F*.3+I.f)*.25,F*I.v+I.f,Math.cos(F*.26+I.f)*.22)})},beats:[{a:.154,b:.352,tag:"Amazon",h:"Amazon Command Center",p:"An app Floyd built for the daily Amazon work. Stock checks, sourcing runs and alerts on one screen.",open:[["More about his Amazon work","ecommerce"]]},{a:.397,b:.595,tag:"How it works",h:"One button, every shop",p:"It opens each sold-out product at its shop, reads the stock and the price, and lists only what is worth buying again."},...[{a:.32,b:.5,tag:"Amazon",h:"Checked before you buy",p:"Sales, fees, competition and Buy Box history, all read before a product goes on the list."}].map(q=>({...q,a:ecT(q.a),b:ecT(q.b)}))]}}var Ax={teach(i){i.beginPath(),i.moveTo(0,-34),i.lineTo(54,-10),i.lineTo(0,14),i.lineTo(-54,-10),i.closePath(),i.moveTo(-30,4),i.lineTo(-30,28),i.quadraticCurveTo(0,46,30,28),i.lineTo(30,4),i.moveTo(54,-10),i.lineTo(54,22),i.stroke()},call(i){i.beginPath(),i.moveTo(-40,-34),i.quadraticCurveTo(-34,-46,-22,-44),i.lineTo(-10,-20),i.lineTo(-22,-8),i.quadraticCurveTo(-10,18,12,28),i.lineTo(24,14),i.lineTo(46,26),i.quadraticCurveTo(46,40,32,44),i.quadraticCurveTo(-36,42,-40,-34),i.closePath(),i.stroke(),i.beginPath(),i.arc(6,-14,22,-1.3,.3),i.moveTo(13,-51),i.arc(6,-14,38,-1.3,.3),i.stroke()},ask(i){i.beginPath(),i.moveTo(-48,-38),i.lineTo(48,-38),i.lineTo(48,22),i.lineTo(2,22),i.lineTo(-20,44),i.lineTo(-20,22),i.lineTo(-48,22),i.closePath(),i.moveTo(-26,-18),i.lineTo(26,-18),i.moveTo(-26,2),i.lineTo(10,2),i.stroke()},chart(i){i.beginPath(),i.moveTo(-46,-42),i.lineTo(-46,42),i.lineTo(48,42),i.stroke(),i.beginPath(),i.moveTo(-32,18),i.lineTo(-12,-8),i.lineTo(8,8),i.lineTo(42,-34),i.stroke()},code(i){i.beginPath(),i.moveTo(-22,-28),i.lineTo(-50,0),i.lineTo(-22,28),i.moveTo(22,-28),i.lineTo(50,0),i.lineTo(22,28),i.moveTo(10,-40),i.lineTo(-10,40),i.stroke()},flow(i){i.beginPath(),i.moveTo(-28,0),i.lineTo(4,0),i.lineTo(28,-26),i.moveTo(4,0),i.lineTo(28,26),i.stroke(),[[-41,0],[39,-31],[39,31]].forEach(t=>{i.beginPath(),i.arc(t[0],t[1],12,0,7),i.stroke()})},sheet(i){i.strokeRect(-45,-38,90,76),i.beginPath(),i.moveTo(-45,-13),i.lineTo(45,-13),i.moveTo(-45,12),i.lineTo(45,12),i.moveTo(-14,-38),i.lineTo(-14,38),i.stroke()},phone(i){i.strokeRect(-26,-46,52,92),i.beginPath(),i.moveTo(-8,34),i.lineTo(8,34),i.moveTo(-13,-16),i.lineTo(13,-16),i.moveTo(-13,0),i.lineTo(5,0),i.stroke(),i.beginPath(),i.arc(32,-42,13,0,7),i.fill()}},du=[{n:"Keepa",i:"chart",c:4891647,z:-11},{n:"Script",i:"code",c:8357631,z:-22},{n:"n8n",i:"flow",c:10639871,z:-33},{n:"Google Sheet",i:"sheet",c:8257488,z:-44},{n:"Telegram",i:"phone",c:10474751,z:-55}];function Xf(i,t,e,n){let r=new le,s=new pt(e),o="#"+s.getHexString(),a=Dn(720,860,(m,v,w)=>{m.clearRect(0,0,v,w),m.save(),m.translate(v/2,350),m.scale(3.7,3.7),m.lineWidth=6.4,m.lineCap=m.lineJoin="round",m.strokeStyle=m.fillStyle=o,m.shadowColor=o,m.shadowBlur=10,Ax[t](m),m.restore(),m.fillStyle="#c4b8ee",m.textAlign="center",m.font=`700 88px ${wn}`,m.fillText(i,v/2,700,v-70),n&&(m.fillStyle=o,m.textAlign="left",m.font=`700 56px ${wn}`,m.fillText(n,54,96))}),c=wi({color:1183027,metalness:.3,roughness:.16,clearcoat:1,clearcoatRoughness:.08,transparent:!0,opacity:.86});r.add(ve(new De(1.8,2.15,.1,4,.05),c));let l=new re(new Qe(1.8,2.15),new Ee({map:a,transparent:!0,depthWrite:!1,color:new pt(1.12,1.12,1.12)}));l.position.z=.056,r.add(l);let h=new rr,u=.9,f=1.075,d=.07;h.moveTo(-u+d,-f),h.lineTo(u-d,-f),h.quadraticCurveTo(u,-f,u,-f+d),h.lineTo(u,f-d),h.quadraticCurveTo(u,f,u-d,f),h.lineTo(-u+d,f),h.quadraticCurveTo(-u,f,-u,f-d),h.lineTo(-u,-f+d),h.quadraticCurveTo(-u,-f,-u+d,-f);let g=new un(h.getSpacedPoints(120).map(m=>wt(m.x,m.y,0)),!0),A=new re(new ar(g,240,.011,6,!0),new Ee({color:s.clone().multiplyScalar(1.7)}));A.position.z=.045,r.add(A);let p=pn(e,3.6,.1);return p.position.z=-.25,r.add(p),r}var sn=i=>1.1*Math.sin(i*.075+.4);function Jf(){let i=new le,t=te?520:1250,e=new nn(1,1,1);e.translate(0,.5,0);let n=new Float32Array(t),r=He({color:1511994,roughness:.24,metalness:.75});r.onBeforeCompile=P=>{P.uniforms.uTime=ze.time,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute float aH; varying vec3 vL; varying vec3 vN2; varying float vHs;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = position * sc; vN2 = normal; vHs = aH;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL, vN2; varying float vHs; uniform float uTime; float hh(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      if (abs(vN2.y) < 0.5) { vec2 q = vec2(abs(vN2.x) > 0.5 ? vL.z : vL.x, vL.y); vec2 cell = vec2(0.17, 0.24); vec2 id = floor(q / cell), f = fract(q / cell); float on = step(0.60 + 0.25 * vHs, hh(id + vHs * 57.0)); float tw = 0.65 + 0.35 * sin(uTime * (0.5 + hh(id) * 2.0) + hh(id + 3.0) * 40.0);
        float fw = max(fwidth(q.x / cell.x), fwidth(q.y / cell.y)); float win = smoothstep(0.12, 0.2, f.x) * smoothstep(0.88, 0.8, f.x) * smoothstep(0.2, 0.3, f.y) * smoothstep(0.82, 0.72, f.y); win = mix(win, 0.38, smoothstep(0.35, 1.0, fw)); on = mix(on, 0.3, smoothstep(0.5, 1.4, fw));
        vec3 wc = mix(vec3(0.42, 0.2, 1.0), vec3(0.18, 0.52, 1.0), step(0.55, hh(id * 0.13 + vHs))); wc = mix(wc, vec3(1.0, 0.86, 1.0), step(0.93, hh(id + 11.0))); totalEmissiveRadiance += wc * win * on * tw * 1.55;
        float run = fract(vL.y * 0.16 - uTime * (0.12 + vHs * 0.2) + vHs * 7.0); float edge = step(0.93, hh(vec2(floor(q.x / 0.17), vHs * 31.0))); totalEmissiveRadiance += vec3(0.7, 0.4, 1.6) * edge * smoothstep(0.96, 1.0, run) * 5.0; }
      else totalEmissiveRadiance += vec3(0.05, 0.02, 0.14);`)};let s=new vn(e,r,t),o=0;for(let P=0;o<t&&P<t*9;P++){let N=Kt(-112,9),C=yt()<.5?-1:1,F=(N<-56&&N>-86?6.4:3.6)+Math.pow(yt(),1.5)*26,U=sn(N)+C*F,I=Kt(.9,2.1),O=(1.2+Math.pow(yt(),2.2)*9.5)*(.55+Te(F,3,12)*.9);ne.position.set(Math.round(U/.6)*.6,-.9,Math.round(N/.6)*.6),ne.rotation.set(0,0,0),ne.scale.set(I,O,I*Kt(.8,1.3)),ne.updateMatrix(),s.setMatrixAt(o,ne.matrix),n[o]=yt(),o++}s.count=o,e.setAttribute("aH",new qn(n,1)),s.frustumCulled=!1,i.add(s);let a=-.9,c=new le;c.scale.y=-1,c.position.y=2*a,i.add(c);let l=new vn(e,r,t);l.instanceMatrix=s.instanceMatrix,l.count=o,l.frustumCulled=!1,c.add(l);let h=new re(new Qe(90,170),new de({transparent:!0,uniforms:{uTime:ze.time},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float uTime; varying vec3 vW; float cx(float z){ return 1.1 * sin(z * 0.075 + 0.4); } float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ float dx = vW.x - cx(vW.z); vec3 v = normalize(cameraPosition - vW); float fr = pow(1.0 - abs(v.y), 3.0); float wet = smoothstep(0.35, 0.7, n(vW.xz * 0.8) * 0.7 + n(vW.xz * 3.1) * 0.3);
        vec3 c = vec3(0.012, 0.009, 0.036) + vec3(0.34, 0.15, 0.9) * 0.22 / (1.0 + dx * dx * 1.6); float lane = smoothstep(0.03, 0.0, abs(abs(dx) - 1.5)) ; float pulse = pow(fract(vW.z * 0.09 + uTime * 0.55), 14.0); c += vec3(0.5, 0.35, 1.7) * lane * (0.35 + pulse * 5.0);
        vec2 gr = abs(fract(vW.xz * 0.5) - 0.5); float gl = smoothstep(0.012, 0.0, min(gr.x, gr.y)) * exp(-length(vW - cameraPosition) * 0.12); c += vec3(0.16, 0.1, 0.5) * gl * 0.5; float d = length(vW - cameraPosition); c = mix(c, vec3(0.03, 0.018, 0.12), 1.0 - exp(-d * d * 0.0009)); gl_FragColor = vec4(c, clamp(0.9 - 0.42 * fr * (0.35 + 0.65 * wet), 0.4, 0.97)); }`}));h.rotation.x=-Math.PI/2,h.position.set(0,a,-58),i.add(h);let u=[];for(let P=12;P>-116;P-=2)u.push(wt(sn(P),.05+.16*Math.sin(P*.4),P));let f=bi(new un(u),{points:460,radius:.13,threads:te?14:26,twist:4,near:.8,fade:.014});i.add(f.mesh);let d=f.mesh.clone();d.scale.y=-1,d.position.y=2*a,i.add(d);let g=du.map((P,N)=>{let C=sn(P.z),F=new le;F.position.set(C,a,P.z);let U=He({color:1380399,metalness:.8,roughness:.28}),I=new Ee({color:new pt(P.c).multiplyScalar(1.8)}),O=new De(.22,4.3,.5,3,.04);[-2.55,2.55].forEach(H=>{F.add(ve(O,U,H,2.15,0)),F.add(ve(new nn(.02,4,.03),I,H-Math.sign(H)*.115,2.1,.12,!1))}),F.add(ve(new De(5.32,.24,.5,3,.04),U,0,4.3,0)),F.add(ve(new nn(4.9,.02,.03),I,0,4.17,.12,!1)),i.add(F);let z=F.clone();c.add(z);let G=Xf(P.n,P.i,P.c,String(N+1)),k=N%2?-1:1;G.position.set(C+k*1.42,.72,P.z+.5),G.rotation.y=-k*.34,i.add(G);let Q=G.clone();return Q.position.y=.72,c.add(Q),{sl:G,sc:Q,x:C,y:.72,c:P.c,side:k}}),A=te?34:70,p=new vn(new De(.12,.12,.12,2,.016),new Ee,A),m=[];p.frustumCulled=!1;for(let P=0;P<A;P++)m.push({o:yt(),k:yt(),a:yt()*6.28,r:Kt(.35,1)});i.add(p);let v=new pt(.3,.62,1.5),w=new pt(1.6,.25,.8),y=new pt(.3,1.35,.95),T=new pt,b=[Me(10116351,26,14,0,1,0),Me(4891647,30,16,0,2,0),Me(13214975,16,12,0,1,0),Gi(12562175,160,wt(9,22,4),wt(0,0,-12),.8,!1)];b.forEach(P=>{i.add(P),P.target&&i.add(P.target)});let x=si(te?500:1500,[9,5,52],{size:.026});x.position.set(0,3,-42),i.add(x);let M=[{u:0,p:[sn(8),5.4,10],l:[sn(-8),1,-10],fov:48,f:16,a:.35,go:!0}];du.forEach((P,N)=>{let C=N%2?-1:1,F=(.17+N*.145)*.8;M.push({u:F-.016,p:[sn(P.z+5.4)-C*.35,.72,P.z+5.6],l:[sn(P.z)+C*.35,.72,P.z],fov:42,f:5.3},{u:F+.04,p:[sn(P.z+4)-C*.45,.68,P.z+4.1],l:[sn(P.z)+C*.45,.72,P.z],fov:42,f:3.8})}),M.push({u:.725,p:[sn(-73)-.5,1.25,-64.2],l:[sn(-73)-.15,1.02,-73],fov:42,f:8.9,a:.3},{u:.83,p:[sn(-73)-.1,1.2,-64.9],l:[sn(-73)-.1,1.02,-73],fov:42,f:8.2,a:.3},{u:.915,p:[sn(-82),1.5,-81],l:[sn(-96),2,-96],fov:46,f:12,a:.4},{u:1,p:[sn(-93),.15,-93],l:[sn(-109),.1,-109],fov:56,f:5,go:!0});let D=Tn(M),holoRun=runHologram();holoRun.g.position.set(sn(-73)+.35,1.72,-73),i.add(holoRun.g);return{id:"ai",name:"AI Automation",group:i,len:5,fog:[722736,.03],exposure:1.1,cam:D,guide:null,lead:[.12,1],tall(P){this.narrow=P,holoRun.g.scale.setScalar(P?.6:1),holoRun.g.position.set(sn(-73)+(P?-.1:.35),P?1.25:1.72,-73),g.forEach(N=>[N.sl,N.sc].forEach(C=>{C.position.x=N.x+N.side*(P?.62:1.42),C.scale.setScalar(P?.62:1),C.rotation.y=-N.side*(P?.2:.34)}))},update(P,N){let C=D(P).p,F=C.z,U=F;holoRun.update(Te(P,.655,.72)*(1-Te(P,.835,.875)),P>.55&&P<.88);b[0].position.set(sn(F-4),.6,F-4),b[1].position.set(sn(F-9)+2,2.4,F-9),b[2].position.set(sn(F-14)-2,1.6,F-14),b[3].position.set(9,22,F+4),b[3].target.position.set(0,0,F-12),g.forEach((I,O)=>{I.sl.position.y=I.y+Math.sin(N*.8+O)*.04,I.sl.visible=I.sc.visible=!this.narrow||I.sl.position.z<F-1.2}),m.forEach((I,O)=>{let z=(I.o+N*.028)%1,G=8-z*72,k=1,Q=sn(G)+Math.cos(I.a)*I.r*.7,H=.1+Math.sin(I.a)*I.r*.32+.2,it=I.k<.5?-22:I.k<.72?-33:-200;T.copy(G>-33?v:y);let ct=G;if(G<it){let J=fn((it-G)/5);ct=it-J*1.2,Q+=Math.cos(I.a)*J*2,H+=J*.9-J*J*2.4,k=1-J,T.copy(w)}ne.position.set(Q,H,ct),ne.rotation.set(N+O,N*.7+O,0),ne.scale.setScalar(Math.max(.001,k*Te(z,0,.04)*Te(Math.abs(ct-U),1.2,3.2))),ne.updateMatrix(),p.setMatrixAt(O,ne.matrix),p.setColorAt(O,T)}),p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0},beats:[{a:.016,b:.096,tag:"AI Automation",h:"This is how his system thinks",p:"Every small cube is a product."},{a:.116,b:.204,tag:"Step 1 of 5",h:"Keepa",p:"Price and sales history for Amazon products comes in on a schedule."},{a:.232,b:.32,tag:"Step 2 of 5",h:"His own script",p:"It applies his rules and drops everything that doesn't fit."},{a:.348,b:.436,tag:"Step 3 of 5",h:"n8n",p:"Every hour, it looks for the same product in online shops and compares prices."},{a:.464,b:.552,tag:"Step 4 of 5",h:"Google Sheet",p:"Only the matches worth a closer look are saved."},{a:.58,b:.668,tag:"Step 5 of 5",h:"Telegram",p:"An AI agent checks every step and sends alerts to his phone."},{a:.705,b:.83,tag:"See it run",h:"The real thing, working",p:"A real run, sped up. It looks up each product and reads the shops by itself.",open:[["Watch it full screen","run"]]},{a:.885,b:.975,tag:"Results",h:"43,000+ deals reviewed in one scan",p:"With 13,900+ products checked and 330+ suppliers covered.",open:[["See the projects","projects"],["More about AI","ai"]]}]}}
/* The Virtual Assistant stop: n8n nodes lie around loose, then snap together into Floyd's real price-check workflow. */
function Zf(){
  let root=new le,
  // name, small line, icon, colour. Same nodes and same order as the real workflow.
  LIST=[["Every hour","Schedule","clock",16747213],["Product list","Google Sheet","sheet",8257488],["Filter","Rules","funnel",12159743],["Already checked","Google Sheet","sheet",8257488],["Pick rows","Code","code",10639871],
    ["Avoid list","Code","ban",16747213],["Limit","100 per run","limit",12159743],["Build search","Code","code",10639871],["Price search","HTTP Request","globe",4891647],["Same product?","Code","match",10639871],
    ["Shop pages","Code","page",4891647],["Worth it?","Filter","funnel",12159743],["Build row","Code","code",10639871],["Save match","Google Sheet","sheet",8257488],["Log search","Google Sheet","sheet",8257488]],
  WIRES=[...Array(13).keys()].map(k=>[k,k+1]).concat([[10,14]]),
  ICON={...Ax,
    clock(g){g.beginPath(),g.arc(0,0,42,0,7),g.moveTo(0,-24),g.lineTo(0,2),g.lineTo(19,14),g.stroke()},
    funnel(g){g.beginPath(),g.moveTo(-44,-36),g.lineTo(44,-36),g.lineTo(11,6),g.lineTo(11,40),g.lineTo(-11,28),g.lineTo(-11,6),g.closePath(),g.stroke()},
    ban(g){g.beginPath(),g.arc(0,0,42,0,7),g.moveTo(-29,-29),g.lineTo(29,29),g.stroke()},
    limit(g){g.beginPath(),g.moveTo(-44,-24),g.lineTo(44,-24),g.moveTo(-28,2),g.lineTo(28,2),g.moveTo(-12,28),g.lineTo(12,28),g.stroke()},
    globe(g){g.beginPath(),g.arc(0,0,42,0,7),g.moveTo(-42,0),g.lineTo(42,0),g.stroke(),g.beginPath(),g.ellipse(0,0,18,42,0,0,7),g.stroke()},
    match(g){g.beginPath(),g.arc(-16,0,28,0,7),g.stroke(),g.beginPath(),g.arc(16,0,28,0,7),g.stroke()},
    page(g){g.strokeRect(-44,-36,88,72),g.beginPath(),g.moveTo(-44,-15),g.lineTo(44,-15),g.moveTo(-26,8),g.lineTo(6,8),g.moveTo(-26,22),g.lineTo(20,22),g.stroke()}},
  S=.8,
  // one glowing outline shared by every node
  shape=new rr,a=S/2,rd=.09;
  shape.moveTo(-a+rd,-a),shape.lineTo(a-rd,-a),shape.quadraticCurveTo(a,-a,a,-a+rd),shape.lineTo(a,a-rd),shape.quadraticCurveTo(a,a,a-rd,a),shape.lineTo(-a+rd,a),shape.quadraticCurveTo(-a,a,-a,a-rd),shape.lineTo(-a,-a+rd),shape.quadraticCurveTo(-a,-a,-a+rd,-a);
  let rimGeo=new ar(new un(shape.getSpacedPoints(80).map(p=>wt(p.x,p.y,0)),!0),160,.012,6,!0),
  tileGeo=new De(S,S,.18,4,.085),faceGeo=new Qe(S,S),nameGeo=new Qe(1.5,.44),portGeo=new En(.05,16,12),
  tileMat=wi({color:1314100,metalness:.3,roughness:.2,clearcoat:1,clearcoatRoughness:.1}),portMat=new Ee({color:new pt(1.7,1.5,2.2)}),
  loosePlace=[[-3.9,2.3,-.6],[-1.7,2.75,-2.2],[.9,2.5,-.4],[3.3,2.7,-1.8],[4.9,1.5,-.2],[-5.2,.7,-2.4],[-2.3,.85,1.1],[.35,.75,-1.4],[2.4,1.05,1.3],[4.1,-.25,-1.5],[-3.6,-.75,.4],[-.9,-.75,.7],[1.5,-.95,-.6],[3.1,-1.5,.9],[-1.9,-2.1,-1.6]],
  nodes=LIST.map(([name,kind,icon,colour],k)=>{
    let g=new le,c=new pt(colour),hex="#"+c.getHexString(),
    face=Dn(320,320,(x,w,h)=>{x.translate(w/2,h/2),x.scale(1.72,1.72),x.lineWidth=8,x.lineCap=x.lineJoin="round",x.strokeStyle=x.fillStyle=hex,x.shadowColor=hex,x.shadowBlur=12,ICON[icon](x)}),
    label=Dn(750,220,(x,w)=>{x.textAlign="center",x.shadowColor="#06041a",x.shadowBlur=14,x.fillStyle="#fff",x.font=`700 78px ${wn}`,x.fillText(name,w/2,84,w-20),x.fillStyle="#b9aee8",x.font=`500 56px ${wn}`,x.fillText(kind,w/2,160,w-20)}),
    rim=new Ee({color:c.clone().multiplyScalar(1.5)}),glow=pn(colour,1.9,.13),
    faceMesh=new re(faceGeo,new Ee({map:face,transparent:!0,depthWrite:!1,color:new pt(1.25,1.25,1.25)})),
    nameMesh=new re(nameGeo,new Ee({map:label,transparent:!0,depthWrite:!1,side:Ve})),rimMesh=new re(rimGeo,rim);
    faceMesh.position.z=.095,nameMesh.position.set(0,-.66,.02),rimMesh.position.z=.07,glow.position.z=-.2;
    g.add(ve(tileGeo,tileMat),rimMesh,faceMesh,nameMesh,glow);
    [-1,1].forEach(s=>g.add(ve(portGeo,portMat,s*a,0,.02,!1)));
    root.add(g);
    let p=loosePlace[k];
    return{g,rim,glow,c,from:wt(...p),to:wt(),flip:1,r:[Ie()*.8,Ie()*.9,Ie()*1.1],f:yt()*6,v:Kt(.25,.5),d:k/14}
  }),
  // the n8n canvas behind it
  board=Dn(1800,960,(x,w,h)=>{x.fillStyle="rgba(16,10,48,.8)",x.beginPath(),x.roundRect(6,6,w-12,h-12,38),x.fill(),x.fillStyle="rgba(170,150,255,.26)";for(let X=40;X<w-20;X+=34)for(let Y=112;Y<h-20;Y+=34)x.fillRect(X,Y,3,3);
    x.strokeStyle="rgba(170,140,255,.55)",x.lineWidth=3,x.beginPath(),x.roundRect(6,6,w-12,h-12,38),x.stroke(),x.fillStyle="rgba(170,140,255,.3)",x.fillRect(8,84,w-16,2),x.textBaseline="middle",x.fillStyle="#fff",x.font=`700 36px ${wn}`,x.fillText("n8n",44,48),x.fillStyle="#b9aee8",x.font=`500 32px ${wn}`,x.fillText("Price check workflow",126,49),
    x.fillStyle="#7dffd0",x.beginPath(),x.arc(w-160,47,9,0,7),x.fill(),x.fillText("Active",w-138,49)}),
  tallBoard=Dn(900,1560,(x,w,h)=>{x.fillStyle="rgba(16,10,48,.8)",x.beginPath(),x.roundRect(6,6,w-12,h-12,46),x.fill(),x.fillStyle="rgba(170,150,255,.26)";for(let X=44;X<w-20;X+=44)for(let Y=140;Y<h-20;Y+=44)x.fillRect(X,Y,4,4);
    x.strokeStyle="rgba(170,140,255,.55)",x.lineWidth=4,x.beginPath(),x.roundRect(6,6,w-12,h-12,46),x.stroke(),x.fillStyle="rgba(170,140,255,.3)",x.fillRect(8,108,w-16,3),x.textBaseline="middle",x.fillStyle="#fff",x.font=`700 50px ${wn}`,x.fillText("n8n",48,60),x.fillStyle="#b9aee8",x.font=`500 42px ${wn}`,x.fillText("Price check workflow",158,61),
    x.fillStyle="#7dffd0",x.beginPath(),x.arc(w-196,59,12,0,7),x.fill(),x.fillText("Active",w-168,61)}),
  boardMat=new Ee({map:board,transparent:!0,depthWrite:!1,opacity:0}),boardMesh=new re(new Qe(1,1),boardMat);
  boardMesh.renderOrder=-1,root.add(boardMesh);

  // the wires: loose cables at first, joined up at the end, with light running through them
  let N=40,W=WIRES.length,wp=new Float32Array(W*N*6),wt2=new Float32Array(W*N*6),wa=new Float32Array(W*N*8),idx=[],P=[];
  for(let w=0;w<W;w++){P.push(Array.from({length:N},()=>wt()));for(let k=0;k<N;k++)for(let s=0;s<2;s++){let o=(w*N+k)*2+s;wa.set([k/(N-1),s*2-1,w*.37,0],o*4),k<N-1&&s===0&&idx.push(o,o+1,o+2,o+1,o+3,o+2)}}
  let wireGeo=new ge;wireGeo.setAttribute("position",new xe(wp,3)),wireGeo.setAttribute("aT",new xe(wt2,3)),wireGeo.setAttribute("aA",new xe(wa,4)),wireGeo.setIndex(idx);
  let wires=new re(wireGeo,new de({transparent:!0,depthWrite:!1,blending:xn,side:Ve,uniforms:{uTime:ze.time},
    vertexShader:"attribute vec3 aT; attribute vec4 aA; varying vec4 vA; void main(){ vA = aA; vec4 a = modelViewMatrix * vec4(position, 1.0); vec4 b = modelViewMatrix * vec4(position + aT * 0.02, 1.0); vec2 d = b.xy / -b.z - a.xy / -a.z; d = length(d) > 1e-6 ? normalize(d) : vec2(1.0, 0.0); a.xy += vec2(-d.y, d.x) * aA.y * 0.075; gl_Position = projectionMatrix * a; }",
    fragmentShader:"uniform float uTime; varying vec4 vA; void main(){ float r = abs(vA.y); float core = smoothstep(0.26, 0.12, r); float halo = pow(max(0.0, 1.0 - r), 2.5) * 0.35; float run = fract(vA.x * 0.5 - uTime * 0.55 + vA.z); float p = pow(max(run, 0.0), 9.0) * vA.w; vec3 c = mix(vec3(0.36, 0.26, 0.72), vec3(0.62, 0.42, 1.5), vA.w); gl_FragColor = vec4(c * (core + halo) + vec3(0.7, 1.3, 1.5) * p * (core * 2.2 + halo * 3.0), 1.0); }"}));
  wires.frustumCulled=!1,root.add(wires);
  let loose=WIRES.map(()=>({e:wt(Ie()*1.6,-.5-yt()*1.1,Ie()),b:wt(Ie(),-1,Ie()*.4),f:yt()*6}));

  // small product cubes: adrift, then travelling through the workflow
  let CN=te?26:54,cubes=new vn(new De(.085,.085,.085,2,.012),new Ee,CN),cube=[];
  cubes.frustumCulled=!1,root.add(cubes);
  for(let k=0;k<CN;k++)cube.push({o:k/CN,p:wt(Ie()*6,Ie()*3.4+.4,Ie()*3.4-.6),f:yt()*6,s:yt()});
  let blue=new pt(.35,.75,1.7),mint=new pt(.35,1.5,1.05);

  let stream=bi(new un([wt(-16,2.2,-7),wt(-8,-.4,-3),wt(-2.6,-2.3,.6),wt(0,-2.75,1.2),wt(2.8,-2.2,.6),wt(8,0,-3),wt(16,1.6,-8)]),{radius:.2,threads:te?16:30,twist:1.6,near:.8});root.add(stream.mesh);
  let back=pn(5909759,26,.26);back.position.z=-9,root.add(back);
  [Gi(15788287,95,wt(4,7,8),wt(0,0,0),.6),Me(9063935,45,20,-5,2,3),Me(4165119,45,20,6,-1,3)].forEach(l=>{root.add(l),l.target&&root.add(l.target)});
  root.add(si(te?400:1100,[10,6,8],{size:.028}));

  let layout=narrow=>{let cols=narrow?3:5,gx=narrow?1.14:1.68,gy=narrow?1.27:1.32,top=narrow?2.95:2.2;
    nodes.forEach((n,k)=>{let row=Math.floor(k/cols),col=k%cols;n.flip=row%2?-1:1,n.to.set((col-(cols-1)/2)*gx*n.flip,top-row*gy,0),n.size=narrow?.86:1});
    boardMat.map=narrow?tallBoard:board,boardMesh.scale.set(narrow?3.95:9.1,narrow?6.85:4.85,1),boardMesh.position.set(0,narrow?.4:.82,-.3)};
  layout(!1);

  let q0=wt(),q1=wt(),h0=wt(),h1=wt(),t0=wt(),col=new pt;
  return{id:"va",name:"Virtual Assistant",group:root,len:2.3,fog:[722480,.026],exposure:1.05,guide:null,lead:[1.42,.98],tall:layout,
    cam:Tn([{u:0,p:[-3.6,1.6,10.5],l:[0,.2,0],fov:44,f:10,go:!0},{u:.22,p:[-1.5,.6,8.3],l:[.3,.1,0],fov:40,f:8.2,a:.5},{u:.6,p:[.5,.1,9.7],l:[-.1,-.13,0],fov:40,f:9.7,a:.15},{u:.84,p:[-.15,.1,9.45],l:[-.1,-.13,0],fov:40,f:9.45,a:.15},{u:1,p:[0,-2.4,2.6],l:[0,-2.75,-2],fov:52,f:2,go:!0}]),
    camPhone:Tn([{u:0,p:[-3.6,1.6,13],l:[0,-.4,0],fov:50,f:12,go:!0},{u:.22,p:[-1.2,.4,11],l:[0,-1.1,0],fov:48,f:11},{u:.6,p:[.3,.2,12.1],l:[0,-.8,0],fov:48,f:11.9},{u:.84,p:[0,.2,11.9],l:[0,-.8,0],fov:48,f:11.7,a:.15},{u:1,p:[0,-2.4,2.6],l:[0,-2.75,-2],fov:56,f:2,go:!0}]),
    update(d,t){
      let done=Te(d,.6,.68);
      nodes.forEach((n,k)=>{
        let m=Te(d,.2+n.d*.22,.36+n.d*.22),o=1-m,g=n.g;
        g.position.set(dn(n.from.x+Math.sin(t*.4+n.f)*.18,n.to.x,m),dn(n.from.y+Math.sin(t*.5+n.f*2)*.2,n.to.y,m),dn(n.from.z,n.to.z,m)+Math.sin(m*Math.PI)*.9);
        g.rotation.set((n.r[0]+Math.sin(t*n.v+n.f)*.3)*o,(n.r[1]+Math.sin(t*n.v*.8+n.f)*.4)*o,(n.r[2]+Math.sin(t*n.v*.6+n.f)*.25)*o+Math.sin(m*Math.PI)*.5);
        g.scale.setScalar(dn(1.12,n.size,m)),g.updateMatrix();
        // a run passing through, one node after the other
        let hit=Math.max(0,1-Math.abs((t*3.2)%19-Math.min(k,13.4)-.5)/1.3)*done,snap=Te(m,.8,1)*(1-Te(d,.4+n.d*.22,.5+n.d*.22));
        n.rim.color.copy(n.c).multiplyScalar(dn(.7,1.35,m)+hit*3+snap*2.5),n.glow.scale.setScalar(1.9+hit*1.1+snap)
      });
      boardMat.opacity=Te(d,.36,.56);
      WIRES.forEach(([A,B],w)=>{
        let na=nodes[A],nb=nodes[B],l=loose[w],k=B/14,j=Te(d,.31+k*.22,.42+k*.22),pts=P[w],branch=w===W-1,sa=na.flip;
        q0.set(sa*S/2,0,.02).applyMatrix4(na.g.matrix),h0.set(sa*S/2+sa,0,.02).applyMatrix4(na.g.matrix).sub(q0).normalize();
        t0.copy(q0).add(l.e),t0.x+=Math.sin(t*.7+l.f)*.12,t0.z+=Math.cos(t*.6+l.f)*.12;
        q1.set(-nb.flip*S/2,0,.02).applyMatrix4(nb.g.matrix),h1.set(-nb.flip*S/2-nb.flip,0,.02).applyMatrix4(nb.g.matrix).sub(q1).normalize();
        q1.lerpVectors(t0,q1,j),h1.lerpVectors(l.b,h1,j);
        let turn=na.flip!==nb.flip,len=dn(.6,turn?(boardMat.map===tallBoard?.5:.75):Math.max(.25,q0.distanceTo(q1)*.45),j),lane=Math.min(na.to.y,nb.to.y)+(na.to.y===nb.to.y?-.99:.5);
        for(let i=0;i<N;i++){let u=i/(N-1),v=1-u,b0=v*v*v,b1=3*v*v*u,b2=3*v*u*u,b3=u*u*u,p=pts[i];
          p.set(0,0,0).addScaledVector(q0,b0+b1).addScaledVector(h0,b1*len).addScaledVector(q1,b2+b3).addScaledVector(h1,b2*len);
          if(branch&&j>0){let f=Te(u,0,.2)*(1-Te(u,.8,1))*j;p.y=dn(p.y,lane,f)}}
        for(let i=0;i<N;i++){let p=pts[i],n0=pts[Math.max(0,i-1)],n1=pts[Math.min(N-1,i+1)];t0.subVectors(n1,n0).normalize();
          for(let s=0;s<2;s++){let o=(w*N+i)*2+s;wp[o*3]=p.x,wp[o*3+1]=p.y,wp[o*3+2]=p.z,wt2[o*3]=t0.x,wt2[o*3+1]=t0.y,wt2[o*3+2]=t0.z,wa[o*4+3]=j}}
      });
      wireGeo.attributes.position.needsUpdate=wireGeo.attributes.aT.needsUpdate=wireGeo.attributes.aA.needsUpdate=!0;
      let go=Te(d,.5,.64);
      cube.forEach((c,k)=>{
        let s=(c.o+t*.045)%1*13,w=Math.min(12,Math.floor(s)),pts=P[w],u=(s-w)*(N-1),i=Math.min(N-2,Math.floor(u));
        q0.lerpVectors(pts[i],pts[i+1],u-i),q0.z+=.06,h0.set(c.p.x+Math.sin(t*.3+c.f)*.3,c.p.y+Math.sin(t*.4+c.f*2)*.3,c.p.z);
        ne.position.lerpVectors(h0,q0,go),ne.rotation.set(t*.6+c.f,t*.8+c.f,0),ne.scale.setScalar(dn(1.5,.95,go)*(go>.5&&w>9&&c.s>.45?.001:1)),ne.updateMatrix(),cubes.setMatrixAt(k,ne.matrix),cubes.setColorAt(k,col.copy(blue).lerp(mint,go*Te(s,8.5,10.5)))
      });
      cubes.instanceMatrix.needsUpdate=!0,cubes.instanceColor.needsUpdate=!0
    },
    beats:[{a:.1,b:.4,tag:"Virtual Assistant",h:"From messy",p:"Loose steps, repeated by hand every single day."},{a:.58,b:.9,tag:"Virtual Assistant",h:"To sorted",p:"One n8n workflow that Floyd built. It checks prices by itself, every hour.",open:[["Hear Floyd himself","va"],["More about AI","ai"]]}]}
}
/* The Amazon Command Center as a screen in the scene. Everything on it is demo data. */
function ccScreen(){
  let W=1440,H=810,k=te?.7:1,F=(w,s)=>`${w} ${s}px ${wn}`,tex=Dn(W*k,H*k,()=>{}),x=tex.image.getContext("2d"),
  ink="#f1ecff",dim="#b9aee8",mint="#74f5cf",gold="#ffd37a",coral="#ff7d95",dots=[],GA=Math.PI*(3-Math.sqrt(5));
  x.scale(k,k),x.textBaseline="middle";
  for(let i=0;i<460;i++){let y=1-i/459*2,q=Math.sqrt(1-y*y);dots.push([Math.cos(GA*i)*q,y,Math.sin(GA*i)*q])}
  let box=(X,Y,w,h,r,fill,line,lw=2)=>{x.beginPath(),x.roundRect(X,Y,w,h,r),fill&&(x.fillStyle=fill,x.fill()),line&&(x.strokeStyle=line,x.lineWidth=lw,x.stroke())},
  say=(s,X,Y,f,c,al="left")=>{x.font=f,x.fillStyle=c,x.textAlign=al,x.fillText(s,X,Y)},
  READY=[["Vanilla candle, 220 g","Shop A","£8.00","£2.40","30%"],["Wireless mouse, black","Shop B","£12.00","£3.00","25%"],["Ceramic mug, set of 4","Shop C","£10.00","£1.80","18%"]],
  SEEN=[["Desk lamp, white",0],["Vanilla candle, 220 g",1],["Phone stand",0],["Wireless mouse, black",1],["Lunch box, 1 L",0],["Ceramic mug, set of 4",1],["Yoga mat, 6 mm",0]],
  head=tab=>{let g=x.createRadialGradient(W/2,H*.42,40,W/2,H*.42,W*.62);g.addColorStop(0,"#2f1674"),g.addColorStop(.5,"#170b3e"),g.addColorStop(1,"#0c0620"),x.fillStyle=g,x.fillRect(0,0,W,H),
    say("Amazon Command Center",44,56,F(700,36),ink),box(640,24,556,64,16,"#12082e","#6b45d680");
    ["Home","Restock","Products","Runs","Alerts"].forEach((n,i)=>{let X=646+i*109;i===tab&&box(X,30,107,52,12,"#7a4bff66","#9a6bff"),say(n,X+53,57,F(500,24),i===tab?ink:dim,"center")}),
    box(1226,34,170,44,22,"#ffd37a22",gold),say("Demo data",1311,57,F(600,24),gold,"center")},
  orb=(X,Y,R,t)=>{let a=t*.35,g=x.createRadialGradient(X,Y,R*.2,X,Y,R*1.7);g.addColorStop(0,"rgba(154,107,255,.38)"),g.addColorStop(1,"rgba(154,107,255,0)"),x.fillStyle=g,x.fillRect(X-R*1.8,Y-R*1.8,R*3.6,R*3.6);
    dots.forEach(([px,py,pz],i)=>{let X2=px*Math.cos(a)+pz*Math.sin(a),Z=pz*Math.cos(a)-px*Math.sin(a),w=1+.05*Math.sin(t*2+i*.3),s=1.5+(Z+1)*1.5;x.fillStyle=`rgba(${190+Z*40|0},${150+Z*50|0},255,${.3+(Z+1)*.35})`,x.fillRect(X+X2*R*w,Y+py*R*w,s,s)})},
  BTN=["Out of stock","Restocking","OA leads","Grocery leads"],NUM=[40,18,12,9],
  home=(t,press)=>{head(0),orb(W/2,276,138,t),say(press?"Checking your out of stock list.":"Ready, boss. What should I check?",W/2,470,F(500,32),ink,"center");
    BTN.forEach((b,i)=>{let X=62+i*334,on=press&&i===0;box(X,518,314,72,14,on?mint:"#12082ee6",on?mint:"#6b45d6"),say(b,X+24,555,F(600,28),on?"#0c0620":ink),say(NUM[i],X+290,555,F(700,28),on?"#0c0620":mint,"right")});
    [["3","Ready to restock","in stock and in profit"],["12","Leads today","from the sourcing runs"],["On","Keepa script","runs every 30 minutes"]].forEach((c,i)=>{let X=62+i*446;box(X,638,424,126,16,"#150b33cc","#6b45d680"),say(c[0],X+30,701,F(700,56),i<2?mint:"#cdb6ff"),say(c[1],X+138,682,F(600,28),ink),say(c[2],X+138,722,F(400,24),dim)})},
  check=(p,t)=>{head(0);let n=Math.min(40,1+Math.floor(p*40)),at=p*SEEN.length,cur=Math.min(SEEN.length-1,Math.floor(at)),f=at-cur;
    say("One page at a time",62,142,F(600,30),"#cdb6ff");
    SEEN.forEach((s,i)=>{let Y=176+i*72,done=i<cur||i===cur&&f>.6;box(62,Y,520,60,12,i===cur?"#7a4bff40":"#0c062088",i===cur?"#9a6bff":"#6b45d640"),say(s[0],84,Y+31,F(500,26),i>cur?dim:ink),done?say(s[1]?"In stock":"Sold out",562,Y+31,F(600,24),s[1]?mint:coral,"right"):i===cur&&say("Reading",562,Y+31,F(500,24),"#cdb6ff","right")});
    let s=SEEN[cur],ok=s[1],r=READY.find(q=>q[0]===s[0]);box(628,126,750,554,18,"#2b2058","#8f6bf0"),box(628,126,750,56,18,"#3d2f78");["#ff7d95","#ffd37a","#74f5cf"].forEach((c,i)=>{x.fillStyle=c,x.beginPath(),x.arc(660+i*28,154,9,0,7),x.fill()}),box(752,138,600,32,16,"#1d1444"),say(r?r[1]+", product page":"Shop, product page",774,155,F(500,20),"#b9aee8");
    box(664,214,290,290,14,"#43358a"),box(734,276,150,166,18,["#a78bfa","#f0b46a","#7cc4ff","#8f86b8","#8bd8b0","#e59ab5","#9aa7ff"][cur]),say(s[0],986,244,F(700,32),ink),say(r?r[2]:"£--",986,304,F(700,46),ink);
    ok?(box(986,352,350,66,12,"#1fb98a"),say("Add to basket",1161,386,F(700,28),"#fff","center")):(box(986,352,350,66,12,"#4b4078"),say("Sold out",1161,386,F(700,28),"#a99fd0","center"));
    [540,574,608].forEach((Y,i)=>box(664,Y,[620,560,420][i],16,8,"#43358a"));
    if(f>.35){let q=Math.min(1,(f-.35)/.2),c=ok?mint:coral;x.globalAlpha=q,box(976,342,370,86,16,0,c,6),x.globalAlpha=1}else{let Y=196+f/.35*470;x.fillStyle="rgba(122,75,255,.22)",x.fillRect(628,Y-26,750,26),x.fillStyle="#cdb6ff",x.fillRect(628,Y,750,3)}
    say(`Checking shop ${n} of 40`,62,742,F(600,28),ink),box(420,730,958,24,12,"#ffffff1c"),box(420,730,Math.max(24,958*p),24,12,mint)},
  ready=(p,t)=>{head(1),say("Ready to restock",62,142,F(700,34),ink),say("in stock again, and in profit",356,143,F(400,26),dim);
    READY.forEach((r,i)=>{let q=Te(p,i*.09,i*.09+.12),Y=182+i*142;x.globalAlpha=q,x.save(),x.translate((1-q)*60,0),box(62,Y,850,122,16,"#0c0620b0",mint+"aa"),say(r[0],92,Y+42,F(600,32),ink),say(r[1]+"  ·  "+r[2]+" today  ·  buy button works",92,Y+84,F(400,25),dim),say("+"+r[3],882,Y+44,F(700,40),mint,"right"),say(r[4]+" ROI",882,Y+86,F(500,25),dim,"right"),x.restore(),x.globalAlpha=1});
    let q=Te(p,.32,.44);x.globalAlpha=q,box(62,616,850,122,16,"#0c0620b0",gold+"99"),say("Bath towel, grey",92,658,F(600,32),ink),say("Shop D  ·  £9.00 today  ·  under the 15% ROI rule",92,700,F(400,25),dim),say("+£0.90",882,660,F(700,40),gold,"right"),say("10% ROI",882,702,F(500,25),dim,"right"),x.globalAlpha=1;
    box(952,182,426,556,18,"#150b33cc","#6b45d680"),say("This check",984,228,F(600,30),"#cdb6ff"),[["Ready",3,mint],["Look closer",1,gold],["Still sold out",36,coral]].forEach((c,i)=>{let Y=296+i*92;x.fillStyle=c[2],x.beginPath(),x.arc(996,Y,9,0,7),x.fill(),say(c[0],1022,Y+1,F(500,28),ink),say(c[1],1346,Y+1,F(700,40),c[2],"right"),x.fillStyle="#6b45d640",x.fillRect(984,Y+44,362,2)}),say("Profit rule",984,592,F(600,28),ink),say("£1.50 and 15% ROI",984,632,F(500,28),mint),say("or it stays off the list",984,672,F(400,25),dim)};
  let last=-1,t0=null;
  return{tex,W,H,draw(u,t,force){
    if(!force&&Math.abs(t-last)<(te?.12:.07))return;last=t;
    if(u<.378)t0=null,home(t,!1);
    else{if(t0===null||t<t0)t0=t;let s=(t-t0)%19;s<1.4?home(t,s>.5):s<8.4?check((s-1.4)/7,t):ready((s-8.4)/6,t)}
    tex.needsUpdate=!0}}
}
/* A real run of the sourcing system, thrown up as a hologram. The video plays only while someone is near it. */
function runHologram(){
  let v=document.createElement("video");v.muted=v.defaultMuted=v.loop=v.playsInline=!0,v.setAttribute("muted",""),v.setAttribute("playsinline",""),v.preload="none",v.width=1024,v.height=588;
  let tex=new en;tex.image=v,tex.colorSpace=$e,tex.generateMipmaps=!1,tex.minFilter=tex.magFilter=Ze;
  let g=new le,w=6.6,h=w*588/1024,mat=new de({transparent:!0,depthWrite:!0,side:Ve,uniforms:{uTime:ze.time,uMap:{value:tex},uOn:{value:0},uHas:{value:0}},
    vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader:"uniform sampler2D uMap; uniform float uTime, uOn, uHas; varying vec2 vU; void main(){ vec2 e = min(vU, 1.0 - vU); float edge = smoothstep(0.0, 0.012, min(e.x * 1.7, e.y)); float sweep = smoothstep(0.05, 0.0, abs(vU.y - fract(uTime * 0.16))); vec3 c = texture2D(uMap, vU).rgb * uHas; float lines = 0.88 + 0.12 * sin(vU.y * 720.0 + uTime * 5.0); vec3 tint = vec3(0.10, 0.06, 0.30); vec3 o = (c * vec3(1.02, 1.0, 1.16) + tint * (0.55 + sweep * 1.6)) * lines; gl_FragColor = vec4(o, (0.93 + 0.03 * sin(uTime * 17.0)) * edge * uOn); }"}),
  screen=new re(new Qe(w,h),mat),line=new Ee({color:new pt(9063935).multiplyScalar(2.6),transparent:!0}),bar=(W,H,X,Y)=>{let m=new re(new nn(W,H,.02),line);m.position.set(X,Y,.01),face.add(m)},face=new le;
  face.add(screen);
  [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b])=>{bar(.7,.03,a*(w/2-.35+.06),b*(h/2+.06)),bar(.03,.7,a*(w/2+.06),b*(h/2-.35+.06))});
  let glow=pn(6962431,9,.2);glow.position.z=-.6,face.add(glow),g.add(face);
  let beam=new re(new yn(3.5,.9,1.35,72,1,!0),new de({transparent:!0,depthWrite:!1,side:Ve,blending:xn,uniforms:{uOn:mat.uniforms.uOn},vertexShader:"varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform float uOn; varying vec2 vU; void main(){ gl_FragColor = vec4(vec3(0.5, 0.35, 1.5) * pow(max(0.0, 1.0 - vU.y), 1.6) * 0.3 * uOn, 1.0); }"}));
  beam.scale.z=.35,beam.position.y=-h/2-.62,g.add(beam);
  [[1.5,.03],[1.15,.014],[.8,.014]].forEach(([r,t])=>{let m=new re(new Sn(r,t,8,120),new Ee({color:new pt(10116351).multiplyScalar(3)}));m.rotation.x=Math.PI/2,m.scale.y=.6,m.position.y=-h/2-1.28,g.add(m)});
  let seen=-1e9,started=!1,ready=!1;
  v.addEventListener("playing",()=>{ready=!0});
  setInterval(()=>{let near=performance.now()-seen<900&&!document.hidden;if(near){if(!started)started=!0,v.src="../images/sourcing-run.mp4?v=1";v.paused&&v.play().catch(()=>{})}else v.paused||v.pause()},300);
  return{g,h,update(on,near){near&&(seen=performance.now()),g.visible=on>.002,face.scale.set(dn(.9,1,on),Math.max(.002,Te(on,0,.8)),1),mat.uniforms.uOn.value=on,line.opacity=on,glow.material.opacity=on,ready&&v.readyState>1&&(mat.uniforms.uHas.value=Math.min(1,mat.uniforms.uHas.value+.05),near&&(tex.needsUpdate=!0))}}
}
function xx(i,t){let e=new Float32Array(i*3),n=new Float32Array(i*3),r=new Float32Array(i*3),s=new pt,o=new pt(16768184);for(let l=0;l<i;l++){let h=yt()<.18,u=h?Math.pow(yt(),1.7)*.22:.09+Math.pow(yt(),.75)*.95,f=l%4/4*6.283,d=h||yt()<.2?yt()*6.283:f+Math.log(u/.09)*1.7+Ie()*(.34+.1/(u+.2));e.set([u*t,d,Ie()*(h?.42*u*Math.exp(-u*5)+.006:.02)*t],l*3),n.set([yt(),yt(),yt()],l*3),s.copy(Ce.blue).lerp(Ce.purple,fn(u*1.2+Ie()*.35)),yt()<.05&&s.lerp(Ce.pink,.8),s.lerp(o,fn(1-u/.26)*.9),yt()<.05&&s.setRGB(1,1,1),r.set([s.r,s.g,s.b],l*3)}let a=new ge;a.setAttribute("position",new xe(e,3)),a.setAttribute("aA",new xe(n,3)),a.setAttribute("aC",new xe(r,3));let c=new xi(a,new de({transparent:!0,depthWrite:!1,blending:xn,uniforms:{uTime:ze.time,uPx:ze.px},vertexShader:"uniform float uTime, uPx; attribute vec3 aA, aC; varying vec3 vC; varying float vA; void main(){ float th = position.y - uTime * 0.05; vec4 mv = modelViewMatrix * vec4(cos(th) * position.x, position.z, sin(th) * position.x, 1.0); float d = -mv.z; float s = 0.03 * (0.5 + pow(aA.x, 5.0) * 3.4) * uPx / d; gl_PointSize = clamp(s, 1.0, 34.0); vA = min(1.0, s) * (0.6 + 0.4 * sin(uTime * 2.0 + aA.y * 50.0)) * smoothstep(0.3, 1.6, d) / (1.0 + max(0.0, s - 8.0) * 0.08); vC = aC; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; gl_FragColor = vec4(vC * (exp(-r * r * 5.0) * 1.2 + smoothstep(1.0, 0.75, r) * 0.18) * vA, 1.0); }"}));return c.frustumCulled=!1,c}
/* Shopify: the stores lie around in pieces, then the pieces join into whole stores that turn in the middle of the galaxy. */
function Qf(){
  let root=new le,stars=xx(te?14e3:46e3,15);stars.rotation.x=.06,root.add(stars);
  let core=pn(16762778,7,.6),haze=pn(6962431,34,.2);root.add(core,haze),core.position.y=haze.position.y=.3;
  let C=wt(.4,2.5,7),R=2.9,PW=3.5,PH=PW*602/1280,CX=4,CY=2,
  LIST=[["VapeLyf","Built from scratch",10639871],["Baby Needs Covered","Built from scratch",4891647],["Edens Motions","Built from scratch",12159743],["Chic Beauty Depot","Client store he supported",8257488]],FILE=[2,3,4,1],
  side=He({color:1183027,roughness:.4,metalness:.5}),bits=[],panels=LIST.map(([name,kind,colour],k)=>{
    let tex=new en,img=new Image;img.onload=()=>{tex.image=img,tex.needsUpdate=!0},img.src=`../images/shop-${FILE[k]}.jpg`,tex.colorSpace=$e,tex.anisotropy=8;
    let face=new Ee({map:tex,color:new pt(1,1,1).multiplyScalar(k===0?.95:.7)}),g=new le,
    rim=new Ee({color:new pt(colour).multiplyScalar(1.9),transparent:!0}),back=new re(new De(PW+.14,PH+.14,.05,3,.05),rim),
    label=Dn(1024,200,(x,w)=>{x.textAlign="center",x.shadowColor="#06041a",x.shadowBlur=16,x.fillStyle="#fff",x.font=`700 84px ${wn}`,x.fillText(name,w/2,84,w-20),x.fillStyle="#b9aee8",x.font=`500 56px ${wn}`,x.fillText(kind,w/2,166,w-20)}),
    tag=new re(new Qe(2.5,.49),new Ee({map:label,transparent:!0,depthWrite:!1}));
    {let dark=new re(new De(PW+.06,PH+.06,.03,3,.03),side);dark.position.z=-.085,g.add(dark)}back.position.z=-.055,tag.position.set(0,-PH/2-.36,.02),g.add(back,tag),root.add(g);
    for(let i=0;i<CX;i++)for(let j=0;j<CY;j++){
      let geo=new nn(PW/CX,PH/CY,.05),uv=geo.attributes.uv;
      for(let v=16;v<20;v++)uv.setXY(v,(i+uv.getX(v))/CX,(j+uv.getY(v))/CY);
      let m=new re(geo,[side,side,side,side,face,side]);root.add(m);
      bits.push({m,k,x:(i+.5)/CX*PW-PW/2,y:(j+.5)/CY*PH-PH/2,from:wt(Ie()*6.4,Ie()*3.6+.2,Ie()*4+.6),r:[Ie()*1.6,Ie()*1.8,Ie()*1.4],f:yt()*6,v:Kt(.2,.5),d:yt()*.7+k*.1})
    }
    return{g,rim,tag}
  }),
  ICON={bag(g){g.strokeRect(-34,-18,68,58),g.beginPath(),g.arc(0,-18,18,Math.PI,0),g.stroke()},menu(g){g.beginPath(),[-24,0,24].forEach(y=>{g.moveTo(-38,y),g.lineTo(38,y)}),g.stroke()},
    photo(g){g.strokeRect(-44,-34,88,68),g.beginPath(),g.moveTo(-44,22),g.lineTo(-14,-6),g.lineTo(8,16),g.lineTo(22,4),g.lineTo(44,24),g.stroke(),g.beginPath(),g.arc(20,-14,8,0,7),g.stroke()},
    truck(g){g.strokeRect(-48,-26,56,46),g.beginPath(),g.moveTo(8,-10),g.lineTo(30,-10),g.lineTo(48,8),g.lineTo(48,20),g.lineTo(8,20),g.stroke(),[-24,28].forEach(x=>{g.beginPath(),g.arc(x,28,10,0,7),g.stroke()})},
    shield(g){g.beginPath(),g.moveTo(0,-44),g.lineTo(36,-28),g.quadraticCurveTo(36,22,0,44),g.quadraticCurveTo(-36,22,-36,-28),g.closePath(),g.moveTo(-14,0),g.lineTo(-3,12),g.lineTo(17,-12),g.stroke()},
    card(g){g.strokeRect(-46,-30,92,60),g.beginPath(),g.moveTo(-46,-10),g.lineTo(46,-10),g.moveTo(-30,12),g.lineTo(-6,12),g.stroke()}};
  Object.assign(Ax,ICON);
  let parts=[["Products","bag",10639871],["Menus","menu",4891647],["Photos","photo",12159743],["Shipping","truck",8257488],["Policies","shield",10474751],["Checkout","card",10639871]].map(([n,i,c],k)=>{
    let g=Xf(n,i,c);root.add(g);return{g,from:wt(Ie()*5.6,Ie()*3+.4,Ie()*3+1.2),r:[Ie(),Ie()*1.3,Ie()],f:yt()*6,a:k/6*6.283,d:k/6}
  }),
  base=new le;base.position.copy(C),root.add(base);
  [[4.1,.022],[3.6,.009],[2.7,.009]].forEach(([r,w])=>{let m=new re(new Sn(r,w,8,200),new Ee({color:new pt(10116351).multiplyScalar(2.6)}));m.rotation.x=Math.PI/2,m.position.y=-2.05,base.add(m)});
  let baseGlow=pn(9063935,11,.16);baseGlow.position.y=-1,base.add(baseGlow);
  [Gi(15788287,130,wt(3,10,16),wt(0,1.5,7),.7),Me(9063935,40,16,-5,4,10),Me(4165119,40,16,6,4,10),Me(16762778,30,16,0,1,0)].forEach(b=>{root.add(b),b.target&&root.add(b.target)});
  root.add(si(te?500:1400,[16,7,16],{size:.035}));
  // the store in front has its real address right under it; the ring waits while the mouse is on it
  let URLS=["vapelyf.co.uk","babyneedscovered.co.uk","","chicbeautydepot.com"],pill=document.createElement("a"),clk=0,lastT=null,hold=!1,face=0,still=!1,whole=0,spot=wt();
  pill.id="shoplink",pill.target="_blank",pill.rel="noopener",document.body.appendChild(pill);
  pill.addEventListener("pointerenter",()=>{hold=!0}),pill.addEventListener("pointerleave",()=>{hold=!1}),pill.addEventListener("focus",()=>{hold=!0}),pill.addEventListener("blur",()=>{hold=!1});
  let shown=-1,at=(x,y,z)=>[C.x+x,C.y+y,C.z+z],wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  return{id:"shop",name:"Shopify",group:root,len:2.7,fog:[459552,.016],exposure:1.05,guide:null,
    cam:Tn([{u:0,p:[-3,15,27],l:[0,0,0],fov:46,f:28,a:.2,go:!0},{u:.2,p:at(-1.4,1.1,10.6),l:at(-.3,-.7,0),fov:42,f:10.2,a:.35},{u:.55,p:at(-.5,.75,9.9),l:at(-.35,-.85,0),fov:42,f:7.6,a:.3},{u:.88,p:at(.2,.6,9.3),l:at(-.35,-.85,0),fov:42,f:7,a:.3},{u:1,p:at(0,-1.5,3.4),l:at(0,-1.6,-4),fov:56,f:4,go:!0}]),
    camPhone:Tn([{u:0,p:[-3,19,34],l:[0,-2,0],fov:50,f:38,a:.2,go:!0},{u:.2,p:at(-1,1.4,15.4),l:at(0,-1.9,0),fov:48,f:15},{u:.55,p:at(-.3,1,14.4),l:at(0,-1.9,0),fov:48,f:12},{u:.88,p:at(.1,.9,13.8),l:at(0,-1.9,0),fov:48,f:11.4},{u:1,p:at(0,-1.5,3.4),l:at(0,-1.6,-4),fov:60,f:4,go:!0}]),
    update(d,t){
      // turns a quarter, rests on a store so it can be read, turns again
      clk+=hold||lastT===null?0:fn(t-lastT,0,.25)*Te(d,.3,.5),lastT=t;
      let q=clk/5.6,w=Math.floor(q),go=Te(q-w,.76,1),turn=(w+go)*Math.PI/2;whole=Te(d,.5,.6),face=w%4,still=go<.04;
      panels.forEach(({g,rim,tag},k)=>{let a=k*Math.PI/2-turn,front=Te(Math.cos(a),.3,.98);g.position.set(C.x+Math.sin(a)*R,C.y+Math.sin(t*.8+k)*.03,C.z+Math.cos(a)*R),g.rotation.y=wrap(a)*.5,g.visible=whole>.002,rim.opacity=whole,rim.color.setHex(LIST[k][2]).multiplyScalar(.85+front*.55),tag.material.opacity=whole*front});
      bits.forEach(b=>{
        let m=Te(d,.24+b.d*.16,.38+b.d*.16),o=1-m,a=b.k*Math.PI/2-turn,ry=wrap(a)*.5,c=Math.cos(ry),s=Math.sin(ry),g=panels[b.k].g;
        b.m.position.set(dn(C.x+b.from.x+Math.sin(t*.4+b.f)*.25,g.position.x+c*b.x,m),dn(C.y+b.from.y+Math.sin(t*.5+b.f*2)*.25,g.position.y+b.y,m),dn(C.z+b.from.z,g.position.z-s*b.x,m));
        b.m.rotation.set((b.r[0]+Math.sin(t*b.v+b.f)*.3)*o,(b.r[1]+Math.sin(t*b.v+b.f)*.4)*o+ry*m,(b.r[2]+Math.sin(t*b.v*.7)*.3)*o)
      });
      parts.forEach(p=>{let m=Te(d,.3+p.d*.14,.46+p.d*.14),o=1-m,a=p.a+t*.14,x=Math.sin(a)*4.1,z=Math.cos(a)*4.1;
        p.g.position.set(dn(C.x+p.from.x,C.x+x,m),dn(C.y+p.from.y+Math.sin(t*.5+p.f)*.2,C.y-1.78+Math.sin(t+p.f)*.03,m),dn(C.z+p.from.z,C.z+z,m)),
        p.g.rotation.set(p.r[0]*o,(p.r[1]+Math.sin(t*.4+p.f)*.4)*o+Math.sin(a)*.35*m,p.r[2]*o),p.g.scale.setScalar(dn(.5,.3,m))});
      base.scale.setScalar(Math.max(.001,Te(d,.3,.5)))
    },
    dom(here,cam,w,h,d){
      let on=here&&still&&whole>.9&&d<.95;
      if(on&&shown!==face){shown=face;let u=URLS[face];pill.textContent=u?u+" \u2197":"Live link coming soon",u?pill.href="https://"+u:pill.removeAttribute("href"),pill.className=u?"":"soon"}
      pill.classList.toggle("on",on),on||(hold=!1);
      if(here&&whole>.5){spot.set(C.x,C.y-PH/2-.92,C.z+R).project(cam),pill.style.transform=`translate(${((spot.x*.5+.5)*w).toFixed(1)}px,${((.5-spot.y*.5)*h).toFixed(1)}px) translate(-50%,-50%)`}
    },
    beats:[{a:.1,b:.36,tag:"Shopify",h:"A store starts in pieces",p:"Products, photos, menus, shipping and policies."},{a:.52,b:.93,tag:"Shopify",h:"Floyd puts it together",p:"Full Shopify stores, built from scratch and ready to sell.",open:[["See all stores","stores"],["Open the 3D Lab","lab"]]}]}
}
/* the small store at the end of its branch, where the timeline splits in four */
function shopSign(){
  let g=new le,m=He({color:1183027,roughness:.35,metalness:.6});
  [[0,0,.15,0,2],[-.95,.12,-.35,.5,3],[.95,-.08,-.35,-.5,4]].forEach(([x,y,z,r,n],k)=>{
    let p=new le,tex=new en,img=new Image;img.onload=()=>{tex.image=img,tex.needsUpdate=!0},img.src=`../images/shop-${n}.jpg`,tex.colorSpace=$e;
    p.add(ve(new De(1.7,.84,.07,3,.03),m),ve(new Qe(1.6,.75),new Ee({map:tex,color:new pt(.8,.8,.85)}),0,0,.038,!1));
    let rim=new re(new De(1.76,.9,.03,3,.03),new Ee({color:new pt([10116351,4891647,12159743][k]).multiplyScalar(2)}));rim.position.z=-.04,p.add(rim),p.position.set(x,y,z),p.rotation.y=r,p.scale.setScalar(k?.8:1.05),g.add(p)});
  return g
}
function Yf(){let i=new le,t=90,e=[],n=[],r=[],s=[],o=te?90:210;for(let u=0;u<o;u++){let f=wt(Ie(),Ie()*.75,Ie()*.8-.25).normalize(),d=f.clone().multiplyScalar(Kt(11,24)),g=wt(Ie(),Ie(),Ie()).normalize(),A=new vi(d,d.clone().multiplyScalar(.6).addScaledVector(g,4),f.clone().multiplyScalar(4).addScaledVector(g,1.8),f.clone().multiplyScalar(1.12));e.push(A.getPoints(t-1));let p=u<8;n.push(p?Kt(.03,.05):Kt(.004,.018)),s.push(p?1.4:Kt(.35,1)),r.push(p?new pt(12159743):new pt().copy(Ce.violet).lerp(yt()<.4?Ce.blue:Ce.purple,yt()))}let a=new ki(e,{width:u=>n[u],gain:u=>s[u],color:u=>r[u],wobble:.03,freq:3.4,flow:1.4,fade:.02,near:1,taper:(u,f)=>.35+.65*f});i.add(a.mesh);let c=mo(te?7e3:2e4,1.35,.026);c.userData.mat.uniforms.uLevel.value=.16,c.userData.mat.uniforms.uGain.value=1.15,i.add(c);let l=[];for(let u=0;u<(te?12:26);u++){let f=u%3===0?Jn(u,Kt(.45,.8)):Kn(Kt(.3,.7)),d=u/26*6.283*3,g=Kt(4.4,8.5);l.push({o:f,a:d,r:g,y:Ie()*3.2,f:yt()*6,v:Kt(.02,.06)}),i.add(f)}return[Gi(15788287,120,wt(6,9,10),wt(0,0,0),.7,!1),Me(11037695,60,18,0,0,0),Me(4165119,40,22,7,2,5),Me(9063935,40,22,-7,-1,5)].forEach(u=>{i.add(u),u.target&&i.add(u.target)}),i.add(si(te?500:1500,[12,7,11],{size:.035})),{id:"contact",name:"Contact",group:i,len:1.5,fog:[525090,.024],exposure:1,guide:()=>null,orb:c,cam:Tn([{u:0,p:[-9,4.5,13],l:[0,0,0],fov:50,f:14,go:!0},{u:.45,p:[-2.4,1,8.2],l:[-1.4,0,0],fov:42,f:7.4,a:.45},{u:1,p:[-.9,.35,7.4],l:[-1.75,0,0],fov:42,f:6.7,a:.45}]),camPhone:Tn([{u:0,p:[-9,4.5,17],l:[0,0,0],fov:54,f:18,go:!0},{u:.45,p:[-1.4,1,11.5],l:[0,-1.7,0],fov:48,f:11},{u:1,p:[0,.4,10.4],l:[0,-1.8,0],fov:48,f:10}]),update(u,f){c.rotation.y=f*.14;let d=1+Math.sin(f*1.6)*.03;c.userData.halo.scale.setScalar(8.4*d),l.forEach(g=>{let A=g.a+f*g.v;{let p=Math.cos(A)*g.r*1.1,m=g.y+Math.sin(f*.5+g.f)*.2,v=Math.hypot(p,m)||1;v<2.6&&(p*=2.6/v,m*=2.6/v),g.o.position.set(p,m,Math.sin(A)*g.r*.55-2.6)}g.o.rotation.set(Math.sin(f*.3+g.f)*.5,f*.2+g.f,Math.cos(f*.25+g.f)*.4)})},beats:[{a:.4,b:2,big:!0,tag:"Every branch leads here",h:"Let's work together",p:"Tell Floyd what you need help with and he'll get back to you.",links:!0}]}}var On=location.hash==="#in",Wi=i=>parent.postMessage({timeline:!0,...i},"*");On&&document.documentElement.classList.add("in");var Ri=i=>document.querySelector(i),$f=Ri("#load"),td=Ri("#load i"),vx=Ri("#text"),ed=Ri("#rail"),nd=Ri("#hint"),Ul=Ri("#marks"),id=()=>new Promise(i=>{let t=!1,e=()=>{t||(t=!0,i())};requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(e,120)});async function yx(){try{await Promise.race([Promise.all([document.fonts.load('800 40px "Outfit"'),document.fonts.load('500 20px "Outfit"')]),new Promise(V=>setTimeout(V,2500))])}catch{}let i;try{i=Lf(Ri("#scene"))}catch{document.body.classList.add("no3d"),$f.remove(),On&&Wi({type:"failed"});return}let t=[...On?[]:[Gf],Wf,qf,jf,Jf,Zf,Qf,Yf],e=[],n=0;for(let V=0;V<t.length;V++){let q=t[V]();q.at=n,n+=q.len,q.group.visible=!1,i.scene.add(q.group),e.push(q),td.style.transform=`scaleX(${(V+1)/16})`,await id()}let r=mo(te?1200:2600,.15,.0085);i.scene.add(r),On&&r.children.forEach(V=>{V.visible=!1});let s=new cr(11037695,1.6,4,2);r.add(s);let o=[];On&&e[0].beats.unshift({a:-.3,b:.072,big:!0,tag:"",h:"Hi, I'm Friday.<br>This is Floyd's timeline.",p:"Keep scrolling and I'll show you around."}),e.forEach(V=>V.beats.forEach(q=>{let at=document.createElement("article");if(q.big&&(at.className="big"),at.innerHTML=(q.tag?'<p class="tag"><b></b><span></span></p>':"")+"<h2></h2>"+(q.p?"<p></p>":"")+(q.links?'<div><a href="mailto:floydqwerty592@gmail.com">Email Floyd</a><a href="https://www.upwork.com/freelancers/~01692bf084eb688fc2" target="_blank" rel="noopener">Upwork</a><a href="https://www.onlinejobs.ph/jobseekers/info/1297200" target="_blank" rel="noopener">OnlineJobs.ph</a></div>':""),q.tag&&(at.querySelector("span").textContent=q.tag),at.querySelector("h2").innerHTML=q.h,q.p&&(at.querySelector(":scope > p:not(.tag)").textContent=q.p),On&&(q.open||q.links)){let Y=at.querySelector("div")||at.appendChild(document.createElement("div")),St=(Nt,Zt)=>{let L=document.createElement("button");return L.type="button",L.textContent=Nt,L.addEventListener("click",()=>Wi(Zt)),L};q.links?Y.prepend(St("Talk to Friday",{type:"talk"})):q.open.forEach(([Nt,Zt,L])=>Y.append(St(Nt,{type:"open",section:Zt,which:L})))}vx.appendChild(at),o.push({el:at,a:V.at+q.a*V.len,b:V.at+q.b*V.len,on:-1})}));let a={ecommerce:"Amazon",ai:"AI Automation",va:"Virtual Assistant",shop:"Shopify"},c=Object.entries(e.find(V=>V.id==="split").ends).map(([V,q])=>{let at=document.createElement("button");return at.type="button",at.textContent=a[V],at.addEventListener("click",()=>P(V)),Ul.appendChild(at),{b:at,p:q.clone().add(wt(.9,V==="shop"||V==="va"?-1.15:1.15,0))}});e.forEach(V=>{let q=document.createElement("button");q.type="button",q.innerHTML="<span></span><i></i>",q.firstChild.textContent=V.name,q.setAttribute("aria-label",V.name),q.addEventListener("click",()=>P(V.id)),ed.appendChild(q),V.btn=q});let l=Ri("#page"),h=innerHeight,u=0,f=0,d=0,g=On,A=0,p=0,m=0,v=!1,w=1,y=n-.001,T=()=>h*1.25,b=null;function x(V){if(!V.id){b=null;return}let q=e.find(Nt=>Nt.id===V.id),at=q.at+q.len*V.a,Y=q.at+q.len*V.b,St=scrollY/T();Math.abs(St-at)>1.3?(P(V.id,V.a),b={from:at,a:at,b:Y,lead:.1,sec:V.sec,born:performance.now()}):b={from:St,a:at,b:Y,lead:Math.min(V.sec*.5,1.1+Math.abs(St-at)*1.1),sec:V.sec,born:performance.now()}}function M(){let V=b;V.t=(performance.now()-V.born)/1e3;let q=Math.min(1,V.t/V.lead),at=fn((V.t-V.lead*.6)/Math.max(.1,V.sec-V.lead*.6)),Y=dn(V.from,V.a,q*q*(3-2*q)),St=Y+(V.b-V.a)*at;scrollTo({top:St*T(),behavior:"instant"}),V.t>V.sec+.3&&(b=null)}function D(){b&&(b=null),Wi({type:"scrolled"})}On&&(addEventListener("wheel",D,{passive:!0}),addEventListener("touchmove",D,{passive:!0}),ed.addEventListener("click",D,!0),Ul.addEventListener("click",D,!0));function P(V,q){let at=e.find(St=>St.id===V)||e[0],Y=at.at+(q>=0?at.len*q:at.at?at.len*(at.id==="contact"?.75:.1):0);if(q>=0&&oe(u)===at&&Math.abs(u-Y)<1.6){scrollTo({top:Y*T(),behavior:"instant"});return}d=1,scrollTo({top:Y*T(),behavior:"instant"}),u=Math.max(0,q>=0?Math.max(at.at+.02,Y-.34):Y-.12)}Ri("#brand").addEventListener("click",V=>{V.preventDefault(),P(e[0].id)}),nd.addEventListener("click",()=>scrollTo({top:e[1].at*T()+T()*.4,behavior:Vi?"instant":"smooth"})),addEventListener("keydown",V=>{if(V.key!=="ArrowDown"&&V.key!=="ArrowUp"&&V.key!=="ArrowRight"&&V.key!=="ArrowLeft")return;On&&D(),V.preventDefault();let q=scrollY/T(),at=o.map(Nt=>Math.max(0,dn(Nt.a,Math.min(Nt.b,n),.45))),Y=V.key==="ArrowDown"||V.key==="ArrowRight",St=Y?at.find(Nt=>Nt>q+.06):[...at].reverse().find(Nt=>Nt<q-.06);scrollTo({top:(St??(Y?n:0))*T(),behavior:Vi?"instant":"smooth"})});function N(){let V=innerWidth,q=innerHeight;if(te&&V===p&&Math.abs(q-m)<130&&p)return;let at=p?scrollY/T():null;p=V,m=q,h=q,v=V/q<.85;let Y=Math.sqrt((te?1e6:3e6)/(V*q));w=Math.min(devicePixelRatio||1,2,Y)*U.k,e.forEach(St=>St.tall&&St.tall(v)),i.q.dof=U.dof&&!te,i.size(V,q,w),l.style.height=n*T()+q+"px",at!==null&&scrollTo({top:at*T(),behavior:"instant"})}let C=te?[{k:1},{k:.8},{k:.62}]:[{k:1,dof:!0},{k:.82,dof:!0},{k:.68,dof:!0},{k:.6,dof:!1},{k:.45,dof:!1}],F=0,U=C[0],I=0,O=0;addEventListener("resize",N),N();let z={x:0,y:0,sx:0,sy:0};addEventListener("pointermove",V=>{V.pointerType==="mouse"&&(z.x=V.clientX/innerWidth*2-1,z.y=V.clientY/innerHeight*2-1)});let G=i.camera,k=wt(),Q=wt(),H=wt(),it=wt(),ct=wt(),J=0,ft="",ut=null,Et=1,lt=!0;function Dt(V){ut!==V&&(ft="",ut&&(ut.group.visible=!1),V.group.visible=!0,ut=V,i.scene.fog.color.setHex(V.fog[0]),i.scene.fog.density=V.fog[1],i.scene.background.setHex(V.fog[0]).multiplyScalar(.42),i.scene.fog.color.multiplyScalar(.9),i.exposure=V.exposure,lt=!0)}function oe(V){let q=e[0];for(let at of e)V>=at.at&&(q=at);return q}function zt(V,q,at){ze.time.value=q;let Y=oe(V),St=fn((V-Y.at)/Y.len);Dt(Y),Y.update(St,q);let Nt=(v&&Y.camPhone?Y.camPhone:Y.cam)(St);z.sx=dn(z.sx,z.x,Math.min(1,at*3)),z.sy=dn(z.sy,z.y,Math.min(1,at*3)),G.position.copy(Nt.p),G.up.set(0,1,0),G.lookAt(Nt.l),G.updateMatrixWorld(),k.setFromMatrixColumn(G.matrixWorld,0),Q.setFromMatrixColumn(G.matrixWorld,1),H.setFromMatrixColumn(G.matrixWorld,2).negate();let Zt=Math.min(.5,Nt.focus*.045);G.position.addScaledVector(k,z.sx*Zt+(Vi?0:Math.sin(q*.31)*Zt*.22)).addScaledVector(Q,-z.sy*Zt*.6+(Vi?0:Math.sin(q*.43)*Zt*.16)),G.lookAt(Nt.l),G.updateMatrixWorld(),G.fov=v&&!Y.camPhone?Math.min(78,Nt.fov*1.42):Nt.fov,p/m>2&&(G.fov*=dn(1,.9,fn(p/m-2))),v&&!Y.camPhone?G.setViewOffset(p,m,0,m*.13,p,m):!v&&Y.id!=="desk"&&Y.id!=="split"&&Y.id!=="contact"?G.setViewOffset(p,m,-p*.055*Te(Math.min(St,1-St)*8),0,p,m):!v&&Y.id==="desk"?G.setViewOffset(p,m,-p*.1*(1-Te(St,.25,.7)),m*.05*(1-Te(St,.25,.7)),p,m):G.view&&G.view.enabled&&G.clearViewOffset(),i.focus=Nt.focus,i.aperture=Nt.ap*(te?0:.95),ze.px.value=i.H/(2*Math.tan(G.fov*Math.PI/360));let L=fn(Nt.focus*.92,1.6,6)/3.5,be=Y.id==="desk"?Y.guide():null,Xt=Y.id==="desk"?Te(St,.18,.6):1,fe=v?[.4,1.02,3.4]:[...Y.lead||[1.12,.72],3.5];ct.copy(G.position).addScaledVector(H,fe[2]*L).addScaledVector(k,(fe[0]+Math.sin(q*.7)*.07)*L).addScaledVector(Q,(fe[1]+Math.sin(q*.9)*.06)*L),be&&ct.lerpVectors(wt(v?-.45:be[0],be[1]+Math.sin(q*.8)*.04+(v?.42:0),be[2]),ct,Xt),lt||at>.2?(it.copy(ct),lt=!1):it.lerp(ct,Math.min(1,at*7)),r.position.copy(it);let At=Y.id==="desk"?dn(1.75,1,Xt):Y.id==="contact"?1-Te(St,.05,.4):Y.id==="split"?1-Te(St,.2,.34)+Te(St,.84,.92):1;r.scale.setScalar(Math.max(.001,At*(Y.id==="desk"?dn(1,L,Xt):L))),r.visible=At>.01,r.rotation.y=q*.3,r.userData.mat.uniforms.uLevel.value=.13+Math.min(.2,Math.abs(f)*.12);let pe=9;e.forEach((E,S)=>{S&&(pe=Math.min(pe,Math.abs(V-E.at)))});let Ht=1-fn(pe/.085);if(On){let E=e[e.length-1],S=Y===E?Te(St,.04,.4):0;E.orb.userData.mat.uniforms.uLevel.value=.16+J*.42,E.orb.scale.setScalar(1+J*.07),qt.set(0,0,0),S&&qt.project(G),Wi({type:"at",vel:f,id:Y.id,u:St,on:Y.name+(ft?": "+ft:""),end:S,x:qt.x*.5+.5,y:.5-qt.y*.5})}i.flash=Math.max(Ht*Ht*1.1,d),i.rush=Math.max(fn(1-pe/.26)*.85,Math.min(.5,Math.max(0,Math.abs(f)-.8)*.3)),i.draw(q),o.forEach(E=>{let S=Te(V,E.a-.02,E.a+.1)*(1-Te(V,E.b-.1,E.b+.02));if(S===E.on)return;E.on=S;let W=E.el;W.style.opacity=S.toFixed(3),W.style.visibility=S>.01?"visible":"hidden",W.style.transform=`translateY(${((V-dn(E.a,Math.min(E.b,n),.5))*-46*(1-S)-(1-S)*0).toFixed(1)}px)`,W.classList.toggle("on",S>.5),S>.5&&(ft=W.querySelector("h2").textContent)});e.forEach(E=>E.dom&&E.dom(E===Y,G,p,m,St));let kt=Y.labels?Y.labels(St):0;Ul.style.opacity=kt.toFixed(2),Ul.classList.toggle("on",kt>.5),kt>.01&&c.forEach(E=>{qt.copy(E.p).project(G);let S=(E.w=E.w||E.b.offsetWidth)/2+12;E.b.style.transform=`translate(${fn((qt.x*.5+.5)*p,S,p-S-(v?22:60)).toFixed(1)}px,${((.5-qt.y*.5)*m).toFixed(1)}px) translate(-50%,-50%)`}),e.forEach(E=>E.btn.classList.toggle("on",E===Y)),nd.classList.toggle("on",V<.25),document.body.style.setProperty("--done",(V/n).toFixed(4))}let qt=wt(),Qt=/[?&]shot/.test(location.search);for(let V=0;V<e.length;V++){if(!Qt){i.size(64,64,1);let q=e[V];zt(q.at+q.len*.5,0,1)}td.style.transform=`scaleX(${(9+V)/16})`,await id()}if(p=0,N(),On){addEventListener("message",Y=>{if(Y.source!==parent||!Y.data||!Y.data.portfolio)return;let St=Y.data.type;if(St==="pause"){g=!0,b=null;return}if(St==="glide"){x(Y.data);return}if(St==="voice"){J=Y.data.level;return}if(St==="wheel"){D(),Y.data.by<0&&scrollY<=1?dispatchEvent(new WheelEvent("wheel",{deltaY:Y.data.by})):scrollBy({top:Y.data.by,behavior:"instant"});return}if(St==="key"||St==="step"){dispatchEvent(new KeyboardEvent("keydown",{key:Y.data.key||(Y.data.by>0?"ArrowDown":"ArrowUp"),cancelable:!0}));return}if(St==="wake"){g=!1,nt=performance.now();return}St==="start"&&(scrollTo({top:0,behavior:"instant"}),u=0,lt=!0),St==="jump"&&P(Y.data.id,Y.data.u),(St==="start"||St==="resume"||St==="jump")&&(g=!1,d=1,A=performance.now(),nt=A)}),["pointerup","keydown","click"].forEach(Y=>addEventListener(Y,()=>Wi({type:"touch"}),!0));let V=()=>{!g&&scrollY<=1&&u<.03&&performance.now()-A>700&&(g=!0,Wi({type:"back"}))},q=0,at=0;addEventListener("wheel",Y=>{Y.deltaY<0&&scrollY<=1?(q-=Y.deltaY,q>50&&(q=0,V())):q=0},{passive:!0}),addEventListener("touchstart",Y=>{at=Y.touches[0].clientY},{passive:!0}),addEventListener("touchmove",Y=>{scrollY<=1&&Y.touches[0].clientY-at>70&&V()},{passive:!0}),addEventListener("keydown",Y=>{Y.key==="Escape"?(A=0,g=!0,Wi({type:"back",esc:!0})):(Y.key==="ArrowUp"||Y.key==="PageUp")&&scrollY<=1&&V()})}let nt=0;if("scrollRestoration"in history&&(history.scrollRestoration="manual"),window.__shot=(V,q,at=6)=>{let Y=e.find(St=>St.id===V)||e[V];return f=0,lt=!0,zt(Y.at+Y.len*q,at,1),!0},window.__tl={worlds:e,S:i,total:n,state:()=>({pos:u,level:F,ratio:w})},document.body.classList.add("ready"),setTimeout(()=>$f.remove(),1400),Qt)return;scrollTo(0,0),nt=performance.now();let gt=0;On&&(zt(0,0,1),Wi({type:"ready"}));function mt(V){if(requestAnimationFrame(mt),g){nt=V;return}let q=(V-nt)/1e3,at=Math.min(q,.05);nt=V,gt+=Vi?at*.35:at,b&&M();let Y=fn(scrollY/T(),0,y),St=u;u=Vi?Y:dn(u,Y,1-Math.exp(-(b?Math.min(q,1):at)*5.2)),Math.abs(u-Y)<2e-4&&(u=Y),f=dn(f,(u-St)/Math.max(at,.001),.15),d=Math.max(0,d-at*1.7),zt(u,gt,at),q<.25&&!document.hidden&&(I+=q,++O===45&&(I/45>.024&&F<C.length-1&&(U=C[++F],p=0,N()),O=0,I=0))}requestAnimationFrame(mt)}yx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

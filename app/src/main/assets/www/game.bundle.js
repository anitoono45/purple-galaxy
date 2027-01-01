(()=>{var Zl="169";var qd=0,ef=1,Zd=2;var cu=1,$l=2,Ui=3,Mi=0,vn=1,Ze=2,rs=0,nr=1,dn=2,nf=3,sf=4,$d=5,Es=100,Jd=101,Kd=102,Qd=103,jd=104,tp=200,ep=201,np=202,ip=203,Tc=204,wc=205,sp=206,rp=207,op=208,ap=209,cp=210,lp=211,hp=212,fp=213,up=214,bc=0,Rc=1,Ac=2,or=3,Cc=4,Pc=5,Ic=6,Lc=7,lu=0,dp=1,pp=2,os=0,mp=1,gp=2,xp=3,Jl=4,yp=5,Mp=6,_p=7;var hu=300,ar=301,cr=302,Dc=303,Uc=304,va=306,_i=1e3,Ss=1001,Hc=1002,qn=1003,Ep=1004;var ao=1005;var gi=1006,Va=1007;var Ts=1008;var Oi=1009,fu=1010,uu=1011,qr=1012,Kl=1013,ws=1014,bi=1015,Qr=1016,Ql=1017,jl=1018,lr=1020,du=35902,pu=1021,mu=1022,yi=1023,gu=1024,xu=1025,ir=1026,hr=1027,th=1028,eh=1029,yu=1030,nh=1031;var ih=1033,zo=33776,Oo=33777,Bo=33778,Fo=33779,Nc=35840,zc=35841,Oc=35842,Bc=35843,Fc=36196,kc=37492,Gc=37496,Vc=37808,Wc=37809,Yc=37810,Xc=37811,qc=37812,Zc=37813,$c=37814,Jc=37815,Kc=37816,Qc=37817,jc=37818,tl=37819,el=37820,nl=37821,ko=36492,il=36494,sl=36495,Mu=36283,rl=36284,ol=36285,al=36286;var Vo=2300,cl=2301,Wa=2302,rf=2400,of=2401,af=2402;var vp=3200,Sp=3201;var _u=0,Tp=1,is="",qe="srgb",fs="srgb-linear",sh="display-p3",Sa="display-p3-linear",Wo="linear",cn="srgb",Yo="rec709",Xo="p3";var Ns=7680;var cf=519,wp=512,bp=513,Rp=514,Eu=515,Ap=516,Cp=517,Pp=518,Ip=519,ll=35044,vu=35048;var lf="300 es",Ni=2e3,qo=2001,as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hf=1234567,Gr=Math.PI/180,Zr=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function En(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function Lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dp(i,t,e){return i!==t?(e-i)/(t-i):0}function Vr(i,t,e){return(1-e)*i+e*t}function Up(i,t,e,n){return Vr(i,t,1-Math.exp(-e*n))}function Hp(i,t=1){return t-Math.abs(rh(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Op(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bp(i,t){return i+Math.random()*(t-i)}function Fp(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(hf=i);let t=hf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gp(i){return i*Gr}function Vp(i){return i*Zr}function Wp(i){return(i&i-1)===0&&i!==0}function Yp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var be={DEG2RAD:Gr,RAD2DEG:Zr,generateUUID:zi,clamp:En,euclideanModulo:rh,mapLinear:Lp,inverseLerp:Dp,lerp:Vr,damp:Up,pingpong:Hp,smoothstep:Np,smootherstep:zp,randInt:Op,randFloat:Bp,randFloatSpread:Fp,seededRandom:kp,degToRad:Gp,radToDeg:Vp,isPowerOfTwo:Wp,ceilPowerOfTwo:Yp,floorPowerOfTwo:Xp,setQuaternionFromProperEuler:qp,normalize:Je,denormalize:xi},Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],m=n[5],_=n[8],E=s[0],g=s[3],p=s[6],w=s[1],v=s[4],f=s[7],P=s[2],x=s[5],A=s[8];return r[0]=o*E+a*w+c*P,r[3]=o*g+a*v+c*x,r[6]=o*p+a*f+c*A,r[1]=l*E+h*w+u*P,r[4]=l*g+h*v+u*x,r[7]=l*p+h*f+u*A,r[2]=d*E+m*w+_*P,r[5]=d*g+m*v+_*x,r[8]=d*p+m*f+_*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,m=l*r-o*c,_=e*u+n*d+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/_;return t[0]=u*E,t[1]=(s*l-h*n)*E,t[2]=(a*n-s*o)*E,t[3]=d*E,t[4]=(h*e-s*c)*E,t[5]=(s*r-a*e)*E,t[6]=m*E,t[7]=(n*c-l*e)*E,t[8]=(o*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ya.makeScale(t,e)),this}rotate(t){return this.premultiply(Ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ya=new Oe;function Su(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zp(){let i=Zo("canvas");return i.style.display="block",i}var ff={};function Go(i){i in ff||(ff[i]=!0,console.warn(i))}function $p(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var uf=new Oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),df=new Oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Pr={[fs]:{transfer:Wo,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[qe]:{transfer:cn,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Sa]:{transfer:Wo,primaries:Xo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(df),fromReference:i=>i.applyMatrix3(uf)},[sh]:{transfer:cn,primaries:Xo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(df),fromReference:i=>i.applyMatrix3(uf).convertLinearToSRGB()}},Qp=new Set([fs,Sa]),Xe={enabled:!0,_workingColorSpace:fs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Qp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Pr[t].toReference,s=Pr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Pr[i].primaries},getTransfer:function(i){return i===is?Wo:Pr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Pr[t].luminanceCoefficients)}};function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,hl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zs===void 0&&(zs=Zo("canvas")),zs.width=t.width,zs.height=t.height;let n=zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sr(e[n]/255)*255):e[n]=sr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jp=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qa(s[o].image)):r.push(qa(s[o]))}else r=qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qa(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t0=0,Zn=class i extends as{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ss,s=Ss,r=gi,o=Ts,a=yi,c=Oi,l=i.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=zi(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _i:t.x=t.x-Math.floor(t.x);break;case Ss:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _i:t.y=t.y-Math.floor(t.y);break;case Ss:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=hu;Zn.DEFAULT_ANISOTROPY=1;var nn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],m=c[5],_=c[9],E=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-E)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+E)<.1&&Math.abs(_+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,f=(m+1)/2,P=(p+1)/2,x=(h+d)/4,A=(u+E)/4,H=(_+g)/4;return v>f&&v>P?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=x/n,r=A/n):f>P?f<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(f),n=x/s,r=H/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=H/r),this.set(n,s,r,e),this}let w=Math.sqrt((g-_)*(g-_)+(u-E)*(u-E)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(g-_)/w,this.y=(u-E)/w,this.z=(d-h)/w,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fl=class extends as{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Zn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends fl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Jo=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ul=class extends Zn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],m=r[o+1],_=r[o+2],E=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=m,t[e+2]=_,t[e+3]=E;return}if(u!==E||c!==d||l!==m||h!==_){let g=1-a,p=c*d+l*m+h*_+u*E,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let P=Math.sqrt(v),x=Math.atan2(P,p*w);g=Math.sin(g*x)/P,a=Math.sin(a*x)/P}let f=a*w;if(c=c*g+d*f,l=l*g+m*f,h=h*g+_*f,u=u*g+E*f,g===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*u+c*m-l*d,t[e+1]=c*_+h*d+l*u-a*m,t[e+2]=l*_+h*m+a*d-c*u,t[e+3]=h*_-a*u-c*d-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u-d*m*_;break;case"YXZ":this._x=d*h*u+l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u+d*m*_;break;case"ZXY":this._x=d*h*u-l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u-d*m*_;break;case"ZYX":this._x=d*h*u-l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u+d*m*_;break;case"YZX":this._x=d*h*u+l*m*_,this._y=l*m*u+d*h*_,this._z=l*h*_-d*m*u,this._w=l*h*u-d*m*_;break;case"XZY":this._x=d*h*u-l*m*_,this._y=l*m*u-d*h*_,this._z=l*h*_+d*m*u,this._w=l*h*u+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>u){let m=2*Math.sqrt(1+n-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-n-u);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new L,pf=new ri,Fi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ir),lo.subVectors(this.max,Ir),Os.subVectors(t.a,Ir),Bs.subVectors(t.b,Ir),Fs.subVectors(t.c,Ir),Ki.subVectors(Bs,Os),Qi.subVectors(Fs,Bs),ps.subVectors(Os,Fs);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-ps.z,ps.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,ps.z,0,-ps.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-ps.y,ps.x,0];return!$a(e,Os,Bs,Fs,lo)||(e=[1,0,0,0,1,0,0,0,1],!$a(e,Os,Bs,Fs,lo))?!1:(ho.crossVectors(Ki,Qi),e=[ho.x,ho.y,ho.z],$a(e,Os,Bs,Fs,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ci=[new L,new L,new L,new L,new L,new L,new L,new L],di=new L,co=new Fi,Os=new L,Bs=new L,Fs=new L,Ki=new L,Qi=new L,ps=new L,Ir=new L,lo=new L,ho=new L,ms=new L;function $a(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=t.dot(ms),l=e.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var e0=new Fi,Lr=new L,Ja=new L,cs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):e0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Ja)),this.expandByPoint(Lr.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new L,Ka=new L,fo=new L,ji=new L,Qa=new L,uo=new L,ja=new L,Ko=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ka.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(Ka);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=ji.dot(this.direction),c=-ji.dot(fo),l=ji.lengthSq(),h=Math.abs(1-o*o),u,d,m,_;if(h>0)if(u=o*c-a,d=o*a-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let E=1/h;u*=E,d*=E,m=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),m=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ka).addScaledVector(fo,d),m}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),s=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,s,r){Qa.subVectors(e,t),uo.subVectors(n,t),ja.crossVectors(Qa,uo);let o=this.direction.dot(ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,t);let c=a*this.direction.dot(uo.crossVectors(ji,uo));if(c<0)return null;let l=a*this.direction.dot(Qa.cross(ji));if(l<0||c+l>o)return null;let h=-a*ji.dot(ja);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,m,_,E,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,m,_,E,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,m,_,E,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=_,p[11]=E,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,m=o*u,_=a*h,E=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=m+_*l,e[5]=d-E*l,e[9]=-a*c,e[2]=E-d*l,e[6]=_+m*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,m=c*u,_=l*h,E=l*u;e[0]=d+E*a,e[4]=_*a-m,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=E+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,m=c*u,_=l*h,E=l*u;e[0]=d-E*a,e[4]=-o*u,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=E-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,m=o*u,_=a*h,E=a*u;e[0]=c*h,e[4]=_*l-m,e[8]=d*l+E,e[1]=c*u,e[5]=E*l+d,e[9]=m*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,m=o*l,_=a*c,E=a*l;e[0]=c*h,e[4]=E-d*u,e[8]=_*u+m,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*u+_,e[10]=d-E*u}else if(t.order==="XZY"){let d=o*c,m=o*l,_=a*c,E=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+E,e[5]=o*h,e[9]=m*u-_,e[2]=_*u-m,e[6]=a*h,e[10]=E*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ts.crossVectors(n,Qn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ts.crossVectors(n,Qn)),ts.normalize(),po.crossVectors(Qn,ts),s[0]=ts.x,s[4]=po.x,s[8]=Qn.x,s[1]=ts.y,s[5]=po.y,s[9]=Qn.y,s[2]=ts.z,s[6]=po.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],m=n[13],_=n[2],E=n[6],g=n[10],p=n[14],w=n[3],v=n[7],f=n[11],P=n[15],x=s[0],A=s[4],H=s[8],q=s[12],y=s[1],S=s[5],Y=s[9],Z=s[13],$=s[2],j=s[6],W=s[10],pt=s[14],ot=s[3],St=s[7],Lt=s[11],Vt=s[15];return r[0]=o*x+a*y+c*$+l*ot,r[4]=o*A+a*S+c*j+l*St,r[8]=o*H+a*Y+c*W+l*Lt,r[12]=o*q+a*Z+c*pt+l*Vt,r[1]=h*x+u*y+d*$+m*ot,r[5]=h*A+u*S+d*j+m*St,r[9]=h*H+u*Y+d*W+m*Lt,r[13]=h*q+u*Z+d*pt+m*Vt,r[2]=_*x+E*y+g*$+p*ot,r[6]=_*A+E*S+g*j+p*St,r[10]=_*H+E*Y+g*W+p*Lt,r[14]=_*q+E*Z+g*pt+p*Vt,r[3]=w*x+v*y+f*$+P*ot,r[7]=w*A+v*S+f*j+P*St,r[11]=w*H+v*Y+f*W+P*Lt,r[15]=w*q+v*Z+f*pt+P*Vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],m=t[14],_=t[3],E=t[7],g=t[11],p=t[15];return _*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*m-n*c*m)+E*(+e*c*m-e*l*d+r*o*d-s*o*m+s*l*h-r*c*h)+g*(+e*l*u-e*a*m-r*o*u+n*o*m+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],m=t[11],_=t[12],E=t[13],g=t[14],p=t[15],w=u*g*l-E*d*l+E*c*m-a*g*m-u*c*p+a*d*p,v=_*d*l-h*g*l-_*c*m+o*g*m+h*c*p-o*d*p,f=h*E*l-_*u*l+_*a*m-o*E*m-h*a*p+o*u*p,P=_*u*c-h*E*c-_*a*d+o*E*d+h*a*g-o*u*g,x=e*w+n*v+s*f+r*P;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/x;return t[0]=w*A,t[1]=(E*d*r-u*g*r-E*s*m+n*g*m+u*s*p-n*d*p)*A,t[2]=(a*g*r-E*c*r+E*s*l-n*g*l-a*s*p+n*c*p)*A,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*m-n*c*m)*A,t[4]=v*A,t[5]=(h*g*r-_*d*r+_*s*m-e*g*m-h*s*p+e*d*p)*A,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*p-e*c*p)*A,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*m+e*c*m)*A,t[8]=f*A,t[9]=(_*u*r-h*E*r-_*n*m+e*E*m+h*n*p-e*u*p)*A,t[10]=(o*E*r-_*a*r+_*n*l-e*E*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*m-e*a*m)*A,t[12]=P*A,t[13]=(h*E*s-_*u*s+_*n*d-e*E*d-h*n*g+e*u*g)*A,t[14]=(_*a*s-o*E*s-_*n*c+e*E*c+o*n*g-e*a*g)*A,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,m=r*h,_=r*u,E=o*h,g=o*u,p=a*u,w=c*l,v=c*h,f=c*u,P=n.x,x=n.y,A=n.z;return s[0]=(1-(E+p))*P,s[1]=(m+f)*P,s[2]=(_-v)*P,s[3]=0,s[4]=(m-f)*x,s[5]=(1-(d+p))*x,s[6]=(g+w)*x,s[7]=0,s[8]=(_+v)*A,s[9]=(g-w)*A,s[10]=(1-(d+E))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ks.set(s[0],s[1],s[2]).length(),o=ks.set(s[4],s[5],s[6]).length(),a=ks.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);let l=1/r,h=1/o,u=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=u,pi.elements[9]*=u,pi.elements[10]*=u,e.setFromRotationMatrix(pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ni){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,_;if(a===Ni)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===qo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ni){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,m=(n+s)*h,_,E;if(a===Ni)_=(o+r)*u,E=-2*u;else if(a===qo)_=r*u,E=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=E,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new L,pi=new $e,n0=new L(0,0,0),i0=new L(1,1,1),ts=new L,po=new L,Qn=new L,mf=new $e,gf=new ri,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s0=0,xf=new L,Gs=new ri,Ii=new $e,mo=new L,Dr=new L,r0=new L,o0=new ri,yf=new L(1,0,0),Mf=new L(0,1,0),_f=new L(0,0,1),Ef={type:"added"},a0={type:"removed"},Vs={type:"childadded",child:null},tc={type:"childremoved",child:null},ln=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new oi,n=new ri,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Oe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(yf,t)}rotateY(t){return this.rotateOnAxis(Mf,t)}rotateZ(t){return this.rotateOnAxis(_f,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yf,t)}translateY(t){return this.translateOnAxis(Mf,t)}translateZ(t){return this.translateOnAxis(_f,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Dr,mo,this.up):Ii.lookAt(mo,Dr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ii),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(a0),tc.child=t,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,o0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new L(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new L,Li=new L,ec=new L,Di=new L,Ws=new L,Ys=new L,vf=new L,nc=new L,ic=new L,sc=new L,rc=new nn,oc=new nn,ac=new nn,ss=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),Li.subVectors(n,e),ec.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Li),c=mi.dot(ec),l=Li.dot(Li),h=Li.dot(ec),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,m=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(o,Di.y),c.addScaledVector(a,Di.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return rc.setScalar(0),oc.setScalar(0),ac.setScalar(0),rc.fromBufferAttribute(t,e),oc.fromBufferAttribute(t,n),ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rc,r.x),o.addScaledVector(oc,r.y),o.addScaledVector(ac,r.z),o}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),Li.subVectors(t,e),mi.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),mi.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ws.subVectors(s,n),Ys.subVectors(r,n),nc.subVectors(t,n);let c=Ws.dot(nc),l=Ys.dot(nc);if(c<=0&&l<=0)return e.copy(n);ic.subVectors(t,s);let h=Ws.dot(ic),u=Ys.dot(ic);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ws,o);sc.subVectors(t,r);let m=Ws.dot(sc),_=Ys.dot(sc);if(_>=0&&m<=_)return e.copy(r);let E=m*l-c*_;if(E<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Ys,a);let g=h*_-m*u;if(g<=0&&u-h>=0&&m-_>=0)return vf.subVectors(r,s),a=(u-h)/(u-h+(m-_)),e.copy(s).addScaledVector(vf,a);let p=1/(g+E+d);return o=E*p,a=d*p,e.copy(n).addScaledVector(Ws,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},go={h:0,s:0,l:0};function cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Xe.workingColorSpace){if(t=rh(t,1),e=En(e,0,1),n=En(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=cc(o,r,t+1/3),this.g=cc(o,r,t),this.b=cc(o,r,t-1/3)}return Xe.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=Xa(t.r),this.g=Xa(t.g),this.b=Xa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Xe.fromWorkingColorSpace(zn.copy(this),t),Math.round(En(zn.r*255,0,255))*65536+Math.round(En(zn.g*255,0,255))*256+Math.round(En(zn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.fromWorkingColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.fromWorkingColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=qe){Xe.fromWorkingColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(go);let n=Vr(es.h,go.h,e),s=Vr(es.s,go.s,e),r=Vr(es.l,go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new It;It.NAMES=Tu;var c0=0,ki=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=nr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=wc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==Es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ee=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new L,xo=new Jt,un=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}};var jo=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ge=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},l0=0,si=new $e,lc=new ln,Xs=new L,jn=new Fi,Ur=new Fi,Rn=new L,fn=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Su(t)?ta:jo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return lc.lookAt(t),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(jn.min,Ur.min),jn.expandByPoint(Rn),Rn.addVectors(jn.max,Ur.max),jn.expandByPoint(Rn)):(jn.expandByPoint(Ur.min),jn.expandByPoint(Ur.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Rn.fromBufferAttribute(a,l),c&&(Xs.fromBufferAttribute(t,l),Rn.add(Xs)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let H=0;H<n.count;H++)a[H]=new L,c[H]=new L;let l=new L,h=new L,u=new L,d=new Jt,m=new Jt,_=new Jt,E=new L,g=new L;function p(H,q,y){l.fromBufferAttribute(n,H),h.fromBufferAttribute(n,q),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,H),m.fromBufferAttribute(r,q),_.fromBufferAttribute(r,y),h.sub(l),u.sub(l),m.sub(d),_.sub(d);let S=1/(m.x*_.y-_.x*m.y);isFinite(S)&&(E.copy(h).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(S),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(S),a[H].add(E),a[q].add(E),a[y].add(E),c[H].add(g),c[q].add(g),c[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let H=0,q=w.length;H<q;++H){let y=w[H],S=y.start,Y=y.count;for(let Z=S,$=S+Y;Z<$;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let v=new L,f=new L,P=new L,x=new L;function A(H){P.fromBufferAttribute(s,H),x.copy(P);let q=a[H];v.copy(q),v.sub(P.multiplyScalar(P.dot(q))).normalize(),f.crossVectors(x,q);let S=f.dot(c[H])<0?-1:1;o.setXYZW(H,v.x,v.y,v.z,S)}for(let H=0,q=w.length;H<q;++H){let y=w[H],S=y.start,Y=y.count;for(let Z=S,$=S+Y;Z<$;Z+=3)A(t.getX(Z+0)),A(t.getX(Z+1)),A(t.getX(Z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,m=t.count;d<m;d+=3){let _=t.getX(d+0),E=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,E),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,E),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),m=0,_=0;for(let E=0,g=c.length;E<g;E++){a.isInterleavedBufferAttribute?m=c[E]*a.data.stride+a.offset:m=c[E]*h;for(let p=0;p<h;p++)d[_++]=l[m++]}return new un(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],m=t(d,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let m=l[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sf=new $e,gs=new Ko,yo=new cs,Tf=new L,Mo=new L,_o=new L,Eo=new L,hc=new L,vo=new L,wf=new L,So=new L,V=class extends ln{constructor(t=new fn,e=new ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(hc.fromBufferAttribute(u,t),o?vo.addScaledVector(hc,h):vo.addScaledVector(hc.sub(e),h))}e.add(vo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(yo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(yo,Tf)===null||gs.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(Sf.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,E=d.length;_<E;_++){let g=d[_],p=o[g.materialIndex],w=Math.max(g.start,m.start),v=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let f=w,P=v;f<P;f+=3){let x=a.getX(f),A=a.getX(f+1),H=a.getX(f+2);s=To(this,p,t,n,l,h,u,x,A,H),s&&(s.faceIndex=Math.floor(f/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),E=Math.min(a.count,m.start+m.count);for(let g=_,p=E;g<p;g+=3){let w=a.getX(g),v=a.getX(g+1),f=a.getX(g+2);s=To(this,o,t,n,l,h,u,w,v,f),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,E=d.length;_<E;_++){let g=d[_],p=o[g.materialIndex],w=Math.max(g.start,m.start),v=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let f=w,P=v;f<P;f+=3){let x=f,A=f+1,H=f+2;s=To(this,p,t,n,l,h,u,x,A,H),s&&(s.faceIndex=Math.floor(f/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),E=Math.min(c.count,m.start+m.count);for(let g=_,p=E;g<p;g+=3){let w=g,v=g+1,f=g+2;s=To(this,o,t,n,l,h,u,w,v,f),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function h0(i,t,e,n,s,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Mi,a),c===null)return null;So.copy(a),So.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(So);return l<e.near||l>e.far?null:{distance:l,point:So.clone(),object:i}}function To(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Mo),i.getVertexPosition(c,_o),i.getVertexPosition(l,Eo);let h=h0(i,t,e,n,Mo,_o,Eo,wf);if(h){let u=new L;ss.getBarycoord(wf,Mo,_o,Eo,u),s&&(h.uv=ss.getInterpolatedAttribute(s,a,c,l,u,new Jt)),r&&(h.uv1=ss.getInterpolatedAttribute(r,a,c,l,u,new Jt)),o&&(h.normal=ss.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};ss.getNormal(Mo,_o,Eo,d.normal),h.face=d,h.barycoord=u}return h}var Ae=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function _(E,g,p,w,v,f,P,x,A,H,q){let y=f/A,S=P/H,Y=f/2,Z=P/2,$=x/2,j=A+1,W=H+1,pt=0,ot=0,St=new L;for(let Lt=0;Lt<W;Lt++){let Vt=Lt*S-Z;for(let Me=0;Me<j;Me++){let Zt=Me*y-Y;St[E]=Zt*w,St[g]=Vt*v,St[p]=$,l.push(St.x,St.y,St.z),St[E]=0,St[g]=0,St[p]=x>0?1:-1,h.push(St.x,St.y,St.z),u.push(Me/A),u.push(1-Lt/H),pt+=1}}for(let Lt=0;Lt<H;Lt++)for(let Vt=0;Vt<A;Vt++){let Me=d+Vt+j*Lt,Zt=d+Vt+j*(Lt+1),ut=d+(Vt+1)+j*(Lt+1),bt=d+(Vt+1)+j*Lt;c.push(Me,Zt,bt),c.push(Zt,ut,bt),ot+=6}a.addGroup(m,ot,q),m+=ot,d+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Fn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function f0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var u0={clone:fr,merge:Fn},d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=p0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ea=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ns=new L,bf=new Jt,Rf=new Jt,On=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ns.x,ns.y).multiplyScalar(-t/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ns.x,ns.y).multiplyScalar(-t/ns.z)}getViewSize(t,e){return this.getViewBounds(t,bf,Rf),e.subVectors(Rf,bf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Zs=1,dl=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(qs,Zs,t,e);s.layers=this.layers,this.add(s);let r=new On(qs,Zs,t,e);r.layers=this.layers,this.add(r);let o=new On(qs,Zs,t,e);o.layers=this.layers,this.add(o);let a=new On(qs,Zs,t,e);a.layers=this.layers,this.add(a);let c=new On(qs,Zs,t,e);c.layers=this.layers,this.add(c);let l=new On(qs,Zs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=E,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},na=class extends Zn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ar,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pl=class extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ae(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:rs});r.uniforms.tEquirect.value=e;let o=new V(s,r),a=e.minFilter;return e.minFilter===Ts&&(e.minFilter=gi),new dl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fc=new L,m0=new L,g0=new Oe,Hi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fc.subVectors(n,e).cross(m0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g0.getNormalMatrix(t),s=this.coplanarPoint(fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new cs,wo=new L,$r=class{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],m=s[8],_=s[9],E=s[10],g=s[11],p=s[12],w=s[13],v=s[14],f=s[15];if(n[0].setComponents(c-r,d-l,g-m,f-p).normalize(),n[1].setComponents(c+r,d+l,g+m,f+p).normalize(),n[2].setComponents(c+o,d+h,g+_,f+w).normalize(),n[3].setComponents(c-o,d-h,g-_,f-w).normalize(),n[4].setComponents(c-a,d-u,g-E,f-v).normalize(),e===Ni)n[5].setComponents(c+a,d+u,g+E,f+v).normalize();else if(e===qo)n[5].setComponents(a,u,E,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x0(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<u.length;m++){let _=u[d],E=u[m];E.start<=_.start+_.count+1?_.count=Math.max(_.count,E.start+E.count-_.start):(++d,u[d]=E)}u.length=d+1;for(let m=0,_=u.length;m<_;m++){let E=u[m];i.bufferSubData(l,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var ls=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,m=[],_=[],E=[],g=[];for(let p=0;p<h;p++){let w=p*d-o;for(let v=0;v<l;v++){let f=v*u-r;_.push(f,-w,0),E.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let v=w+l*p,f=w+l*(p+1),P=w+1+l*(p+1),x=w+1+l*p;m.push(v,f,x),m.push(f,P,x)}this.setIndex(m),this.setAttribute("position",new Ge(_,3)),this.setAttribute("normal",new Ge(E,3)),this.setAttribute("uv",new Ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,_0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,w0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,V0=`vec3 transformedNormal = objectNormal;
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
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`struct PhysicalMaterial {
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
}`,xm=`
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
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
}`,yg=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,Tg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wg=`#define DISTANCE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Hg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Fg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:_0,alphamap_pars_fragment:E0,alphatest_fragment:v0,alphatest_pars_fragment:S0,aomap_fragment:T0,aomap_pars_fragment:w0,batching_pars_vertex:b0,batching_vertex:R0,begin_vertex:A0,beginnormal_vertex:C0,bsdfs:P0,iridescence_fragment:I0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:H0,clipping_planes_vertex:N0,color_fragment:z0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:F0,common:k0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:V0,displacementmap_pars_vertex:W0,displacementmap_vertex:Y0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Z0,colorspace_pars_fragment:$0,envmap_fragment:J0,envmap_common_pars_fragment:K0,envmap_pars_fragment:Q0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:om,lights_lambert_fragment:am,lights_lambert_pars_fragment:cm,lights_pars_begin:lm,lights_toon_fragment:fm,lights_toon_pars_fragment:um,lights_phong_fragment:dm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:ym,lights_fragment_end:Mm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:vm,logdepthbuf_vertex:Sm,map_fragment:Tm,map_pars_fragment:wm,map_particle_fragment:bm,map_particle_pars_fragment:Rm,metalnessmap_fragment:Am,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Im,morphnormal_vertex:Lm,morphtarget_pars_vertex:Dm,morphtarget_vertex:Um,normal_fragment_begin:Hm,normal_fragment_maps:Nm,normal_pars_fragment:zm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Ym,packing:Xm,premultiplied_alpha_fragment:qm,project_vertex:Zm,dithering_fragment:$m,dithering_pars_fragment:Jm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:cg,tonemapping_fragment:lg,tonemapping_pars_fragment:hg,transmission_fragment:fg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:yg,backgroundCube_vert:Mg,backgroundCube_frag:_g,cube_vert:Eg,cube_frag:vg,depth_vert:Sg,depth_frag:Tg,distanceRGBA_vert:wg,distanceRGBA_frag:bg,equirect_vert:Rg,equirect_frag:Ag,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Ig,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ug,meshmatcap_vert:Hg,meshmatcap_frag:Ng,meshnormal_vert:zg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:Fg,meshphysical_vert:kg,meshphysical_frag:Gg,meshtoon_vert:Vg,meshtoon_frag:Wg,points_vert:Yg,points_frag:Xg,shadow_vert:qg,shadow_frag:Zg,sprite_vert:$g,sprite_frag:Jg},$t={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},wi={basic:{uniforms:Fn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Fn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new It(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Fn([$t.common,$t.specularmap,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,$t.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Fn([$t.common,$t.envmap,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.roughnessmap,$t.metalnessmap,$t.fog,$t.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Fn([$t.common,$t.aomap,$t.lightmap,$t.emissivemap,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.gradientmap,$t.fog,$t.lights,{emissive:{value:new It(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Fn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,$t.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Fn([$t.points,$t.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Fn([$t.common,$t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Fn([$t.common,$t.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Fn([$t.common,$t.bumpmap,$t.normalmap,$t.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Fn([$t.sprite,$t.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Fn([$t.common,$t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Fn([$t.lights,$t.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};wi.physical={uniforms:Fn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var bo={r:0,b:0,g:0},ys=new oi,Kg=new $e;function Qg(i,t,e,n,s,r,o){let a=new It(0),c=r===!0?0:1,l,h,u=null,d=0,m=null;function _(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function E(w){let v=!1,f=_(w);f===null?p(a,c):f&&f.isColor&&(p(f,1),v=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,v){let f=_(v);f&&(f.isCubeTexture||f.mapping===va)?(h===void 0&&(h=new V(new Ae(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:fr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,x,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(v.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=f,h.material.uniforms.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(ys)),h.material.toneMapped=Xe.getTransfer(f.colorSpace)!==cn,(u!==f||d!==f.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=f,d=f.version,m=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new V(new ls(2,2),new $n({name:"BackgroundMaterial",uniforms:fr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Xe.getTransfer(f.colorSpace)!==cn,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,v){w.getRGB(bo,wu(i)),n.buffers.color.setClear(bo.r,bo.g,bo.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(a,c)},render:E,addToRenderList:g}}function jg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,S,Y,Z,$){let j=!1,W=u(Z,Y,S);r!==W&&(r=W,l(r.object)),j=m(y,Z,Y,$),j&&_(y,Z,Y,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,f(y,S,Y,Z),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,S,Y){let Z=Y.wireframe===!0,$=n[y.id];$===void 0&&($={},n[y.id]=$);let j=$[S.id];j===void 0&&(j={},$[S.id]=j);let W=j[Z];return W===void 0&&(W=d(c()),j[Z]=W),W}function d(y){let S=[],Y=[],Z=[];for(let $=0;$<e;$++)S[$]=0,Y[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:Y,attributeDivisors:Z,object:y,attributes:{},index:null}}function m(y,S,Y,Z){let $=r.attributes,j=S.attributes,W=0,pt=Y.getAttributes();for(let ot in pt)if(pt[ot].location>=0){let Lt=$[ot],Vt=j[ot];if(Vt===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(Vt=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(Vt=y.instanceColor)),Lt===void 0||Lt.attribute!==Vt||Vt&&Lt.data!==Vt.data)return!0;W++}return r.attributesNum!==W||r.index!==Z}function _(y,S,Y,Z){let $={},j=S.attributes,W=0,pt=Y.getAttributes();for(let ot in pt)if(pt[ot].location>=0){let Lt=j[ot];Lt===void 0&&(ot==="instanceMatrix"&&y.instanceMatrix&&(Lt=y.instanceMatrix),ot==="instanceColor"&&y.instanceColor&&(Lt=y.instanceColor));let Vt={};Vt.attribute=Lt,Lt&&Lt.data&&(Vt.data=Lt.data),$[ot]=Vt,W++}r.attributes=$,r.attributesNum=W,r.index=Z}function E(){let y=r.newAttributes;for(let S=0,Y=y.length;S<Y;S++)y[S]=0}function g(y){p(y,0)}function p(y,S){let Y=r.newAttributes,Z=r.enabledAttributes,$=r.attributeDivisors;Y[y]=1,Z[y]===0&&(i.enableVertexAttribArray(y),Z[y]=1),$[y]!==S&&(i.vertexAttribDivisor(y,S),$[y]=S)}function w(){let y=r.newAttributes,S=r.enabledAttributes;for(let Y=0,Z=S.length;Y<Z;Y++)S[Y]!==y[Y]&&(i.disableVertexAttribArray(Y),S[Y]=0)}function v(y,S,Y,Z,$,j,W){W===!0?i.vertexAttribIPointer(y,S,Y,$,j):i.vertexAttribPointer(y,S,Y,Z,$,j)}function f(y,S,Y,Z){E();let $=Z.attributes,j=Y.getAttributes(),W=S.defaultAttributeValues;for(let pt in j){let ot=j[pt];if(ot.location>=0){let St=$[pt];if(St===void 0&&(pt==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),pt==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),St!==void 0){let Lt=St.normalized,Vt=St.itemSize,Me=t.get(St);if(Me===void 0)continue;let Zt=Me.buffer,ut=Me.type,bt=Me.bytesPerElement,Ut=ut===i.INT||ut===i.UNSIGNED_INT||St.gpuType===Kl;if(St.isInterleavedBufferAttribute){let Q=St.data,Et=Q.stride,Tt=St.offset;if(Q.isInstancedInterleavedBuffer){for(let _t=0;_t<ot.locationSize;_t++)p(ot.location+_t,Q.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _t=0;_t<ot.locationSize;_t++)g(ot.location+_t);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let _t=0;_t<ot.locationSize;_t++)v(ot.location+_t,Vt/ot.locationSize,ut,Lt,Et*bt,(Tt+Vt/ot.locationSize*_t)*bt,Ut)}else{if(St.isInstancedBufferAttribute){for(let Q=0;Q<ot.locationSize;Q++)p(ot.location+Q,St.meshPerAttribute);y.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Q=0;Q<ot.locationSize;Q++)g(ot.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let Q=0;Q<ot.locationSize;Q++)v(ot.location+Q,Vt/ot.locationSize,ut,Lt,Vt*bt,Vt/ot.locationSize*Q*bt,Ut)}}else if(W!==void 0){let Lt=W[pt];if(Lt!==void 0)switch(Lt.length){case 2:i.vertexAttrib2fv(ot.location,Lt);break;case 3:i.vertexAttrib3fv(ot.location,Lt);break;case 4:i.vertexAttrib4fv(ot.location,Lt);break;default:i.vertexAttrib1fv(ot.location,Lt)}}}}w()}function P(){H();for(let y in n){let S=n[y];for(let Y in S){let Z=S[Y];for(let $ in Z)h(Z[$].object),delete Z[$];delete S[Y]}delete n[y]}}function x(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let Y in S){let Z=S[Y];for(let $ in Z)h(Z[$].object),delete Z[$];delete S[Y]}delete n[y.id]}function A(y){for(let S in n){let Y=n[S];if(Y[y.id]===void 0)continue;let Z=Y[y.id];for(let $ in Z)h(Z[$].object),delete Z[$];delete Y[y.id]}}function H(){q(),o=!0,r!==s&&(r=s,l(r.object))}function q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:q,dispose:P,releaseStatesOfGeometry:x,releaseStatesOfProgram:A,initAttributes:E,enableAttribute:g,disableUnusedAttributes:w}}function tx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_];e.update(m,n,1)}function c(l,h,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],h[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let _=0;for(let E=0;E<u;E++)_+=h[E];for(let E=0;E<d.length;E++)e.update(_,n,d[E])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ex(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==yi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let H=A===Qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Oi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==bi&&!H)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let A=t.get("EXT_clip_control");A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT)}let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),f=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=_>0,x=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:f,vertexTextures:P,maxSamples:x}}function nx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hi,a=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||s;return s=d,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,m){let _=u.clippingPlanes,E=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let w=r?0:n,v=w*4,f=p.clippingState||null;c.value=f,f=h(_,d,v,m);for(let P=0;P!==v;++P)f[P]=e[P];p.clippingState=f,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,m,_){let E=u!==null?u.length:0,g=null;if(E!==0){if(g=c.value,_!==!0||g===null){let p=m+E*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,f=m;v!==E;++v,f+=4)o.copy(u[v]).applyMatrix4(w,a),o.normal.toArray(g,f),g[f+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,g}}function ix(i){let t=new WeakMap;function e(o,a){return a===Dc?o.mapping=ar:a===Uc&&(o.mapping=cr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dc||a===Uc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},er=4,Af=[.125,.215,.35,.446,.526,.582],vs=20,uc=new ia,Cf=new It,dc=null,pc=0,mc=0,gc=!1,_s=(1+Math.sqrt(5))/2,$s=1/_s,Pf=[new L(-_s,$s,0),new L(_s,$s,0),new L(-$s,0,_s),new L($s,0,_s),new L(0,_s,-$s),new L(0,_s,$s),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dc,pc,mc),this._renderer.xr.enabled=gc,t.scissorTest=!1,Ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Qr,format:yi,colorSpace:fs,depthBuffer:!1},s=If(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(r)),this._blurMaterial=rx(r,t,e)}return s}_compileMaterial(t){let e=new V(this._lodPlanes[0],t);this._renderer.compile(e,uc)}_sceneToCubeUV(t,e,n,s){let a=new On(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Cf),h.toneMapping=os,h.autoClear=!1;let m=new ee({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),_=new V(new Ae,m),E=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,E=!0):(m.color.copy(Cf),E=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):w===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;Ro(s,w*v,p>2?v:0,v,v),h.setRenderTarget(s),E&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ar||t.mapping===cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new V(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,uc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pf[(s-r-1)%Pf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new V(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*vs-1),E=r/_,g=isFinite(r)?1+Math.floor(h*E):vs;g>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);let p=[],w=0;for(let A=0;A<vs;++A){let H=A/E,q=Math.exp(-H*H/2);p.push(q),A===0?w+=q:A<g&&(w+=2*q)}for(let A=0;A<p.length;A++)p[A]=p[A]/w;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=_,d.mipInt.value=v-n;let f=this._sizeLods[s],P=3*f*(s>v-er?s-v+er:0),x=4*(this._cubeSize-f);Ro(e,P,x,3*f,2*f),c.setRenderTarget(e),c.render(u,uc)}};function sx(i){let t=[],e=[],n=[],s=i,r=i-er+1+Af.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-er?c=Af[o-i+er-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,_=6,E=3,g=2,p=1,w=new Float32Array(E*_*m),v=new Float32Array(g*_*m),f=new Float32Array(p*_*m);for(let x=0;x<m;x++){let A=x%3*2/3-1,H=x>2?0:-1,q=[A,H,0,A+2/3,H,0,A+2/3,H+1,0,A,H,0,A+2/3,H+1,0,A,H+1,0];w.set(q,E*_*x),v.set(d,g*_*x);let y=[x,x,x,x,x,x];f.set(y,p*_*x)}let P=new fn;P.setAttribute("position",new un(w,E)),P.setAttribute("uv",new un(v,g)),P.setAttribute("faceIndex",new un(f,p)),t.push(P),s>er&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function If(i,t,e){let n=new Bi(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rx(i,t,e){let n=new Float32Array(vs),s=new L(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Lf(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:rs,depthTest:!1,depthWrite:!1})}function Df(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rs,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function ox(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Dc||c===Uc,h=c===ar||c===cr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new sa(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new sa(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Go("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);for(let _ in d.morphAttributes){let E=d.morphAttributes[_];for(let g=0,p=E.length;g<p;g++)t.remove(E[g])}d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let _ in d)t.update(d[_],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let _ in m){let E=m[_];for(let g=0,p=E.length;g<p;g++)t.update(E[g],i.ARRAY_BUFFER)}}function l(u){let d=[],m=u.index,_=u.attributes.position,E=0;if(m!==null){let w=m.array;E=m.version;for(let v=0,f=w.length;v<f;v+=3){let P=w[v+0],x=w[v+1],A=w[v+2];d.push(P,x,x,A,A,P)}}else if(_!==void 0){let w=_.array;E=_.version;for(let v=0,f=w.length/3-1;v<f;v+=3){let P=v+0,x=v+1,A=v+2;d.push(P,x,x,A,A,P)}}else return;let g=new(Su(d)?ta:jo)(d,1);g.version=E;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function lx(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*o),e.update(m,n,1)}function l(d,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,d*o,_),e.update(m,n,_))}function h(d,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];e.update(g,n,1)}function u(d,m,_,E){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],E[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,E,0,_);let p=0;for(let w=0;w<_;w++)p+=m[w];for(let w=0;w<E.length;w++)e.update(p,n,E[w])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fx(i,t,e){let n=new WeakMap,s=new nn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let q=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",q)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;m===!0&&(v=1),_===!0&&(v=2),E===!0&&(v=3);let f=a.attributes.position.count*v,P=1;f>t.maxTextureSize&&(P=Math.ceil(f/t.maxTextureSize),f=t.maxTextureSize);let x=new Float32Array(f*P*4*u),A=new Jo(x,f,P,u);A.type=bi,A.needsUpdate=!0;let H=v*4;for(let y=0;y<u;y++){let S=g[y],Y=p[y],Z=w[y],$=f*P*4*y;for(let j=0;j<S.count;j++){let W=j*H;m===!0&&(s.fromBufferAttribute(S,j),x[$+W+0]=s.x,x[$+W+1]=s.y,x[$+W+2]=s.z,x[$+W+3]=0),_===!0&&(s.fromBufferAttribute(Y,j),x[$+W+4]=s.x,x[$+W+5]=s.y,x[$+W+6]=s.z,x[$+W+7]=0),E===!0&&(s.fromBufferAttribute(Z,j),x[$+W+8]=s.x,x[$+W+9]=s.y,x[$+W+10]=s.z,x[$+W+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Jt(f,P)},n.set(a,d),a.addEventListener("dispose",q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let E=0;E<l.length;E++)m+=l[E];let _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ux(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ra=class extends Zn{constructor(t,e,n,s,r,o,a,c,l,h=ir){if(h!==ir&&h!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ir&&(n=ws),n===void 0&&h===hr&&(n=lr),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qn,this.minFilter=c!==void 0?c:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ru=new Zn,Uf=new ra(1,1),Au=new Jo,Cu=new ul,Pu=new na,Hf=[],Nf=[],zf=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hf[s];if(r===void 0&&(r=new Float32Array(s),Hf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ta(i,t){let e=Nf[t];e===void 0&&(e=new Int32Array(t),Nf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),Tn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),Tn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),Tn(e,t)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),Tn(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),Tn(e,n)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Tn(e,t)}else{if(Sn(e,n))return;zf.set(n),i.uniformMatrix4fv(this.addr,!1,zf),Tn(e,n)}}function _x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),Tn(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),Tn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),Tn(e,t)}}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),Tn(e,t)}}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),Tn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),Tn(e,t)}}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uf.compareFunction=Eu,r=Uf):r=Ru,e.setTexture2D(t||r,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cu,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pu,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Au,s)}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return _x;case 35667:case 35671:return Ex;case 35668:case 35672:return vx;case 35669:case 35673:return Sx;case 5125:return Tx;case 36294:return wx;case 36295:return bx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Dx(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){let e=yr(t,this.size,2);i.uniform2fv(this.addr,e)}function Hx(i,t){let e=yr(t,this.size,3);i.uniform3fv(this.addr,e)}function Nx(i,t){let e=yr(t,this.size,4);i.uniform4fv(this.addr,e)}function zx(i,t){let e=yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ox(i,t){let e=yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bx(i,t){let e=yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fx(i,t){i.uniform1iv(this.addr,t)}function kx(i,t){i.uniform2iv(this.addr,t)}function Gx(i,t){i.uniform3iv(this.addr,t)}function Vx(i,t){i.uniform4iv(this.addr,t)}function Wx(i,t){i.uniform1uiv(this.addr,t)}function Yx(i,t){i.uniform2uiv(this.addr,t)}function Xx(i,t){i.uniform3uiv(this.addr,t)}function qx(i,t){i.uniform4uiv(this.addr,t)}function Zx(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ru,r[o])}function $x(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Cu,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pu,r[o])}function Kx(i,t,e){let n=this.cache,s=t.length,r=Ta(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Au,r[o])}function Qx(i){switch(i){case 5126:return Dx;case 35664:return Ux;case 35665:return Hx;case 35666:return Nx;case 35674:return zx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return Fx;case 35667:case 35671:return kx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return Yx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}var ml=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function Ff(i,t){i.seq.push(t),i.map[t.id]=t}function jx(i,t,e){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),o=xc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ff(e,l===void 0?new ml(a,i,t):new gl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new xl(a),Ff(e,u)),e=u}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ty=37297,ey=0;function ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function iy(i){let t=Xe.getPrimaries(Xe.workingColorSpace),e=Xe.getPrimaries(i),n;switch(t===e?n="":t===Xo&&e===Yo?n="LinearDisplayP3ToLinearSRGB":t===Yo&&e===Xo&&(n="LinearSRGBToLinearDisplayP3"),i){case fs:case Sa:return[n,"LinearTransferOETF"];case qe:case sh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Gf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ny(i.getShaderSource(t),o)}else return s}function sy(i,t){let e=iy(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ry(i,t){let e;switch(t){case mp:e="Linear";break;case gp:e="Reinhard";break;case xp:e="Cineon";break;case Jl:e="ACESFilmic";break;case Mp:e="AgX";break;case _p:e="Neutral";break;case yp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ao=new L;function oy(){Xe.getLuminanceCoefficients(Ao);let i=Ao.x.toFixed(4),t=Ao.y.toFixed(4),e=Ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function cy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function Vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hy=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(hy,uy)}var fy=new Map;function uy(i,t){let e=ze[t];if(e===void 0){let n=fy.get(t);if(n!==void 0)e=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yl(e)}var dy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yf(i){return i.replace(dy,py)}function py(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function my(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function gy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case cr:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cr:t="ENVMAP_MODE_REFRACTION";break}return t}function yy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lu:t="ENVMAP_BLENDING_MULTIPLY";break;case dp:t="ENVMAP_BLENDING_MIX";break;case pp:t="ENVMAP_BLENDING_ADD";break}return t}function My(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _y(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=my(e),l=gy(e),h=xy(e),u=yy(e),d=My(e),m=ay(e),_=cy(r),E=s.createProgram(),g,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(kr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(kr).join(`
`),p.length>0&&(p+=`
`)):(g=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),p=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?ze.tonemapping_pars_fragment:"",e.toneMapping!==os?ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,sy("linearToOutputTexel",e.outputColorSpace),oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=yl(o),o=Vf(o,e),o=Wf(o,e),a=yl(a),a=Vf(a,e),a=Wf(a,e),o=Yf(o),a=Yf(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===lf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+g+o,f=w+p+a,P=kf(s,s.VERTEX_SHADER,v),x=kf(s,s.FRAGMENT_SHADER,f);s.attachShader(E,P),s.attachShader(E,x),e.index0AttributeName!==void 0?s.bindAttribLocation(E,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function A(S){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(E).trim(),Z=s.getShaderInfoLog(P).trim(),$=s.getShaderInfoLog(x).trim(),j=!0,W=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,P,x);else{let pt=Gf(s,P,"vertex"),ot=Gf(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Y+`
`+pt+`
`+ot)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(Z===""||$==="")&&(W=!1);W&&(S.diagnostics={runnable:j,programLog:Y,vertexShader:{log:Z,prefix:g},fragmentShader:{log:$,prefix:p}})}s.deleteShader(P),s.deleteShader(x),H=new rr(s,E),q=ly(s,E)}let H;this.getUniforms=function(){return H===void 0&&A(this),H};let q;this.getAttributes=function(){return q===void 0&&A(this),q};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(E,ty)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ey++,this.cacheKey=t,this.usedTimes=1,this.program=E,this.vertexShader=P,this.fragmentShader=x,this}var Ey=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _l(t),e.set(t,n)),n}},_l=class{constructor(t){this.id=Ey++,this.code=t,this.usedTimes=0}};function vy(i,t,e,n,s,r,o){let a=new Qo,c=new Ml,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,m=s.vertexTextures,_=s.precision,E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,Y,Z,$){let j=Z.fog,W=$.geometry,pt=y.isMeshStandardMaterial?Z.environment:null,ot=(y.isMeshStandardMaterial?e:t).get(y.envMap||pt),St=ot&&ot.mapping===va?ot.image.height:null,Lt=E[y.type];y.precision!==null&&(_=s.getMaxPrecision(y.precision),_!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",_,"instead."));let Vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=Vt!==void 0?Vt.length:0,Zt=0;W.morphAttributes.position!==void 0&&(Zt=1),W.morphAttributes.normal!==void 0&&(Zt=2),W.morphAttributes.color!==void 0&&(Zt=3);let ut,bt,Ut,Q;if(Lt){let He=wi[Lt];ut=He.vertexShader,bt=He.fragmentShader}else ut=y.vertexShader,bt=y.fragmentShader,c.update(y),Ut=c.getVertexShaderID(y),Q=c.getFragmentShaderID(y);let Et=i.getRenderTarget(),Tt=$.isInstancedMesh===!0,_t=$.isBatchedMesh===!0,Nt=!!y.map,zt=!!y.matcap,O=!!ot,ie=!!y.aoMap,Dt=!!y.lightMap,Qt=!!y.bumpMap,ht=!!y.normalMap,De=!!y.displacementMap,ce=!!y.emissiveMap,I=!!y.metalnessMap,b=!!y.roughnessMap,X=y.anisotropy>0,lt=y.clearcoat>0,wt=y.dispersion>0,yt=y.iridescence>0,ne=y.sheen>0,Bt=y.transmission>0,Wt=X&&!!y.anisotropyMap,Se=lt&&!!y.clearcoatMap,Rt=lt&&!!y.clearcoatNormalMap,jt=lt&&!!y.clearcoatRoughnessMap,xe=yt&&!!y.iridescenceMap,fe=yt&&!!y.iridescenceThicknessMap,te=ne&&!!y.sheenColorMap,ae=ne&&!!y.sheenRoughnessMap,ge=!!y.specularMap,Te=!!y.specularColorMap,G=!!y.specularIntensityMap,Ct=Bt&&!!y.transmissionMap,st=Bt&&!!y.thicknessMap,ft=!!y.gradientMap,Ot=!!y.alphaMap,Ft=y.alphaTest>0,Yt=!!y.alphaHash,Ue=!!y.extensions,sn=os;y.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(sn=i.toneMapping);let ue={shaderID:Lt,shaderType:y.type,shaderName:y.name,vertexShader:ut,fragmentShader:bt,defines:y.defines,customVertexShaderID:Ut,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:_,batching:_t,batchingColor:_t&&$._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&$.instanceColor!==null,instancingMorph:Tt&&$.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:fs,alphaToCoverage:!!y.alphaToCoverage,map:Nt,matcap:zt,envMap:O,envMapMode:O&&ot.mapping,envMapCubeUVHeight:St,aoMap:ie,lightMap:Dt,bumpMap:Qt,normalMap:ht,displacementMap:m&&De,emissiveMap:ce,normalMapObjectSpace:ht&&y.normalMapType===Tp,normalMapTangentSpace:ht&&y.normalMapType===_u,metalnessMap:I,roughnessMap:b,anisotropy:X,anisotropyMap:Wt,clearcoat:lt,clearcoatMap:Se,clearcoatNormalMap:Rt,clearcoatRoughnessMap:jt,dispersion:wt,iridescence:yt,iridescenceMap:xe,iridescenceThicknessMap:fe,sheen:ne,sheenColorMap:te,sheenRoughnessMap:ae,specularMap:ge,specularColorMap:Te,specularIntensityMap:G,transmission:Bt,transmissionMap:Ct,thicknessMap:st,gradientMap:ft,opaque:y.transparent===!1&&y.blending===nr&&y.alphaToCoverage===!1,alphaMap:Ot,alphaTest:Ft,alphaHash:Yt,combine:y.combine,mapUv:Nt&&g(y.map.channel),aoMapUv:ie&&g(y.aoMap.channel),lightMapUv:Dt&&g(y.lightMap.channel),bumpMapUv:Qt&&g(y.bumpMap.channel),normalMapUv:ht&&g(y.normalMap.channel),displacementMapUv:De&&g(y.displacementMap.channel),emissiveMapUv:ce&&g(y.emissiveMap.channel),metalnessMapUv:I&&g(y.metalnessMap.channel),roughnessMapUv:b&&g(y.roughnessMap.channel),anisotropyMapUv:Wt&&g(y.anisotropyMap.channel),clearcoatMapUv:Se&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:jt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:te&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ae&&g(y.sheenRoughnessMap.channel),specularMapUv:ge&&g(y.specularMap.channel),specularColorMapUv:Te&&g(y.specularColorMap.channel),specularIntensityMapUv:G&&g(y.specularIntensityMap.channel),transmissionMapUv:Ct&&g(y.transmissionMap.channel),thicknessMapUv:st&&g(y.thicknessMap.channel),alphaMapUv:Ot&&g(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ht||X),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!W.attributes.uv&&(Nt||Ot),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:$.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Zt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:sn,decodeVideoTexture:Nt&&y.map.isVideoTexture===!0&&Xe.getTransfer(y.map.colorSpace)===cn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ze,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ue&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&y.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function w(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let Y in y.defines)S.push(Y),S.push(y.defines[Y]);return y.isRawShaderMaterial===!1&&(v(S,y),f(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function f(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),y.push(a.mask)}function P(y){let S=E[y.type],Y;if(S){let Z=wi[S];Y=u0.clone(Z.uniforms)}else Y=y.uniforms;return Y}function x(y,S){let Y;for(let Z=0,$=h.length;Z<$;Z++){let j=h[Z];if(j.cacheKey===S){Y=j,++Y.usedTimes;break}}return Y===void 0&&(Y=new _y(i,S,y,r),h.push(Y)),Y}function A(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function H(y){c.remove(y)}function q(){c.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:P,acquireProgram:x,releaseProgram:A,releaseShaderCache:H,programs:h,dispose:q}}function Sy(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ty(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,m,_,E,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:_,renderOrder:u.renderOrder,z:E,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=E,p.group=g),t++,p}function a(u,d,m,_,E,g){let p=o(u,d,m,_,E,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(u,d,m,_,E,g){let p=o(u,d,m,_,E,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Ty),n.length>1&&n.sort(d||qf),s.length>1&&s.sort(d||qf)}function h(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function wy(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zf,i.set(n,[o])):s>=r.length?(o=new Zf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function by(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new It};break;case"SpotLight":e={position:new L,direction:new L,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ry(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ay=0;function Cy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Py(i){let t=new by,e=Ry(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new $e,o=new $e;function a(l){let h=0,u=0,d=0;for(let q=0;q<9;q++)n.probe[q].set(0,0,0);let m=0,_=0,E=0,g=0,p=0,w=0,v=0,f=0,P=0,x=0,A=0;l.sort(Cy);for(let q=0,y=l.length;q<y;q++){let S=l[q],Y=S.color,Z=S.intensity,$=S.distance,j=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=Y.r*Z,u+=Y.g*Z,d+=Y.b*Z;else if(S.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(S.sh.coefficients[W],Z);A++}else if(S.isDirectionalLight){let W=t.get(S);if(W.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let pt=S.shadow,ot=e.get(S);ot.shadowIntensity=pt.intensity,ot.shadowBias=pt.bias,ot.shadowNormalBias=pt.normalBias,ot.shadowRadius=pt.radius,ot.shadowMapSize=pt.mapSize,n.directionalShadow[m]=ot,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=S.shadow.matrix,w++}n.directional[m]=W,m++}else if(S.isSpotLight){let W=t.get(S);W.position.setFromMatrixPosition(S.matrixWorld),W.color.copy(Y).multiplyScalar(Z),W.distance=$,W.coneCos=Math.cos(S.angle),W.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),W.decay=S.decay,n.spot[E]=W;let pt=S.shadow;if(S.map&&(n.spotLightMap[P]=S.map,P++,pt.updateMatrices(S),S.castShadow&&x++),n.spotLightMatrix[E]=pt.matrix,S.castShadow){let ot=e.get(S);ot.shadowIntensity=pt.intensity,ot.shadowBias=pt.bias,ot.shadowNormalBias=pt.normalBias,ot.shadowRadius=pt.radius,ot.shadowMapSize=pt.mapSize,n.spotShadow[E]=ot,n.spotShadowMap[E]=j,f++}E++}else if(S.isRectAreaLight){let W=t.get(S);W.color.copy(Y).multiplyScalar(Z),W.halfWidth.set(S.width*.5,0,0),W.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=W,g++}else if(S.isPointLight){let W=t.get(S);if(W.color.copy(S.color).multiplyScalar(S.intensity),W.distance=S.distance,W.decay=S.decay,S.castShadow){let pt=S.shadow,ot=e.get(S);ot.shadowIntensity=pt.intensity,ot.shadowBias=pt.bias,ot.shadowNormalBias=pt.normalBias,ot.shadowRadius=pt.radius,ot.shadowMapSize=pt.mapSize,ot.shadowCameraNear=pt.camera.near,ot.shadowCameraFar=pt.camera.far,n.pointShadow[_]=ot,n.pointShadowMap[_]=j,n.pointShadowMatrix[_]=S.shadow.matrix,v++}n.point[_]=W,_++}else if(S.isHemisphereLight){let W=t.get(S);W.skyColor.copy(S.color).multiplyScalar(Z),W.groundColor.copy(S.groundColor).multiplyScalar(Z),n.hemi[p]=W,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$t.LTC_FLOAT_1,n.rectAreaLTC2=$t.LTC_FLOAT_2):(n.rectAreaLTC1=$t.LTC_HALF_1,n.rectAreaLTC2=$t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let H=n.hash;(H.directionalLength!==m||H.pointLength!==_||H.spotLength!==E||H.rectAreaLength!==g||H.hemiLength!==p||H.numDirectionalShadows!==w||H.numPointShadows!==v||H.numSpotShadows!==f||H.numSpotMaps!==P||H.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=E,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=f,n.spotShadowMap.length=f,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=f+P-x,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=A,H.directionalLength=m,H.pointLength=_,H.spotLength=E,H.rectAreaLength=g,H.hemiLength=p,H.numDirectionalShadows=w,H.numPointShadows=v,H.numSpotShadows=f,H.numSpotMaps=P,H.numLightProbes=A,n.version=Ay++)}function c(l,h){let u=0,d=0,m=0,_=0,E=0,g=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let v=l[p];if(v.isDirectionalLight){let f=n.directional[u];f.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),f.direction.sub(s),f.direction.transformDirection(g),u++}else if(v.isSpotLight){let f=n.spot[m];f.position.setFromMatrixPosition(v.matrixWorld),f.position.applyMatrix4(g),f.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),f.direction.sub(s),f.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let f=n.rectArea[_];f.position.setFromMatrixPosition(v.matrixWorld),f.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),f.halfWidth.set(v.width*.5,0,0),f.halfHeight.set(0,v.height*.5,0),f.halfWidth.applyMatrix4(o),f.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let f=n.point[d];f.position.setFromMatrixPosition(v.matrixWorld),f.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let f=n.hemi[E];f.direction.setFromMatrixPosition(v.matrixWorld),f.direction.transformDirection(g),E++}}}return{setup:a,setupView:c,state:n}}function $f(i){let t=new Py(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Iy(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new $f(i),t.set(s,[a])):r>=o.length?(a=new $f(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var El=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;function Uy(i,t,e){let n=new $r,s=new Jt,r=new Jt,o=new nn,a=new El({depthPacking:Sp}),c=new vl,l={},h=e.maxTextureSize,u={[Mi]:vn,[vn]:Mi,[Ze]:Ze},d=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Ly,fragmentShader:Dy}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new fn;_.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new V(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cu;let p=this.type;this.render=function(x,A,H){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let q=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(rs),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let Z=p!==Ui&&this.type===Ui,$=p===Ui&&this.type!==Ui;for(let j=0,W=x.length;j<W;j++){let pt=x[j],ot=pt.shadow;if(ot===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(ot.autoUpdate===!1&&ot.needsUpdate===!1)continue;s.copy(ot.mapSize);let St=ot.getFrameExtents();if(s.multiply(St),r.copy(ot.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,ot.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,ot.mapSize.y=r.y)),ot.map===null||Z===!0||$===!0){let Vt=this.type!==Ui?{minFilter:qn,magFilter:qn}:{};ot.map!==null&&ot.map.dispose(),ot.map=new Bi(s.x,s.y,Vt),ot.map.texture.name=pt.name+".shadowMap",ot.camera.updateProjectionMatrix()}i.setRenderTarget(ot.map),i.clear();let Lt=ot.getViewportCount();for(let Vt=0;Vt<Lt;Vt++){let Me=ot.getViewport(Vt);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),Y.viewport(o),ot.updateMatrices(pt,Vt),n=ot.getFrustum(),f(A,H,ot.camera,pt,this.type)}ot.isPointLightShadow!==!0&&this.type===Ui&&w(ot,H),ot.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(q,y,S)};function w(x,A){let H=t.update(E);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,m.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new Bi(s.x,s.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(A,null,H,d,E,null),m.uniforms.shadow_pass.value=x.mapPass.texture,m.uniforms.resolution.value=x.mapSize,m.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(A,null,H,m,E,null)}function v(x,A,H,q){let y=null,S=H.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(S!==void 0)y=S;else if(y=H.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Y=y.uuid,Z=A.uuid,$=l[Y];$===void 0&&($={},l[Y]=$);let j=$[Z];j===void 0&&(j=y.clone(),$[Z]=j,A.addEventListener("dispose",P)),y=j}if(y.visible=A.visible,y.wireframe=A.wireframe,q===Ui?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,H.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Y=i.properties.get(y);Y.light=H}return y}function f(x,A,H,q,y){if(x.visible===!1)return;if(x.layers.test(A.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&y===Ui)&&(!x.frustumCulled||n.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,x.matrixWorld);let Z=t.update(x),$=x.material;if(Array.isArray($)){let j=Z.groups;for(let W=0,pt=j.length;W<pt;W++){let ot=j[W],St=$[ot.materialIndex];if(St&&St.visible){let Lt=v(x,St,q,y);x.onBeforeShadow(i,x,A,H,Z,Lt,ot),i.renderBufferDirect(H,null,Z,Lt,x,ot),x.onAfterShadow(i,x,A,H,Z,Lt,ot)}}}else if($.visible){let j=v(x,$,q,y);x.onBeforeShadow(i,x,A,H,Z,j,null),i.renderBufferDirect(H,null,Z,j,x,null),x.onAfterShadow(i,x,A,H,Z,j,null)}}let Y=x.children;for(let Z=0,$=Y.length;Z<$;Z++)f(Y[Z],A,H,q,y)}function P(x){x.target.removeEventListener("dispose",P);for(let H in l){let q=l[H],y=x.target.uuid;y in q&&(q[y].dispose(),delete q[y])}}}var Hy={[bc]:Rc,[Ac]:Ic,[Cc]:Lc,[or]:Pc,[Rc]:bc,[Ic]:Ac,[Lc]:Cc,[Pc]:or};function Ny(i){function t(){let G=!1,Ct=new nn,st=null,ft=new nn(0,0,0,0);return{setMask:function(Ot){st!==Ot&&!G&&(i.colorMask(Ot,Ot,Ot,Ot),st=Ot)},setLocked:function(Ot){G=Ot},setClear:function(Ot,Ft,Yt,Ue,sn){sn===!0&&(Ot*=Ue,Ft*=Ue,Yt*=Ue),Ct.set(Ot,Ft,Yt,Ue),ft.equals(Ct)===!1&&(i.clearColor(Ot,Ft,Yt,Ue),ft.copy(Ct))},reset:function(){G=!1,st=null,ft.set(-1,0,0,0)}}}function e(){let G=!1,Ct=!1,st=null,ft=null,Ot=null;return{setReversed:function(Ft){Ct=Ft},setTest:function(Ft){Ft?Ut(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Ft){st!==Ft&&!G&&(i.depthMask(Ft),st=Ft)},setFunc:function(Ft){if(Ct&&(Ft=Hy[Ft]),ft!==Ft){switch(Ft){case bc:i.depthFunc(i.NEVER);break;case Rc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Cc:i.depthFunc(i.EQUAL);break;case Pc:i.depthFunc(i.GEQUAL);break;case Ic:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Ft}},setLocked:function(Ft){G=Ft},setClear:function(Ft){Ot!==Ft&&(i.clearDepth(Ft),Ot=Ft)},reset:function(){G=!1,st=null,ft=null,Ot=null}}}function n(){let G=!1,Ct=null,st=null,ft=null,Ot=null,Ft=null,Yt=null,Ue=null,sn=null;return{setTest:function(ue){G||(ue?Ut(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(ue){Ct!==ue&&!G&&(i.stencilMask(ue),Ct=ue)},setFunc:function(ue,He,je){(st!==ue||ft!==He||Ot!==je)&&(i.stencilFunc(ue,He,je),st=ue,ft=He,Ot=je)},setOp:function(ue,He,je){(Ft!==ue||Yt!==He||Ue!==je)&&(i.stencilOp(ue,He,je),Ft=ue,Yt=He,Ue=je)},setLocked:function(ue){G=ue},setClear:function(ue){sn!==ue&&(i.clearStencil(ue),sn=ue)},reset:function(){G=!1,Ct=null,st=null,ft=null,Ot=null,Ft=null,Yt=null,Ue=null,sn=null}}}let s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,d=[],m=null,_=!1,E=null,g=null,p=null,w=null,v=null,f=null,P=null,x=new It(0,0,0),A=0,H=!1,q=null,y=null,S=null,Y=null,Z=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,W=0,pt=i.getParameter(i.VERSION);pt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(pt)[1]),j=W>=1):pt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),j=W>=2);let ot=null,St={},Lt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),Me=new nn().fromArray(Lt),Zt=new nn().fromArray(Vt);function ut(G,Ct,st,ft){let Ot=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(G,Ft),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<st;Yt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(Ct+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Ft}let bt={};bt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Ut(i.DEPTH_TEST),r.setFunc(or),Dt(!1),Qt(ef),Ut(i.CULL_FACE),O(rs);function Ut(G){l[G]!==!0&&(i.enable(G),l[G]=!0)}function Q(G){l[G]!==!1&&(i.disable(G),l[G]=!1)}function Et(G,Ct){return h[G]!==Ct?(i.bindFramebuffer(G,Ct),h[G]=Ct,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ct),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function Tt(G,Ct){let st=d,ft=!1;if(G){st=u.get(Ct),st===void 0&&(st=[],u.set(Ct,st));let Ot=G.textures;if(st.length!==Ot.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,Yt=Ot.length;Ft<Yt;Ft++)st[Ft]=i.COLOR_ATTACHMENT0+Ft;st.length=Ot.length,ft=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,ft=!0);ft&&i.drawBuffers(st)}function _t(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let Nt={[Es]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};Nt[Qd]=i.MIN,Nt[jd]=i.MAX;let zt={[tp]:i.ZERO,[ep]:i.ONE,[np]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[cp]:i.SRC_ALPHA_SATURATE,[op]:i.DST_COLOR,[sp]:i.DST_ALPHA,[ip]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[ap]:i.ONE_MINUS_DST_COLOR,[rp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[hp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function O(G,Ct,st,ft,Ot,Ft,Yt,Ue,sn,ue){if(G===rs){_===!0&&(Q(i.BLEND),_=!1);return}if(_===!1&&(Ut(i.BLEND),_=!0),G!==$d){if(G!==E||ue!==H){if((g!==Es||v!==Es)&&(i.blendEquation(i.FUNC_ADD),g=Es,v=Es),ue)switch(G){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}p=null,w=null,f=null,P=null,x.set(0,0,0),A=0,E=G,H=ue}return}Ot=Ot||Ct,Ft=Ft||st,Yt=Yt||ft,(Ct!==g||Ot!==v)&&(i.blendEquationSeparate(Nt[Ct],Nt[Ot]),g=Ct,v=Ot),(st!==p||ft!==w||Ft!==f||Yt!==P)&&(i.blendFuncSeparate(zt[st],zt[ft],zt[Ft],zt[Yt]),p=st,w=ft,f=Ft,P=Yt),(Ue.equals(x)===!1||sn!==A)&&(i.blendColor(Ue.r,Ue.g,Ue.b,sn),x.copy(Ue),A=sn),E=G,H=!1}function ie(G,Ct){G.side===Ze?Q(i.CULL_FACE):Ut(i.CULL_FACE);let st=G.side===vn;Ct&&(st=!st),Dt(st),G.blending===nr&&G.transparent===!1?O(rs):O(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);let ft=G.stencilWrite;o.setTest(ft),ft&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),De(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ut(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(G){q!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),q=G)}function Qt(G){G!==qd?(Ut(i.CULL_FACE),G!==y&&(G===ef?i.cullFace(i.BACK):G===Zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),y=G}function ht(G){G!==S&&(j&&i.lineWidth(G),S=G)}function De(G,Ct,st){G?(Ut(i.POLYGON_OFFSET_FILL),(Y!==Ct||Z!==st)&&(i.polygonOffset(Ct,st),Y=Ct,Z=st)):Q(i.POLYGON_OFFSET_FILL)}function ce(G){G?Ut(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function I(G){G===void 0&&(G=i.TEXTURE0+$-1),ot!==G&&(i.activeTexture(G),ot=G)}function b(G,Ct,st){st===void 0&&(ot===null?st=i.TEXTURE0+$-1:st=ot);let ft=St[st];ft===void 0&&(ft={type:void 0,texture:void 0},St[st]=ft),(ft.type!==G||ft.texture!==Ct)&&(ot!==st&&(i.activeTexture(st),ot=st),i.bindTexture(G,Ct||bt[G]),ft.type=G,ft.texture=Ct)}function X(){let G=St[ot];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Se(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Rt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function jt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(G){Me.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Me.copy(G))}function te(G){Zt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Zt.copy(G))}function ae(G,Ct){let st=c.get(Ct);st===void 0&&(st=new WeakMap,c.set(Ct,st));let ft=st.get(G);ft===void 0&&(ft=i.getUniformBlockIndex(Ct,G.name),st.set(G,ft))}function ge(G,Ct){let ft=c.get(Ct).get(G);a.get(Ct)!==ft&&(i.uniformBlockBinding(Ct,ft,G.__bindingPointIndex),a.set(Ct,ft))}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},ot=null,St={},h={},u=new WeakMap,d=[],m=null,_=!1,E=null,g=null,p=null,w=null,v=null,f=null,P=null,x=new It(0,0,0),A=0,H=!1,q=null,y=null,S=null,Y=null,Z=null,Me.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Ut,disable:Q,bindFramebuffer:Et,drawBuffers:Tt,useProgram:_t,setBlending:O,setMaterial:ie,setFlipSided:Dt,setCullFace:Qt,setLineWidth:ht,setPolygonOffset:De,setScissorTest:ce,activeTexture:I,bindTexture:b,unbindTexture:X,compressedTexImage2D:lt,compressedTexImage3D:wt,texImage2D:jt,texImage3D:xe,updateUBOMapping:ae,uniformBlockBinding:ge,texStorage2D:Se,texStorage3D:Rt,texSubImage2D:yt,texSubImage3D:ne,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:fe,viewport:te,reset:Te}}function Jf(i,t,e,n){let s=zy(n);switch(e){case pu:return i*t;case gu:return i*t;case xu:return i*t*2;case th:return i*t/s.components*s.byteLength;case eh:return i*t/s.components*s.byteLength;case yu:return i*t*2/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case mu:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case ih:return i*t*4/s.components*s.byteLength;case zo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Nc:case Oc:return Math.max(i,8)*Math.max(t,8)/2;case Fc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case il:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mu:case rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ol:case al:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zy(i){switch(i){case Oi:case fu:return{byteLength:1,components:1};case qr:case uu:case Qr:return{byteLength:2,components:1};case Ql:case jl:return{byteLength:2,components:4};case ws:case Kl:case bi:return{byteLength:4,components:1};case du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Oy(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,b){return m?new OffscreenCanvas(I,b):Zo("canvas")}function E(I,b,X){let lt=1,wt=ce(I);if((wt.width>X||wt.height>X)&&(lt=X/Math.max(wt.width,wt.height)),lt<1)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let yt=Math.floor(lt*wt.width),ne=Math.floor(lt*wt.height);u===void 0&&(u=_(yt,ne));let Bt=b?_(yt,ne):u;return Bt.width=yt,Bt.height=ne,Bt.getContext("2d").drawImage(I,0,0,yt,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+yt+"x"+ne+")."),Bt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),I;return I}function g(I){return I.generateMipmaps&&I.minFilter!==qn&&I.minFilter!==gi}function p(I){i.generateMipmap(I)}function w(I,b,X,lt,wt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let yt=b;if(b===i.RED&&(X===i.FLOAT&&(yt=i.R32F),X===i.HALF_FLOAT&&(yt=i.R16F),X===i.UNSIGNED_BYTE&&(yt=i.R8)),b===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.R8UI),X===i.UNSIGNED_SHORT&&(yt=i.R16UI),X===i.UNSIGNED_INT&&(yt=i.R32UI),X===i.BYTE&&(yt=i.R8I),X===i.SHORT&&(yt=i.R16I),X===i.INT&&(yt=i.R32I)),b===i.RG&&(X===i.FLOAT&&(yt=i.RG32F),X===i.HALF_FLOAT&&(yt=i.RG16F),X===i.UNSIGNED_BYTE&&(yt=i.RG8)),b===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.RG8UI),X===i.UNSIGNED_SHORT&&(yt=i.RG16UI),X===i.UNSIGNED_INT&&(yt=i.RG32UI),X===i.BYTE&&(yt=i.RG8I),X===i.SHORT&&(yt=i.RG16I),X===i.INT&&(yt=i.RG32I)),b===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.RGB8UI),X===i.UNSIGNED_SHORT&&(yt=i.RGB16UI),X===i.UNSIGNED_INT&&(yt=i.RGB32UI),X===i.BYTE&&(yt=i.RGB8I),X===i.SHORT&&(yt=i.RGB16I),X===i.INT&&(yt=i.RGB32I)),b===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(yt=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(yt=i.RGBA16UI),X===i.UNSIGNED_INT&&(yt=i.RGBA32UI),X===i.BYTE&&(yt=i.RGBA8I),X===i.SHORT&&(yt=i.RGBA16I),X===i.INT&&(yt=i.RGBA32I)),b===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(yt=i.RGB9_E5),b===i.RGBA){let ne=wt?Wo:Xe.getTransfer(lt);X===i.FLOAT&&(yt=i.RGBA32F),X===i.HALF_FLOAT&&(yt=i.RGBA16F),X===i.UNSIGNED_BYTE&&(yt=ne===cn?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(yt=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(yt=i.RGB5_A1)}return(yt===i.R16F||yt===i.R32F||yt===i.RG16F||yt===i.RG32F||yt===i.RGBA16F||yt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),yt}function v(I,b){let X;return I?b===null||b===ws||b===lr?X=i.DEPTH24_STENCIL8:b===bi?X=i.DEPTH32F_STENCIL8:b===qr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ws||b===lr?X=i.DEPTH_COMPONENT24:b===bi?X=i.DEPTH_COMPONENT32F:b===qr&&(X=i.DEPTH_COMPONENT16),X}function f(I,b){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==qn&&I.minFilter!==gi?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function P(I){let b=I.target;b.removeEventListener("dispose",P),A(b),b.isVideoTexture&&h.delete(b)}function x(I){let b=I.target;b.removeEventListener("dispose",x),q(b)}function A(I){let b=n.get(I);if(b.__webglInit===void 0)return;let X=I.source,lt=d.get(X);if(lt){let wt=lt[b.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&H(I),Object.keys(lt).length===0&&d.delete(X)}n.remove(I)}function H(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let X=I.source,lt=d.get(X);delete lt[b.__cacheKey],o.memory.textures--}function q(I){let b=n.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let wt=0;wt<b.__webglFramebuffer[lt].length;wt++)i.deleteFramebuffer(b.__webglFramebuffer[lt][wt]);else i.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[lt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let X=I.textures;for(let lt=0,wt=X.length;lt<wt;lt++){let yt=n.get(X[lt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(X[lt])}n.remove(I)}let y=0;function S(){y=0}function Y(){let I=y;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),y+=1,I}function Z(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function $(I,b){let X=n.get(I);if(I.isVideoTexture&&ht(I),I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){let lt=I.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(X,I,b);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+b)}function j(I,b){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Zt(X,I,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+b)}function W(I,b){let X=n.get(I);if(I.version>0&&X.__version!==I.version){Zt(X,I,b);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+b)}function pt(I,b){let X=n.get(I);if(I.version>0&&X.__version!==I.version){ut(X,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+b)}let ot={[_i]:i.REPEAT,[Ss]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},St={[qn]:i.NEAREST,[Ep]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},Lt={[wp]:i.NEVER,[Ip]:i.ALWAYS,[bp]:i.LESS,[Eu]:i.LEQUAL,[Rp]:i.EQUAL,[Pp]:i.GEQUAL,[Ap]:i.GREATER,[Cp]:i.NOTEQUAL};function Vt(I,b){if(b.type===bi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===gi||b.magFilter===Va||b.magFilter===ao||b.magFilter===Ts||b.minFilter===gi||b.minFilter===Va||b.minFilter===ao||b.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ot[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ot[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ot[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,St[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===qn||b.minFilter!==ao&&b.minFilter!==Ts||b.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Me(I,b){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",P));let lt=b.source,wt=d.get(lt);wt===void 0&&(wt={},d.set(lt,wt));let yt=Z(b);if(yt!==I.__cacheKey){wt[yt]===void 0&&(wt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),wt[yt].usedTimes++;let ne=wt[I.__cacheKey];ne!==void 0&&(wt[I.__cacheKey].usedTimes--,ne.usedTimes===0&&H(b)),I.__cacheKey=yt,I.__webglTexture=wt[yt].texture}return X}function Zt(I,b,X){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);let wt=Me(I,b),yt=b.source;e.bindTexture(lt,I.__webglTexture,i.TEXTURE0+X);let ne=n.get(yt);if(yt.version!==ne.__version||wt===!0){e.activeTexture(i.TEXTURE0+X);let Bt=Xe.getPrimaries(Xe.workingColorSpace),Wt=b.colorSpace===is?null:Xe.getPrimaries(b.colorSpace),Se=b.colorSpace===is||Bt===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Rt=E(b.image,!1,s.maxTextureSize);Rt=De(b,Rt);let jt=r.convert(b.format,b.colorSpace),xe=r.convert(b.type),fe=w(b.internalFormat,jt,xe,b.colorSpace,b.isVideoTexture);Vt(lt,b);let te,ae=b.mipmaps,ge=b.isVideoTexture!==!0,Te=ne.__version===void 0||wt===!0,G=yt.dataReady,Ct=f(b,Rt);if(b.isDepthTexture)fe=v(b.format===hr,b.type),Te&&(ge?e.texStorage2D(i.TEXTURE_2D,1,fe,Rt.width,Rt.height):e.texImage2D(i.TEXTURE_2D,0,fe,Rt.width,Rt.height,0,jt,xe,null));else if(b.isDataTexture)if(ae.length>0){ge&&Te&&e.texStorage2D(i.TEXTURE_2D,Ct,fe,ae[0].width,ae[0].height);for(let st=0,ft=ae.length;st<ft;st++)te=ae[st],ge?G&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,te.width,te.height,jt,xe,te.data):e.texImage2D(i.TEXTURE_2D,st,fe,te.width,te.height,0,jt,xe,te.data);b.generateMipmaps=!1}else ge?(Te&&e.texStorage2D(i.TEXTURE_2D,Ct,fe,Rt.width,Rt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt.width,Rt.height,jt,xe,Rt.data)):e.texImage2D(i.TEXTURE_2D,0,fe,Rt.width,Rt.height,0,jt,xe,Rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ge&&Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,fe,ae[0].width,ae[0].height,Rt.depth);for(let st=0,ft=ae.length;st<ft;st++)if(te=ae[st],b.format!==yi)if(jt!==null)if(ge){if(G)if(b.layerUpdates.size>0){let Ot=Jf(te.width,te.height,b.format,b.type);for(let Ft of b.layerUpdates){let Yt=te.data.subarray(Ft*Ot/te.data.BYTES_PER_ELEMENT,(Ft+1)*Ot/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,Ft,te.width,te.height,1,jt,Yt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,te.width,te.height,Rt.depth,jt,te.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,fe,te.width,te.height,Rt.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,te.width,te.height,Rt.depth,jt,xe,te.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,fe,te.width,te.height,Rt.depth,0,jt,xe,te.data)}else{ge&&Te&&e.texStorage2D(i.TEXTURE_2D,Ct,fe,ae[0].width,ae[0].height);for(let st=0,ft=ae.length;st<ft;st++)te=ae[st],b.format!==yi?jt!==null?ge?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,te.width,te.height,jt,te.data):e.compressedTexImage2D(i.TEXTURE_2D,st,fe,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?G&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,te.width,te.height,jt,xe,te.data):e.texImage2D(i.TEXTURE_2D,st,fe,te.width,te.height,0,jt,xe,te.data)}else if(b.isDataArrayTexture)if(ge){if(Te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,fe,Rt.width,Rt.height,Rt.depth),G)if(b.layerUpdates.size>0){let st=Jf(Rt.width,Rt.height,b.format,b.type);for(let ft of b.layerUpdates){let Ot=Rt.data.subarray(ft*st/Rt.data.BYTES_PER_ELEMENT,(ft+1)*st/Rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,Rt.width,Rt.height,1,jt,xe,Ot)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Rt.width,Rt.height,Rt.depth,jt,xe,Rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,Rt.width,Rt.height,Rt.depth,0,jt,xe,Rt.data);else if(b.isData3DTexture)ge?(Te&&e.texStorage3D(i.TEXTURE_3D,Ct,fe,Rt.width,Rt.height,Rt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Rt.width,Rt.height,Rt.depth,jt,xe,Rt.data)):e.texImage3D(i.TEXTURE_3D,0,fe,Rt.width,Rt.height,Rt.depth,0,jt,xe,Rt.data);else if(b.isFramebufferTexture){if(Te)if(ge)e.texStorage2D(i.TEXTURE_2D,Ct,fe,Rt.width,Rt.height);else{let st=Rt.width,ft=Rt.height;for(let Ot=0;Ot<Ct;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,fe,st,ft,0,jt,xe,null),st>>=1,ft>>=1}}else if(ae.length>0){if(ge&&Te){let st=ce(ae[0]);e.texStorage2D(i.TEXTURE_2D,Ct,fe,st.width,st.height)}for(let st=0,ft=ae.length;st<ft;st++)te=ae[st],ge?G&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,jt,xe,te):e.texImage2D(i.TEXTURE_2D,st,fe,jt,xe,te);b.generateMipmaps=!1}else if(ge){if(Te){let st=ce(Rt);e.texStorage2D(i.TEXTURE_2D,Ct,fe,st.width,st.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,jt,xe,Rt)}else e.texImage2D(i.TEXTURE_2D,0,fe,jt,xe,Rt);g(b)&&p(lt),ne.__version=yt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ut(I,b,X){if(b.image.length!==6)return;let lt=Me(I,b),wt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+X);let yt=n.get(wt);if(wt.version!==yt.__version||lt===!0){e.activeTexture(i.TEXTURE0+X);let ne=Xe.getPrimaries(Xe.workingColorSpace),Bt=b.colorSpace===is?null:Xe.getPrimaries(b.colorSpace),Wt=b.colorSpace===is||ne===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Se=b.isCompressedTexture||b.image[0].isCompressedTexture,Rt=b.image[0]&&b.image[0].isDataTexture,jt=[];for(let ft=0;ft<6;ft++)!Se&&!Rt?jt[ft]=E(b.image[ft],!0,s.maxCubemapSize):jt[ft]=Rt?b.image[ft].image:b.image[ft],jt[ft]=De(b,jt[ft]);let xe=jt[0],fe=r.convert(b.format,b.colorSpace),te=r.convert(b.type),ae=w(b.internalFormat,fe,te,b.colorSpace),ge=b.isVideoTexture!==!0,Te=yt.__version===void 0||lt===!0,G=wt.dataReady,Ct=f(b,xe);Vt(i.TEXTURE_CUBE_MAP,b);let st;if(Se){ge&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ae,xe.width,xe.height);for(let ft=0;ft<6;ft++){st=jt[ft].mipmaps;for(let Ot=0;Ot<st.length;Ot++){let Ft=st[Ot];b.format!==yi?fe!==null?ge?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,0,0,Ft.width,Ft.height,fe,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,ae,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,0,0,Ft.width,Ft.height,fe,te,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot,ae,Ft.width,Ft.height,0,fe,te,Ft.data)}}}else{if(st=b.mipmaps,ge&&Te){st.length>0&&Ct++;let ft=ce(jt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,ae,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Rt){ge?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,jt[ft].width,jt[ft].height,fe,te,jt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,jt[ft].width,jt[ft].height,0,fe,te,jt[ft].data);for(let Ot=0;Ot<st.length;Ot++){let Yt=st[Ot].image[ft].image;ge?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,0,0,Yt.width,Yt.height,fe,te,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,ae,Yt.width,Yt.height,0,fe,te,Yt.data)}}else{ge?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,fe,te,jt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,ae,fe,te,jt[ft]);for(let Ot=0;Ot<st.length;Ot++){let Ft=st[Ot];ge?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,0,0,fe,te,Ft.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ot+1,ae,fe,te,Ft.image[ft])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),yt.__version=wt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function bt(I,b,X,lt,wt,yt){let ne=r.convert(X.format,X.colorSpace),Bt=r.convert(X.type),Wt=w(X.internalFormat,ne,Bt,X.colorSpace);if(!n.get(b).__hasExternalTextures){let Rt=Math.max(1,b.width>>yt),jt=Math.max(1,b.height>>yt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,yt,Wt,Rt,jt,b.depth,0,ne,Bt,null):e.texImage2D(wt,yt,Wt,Rt,jt,0,ne,Bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Qt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,wt,n.get(X).__webglTexture,0,Dt(b)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,wt,n.get(X).__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(I,b,X){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let lt=b.depthTexture,wt=lt&&lt.isDepthTexture?lt.type:null,yt=v(b.stencilBuffer,wt),ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=Dt(b);Qt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,yt,b.width,b.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,I)}else{let lt=b.textures;for(let wt=0;wt<lt.length;wt++){let yt=lt[wt],ne=r.convert(yt.format,yt.colorSpace),Bt=r.convert(yt.type),Wt=w(yt.internalFormat,ne,Bt,yt.colorSpace),Se=Dt(b);X&&Qt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Wt,b.width,b.height):Qt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,Wt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(I,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),$(b.depthTexture,0);let lt=n.get(b.depthTexture).__webglTexture,wt=Dt(b);if(b.depthTexture.format===ir)Qt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(b.depthTexture.format===hr)Qt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Et(I){let b=n.get(I),X=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let lt=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){let wt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",wt)};lt.addEventListener("dispose",wt),b.__depthDisposeCallback=wt}b.__boundDepthTexture=lt}if(I.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Q(b.__webglFramebuffer,I)}else if(X){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=i.createRenderbuffer(),Ut(b.__webglDepthbuffer[lt],I,!1);else{let wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,yt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ut(b.__webglDepthbuffer,I,!1);else{let lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(I,b,X){let lt=n.get(I);b!==void 0&&bt(lt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Et(I)}function _t(I){let b=I.texture,X=n.get(I),lt=n.get(b);I.addEventListener("dispose",x);let wt=I.textures,yt=I.isWebGLCubeRenderTarget===!0,ne=wt.length>1;if(ne||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,o.memory.textures++),yt){X.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[Bt]=[];for(let Wt=0;Wt<b.mipmaps.length;Wt++)X.__webglFramebuffer[Bt][Wt]=i.createFramebuffer()}else X.__webglFramebuffer[Bt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Bt=0;Bt<b.mipmaps.length;Bt++)X.__webglFramebuffer[Bt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ne)for(let Bt=0,Wt=wt.length;Bt<Wt;Bt++){let Se=n.get(wt[Bt]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Qt(I)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Bt=0;Bt<wt.length;Bt++){let Wt=wt[Bt];X.__webglColorRenderbuffer[Bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Bt]);let Se=r.convert(Wt.format,Wt.colorSpace),Rt=r.convert(Wt.type),jt=w(Wt.internalFormat,Se,Rt,Wt.colorSpace,I.isXRRenderTarget===!0),xe=Dt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,jt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,X.__webglColorRenderbuffer[Bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ut(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Vt(i.TEXTURE_CUBE_MAP,b);for(let Bt=0;Bt<6;Bt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)bt(X.__webglFramebuffer[Bt][Wt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Wt);else bt(X.__webglFramebuffer[Bt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);g(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ne){for(let Bt=0,Wt=wt.length;Bt<Wt;Bt++){let Se=wt[Bt],Rt=n.get(Se);e.bindTexture(i.TEXTURE_2D,Rt.__webglTexture),Vt(i.TEXTURE_2D,Se),bt(X.__webglFramebuffer,I,Se,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,0),g(Se)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Bt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Bt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Bt,lt.__webglTexture),Vt(Bt,b),b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)bt(X.__webglFramebuffer[Wt],I,b,i.COLOR_ATTACHMENT0,Bt,Wt);else bt(X.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,Bt,0);g(b)&&p(Bt),e.unbindTexture()}I.depthBuffer&&Et(I)}function Nt(I){let b=I.textures;for(let X=0,lt=b.length;X<lt;X++){let wt=b[X];if(g(wt)){let yt=I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,ne=n.get(wt).__webglTexture;e.bindTexture(yt,ne),p(yt),e.unbindTexture()}}}let zt=[],O=[];function ie(I){if(I.samples>0){if(Qt(I)===!1){let b=I.textures,X=I.width,lt=I.height,wt=i.COLOR_BUFFER_BIT,yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(I),Bt=b.length>1;if(Bt)for(let Wt=0;Wt<b.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let Wt=0;Wt<b.length;Wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),Bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Wt]);let Se=n.get(b[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,X,lt,0,0,X,lt,wt,i.NEAREST),c===!0&&(zt.length=0,O.length=0,zt.push(i.COLOR_ATTACHMENT0+Wt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(zt.push(yt),O.push(yt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Bt)for(let Wt=0;Wt<b.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Wt]);let Se=n.get(b[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,Se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Dt(I){return Math.min(s.maxSamples,I.samples)}function Qt(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function De(I,b){let X=I.colorSpace,lt=I.format,wt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==fs&&X!==is&&(Xe.getTransfer(X)===cn?(lt!==yi||wt!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function ce(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=S,this.setTexture2D=$,this.setTexture2DArray=j,this.setTexture3D=W,this.setTextureCube=pt,this.rebindTextures=Tt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Qt}function By(i,t){function e(n,s=is){let r,o=Xe.getTransfer(s);if(n===Oi)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===du)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fu)return i.BYTE;if(n===uu)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Kl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===Qr)return i.HALF_FLOAT;if(n===pu)return i.ALPHA;if(n===mu)return i.RGB;if(n===yi)return i.RGBA;if(n===gu)return i.LUMINANCE;if(n===xu)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===th)return i.RED;if(n===eh)return i.RED_INTEGER;if(n===yu)return i.RG;if(n===nh)return i.RG_INTEGER;if(n===ih)return i.RGBA_INTEGER;if(n===zo||n===Oo||n===Bo||n===Fo)if(o===cn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Nc||n===zc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===kc||n===Gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fc||n===kc)return o===cn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vc||n===Wc||n===Yc||n===Xc||n===qc||n===Zc||n===$c||n===Jc||n===Kc||n===Qc||n===jc||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jc)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===el)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return o===cn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===il||n===sl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===cn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mu||n===rl||n===ol||n===al)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ko)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Sl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Gt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fy={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let E of t.hand.values()){let g=e.getJointPose(E,n),p=this._getHandJoint(l,E);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Fy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Zn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $n({vertexShader:ky,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new V(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wl=class extends as{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,m=null,_=null,E=new Tl,g=e.getContextAttributes(),p=null,w=null,v=[],f=[],P=new Jt,x=null,A=new On;A.layers.enable(1),A.viewport=new nn;let H=new On;H.layers.enable(2),H.viewport=new nn;let q=[A,H],y=new Sl;y.layers.enable(1),y.layers.enable(2);let S=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let bt=v[ut];return bt===void 0&&(bt=new Wr,v[ut]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(ut){let bt=v[ut];return bt===void 0&&(bt=new Wr,v[ut]=bt),bt.getGripSpace()},this.getHand=function(ut){let bt=v[ut];return bt===void 0&&(bt=new Wr,v[ut]=bt),bt.getHandSpace()};function Z(ut){let bt=f.indexOf(ut.inputSource);if(bt===-1)return;let Ut=v[bt];Ut!==void 0&&(Ut.update(ut.inputSource,ut.frame,l||o),Ut.dispatchEvent({type:ut.type,data:ut.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",j);for(let ut=0;ut<v.length;ut++){let bt=f[ut];bt!==null&&(f[ut]=null,v[ut].disconnect(bt))}S=null,Y=null,E.reset(),t.setRenderTarget(p),m=null,d=null,u=null,s=null,w=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ut){l=ut},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let bt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Bi(m.framebufferWidth,m.framebufferHeight,{format:yi,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let bt=null,Ut=null,Q=null;g.depth&&(Q=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=g.stencil?hr:ir,Ut=g.stencil?lr:ws);let Et={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Bi(d.textureWidth,d.textureHeight,{format:yi,type:Oi,depthTexture:new ra(d.textureWidth,d.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function j(ut){for(let bt=0;bt<ut.removed.length;bt++){let Ut=ut.removed[bt],Q=f.indexOf(Ut);Q>=0&&(f[Q]=null,v[Q].disconnect(Ut))}for(let bt=0;bt<ut.added.length;bt++){let Ut=ut.added[bt],Q=f.indexOf(Ut);if(Q===-1){for(let Tt=0;Tt<v.length;Tt++)if(Tt>=f.length){f.push(Ut),Q=Tt;break}else if(f[Tt]===null){f[Tt]=Ut,Q=Tt;break}if(Q===-1)break}let Et=v[Q];Et&&Et.connect(Ut)}}let W=new L,pt=new L;function ot(ut,bt,Ut){W.setFromMatrixPosition(bt.matrixWorld),pt.setFromMatrixPosition(Ut.matrixWorld);let Q=W.distanceTo(pt),Et=bt.projectionMatrix.elements,Tt=Ut.projectionMatrix.elements,_t=Et[14]/(Et[10]-1),Nt=Et[14]/(Et[10]+1),zt=(Et[9]+1)/Et[5],O=(Et[9]-1)/Et[5],ie=(Et[8]-1)/Et[0],Dt=(Tt[8]+1)/Tt[0],Qt=_t*ie,ht=_t*Dt,De=Q/(-ie+Dt),ce=De*-ie;if(bt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(ce),ut.translateZ(De),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),Et[10]===-1)ut.projectionMatrix.copy(bt.projectionMatrix),ut.projectionMatrixInverse.copy(bt.projectionMatrixInverse);else{let I=_t+De,b=Nt+De,X=Qt-ce,lt=ht+(Q-ce),wt=zt*Nt/b*I,yt=O*Nt/b*I;ut.projectionMatrix.makePerspective(X,lt,wt,yt,I,b),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function St(ut,bt){bt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(bt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let bt=ut.near,Ut=ut.far;E.texture!==null&&(E.depthNear>0&&(bt=E.depthNear),E.depthFar>0&&(Ut=E.depthFar)),y.near=H.near=A.near=bt,y.far=H.far=A.far=Ut,(S!==y.near||Y!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),S=y.near,Y=y.far);let Q=ut.parent,Et=y.cameras;St(y,Q);for(let Tt=0;Tt<Et.length;Tt++)St(Et[Tt],Q);Et.length===2?ot(y,A,H):y.projectionMatrix.copy(A.projectionMatrix),Lt(ut,y,Q)};function Lt(ut,bt,Ut){Ut===null?ut.matrix.copy(bt.matrixWorld):(ut.matrix.copy(Ut.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(bt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(bt.projectionMatrix),ut.projectionMatrixInverse.copy(bt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=Zr*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(ut){c=ut,d!==null&&(d.fixedFoveation=ut),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ut)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(y)};let Vt=null;function Me(ut,bt){if(h=bt.getViewerPose(l||o),_=bt,h!==null){let Ut=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Q=!1;Ut.length!==y.cameras.length&&(y.cameras.length=0,Q=!0);for(let Tt=0;Tt<Ut.length;Tt++){let _t=Ut[Tt],Nt=null;if(m!==null)Nt=m.getViewport(_t);else{let O=u.getViewSubImage(d,_t);Nt=O.viewport,Tt===0&&(t.setRenderTargetTextures(w,O.colorTexture,d.ignoreDepthValues?void 0:O.depthStencilTexture),t.setRenderTarget(w))}let zt=q[Tt];zt===void 0&&(zt=new On,zt.layers.enable(Tt),zt.viewport=new nn,q[Tt]=zt),zt.matrix.fromArray(_t.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(_t.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),Tt===0&&(y.matrix.copy(zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Q===!0&&y.cameras.push(zt)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Tt=u.getDepthInformation(Ut[0]);Tt&&Tt.isValid&&Tt.texture&&E.init(t,Tt,s.renderState)}}for(let Ut=0;Ut<v.length;Ut++){let Q=f[Ut],Et=v[Ut];Q!==null&&Et!==void 0&&Et.update(Q,bt,l||o)}Vt&&Vt(ut,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),_=null}let Zt=new bu;Zt.setAnimationLoop(Me),this.setAnimationLoop=function(ut){Vt=ut},this.dispose=function(){}}},Ms=new oi,Vy=new $e;function Wy(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,wu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,v,f){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,f)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),E(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,w,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=t.get(p),v=w.envMap,f=w.envMapRotation;v&&(g.envMap.value=v,Ms.copy(f),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),g.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(Ms)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,w,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function E(g,p){let w=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yy(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let f=v.program;n.uniformBlockBinding(w,f)}function l(w,v){let f=s[w.id];f===void 0&&(_(w),f=h(w),s[w.id]=f,w.addEventListener("dispose",g));let P=v.program;n.updateUBOMapping(w,P);let x=t.render.frame;r[w.id]!==x&&(d(w),r[w.id]=x)}function h(w){let v=u();w.__bindingPointIndex=v;let f=i.createBuffer(),P=w.__size,x=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,f),i.bufferData(i.UNIFORM_BUFFER,P,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,f),f}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=s[w.id],f=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let x=0,A=f.length;x<A;x++){let H=Array.isArray(f[x])?f[x]:[f[x]];for(let q=0,y=H.length;q<y;q++){let S=H[q];if(m(S,x,q,P)===!0){let Y=S.__offset,Z=Array.isArray(S.value)?S.value:[S.value],$=0;for(let j=0;j<Z.length;j++){let W=Z[j],pt=E(W);typeof W=="number"||typeof W=="boolean"?(S.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,Y+$,S.__data)):W.isMatrix3?(S.__data[0]=W.elements[0],S.__data[1]=W.elements[1],S.__data[2]=W.elements[2],S.__data[3]=0,S.__data[4]=W.elements[3],S.__data[5]=W.elements[4],S.__data[6]=W.elements[5],S.__data[7]=0,S.__data[8]=W.elements[6],S.__data[9]=W.elements[7],S.__data[10]=W.elements[8],S.__data[11]=0):(W.toArray(S.__data,$),$+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,v,f,P){let x=w.value,A=v+"_"+f;if(P[A]===void 0)return typeof x=="number"||typeof x=="boolean"?P[A]=x:P[A]=x.clone(),!0;{let H=P[A];if(typeof x=="number"||typeof x=="boolean"){if(H!==x)return P[A]=x,!0}else if(H.equals(x)===!1)return H.copy(x),!0}return!1}function _(w){let v=w.uniforms,f=0,P=16;for(let A=0,H=v.length;A<H;A++){let q=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,S=q.length;y<S;y++){let Y=q[y],Z=Array.isArray(Y.value)?Y.value:[Y.value];for(let $=0,j=Z.length;$<j;$++){let W=Z[$],pt=E(W),ot=f%P,St=ot%pt.boundary,Lt=ot+St;f+=St,Lt!==0&&P-Lt<pt.storage&&(f+=P-Lt),Y.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=f,f+=pt.storage}}}let x=f%P;return x>0&&(f+=P-x),w.__size=f,w.__cache={},this}function E(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function g(w){let v=w.target;v.removeEventListener("dispose",g);let f=o.indexOf(v.__bindingPointIndex);o.splice(f,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var oa=class{constructor(t={}){let{canvas:e=Zp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),E=null,g=null,p=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=os,this.toneMappingExposure=1;let v=this,f=!1,P=0,x=0,A=null,H=-1,q=null,y=new nn,S=new nn,Y=null,Z=new It(0),$=0,j=e.width,W=e.height,pt=1,ot=null,St=null,Lt=new nn(0,0,j,W),Vt=new nn(0,0,j,W),Me=!1,Zt=new $r,ut=!1,bt=!1,Ut=new $e,Q=new $e,Et=new L,Tt=new nn,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function zt(){return A===null?pt:1}let O=n;function ie(D,J){return e.getContext(D,J)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Zl}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),O===null){let J="webgl2";if(O=ie(J,D),O===null)throw ie(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Dt,Qt,ht,De,ce,I,b,X,lt,wt,yt,ne,Bt,Wt,Se,Rt,jt,xe,fe,te,ae,ge,Te,G;function Ct(){Dt=new ax(O),Dt.init(),ge=new By(O,Dt),Qt=new ex(O,Dt,t,ge),ht=new Ny(O),Qt.reverseDepthBuffer&&ht.buffers.depth.setReversed(!0),De=new hx(O),ce=new Sy,I=new Oy(O,Dt,ht,ce,Qt,ge,De),b=new ix(v),X=new ox(v),lt=new x0(O),Te=new jg(O,lt),wt=new cx(O,lt,De,Te),yt=new ux(O,wt,lt,De),fe=new fx(O,Qt,I),Rt=new nx(ce),ne=new vy(v,b,X,Dt,Qt,Te,Rt),Bt=new Wy(v,ce),Wt=new wy,Se=new Iy(Dt),xe=new Qg(v,b,X,ht,yt,d,c),jt=new Uy(v,yt,Qt),G=new Yy(O,De,Qt,ht),te=new tx(O,Dt,De),ae=new lx(O,Dt,De),De.programs=ne.programs,v.capabilities=Qt,v.extensions=Dt,v.properties=ce,v.renderLists=Wt,v.shadowMap=jt,v.state=ht,v.info=De}Ct();let st=new wl(v,O);this.xr=st,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=Dt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Dt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(D){D!==void 0&&(pt=D,this.setSize(j,W,!1))},this.getSize=function(D){return D.set(j,W)},this.setSize=function(D,J,at=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=D,W=J,e.width=Math.floor(D*pt),e.height=Math.floor(J*pt),at===!0&&(e.style.width=D+"px",e.style.height=J+"px"),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(j*pt,W*pt).floor()},this.setDrawingBufferSize=function(D,J,at){j=D,W=J,pt=at,e.width=Math.floor(D*at),e.height=Math.floor(J*at),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(y)},this.getViewport=function(D){return D.copy(Lt)},this.setViewport=function(D,J,at,ct){D.isVector4?Lt.set(D.x,D.y,D.z,D.w):Lt.set(D,J,at,ct),ht.viewport(y.copy(Lt).multiplyScalar(pt).round())},this.getScissor=function(D){return D.copy(Vt)},this.setScissor=function(D,J,at,ct){D.isVector4?Vt.set(D.x,D.y,D.z,D.w):Vt.set(D,J,at,ct),ht.scissor(S.copy(Vt).multiplyScalar(pt).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(D){ht.setScissorTest(Me=D)},this.setOpaqueSort=function(D){ot=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor.apply(xe,arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha.apply(xe,arguments)},this.clear=function(D=!0,J=!0,at=!0){let ct=0;if(D){let K=!1;if(A!==null){let Ht=A.texture.format;K=Ht===ih||Ht===nh||Ht===eh}if(K){let Ht=A.texture.type,Kt=Ht===Oi||Ht===ws||Ht===qr||Ht===lr||Ht===Ql||Ht===jl,se=xe.getClearColor(),le=xe.getClearAlpha(),_e=se.r,Ee=se.g,M=se.b;Kt?(m[0]=_e,m[1]=Ee,m[2]=M,m[3]=le,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=_e,_[1]=Ee,_[2]=M,_[3]=le,O.clearBufferiv(O.COLOR,0,_))}else ct|=O.COLOR_BUFFER_BIT}J&&(ct|=O.DEPTH_BUFFER_BIT,O.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),at&&(ct|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),Wt.dispose(),Se.dispose(),ce.dispose(),b.dispose(),X.dispose(),yt.dispose(),Te.dispose(),G.dispose(),ne.dispose(),st.dispose(),st.removeEventListener("sessionstart",it),st.removeEventListener("sessionend",rt),Mt.stop()};function ft(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),f=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),f=!1;let D=De.autoReset,J=jt.enabled,at=jt.autoUpdate,ct=jt.needsUpdate,K=jt.type;Ct(),De.autoReset=D,jt.enabled=J,jt.autoUpdate=at,jt.needsUpdate=ct,jt.type=K}function Ft(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Yt(D){let J=D.target;J.removeEventListener("dispose",Yt),Ue(J)}function Ue(D){sn(D),ce.remove(D)}function sn(D){let J=ce.get(D).programs;J!==void 0&&(J.forEach(function(at){ne.releaseProgram(at)}),D.isShaderMaterial&&ne.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,at,ct,K,Ht){J===null&&(J=_t);let Kt=K.isMesh&&K.matrixWorld.determinant()<0,se=tn(D,J,at,ct,K);ht.setMaterial(ct,Kt);let le=at.index,_e=1;if(ct.wireframe===!0){if(le=wt.getWireframeAttribute(at),le===void 0)return;_e=2}let Ee=at.drawRange,M=at.attributes.position,R=Ee.start*_e,T=(Ee.start+Ee.count)*_e;Ht!==null&&(R=Math.max(R,Ht.start*_e),T=Math.min(T,(Ht.start+Ht.count)*_e)),le!==null?(R=Math.max(R,0),T=Math.min(T,le.count)):M!=null&&(R=Math.max(R,0),T=Math.min(T,M.count));let U=T-R;if(U<0||U===1/0)return;Te.setup(K,ct,se,at,le);let N,B=te;if(le!==null&&(N=lt.get(le),B=ae,B.setIndex(N)),K.isMesh)ct.wireframe===!0?(ht.setLineWidth(ct.wireframeLinewidth*zt()),B.setMode(O.LINES)):B.setMode(O.TRIANGLES);else if(K.isLine){let k=ct.linewidth;k===void 0&&(k=1),ht.setLineWidth(k*zt()),K.isLineSegments?B.setMode(O.LINES):K.isLineLoop?B.setMode(O.LINE_LOOP):B.setMode(O.LINE_STRIP)}else K.isPoints?B.setMode(O.POINTS):K.isSprite&&B.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)B.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))B.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let k=K._multiDrawStarts,C=K._multiDrawCounts,z=K._multiDrawCount,F=le?lt.get(le).bytesPerElement:1,nt=ce.get(ct).currentProgram.getUniforms();for(let et=0;et<z;et++)nt.setValue(O,"_gl_DrawID",et),B.render(k[et]/F,C[et])}else if(K.isInstancedMesh)B.renderInstances(R,U,K.count);else if(at.isInstancedBufferGeometry){let k=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,C=Math.min(at.instanceCount,k);B.renderInstances(R,U,C)}else B.render(R,U)};function ue(D,J,at){D.transparent===!0&&D.side===Ze&&D.forceSinglePass===!1?(D.side=vn,D.needsUpdate=!0,re(D,J,at),D.side=Mi,D.needsUpdate=!0,re(D,J,at),D.side=Ze):re(D,J,at)}this.compile=function(D,J,at=null){at===null&&(at=D),g=Se.get(at),g.init(J),w.push(g),at.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),D!==at&&D.traverseVisible(function(K){K.isLight&&K.layers.test(J.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();let ct=new Set;return D.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ht=K.material;if(Ht)if(Array.isArray(Ht))for(let Kt=0;Kt<Ht.length;Kt++){let se=Ht[Kt];ue(se,at,K),ct.add(se)}else ue(Ht,at,K),ct.add(Ht)}),w.pop(),g=null,ct},this.compileAsync=function(D,J,at=null){let ct=this.compile(D,J,at);return new Promise(K=>{function Ht(){if(ct.forEach(function(Kt){ce.get(Kt).currentProgram.isReady()&&ct.delete(Kt)}),ct.size===0){K(D);return}setTimeout(Ht,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let He=null;function je(D){He&&He(D)}function it(){Mt.stop()}function rt(){Mt.start()}let Mt=new bu;Mt.setAnimationLoop(je),typeof self!="undefined"&&Mt.setContext(self),this.setAnimationLoop=function(D){He=D,st.setAnimationLoop(D),D===null?Mt.stop():Mt.start()},st.addEventListener("sessionstart",it),st.addEventListener("sessionend",rt),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(J),J=st.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,J,A),g=Se.get(D,w.length),g.init(J),w.push(g),Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Zt.setFromProjectionMatrix(Q),bt=this.localClippingEnabled,ut=Rt.init(this.clippingPlanes,bt),E=Wt.get(D,p.length),E.init(),p.push(E),st.enabled===!0&&st.isPresenting===!0){let Ht=v.xr.getDepthSensingMesh();Ht!==null&&kt(Ht,J,-1/0,v.sortObjects)}kt(D,J,0,v.sortObjects),E.finish(),v.sortObjects===!0&&E.sort(ot,St),Nt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Nt&&xe.addToRenderList(E,D),this.info.render.frame++,ut===!0&&Rt.beginShadows();let at=g.state.shadowsArray;jt.render(at,D,J),ut===!0&&Rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=E.opaque,K=E.transmissive;if(g.setupLights(),J.isArrayCamera){let Ht=J.cameras;if(K.length>0)for(let Kt=0,se=Ht.length;Kt<se;Kt++){let le=Ht[Kt];mt(ct,K,D,le)}Nt&&xe.render(D);for(let Kt=0,se=Ht.length;Kt<se;Kt++){let le=Ht[Kt];vt(E,D,le,le.viewport)}}else K.length>0&&mt(ct,K,D,J),Nt&&xe.render(D),vt(E,D,J);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(v,D,J),Te.resetDefaultState(),H=-1,q=null,w.pop(),w.length>0?(g=w[w.length-1],ut===!0&&Rt.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?E=p[p.length-1]:E=null};function kt(D,J,at,ct){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)at=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)g.pushLight(D),D.castShadow&&g.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Zt.intersectsSprite(D)){ct&&Tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Q);let Kt=yt.update(D),se=D.material;se.visible&&E.push(D,Kt,se,at,Tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Zt.intersectsObject(D))){let Kt=yt.update(D),se=D.material;if(ct&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Tt.copy(D.boundingSphere.center)):(Kt.boundingSphere===null&&Kt.computeBoundingSphere(),Tt.copy(Kt.boundingSphere.center)),Tt.applyMatrix4(D.matrixWorld).applyMatrix4(Q)),Array.isArray(se)){let le=Kt.groups;for(let _e=0,Ee=le.length;_e<Ee;_e++){let M=le[_e],R=se[M.materialIndex];R&&R.visible&&E.push(D,Kt,R,at,Tt.z,M)}}else se.visible&&E.push(D,Kt,se,at,Tt.z,null)}}let Ht=D.children;for(let Kt=0,se=Ht.length;Kt<se;Kt++)kt(Ht[Kt],J,at,ct)}function vt(D,J,at,ct){let K=D.opaque,Ht=D.transmissive,Kt=D.transparent;g.setupLightsView(at),ut===!0&&Rt.setGlobalState(v.clippingPlanes,at),ct&&ht.viewport(y.copy(ct)),K.length>0&&Pt(K,J,at),Ht.length>0&&Pt(Ht,J,at),Kt.length>0&&Pt(Kt,J,at),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function mt(D,J,at,ct){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ct.id]===void 0&&(g.state.transmissionRenderTarget[ct.id]=new Bi(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?Qr:Oi,minFilter:Ts,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xe.workingColorSpace}));let Ht=g.state.transmissionRenderTarget[ct.id],Kt=ct.viewport||y;Ht.setSize(Kt.z,Kt.w);let se=v.getRenderTarget();v.setRenderTarget(Ht),v.getClearColor(Z),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),Nt&&xe.render(at);let le=v.toneMapping;v.toneMapping=os;let _e=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),g.setupLightsView(ct),ut===!0&&Rt.setGlobalState(v.clippingPlanes,ct),Pt(D,at,ct),I.updateMultisampleRenderTarget(Ht),I.updateRenderTargetMipmap(Ht),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let M=0,R=J.length;M<R;M++){let T=J[M],U=T.object,N=T.geometry,B=T.material,k=T.group;if(B.side===Ze&&U.layers.test(ct.layers)){let C=B.side;B.side=vn,B.needsUpdate=!0,de(U,at,ct,N,B,k),B.side=C,B.needsUpdate=!0,Ee=!0}}Ee===!0&&(I.updateMultisampleRenderTarget(Ht),I.updateRenderTargetMipmap(Ht))}v.setRenderTarget(se),v.setClearColor(Z,$),_e!==void 0&&(ct.viewport=_e),v.toneMapping=le}function Pt(D,J,at){let ct=J.isScene===!0?J.overrideMaterial:null;for(let K=0,Ht=D.length;K<Ht;K++){let Kt=D[K],se=Kt.object,le=Kt.geometry,_e=ct===null?Kt.material:ct,Ee=Kt.group;se.layers.test(at.layers)&&de(se,J,at,le,_e,Ee)}}function de(D,J,at,ct,K,Ht){D.onBeforeRender(v,J,at,ct,K,Ht),D.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),K.onBeforeRender(v,J,at,ct,D,Ht),K.transparent===!0&&K.side===Ze&&K.forceSinglePass===!1?(K.side=vn,K.needsUpdate=!0,v.renderBufferDirect(at,J,ct,K,D,Ht),K.side=Mi,K.needsUpdate=!0,v.renderBufferDirect(at,J,ct,K,D,Ht),K.side=Ze):v.renderBufferDirect(at,J,ct,K,D,Ht),D.onAfterRender(v,J,at,ct,K,Ht)}function re(D,J,at){J.isScene!==!0&&(J=_t);let ct=ce.get(D),K=g.state.lights,Ht=g.state.shadowsArray,Kt=K.state.version,se=ne.getParameters(D,K.state,Ht,J,at),le=ne.getProgramCacheKey(se),_e=ct.programs;ct.environment=D.isMeshStandardMaterial?J.environment:null,ct.fog=J.fog,ct.envMap=(D.isMeshStandardMaterial?X:b).get(D.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,_e===void 0&&(D.addEventListener("dispose",Yt),_e=new Map,ct.programs=_e);let Ee=_e.get(le);if(Ee!==void 0){if(ct.currentProgram===Ee&&ct.lightsStateVersion===Kt)return Be(D,se),Ee}else se.uniforms=ne.getUniforms(D),D.onBeforeCompile(se,v),Ee=ne.acquireProgram(se,le),_e.set(le,Ee),ct.uniforms=se.uniforms;let M=ct.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(M.clippingPlanes=Rt.uniform),Be(D,se),ct.needsLights=Ji(D),ct.lightsStateVersion=Kt,ct.needsLights&&(M.ambientLightColor.value=K.state.ambient,M.lightProbe.value=K.state.probe,M.directionalLights.value=K.state.directional,M.directionalLightShadows.value=K.state.directionalShadow,M.spotLights.value=K.state.spot,M.spotLightShadows.value=K.state.spotShadow,M.rectAreaLights.value=K.state.rectArea,M.ltc_1.value=K.state.rectAreaLTC1,M.ltc_2.value=K.state.rectAreaLTC2,M.pointLights.value=K.state.point,M.pointLightShadows.value=K.state.pointShadow,M.hemisphereLights.value=K.state.hemi,M.directionalShadowMap.value=K.state.directionalShadowMap,M.directionalShadowMatrix.value=K.state.directionalShadowMatrix,M.spotShadowMap.value=K.state.spotShadowMap,M.spotLightMatrix.value=K.state.spotLightMatrix,M.spotLightMap.value=K.state.spotLightMap,M.pointShadowMap.value=K.state.pointShadowMap,M.pointShadowMatrix.value=K.state.pointShadowMatrix),ct.currentProgram=Ee,ct.uniformsList=null,Ee}function Fe(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=rr.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Be(D,J){let at=ce.get(D);at.outputColorSpace=J.outputColorSpace,at.batching=J.batching,at.batchingColor=J.batchingColor,at.instancing=J.instancing,at.instancingColor=J.instancingColor,at.instancingMorph=J.instancingMorph,at.skinning=J.skinning,at.morphTargets=J.morphTargets,at.morphNormals=J.morphNormals,at.morphColors=J.morphColors,at.morphTargetsCount=J.morphTargetsCount,at.numClippingPlanes=J.numClippingPlanes,at.numIntersection=J.numClipIntersection,at.vertexAlphas=J.vertexAlphas,at.vertexTangents=J.vertexTangents,at.toneMapping=J.toneMapping}function tn(D,J,at,ct,K){J.isScene!==!0&&(J=_t),I.resetTextureUnits();let Ht=J.fog,Kt=ct.isMeshStandardMaterial?J.environment:null,se=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:fs,le=(ct.isMeshStandardMaterial?X:b).get(ct.envMap||Kt),_e=ct.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Ee=!!at.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),M=!!at.morphAttributes.position,R=!!at.morphAttributes.normal,T=!!at.morphAttributes.color,U=os;ct.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(U=v.toneMapping);let N=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,B=N!==void 0?N.length:0,k=ce.get(ct),C=g.state.lights;if(ut===!0&&(bt===!0||D!==q)){let dt=D===q&&ct.id===H;Rt.setState(ct,D,dt)}let z=!1;ct.version===k.__version?(k.needsLights&&k.lightsStateVersion!==C.state.version||k.outputColorSpace!==se||K.isBatchedMesh&&k.batching===!1||!K.isBatchedMesh&&k.batching===!0||K.isBatchedMesh&&k.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&k.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&k.instancing===!1||!K.isInstancedMesh&&k.instancing===!0||K.isSkinnedMesh&&k.skinning===!1||!K.isSkinnedMesh&&k.skinning===!0||K.isInstancedMesh&&k.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&k.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&k.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&k.instancingMorph===!1&&K.morphTexture!==null||k.envMap!==le||ct.fog===!0&&k.fog!==Ht||k.numClippingPlanes!==void 0&&(k.numClippingPlanes!==Rt.numPlanes||k.numIntersection!==Rt.numIntersection)||k.vertexAlphas!==_e||k.vertexTangents!==Ee||k.morphTargets!==M||k.morphNormals!==R||k.morphColors!==T||k.toneMapping!==U||k.morphTargetsCount!==B)&&(z=!0):(z=!0,k.__version=ct.version);let F=k.currentProgram;z===!0&&(F=re(ct,J,K));let nt=!1,et=!1,gt=!1,tt=F.getUniforms(),xt=k.uniforms;if(ht.useProgram(F.program)&&(nt=!0,et=!0,gt=!0),ct.id!==H&&(H=ct.id,et=!0),nt||q!==D){Qt.reverseDepthBuffer?(Ut.copy(D.projectionMatrix),Jp(Ut),Kp(Ut),tt.setValue(O,"projectionMatrix",Ut)):tt.setValue(O,"projectionMatrix",D.projectionMatrix),tt.setValue(O,"viewMatrix",D.matrixWorldInverse);let dt=tt.map.cameraPosition;dt!==void 0&&dt.setValue(O,Et.setFromMatrixPosition(D.matrixWorld)),Qt.logarithmicDepthBuffer&&tt.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&tt.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),q!==D&&(q=D,et=!0,gt=!0)}if(K.isSkinnedMesh){tt.setOptional(O,K,"bindMatrix"),tt.setOptional(O,K,"bindMatrixInverse");let dt=K.skeleton;dt&&(dt.boneTexture===null&&dt.computeBoneTexture(),tt.setValue(O,"boneTexture",dt.boneTexture,I))}K.isBatchedMesh&&(tt.setOptional(O,K,"batchingTexture"),tt.setValue(O,"batchingTexture",K._matricesTexture,I),tt.setOptional(O,K,"batchingIdTexture"),tt.setValue(O,"batchingIdTexture",K._indirectTexture,I),tt.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&tt.setValue(O,"batchingColorTexture",K._colorsTexture,I));let At=at.morphAttributes;if((At.position!==void 0||At.normal!==void 0||At.color!==void 0)&&fe.update(K,at,F),(et||k.receiveShadow!==K.receiveShadow)&&(k.receiveShadow=K.receiveShadow,tt.setValue(O,"receiveShadow",K.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(xt.envMap.value=le,xt.flipEnvMap.value=le.isCubeTexture&&le.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&J.environment!==null&&(xt.envMapIntensity.value=J.environmentIntensity),et&&(tt.setValue(O,"toneMappingExposure",v.toneMappingExposure),k.needsLights&&Ne(xt,gt),Ht&&ct.fog===!0&&Bt.refreshFogUniforms(xt,Ht),Bt.refreshMaterialUniforms(xt,ct,pt,W,g.state.transmissionRenderTarget[D.id]),rr.upload(O,Fe(k),xt,I)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(rr.upload(O,Fe(k),xt,I),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&tt.setValue(O,"center",K.center),tt.setValue(O,"modelViewMatrix",K.modelViewMatrix),tt.setValue(O,"normalMatrix",K.normalMatrix),tt.setValue(O,"modelMatrix",K.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let dt=ct.uniformsGroups;for(let oe=0,ke=dt.length;oe<ke;oe++){let ve=dt[oe];G.update(ve,F),G.bind(ve,F)}}return F}function Ne(D,J){D.ambientLightColor.needsUpdate=J,D.lightProbe.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function Ji(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,J,at){ce.get(D.texture).__webglTexture=J,ce.get(D.depthTexture).__webglTexture=at;let ct=ce.get(D);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=at===void 0,ct.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,J){let at=ce.get(D);at.__webglFramebuffer=J,at.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,at=0){A=D,P=J,x=at;let ct=!0,K=null,Ht=!1,Kt=!1;if(D){let le=ce.get(D);if(le.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(O.FRAMEBUFFER,null),ct=!1;else if(le.__webglFramebuffer===void 0)I.setupRenderTarget(D);else if(le.__hasExternalTextures)I.rebindTextures(D,ce.get(D.texture).__webglTexture,ce.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let M=D.depthTexture;if(le.__boundDepthTexture!==M){if(M!==null&&ce.has(M)&&(D.width!==M.image.width||D.height!==M.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(D)}}let _e=D.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(Kt=!0);let Ee=ce.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ee[J])?K=Ee[J][at]:K=Ee[J],Ht=!0):D.samples>0&&I.useMultisampledRTT(D)===!1?K=ce.get(D).__webglMultisampledFramebuffer:Array.isArray(Ee)?K=Ee[at]:K=Ee,y.copy(D.viewport),S.copy(D.scissor),Y=D.scissorTest}else y.copy(Lt).multiplyScalar(pt).floor(),S.copy(Vt).multiplyScalar(pt).floor(),Y=Me;if(ht.bindFramebuffer(O.FRAMEBUFFER,K)&&ct&&ht.drawBuffers(D,K),ht.viewport(y),ht.scissor(S),ht.setScissorTest(Y),Ht){let le=ce.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+J,le.__webglTexture,at)}else if(Kt){let le=ce.get(D.texture),_e=J||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.__webglTexture,at||0,_e)}H=-1},this.readRenderTargetPixels=function(D,J,at,ct,K,Ht,Kt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Kt!==void 0&&(se=se[Kt]),se){ht.bindFramebuffer(O.FRAMEBUFFER,se);try{let le=D.texture,_e=le.format,Ee=le.type;if(!Qt.textureFormatReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-ct&&at>=0&&at<=D.height-K&&O.readPixels(J,at,ct,K,ge.convert(_e),ge.convert(Ee),Ht)}finally{let le=A!==null?ce.get(A).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(D,J,at,ct,K,Ht,Kt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Kt!==void 0&&(se=se[Kt]),se){let le=D.texture,_e=le.format,Ee=le.type;if(!Qt.textureFormatReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=D.width-ct&&at>=0&&at<=D.height-K){ht.bindFramebuffer(O.FRAMEBUFFER,se);let M=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,M),O.bufferData(O.PIXEL_PACK_BUFFER,Ht.byteLength,O.STREAM_READ),O.readPixels(J,at,ct,K,ge.convert(_e),ge.convert(Ee),0);let R=A!==null?ce.get(A).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,R);let T=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await $p(O,T,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,M),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ht),O.deleteBuffer(M),O.deleteSync(T),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,J=null,at=0){D.isTexture!==!0&&(Go("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,D=arguments[1]);let ct=Math.pow(2,-at),K=Math.floor(D.image.width*ct),Ht=Math.floor(D.image.height*ct),Kt=J!==null?J.x:0,se=J!==null?J.y:0;I.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,at,0,0,Kt,se,K,Ht),ht.unbindTexture()},this.copyTextureToTexture=function(D,J,at=null,ct=null,K=0){D.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,D=arguments[1],J=arguments[2],K=arguments[3]||0,at=null);let Ht,Kt,se,le,_e,Ee;at!==null?(Ht=at.max.x-at.min.x,Kt=at.max.y-at.min.y,se=at.min.x,le=at.min.y):(Ht=D.image.width,Kt=D.image.height,se=0,le=0),ct!==null?(_e=ct.x,Ee=ct.y):(_e=0,Ee=0);let M=ge.convert(J.format),R=ge.convert(J.type);I.setTexture2D(J,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment);let T=O.getParameter(O.UNPACK_ROW_LENGTH),U=O.getParameter(O.UNPACK_IMAGE_HEIGHT),N=O.getParameter(O.UNPACK_SKIP_PIXELS),B=O.getParameter(O.UNPACK_SKIP_ROWS),k=O.getParameter(O.UNPACK_SKIP_IMAGES),C=D.isCompressedTexture?D.mipmaps[K]:D.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,C.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,C.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,se),O.pixelStorei(O.UNPACK_SKIP_ROWS,le),D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,K,_e,Ee,Ht,Kt,M,R,C.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,K,_e,Ee,C.width,C.height,M,C.data):O.texSubImage2D(O.TEXTURE_2D,K,_e,Ee,Ht,Kt,M,R,C),O.pixelStorei(O.UNPACK_ROW_LENGTH,T),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,U),O.pixelStorei(O.UNPACK_SKIP_PIXELS,N),O.pixelStorei(O.UNPACK_SKIP_ROWS,B),O.pixelStorei(O.UNPACK_SKIP_IMAGES,k),K===0&&J.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(D,J,at=null,ct=null,K=0){D.isTexture!==!0&&(Go("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,ct=arguments[1]||null,D=arguments[2],J=arguments[3],K=arguments[4]||0);let Ht,Kt,se,le,_e,Ee,M,R,T,U=D.isCompressedTexture?D.mipmaps[K]:D.image;at!==null?(Ht=at.max.x-at.min.x,Kt=at.max.y-at.min.y,se=at.max.z-at.min.z,le=at.min.x,_e=at.min.y,Ee=at.min.z):(Ht=U.width,Kt=U.height,se=U.depth,le=0,_e=0,Ee=0),ct!==null?(M=ct.x,R=ct.y,T=ct.z):(M=0,R=0,T=0);let N=ge.convert(J.format),B=ge.convert(J.type),k;if(J.isData3DTexture)I.setTexture3D(J,0),k=O.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)I.setTexture2DArray(J,0),k=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,J.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,J.unpackAlignment);let C=O.getParameter(O.UNPACK_ROW_LENGTH),z=O.getParameter(O.UNPACK_IMAGE_HEIGHT),F=O.getParameter(O.UNPACK_SKIP_PIXELS),nt=O.getParameter(O.UNPACK_SKIP_ROWS),et=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,U.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,U.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,le),O.pixelStorei(O.UNPACK_SKIP_ROWS,_e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ee),D.isDataTexture||D.isData3DTexture?O.texSubImage3D(k,K,M,R,T,Ht,Kt,se,N,B,U.data):J.isCompressedArrayTexture?O.compressedTexSubImage3D(k,K,M,R,T,Ht,Kt,se,N,U.data):O.texSubImage3D(k,K,M,R,T,Ht,Kt,se,N,B,U),O.pixelStorei(O.UNPACK_ROW_LENGTH,C),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,z),O.pixelStorei(O.UNPACK_SKIP_PIXELS,F),O.pixelStorei(O.UNPACK_SKIP_ROWS,nt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,et),K===0&&J.generateMipmaps&&O.generateMipmap(k),ht.unbindTexture()},this.initRenderTarget=function(D){ce.get(D).__webglFramebuffer===void 0&&I.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),ht.unbindTexture()},this.resetState=function(){P=0,x=0,A=null,ht.reset(),Te.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===sh?"display-p3":"srgb",e.unpackColorSpace=Xe.workingColorSpace===Sa?"display-p3":"srgb"}},aa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ca=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},bl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ll,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new L,la=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jn=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Js,Hr=new L,Ks=new L,Qs=new L,js=new Jt,Nr=new Jt,Iu=new $e,Co=new L,zr=new L,Po=new L,Kf=new Jt,yc=new Jt,Qf=new Jt,ti=class extends ln{constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new fn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new bl(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new la(n,3,0,!1)),Js.setAttribute("uv",new la(n,2,3,!1))}this.geometry=Js,this.material=t,this.center=new Jt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Iu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Io(Co.set(-.5,-.5,0),Qs,o,Ks,s,r),Io(zr.set(.5,-.5,0),Qs,o,Ks,s,r),Io(Po.set(.5,.5,0),Qs,o,Ks,s,r),Kf.set(0,0),yc.set(1,0),Qf.set(1,1);let a=t.ray.intersectTriangle(Co,zr,Po,!1,Hr);if(a===null&&(Io(zr.set(-.5,.5,0),Qs,o,Ks,s,r),yc.set(0,1),a=t.ray.intersectTriangle(Co,Po,zr,!1,Hr),a===null))return;let c=t.ray.origin.distanceTo(Hr);c<t.near||c>t.far||e.push({distance:c,point:Hr.clone(),uv:ss.getInterpolation(Hr,Co,zr,Po,Kf,yc,Qf,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Io(i,t,e,n,s,r){js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Nr.x=r*js.x-s*js.y,Nr.y=s*js.x+r*js.y):Nr.copy(js),i.copy(t),i.x+=Nr.x,i.y+=Nr.y,i.applyMatrix4(Iu)}var Rl=class extends Zn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qn,h=qn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ha=class extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new $e,jf=new $e,Lo=[],tu=new Fi,Xy=new $e,Or=new V,Br=new cs,ei=class extends V{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),tu.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(tu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Br.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(n),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),jf.multiplyMatrices(n,tr),Or.matrixWorld=jf,Or.raycast(t,Lo);for(let o=0,a=Lo.length;o<a;o++){let c=Lo[o];c.instanceId=r,c.object=this,e.push(c)}Lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rl(new Float32Array(s*this.count),s,this.count,th,bi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gi=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},eu=new $e,Al=new Ko,Do=new cs,Uo=new L,hs=class extends ln{constructor(t=new fn,e=new Gi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Do.radius+=r,t.ray.intersectsSphere(Do)===!1)return;eu.copy(s).invert(),Al.copy(t.ray).applyMatrix4(eu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=d,E=m;_<E;_++){let g=l.getX(_);Uo.fromBufferAttribute(u,g),nu(Uo,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,E=m;_<E;_++)Uo.fromBufferAttribute(u,_),nu(Uo,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nu(i,t,e,n,s,r,o){let a=Al.distanceSqToPoint(i);if(a<e){let c=new L;Al.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var yn=class extends Zn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Jt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],o=[],a=new L,c=new $e;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(En(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(En(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*u+this.aX,l=d*u+m*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ah(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ho=new L,Mc=new ah,_c=new ah,Ec=new ah,bs=class extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ho.subVectors(s[0],s[1]).add(s[0]),l=Ho);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),m),E=Math.pow(u.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(h),m);E<1e-4&&(E=1),_<1e-4&&(_=E),g<1e-4&&(g=E),Mc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,_,E,g),_c.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,_,E,g),Ec.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,_,E,g)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),_c.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ec.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Mc.calc(c),_c.calc(c),Ec.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function iu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function qy(i,t){let e=1-i;return e*e*t}function Zy(i,t){return 2*(1-i)*i*t}function $y(i,t){return i*i*t}function Yr(i,t,e,n){return qy(i,t)+Zy(i,e)+$y(i,n)}function Jy(i,t){let e=1-i;return e*e*e*t}function Ky(i,t){let e=1-i;return 3*e*e*i*t}function Qy(i,t){return 3*(1-i)*i*i*t}function jy(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return Jy(i,t)+Ky(i,e)+Qy(i,n)+jy(i,s)}var fa=class extends ai{constructor(t=new Jt,e=new Jt,n=new Jt,s=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends ai{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Xr(t,s.x,r.x,o.x,a.x),Xr(t,s.y,r.y,o.y,a.y),Xr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends ai{constructor(t=new Jt,e=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends ai{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends ai{constructor(t=new Jt,e=new Jt,n=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends ai{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Yr(t,s.x,r.x,o.x),Yr(t,s.y,r.y,o.y),Yr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(iu(a,c.x,l.x,h.x,u.x),iu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Jt().fromArray(s))}return this}},Ll=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:bs,CubicBezierCurve:fa,CubicBezierCurve3:Pl,EllipseCurve:Jr,LineCurve:ua,LineCurve3:Il,QuadraticBezierCurve:da,QuadraticBezierCurve3:ur,SplineCurve:pa}),Dl=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ll[s.type]().fromJSON(s))}return this}},Ul=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new Jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new Jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new fa(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s),new Jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Jr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hl=class i extends fn{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=En(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new L,d=new Jt,m=new L,_=new L,E=new L,g=0,p=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,m.x=p*1,m.y=-g,m.z=p*0,E.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(E.x,E.y,E.z);break;default:g=t[w+1].x-t[w].x,p=t[w+1].y-t[w].y,m.x=p*1,m.y=-g,m.z=p*0,_.copy(m),m.x+=E.x,m.y+=E.y,m.z+=E.z,m.normalize(),c.push(m.x,m.y,m.z),E.copy(_)}for(let w=0;w<=e;w++){let v=n+w*h*s,f=Math.sin(v),P=Math.cos(v);for(let x=0;x<=t.length-1;x++){u.x=t[x].x*f,u.y=t[x].y,u.z=t[x].x*P,o.push(u.x,u.y,u.z),d.x=w/e,d.y=x/(t.length-1),a.push(d.x,d.y);let A=c[3*x+0]*f,H=c[3*x+1],q=c[3*x+0]*P;l.push(A,H,q)}}for(let w=0;w<e;w++)for(let v=0;v<t.length-1;v++){let f=v+w*t.length,P=f,x=f+t.length,A=f+t.length+1,H=f+1;r.push(P,x,H),r.push(A,H,x)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Cn=class i extends Hl{constructor(t=1,e=1,n=4,s=8){let r=new Ul;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ri=class i extends fn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,h=new Jt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let m=n+u/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},me=class i extends fn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],m=[],_=0,E=[],g=n/2,p=0;w(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(m,2));function w(){let f=new L,P=new L,x=0,A=(e-t)/n;for(let H=0;H<=r;H++){let q=[],y=H/r,S=y*(e-t)+t;for(let Y=0;Y<=s;Y++){let Z=Y/s,$=Z*c+a,j=Math.sin($),W=Math.cos($);P.x=S*j,P.y=-y*n+g,P.z=S*W,u.push(P.x,P.y,P.z),f.set(j,A,W).normalize(),d.push(f.x,f.y,f.z),m.push(Z,1-y),q.push(_++)}E.push(q)}for(let H=0;H<s;H++)for(let q=0;q<r;q++){let y=E[q][H],S=E[q+1][H],Y=E[q+1][H+1],Z=E[q][H+1];t>0&&(h.push(y,S,Z),x+=3),e>0&&(h.push(S,Y,Z),x+=3)}l.addGroup(p,x,0),p+=x}function v(f){let P=_,x=new Jt,A=new L,H=0,q=f===!0?t:e,y=f===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,g*y,0),d.push(0,y,0),m.push(.5,.5),_++;let S=_;for(let Y=0;Y<=s;Y++){let $=Y/s*c+a,j=Math.cos($),W=Math.sin($);A.x=q*W,A.y=g*y,A.z=q*j,u.push(A.x,A.y,A.z),d.push(0,y,0),x.x=j*.5+.5,x.y=W*.5*y+.5,m.push(x.x,x.y),_++}for(let Y=0;Y<s;Y++){let Z=P+Y,$=S+Y;f===!0?h.push($,$+1,Z):h.push($+1,$,Z),H+=3}l.addGroup(p,H,f===!0?1:2),p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ve=class i extends me{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class i extends fn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){let v=new L,f=new L,P=new L;for(let x=0;x<e.length;x+=3)m(e[x+0],v),m(e[x+1],f),m(e[x+2],P),c(v,f,P,w)}function c(w,v,f,P){let x=P+1,A=[];for(let H=0;H<=x;H++){A[H]=[];let q=w.clone().lerp(f,H/x),y=v.clone().lerp(f,H/x),S=x-H;for(let Y=0;Y<=S;Y++)Y===0&&H===x?A[H][Y]=q:A[H][Y]=q.clone().lerp(y,Y/S)}for(let H=0;H<x;H++)for(let q=0;q<2*(x-H)-1;q++){let y=Math.floor(q/2);q%2===0?(d(A[H][y+1]),d(A[H+1][y]),d(A[H][y])):(d(A[H][y+1]),d(A[H+1][y+1]),d(A[H+1][y]))}}function l(w){let v=new L;for(let f=0;f<r.length;f+=3)v.x=r[f+0],v.y=r[f+1],v.z=r[f+2],v.normalize().multiplyScalar(w),r[f+0]=v.x,r[f+1]=v.y,r[f+2]=v.z}function h(){let w=new L;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let f=g(w)/2/Math.PI+.5,P=p(w)/Math.PI+.5;o.push(f,1-P)}_(),u()}function u(){for(let w=0;w<o.length;w+=6){let v=o[w+0],f=o[w+2],P=o[w+4],x=Math.max(v,f,P),A=Math.min(v,f,P);x>.9&&A<.1&&(v<.2&&(o[w+0]+=1),f<.2&&(o[w+2]+=1),P<.2&&(o[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function m(w,v){let f=w*3;v.x=t[f+0],v.y=t[f+1],v.z=t[f+2]}function _(){let w=new L,v=new L,f=new L,P=new L,x=new Jt,A=new Jt,H=new Jt;for(let q=0,y=0;q<r.length;q+=9,y+=6){w.set(r[q+0],r[q+1],r[q+2]),v.set(r[q+3],r[q+4],r[q+5]),f.set(r[q+6],r[q+7],r[q+8]),x.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),H.set(o[y+4],o[y+5]),P.copy(w).add(v).add(f).divideScalar(3);let S=g(P);E(x,y+0,w,S),E(A,y+2,v,S),E(H,y+4,f,S)}}function E(w,v,f,P){P<0&&w.x===1&&(o[v]=w.x-1),f.x===0&&f.z===0&&(o[v]=P/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},dr=class i extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var pr=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},mr=class i extends fn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,m=new L,_=new Jt;for(let E=0;E<=s;E++){for(let g=0;g<=n;g++){let p=r+g/n*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let E=0;E<s;E++){let g=E*(n+1);for(let p=0;p<n;p++){let w=p+g,v=w,f=w+n+1,P=w+n+2,x=w+1;a.push(v,f,x),a.push(f,P,x)}}this.setIndex(a),this.setAttribute("position",new Ge(c,3)),this.setAttribute("normal",new Ge(l,3)),this.setAttribute("uv",new Ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var we=class i extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,d=new L,m=[],_=[],E=[],g=[];for(let p=0;p<=n;p++){let w=[],v=p/n,f=0;p===0&&o===0?f=.5/e:p===n&&c===Math.PI&&(f=-.5/e);for(let P=0;P<=e;P++){let x=P/e;u.x=-t*Math.cos(s+x*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+x*r)*Math.sin(o+v*a),_.push(u.x,u.y,u.z),d.copy(u).normalize(),E.push(d.x,d.y,d.z),g.push(x+f,1-v),w.push(l++)}h.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){let v=h[p][w+1],f=h[p][w],P=h[p+1][w],x=h[p+1][w+1];(p!==0||o>0)&&m.push(v,f,x),(p!==n-1||c<Math.PI)&&m.push(f,P,x)}this.setIndex(m),this.setAttribute("position",new Ge(_,3)),this.setAttribute("normal",new Ge(E,3)),this.setAttribute("uv",new Ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ie=class i extends fn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new L,u=new L,d=new L;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let E=_/s*r,g=m/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(E),u.y=(t+e*Math.cos(g))*Math.sin(E),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(E),h.y=t*Math.sin(E),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let E=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,w=(s+1)*m+_;o.push(E,g,w),o.push(g,p,w)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ga=class i extends fn{constructor(t=new ur(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new Jt,h=new L,u=[],d=[],m=[],_=[];E(),this.setIndex(_),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(m,2));function E(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),w(),p()}function g(v){h=t.getPointAt(v/e,h);let f=o.normals[v],P=o.binormals[v];for(let x=0;x<=s;x++){let A=x/s*Math.PI*2,H=Math.sin(A),q=-Math.cos(A);c.x=q*f.x+H*P.x,c.y=q*f.y+H*P.y,c.z=q*f.z+H*P.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let f=1;f<=s;f++){let P=(s+1)*(v-1)+(f-1),x=(s+1)*v+(f-1),A=(s+1)*v+f,H=(s+1)*(v-1)+f;_.push(P,x,H),_.push(x,A,H)}}function w(){for(let v=0;v<=e;v++)for(let f=0;f<=s;f++)l.x=v/e,l.y=f/s,m.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ll[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var qt=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_u,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},kn=class extends qt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return En(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function No(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function t1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends gr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rf,endingEnd:rf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case of:r=t,a=2*e-n;break;case af:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case of:o=t,c=2*n-e;break;case af:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),E=_*_,g=E*_,p=-d*g+2*d*E-d*_,w=(1+d)*g+(-1.5-2*d)*E+(-.5+d)*_+1,v=(-1-m)*g+(1.5+m)*E+.5*_,f=m*g-m*E;for(let P=0;P!==a;++P)r[P]=p*o[h+P]+w*o[l+P]+v*o[c+P]+f*o[u+P];return r}},zl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ol=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=No(e,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:No(t.times,Array),values:No(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vo:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case Wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&t1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,m=u+n;for(let _=0;_!==n;++_){let E=e[u+_];if(E!==e[d+_]||E!==e[m+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let m=0;m!==n;++m)e[d+m]=e[u+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=cl;var Rs=class extends Ei{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Vo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Ei{};Bl.prototype.ValueTypeName="color";var Fl=class extends Ei{};Fl.prototype.ValueTypeName="number";var kl=class extends gr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ri.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends Ei{InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Ei{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Vo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Ei{};Gl.prototype.ValueTypeName="vector";var Vl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let m=l[u],_=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},e1=new Vl,Wl=class{constructor(t){this.manager=t!==void 0?t:e1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ya=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},vc=new $e,su=new L,ru=new L,Ma=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ou=new $e,Fr=new L,Sc=new L,Yl=class extends Ma{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new nn(2,1,1,1),new nn(0,1,1,1),new nn(3,1,1,1),new nn(1,1,1,1),new nn(3,0,1,1),new nn(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fr),Sc.copy(n.position),Sc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sc),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou)}},_a=class extends Kr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Xl=class extends Ma{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Xl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ea=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=au(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=au();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function au(){return performance.now()}var ch="\\[\\]\\.:\\/",n1=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",i1="[^"+ch.replace("\\.","")+"]",s1=/((?:WC+[\/:])*)/.source.replace("WC",lh),r1=/(WCOD+)?/.source.replace("WCOD",i1),o1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),a1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),c1=new RegExp("^"+s1+r1+o1+a1+"$"),l1=["material","materials","bones","map"],ql=class{constructor(t,e,n){let s=n||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n1,"")}static parseTrackName(t){let e=c1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=ql;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nM=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zl);function vi(i){let t=i%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647,(t-1)/2147483646)}function Pn(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,e}function Si(i="rgba(255,255,255,1)",t="rgba(180,120,255,0.45)"){let e=Pn(128,128),n=e.getContext("2d"),s=n.createRadialGradient(64,64,2,64,64,62);s.addColorStop(0,i),s.addColorStop(.35,t),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,128,128);let r=new yn(e);return r.colorSpace=qe,r}function Lu(){let i=Pn(256,256),t=i.getContext("2d"),e=vi(42);for(let s=0;s<18;s++){let r=60+e()*136,o=76+e()*104,a=36+e()*48,c=t.createRadialGradient(r,o,a*.1,r,o,a);c.addColorStop(0,"rgba(255,245,255,0.42)"),c.addColorStop(.6,"rgba(225,205,255,0.18)"),c.addColorStop(1,"rgba(190,160,255,0)"),t.fillStyle=c,t.beginPath(),t.arc(r,o,a,0,Math.PI*2),t.fill()}let n=new yn(i);return n.colorSpace=qe,n}function Du(){let i=Pn(512,512),t=i.getContext("2d"),e=256,n=256;t.fillStyle="#2c2548",t.fillRect(0,0,512,512),t.strokeStyle="rgba(255,255,255,0.06)",t.lineWidth=2;for(let o=0;o<512;o+=32)t.beginPath(),t.moveTo(o,0),t.lineTo(o,512),t.stroke(),t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke();let s=["#ff5fd2","#ffcb6b","#52f0ff","#7dff6a","#b86eff","#ff8a5c"];for(let o=0;o<24;o++){let a=o/24*Math.PI*2;t.beginPath(),t.arc(e,n,224,a,a+Math.PI*2/24*.72),t.strokeStyle=s[o%s.length],t.lineWidth=20,t.stroke()}t.beginPath(),t.arc(e,n,198,0,Math.PI*2),t.fillStyle="#1f1a37",t.fill(),t.beginPath(),t.arc(e,n,152,0,Math.PI*2),t.strokeStyle="#52f0ff",t.lineWidth=8,t.stroke(),t.beginPath(),t.arc(e,n,92,0,Math.PI*2),t.strokeStyle="#c57aff",t.lineWidth=6,t.stroke(),t.strokeStyle="rgba(130, 240, 255, 0.55)",t.lineWidth=4;for(let o=0;o<4;o++){let a=o*Math.PI/2;t.beginPath(),t.moveTo(e+Math.cos(a)*44,n+Math.sin(a)*44),t.lineTo(e+Math.cos(a)*190,n+Math.sin(a)*190),t.stroke()}let r=new yn(i);return r.colorSpace=qe,r.anisotropy=4,r}function Uu(){let i=Pn(256,256),t=i.getContext("2d"),e=vi(101);t.fillStyle="#e8e4f5",t.fillRect(0,0,256,256);let n=["235,230,255","255,150,225","120,240,255","255,215,140","150,255,190"];for(let r=0;r<2200;r++){let o=e()*256,a=e()*256,c=1+e()*4;if(e()<.16){let l=n[Math.floor(e()*n.length)];t.fillStyle=`rgba(${l},0.5)`}else{let l=200+Math.floor(e()*55);t.fillStyle=`rgba(${l},${l-10},${Math.min(255,l+12)},0.25)`}t.beginPath(),t.arc(o,a,c,0,Math.PI*2),t.fill()}let s=new yn(i);return s.wrapS=s.wrapT=_i,s.repeat.set(22,22),s.colorSpace=qe,s}function Hu(){let i=Pn(1024,512),t=i.getContext("2d"),e=vi(777),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,"#090418"),n.addColorStop(.5,"#160930"),n.addColorStop(1,"#070312"),t.fillStyle=n,t.fillRect(0,0,1024,512),t.save(),t.translate(512,256),t.rotate(-.28);let s=t.createLinearGradient(0,-140,0,140);s.addColorStop(0,"rgba(90, 20, 160, 0)"),s.addColorStop(.3,"rgba(170, 60, 255, 0.5)"),s.addColorStop(.5,"rgba(255, 120, 235, 0.55)"),s.addColorStop(.62,"rgba(80, 200, 255, 0.42)"),s.addColorStop(.78,"rgba(255, 190, 90, 0.28)"),s.addColorStop(1,"rgba(40, 10, 90, 0)"),t.fillStyle=s,t.fillRect(-700,-160,1400,320),t.restore();let r=["rgba(190, 70, 255, 0.38)","rgba(255, 80, 205, 0.32)","rgba(60, 220, 255, 0.28)","rgba(130, 90, 255, 0.36)","rgba(255, 195, 100, 0.20)","rgba(90, 255, 200, 0.20)","rgba(255, 120, 80, 0.16)"];for(let a=0;a<95;a++){let c=e()*1024,l=e()*512,h=45+e()*120,u=r[Math.floor(e()*r.length)],d=t.createRadialGradient(c,l,4,c,l,h);d.addColorStop(0,u),d.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=d,t.beginPath(),t.arc(c,l,h,0,Math.PI*2),t.fill()}for(let a=0;a<900;a++){let c=e()*1024,l=e()*512,h=e()<.9?1:2;t.fillStyle=`rgba(255,245,255,${.25+e()*.7})`,t.fillRect(c,l,h,h)}let o=new yn(i);return o.colorSpace=qe,o}function Nu(){let i=Pn(512,256),t=i.getContext("2d"),e=vi(2025),n=["#3a1670","#7a33c4","#c052ff","#ff7ae0","#4ecbff","#8a5cff","#ffb35c","#4e247d","#ff5c8a"];for(let c=0;c<256;c++){let l=c/256,h=Math.floor(Math.abs(Math.sin(l*Math.PI*7+Math.sin(l*14)*.5))*n.length)%n.length;t.fillStyle=n[h],t.fillRect(0,c,512,2)}for(let c=0;c<90;c++){let l=e()*256,h=2+e()*10;t.fillStyle=e()>.5?"rgba(255, 200, 255, 0.16)":"rgba(25, 8, 60, 0.22)",t.fillRect(0,l,512,h)}let s=310,r=148,o=t.createRadialGradient(s,r,4,s,r,38);o.addColorStop(0,"rgba(255, 196, 120, 0.8)"),o.addColorStop(.5,"rgba(235, 92, 210, 0.65)"),o.addColorStop(1,"rgba(130, 50, 200, 0)"),t.fillStyle=o,t.beginPath(),t.ellipse(s,r,42,20,0,0,Math.PI*2),t.fill();let a=new yn(i);return a.colorSpace=qe,a}function zu(){let i=Pn(512,64),t=i.getContext("2d"),e=vi(88);for(let s=0;s<512;s++){let r=s/512,o=Math.sin(r*Math.PI),a=Math.abs(r-.62)<.045||Math.abs(r-.34)<.025?.08:1,c=Math.max(0,o*a*(.35+Math.sin(r*68)*.2+e()*.25)),l=Math.floor(175+r*75),h=Math.floor(125+Math.sin(r*14)*55+40),u=255;t.fillStyle=`rgba(${l},${h},${u},${c.toFixed(3)})`,t.fillRect(s,0,1,64)}let n=new yn(i);return n.colorSpace=qe,n}function Ou(){let i=Pn(512,256),t=i.getContext("2d"),e=vi(555),n=t.createLinearGradient(0,0,512,256);n.addColorStop(0,"#aab4e8"),n.addColorStop(.5,"#c2a8e8"),n.addColorStop(1,"#8ac8e8"),t.fillStyle=n,t.fillRect(0,0,512,256);for(let r=0;r<85;r++){let o=e()*512,a=e()*256,c=6+e()*28;t.fillStyle=e()>.4?"rgba(90, 80, 160, 0.4)":"rgba(230, 220, 255, 0.32)",t.beginPath(),t.arc(o,a,c,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(235, 240, 255, 0.22)",t.lineWidth=2,t.stroke()}let s=new yn(i);return s.colorSpace=qe,s}function Bu(){let i=Pn(512,256),t=i.getContext("2d"),e=vi(303);t.fillStyle="#33161f",t.fillRect(0,0,512,256);for(let s=0;s<90;s++){let r=e()*512,o=e()*256,a=10+e()*35;t.fillStyle=e()>.5?"rgba(85, 28, 30, 0.5)":"rgba(25, 10, 18, 0.5)",t.beginPath(),t.arc(r,o,a,0,Math.PI*2),t.fill()}t.strokeStyle="rgba(255, 150, 50, 0.95)",t.lineWidth=5;for(let s=0;s<22;s++){let r=e()*512,o=e()*256;t.beginPath(),t.moveTo(r,o);for(let a=0;a<10;a++)r+=(e()-.5)*60,o+=(e()-.5)*30,t.lineTo(r,o);t.stroke()}let n=new yn(i);return n.colorSpace=qe,n}function Fu(){let i=Pn(512,256),t=i.getContext("2d"),e=vi(1234),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,"#5a3fae"),n.addColorStop(.5,"#26509e"),n.addColorStop(1,"#4a2a96"),t.fillStyle=n,t.fillRect(0,0,512,256);for(let r=0;r<34;r++){let o=e()*512,a=30+e()*196,c=18+e()*52,l=10+e()*28,h=t.createRadialGradient(o,a,2,o,a,c),u=e();h.addColorStop(0,u>.66?"#ff7ad9":u>.33?"#3ee6d0":"#9a5cff"),h.addColorStop(.7,"#6a3fd0"),h.addColorStop(1,"rgba(81,49,153,0)"),t.fillStyle=h,t.beginPath(),t.ellipse(o,a,c,l,e()*Math.PI,0,Math.PI*2),t.fill()}for(let r=0;r<40;r++){let o=e()*512,a=e()*256;t.fillStyle="rgba(240, 232, 255, 0.25)",t.beginPath(),t.ellipse(o,a,24+e()*56,4+e()*8,(e()-.5)*.3,0,Math.PI*2),t.fill()}let s=new yn(i);return s.colorSpace=qe,s}function ku(){let i=Pn(512,256),t=i.getContext("2d"),e=vi(909),n=["#2b1a6b","#7a3ff0","#ff4fd8","#ff9a3d","#ffe066","#4be08a","#3dd6ff","#5a4ae0","#b45cff"],s=256/n.length;n.forEach((o,a)=>{t.fillStyle=o,t.fillRect(0,a*s,512,s+1)});for(let o=0;o<220;o++){let a=e()*512,c=e()*256,l=2+e()*9;t.fillStyle=e()>.5?"rgba(255,255,255,0.5)":"rgba(20,10,60,0.35)",t.beginPath(),t.moveTo(a,c-l),t.lineTo(a+l,c),t.lineTo(a,c+l),t.lineTo(a-l,c),t.closePath(),t.fill()}let r=new yn(i);return r.colorSpace=qe,r}function Gu(){let i=Pn(128,128),t=i.getContext("2d");t.fillStyle="#231c3d",t.fillRect(0,0,128,128),t.fillStyle="#52f0ff",t.fillRect(2,0,5,128),t.fillStyle="#ff5fd2",t.fillRect(121,0,5,128),t.fillStyle="#ffd470",t.fillRect(61,8,6,52);let e=new yn(i);return e.wrapS=e.wrapT=_i,e.colorSpace=qe,e}function Mr(i="#3a2a6e",t=7,e=.42){let n=Pn(256,256),s=n.getContext("2d"),r=vi(t*131+17);s.fillStyle=i,s.fillRect(0,0,256,256),s.strokeStyle="rgba(255,255,255,0.10)",s.lineWidth=2;for(let c=0;c<=256;c+=32)s.beginPath(),s.moveTo(c,0),s.lineTo(c,256),s.stroke(),s.beginPath(),s.moveTo(0,c),s.lineTo(256,c),s.stroke();let o=["#8ef4ff","#ffd470","#ff9fe0","#1c1440"];for(let c=10;c<246;c+=22)for(let l=10;l<246;l+=22){let h=r()<e;s.fillStyle=h?o[Math.floor(r()*3)]:o[3],s.globalAlpha=h?.75+r()*.25:.9,s.fillRect(l,c,14,14)}s.globalAlpha=1;let a=new yn(n);return a.colorSpace=qe,a.wrapS=a.wrapT=_i,a}function hh(i,t="",e="#52f0ff"){let n=Pn(512,192),s=n.getContext("2d");s.fillStyle="rgba(10,6,36,0.92)",s.fillRect(0,0,512,192),s.strokeStyle=e,s.lineWidth=6,s.strokeRect(10,10,492,172),s.textAlign="center",s.fillStyle=e,s.font="bold 58px Arial, sans-serif",s.fillText(i,256,t?92:118),t&&(s.fillStyle="#ffffff",s.font="34px Arial, sans-serif",s.fillText(t,256,150));let r=new yn(n);return r.colorSpace=qe,r}function Vu(){let i=Pn(128,256),t=i.getContext("2d"),e=vi(55);t.clearRect(0,0,128,256);for(let s=0;s<46;s++){let r=e()*128,o=2+e()*5,a=t.createLinearGradient(0,0,0,256);a.addColorStop(0,"rgba(190,245,255,0.75)"),a.addColorStop(1,"rgba(120,220,255,0.25)"),t.fillStyle=a,t.fillRect(r,0,o,256)}let n=new yn(i);return n.wrapS=n.wrapT=_i,n.colorSpace=qe,n}function Wu(){let i=Pn(32,64),t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,64);e.addColorStop(0,"rgba(200,230,255,0)"),e.addColorStop(.5,"rgba(210,240,255,0.9)"),e.addColorStop(1,"rgba(200,230,255,0)"),t.fillStyle=e,t.fillRect(14,0,3,64);let n=new yn(i);return n.colorSpace=qe,n}function Yu(){let i=Pn(512,512),t=i.getContext("2d");t.fillStyle="#26355c",t.fillRect(0,0,512,512),t.lineWidth=3;for(let s=0;s<=512;s+=64)t.strokeStyle=s%128===0?"rgba(255,95,220,0.55)":"rgba(80,230,255,0.4)",t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke(),t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();["#52f0ff","#ff6ad5","#ffd470","#7dff6a"].forEach((s,r)=>{t.beginPath(),t.arc(256,256,200-r*42,0,Math.PI*2),t.strokeStyle=s,t.lineWidth=6,t.stroke()});let n=new yn(i);return n.colorSpace=qe,n.anisotropy=4,n}var us=410,Gn=-4.2,on=new L(0,0,-11),h1=[{name:"LAUNCHPAD",x:10,z:5},{name:"CRYSTAL GROVE",x:-34,z:-14},{name:"RING GATE",x:96,z:24},{name:"CORAL CRATER",x:-86,z:56},{name:"AURORA VILLAGE",x:-132,z:-128},{name:"PRISM MESA",x:148,z:132},{name:"SOUTH SHRINE",x:6,z:196}];function Le(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}var f1=[{x:120,z:-40,h:13,inner:58,outer:82},{x:-40,z:80,h:2.5,inner:42,outer:60},{x:-165,z:-45,h:4.5,inner:45,outer:64},{x:45,z:-40,h:5,inner:30,outer:44},{x:42,z:-96,h:22,inner:20,outer:34}];function pn(i,t){let e=Math.hypot(i,t),n=Math.hypot(i-on.x,t-on.z),s=Math.sin(i*.024)*4.2+Math.cos(t*.027)*3.8+Math.sin((i+t)*.015)*5.2+Math.sin(i*.07+1.2)*Math.cos(t*.065)*1.6+Math.sin(i*.14)*Math.cos(t*.13)*.45,r=Math.hypot(i-58,t+112),o=Math.hypot(i+68,t+128);s+=Math.exp(-(r*r)/2600)*38,s+=Math.exp(-(o*o)/2100)*32;let a=Math.hypot(i-108,t-8);s+=Math.exp(-(a*a)/1800)*16;let c=Math.hypot(i+104,t-34);if(c<42){let P=c/42,x=Math.exp(-Math.pow((P-.82)/.18,2))*8.5,A=-(1-P*P)*3.8;s+=x+A}let l=Math.hypot(i+44,t+30);s+=Math.exp(-(l*l)/1500)*7.5;let h=Math.hypot(i+102,t-36);s+=Math.exp(-(h*h)/1300)*11;let u=Math.hypot(i-20,t-120);s+=Math.exp(-(u*u)/2800)*18;let d=Math.hypot(i-165,t-155);s+=Math.exp(-(d*d)/3200)*20;let m=Math.hypot(i+150,t+150);s+=Math.exp(-(m*m)/3400)*17;let _=Math.hypot(i+175,t-125);s+=Math.exp(-(_*_)/3600)*13;let E=Math.hypot(i-215,t-55);s+=Math.exp(-(E*E)/2800)*15;let g=Math.hypot(i-30,t+235),p=Math.hypot(i+95,t+215);s+=Math.exp(-(g*g)/3e3)*34,s+=Math.exp(-(p*p)/2400)*27;let w=Math.hypot(i-6,t-205);s+=Math.exp(-(w*w)/2600)*16,s+=Math.sin(i*.011+2)*Math.cos(t*.013)*4.5*be.smoothstep(e,170,330);let v=Math.hypot(i,t-4),f=Math.min(n,v);if(f<34){let P=be.smoothstep(f,14,34);s*=P}for(let P of f1){let x=Math.hypot(i-P.x,t-P.z);if(x<P.outer){let A=be.smoothstep(x,P.inner,P.outer);s=be.lerp(P.h,s,A)}}if(e>315){let P=be.smoothstep(e,315,us);s=be.lerp(s,Gn-5.5,P)}return s}function Xu(){let i=new we(1400,32,24),t=new $n({side:vn,depthWrite:!1,transparent:!0,uniforms:{uTopColor:{value:new It(2757232)},uMidColor:{value:new It(7156932)},uHorizonColor:{value:new It(16747232)},uSunDir:{value:new L(-.45,.38,-.81).normalize()},uOpacity:{value:1}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform float uOpacity;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y, -0.25, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(-0.08, 0.32, h));
        col = mix(col, uTopColor, smoothstep(0.26, 0.88, h));

        // Warm cosmic sun halo
        float sunAmt = max(dot(normalize(vDir), uSunDir), 0.0);
        col += vec3(1.0, 0.62, 0.92) * pow(sunAmt, 12.0) * 0.62;
        col += vec3(1.0, 0.9, 0.75) * pow(sunAmt, 140.0) * 1.05;

        // Subtle pink-cyan horizon band
        float band = exp(-pow((vDir.y - 0.02) * 7.0, 2.0));
        col += vec3(0.35, 0.55, 0.9) * band * 0.22;

        // Rainbow aurora ribbons drifting over the horizon
        float az = atan(vDir.z, vDir.x);
        float aur = sin(az * 3.0 + vDir.y * 9.0) * 0.5 + 0.5;
        float aurBand = exp(-pow((vDir.y - 0.16 - aur * 0.09) * 5.5, 2.0));
        col += vec3(0.25, 0.95, 0.75) * aurBand * 0.16 * (0.5 + aur * 0.5);
        float aurBand2 = exp(-pow((vDir.y - 0.3 - aur * 0.07) * 6.5, 2.0));
        col += vec3(1.0, 0.45, 0.85) * aurBand2 * 0.13 * (0.5 + aur * 0.5);
        float aurBand3 = exp(-pow((vDir.y - 0.05) * 8.0, 2.0));
        col += vec3(1.0, 0.75, 0.35) * aurBand3 * 0.10;

        gl_FragColor = vec4(col, uOpacity);
      }
    `}),e=new V(i,t);return e.renderOrder=-10,{sky:e,mat:t}}function qu(i){let t=new Gt;i.add(t);let e=190,n=us*2.15,s=new ls(n,n,e,e);s.rotateX(-Math.PI/2);let r=s.attributes.position,o=new Float32Array(r.count*3),a=new It(15243875),c=new It(9064416),l=new It(3066040),h=new It(11038696),u=new It(16771576),d=new It(4207467),m=new It(3073791),_=new It(16738992),E=new It(16763230),g=new It(6225840),p=new It(5151743),w=new It;for(let it=0;it<r.count;it++){let rt=r.getX(it),Mt=r.getZ(it),kt=pn(rt,Mt);r.setY(it,kt);let vt=Math.hypot(rt-on.x,Mt-on.z);kt<Gn+1.4?w.copy(a):kt<6?w.copy(c).lerp(l,be.clamp((kt+1)/7,0,1)*.55):kt<19?w.copy(c).lerp(h,be.clamp((kt-6)/13,0,1)):w.copy(h).lerp(u,be.clamp((kt-19)/18,0,1));let mt=Math.hypot(rt+48,Mt+38);mt<48&&w.lerp(m,(1-mt/48)*.5);let Pt=Math.hypot(rt+104,Mt-34);Pt<46&&w.lerp(_,(1-Pt/46)*.45);let de=Math.hypot(rt-165,Mt-155);de<55&&w.lerp(E,(1-de/55)*.38);let re=Math.hypot(rt+175,Mt-125);re<58&&w.lerp(g,(1-re/58)*.4);let Fe=Math.hypot(rt+150,Mt+150);Fe<58&&w.lerp(p,(1-Fe/58)*.42);let Be=Math.hypot(rt-215,Mt-55);Be<45&&w.lerp(_,(1-Be/45)*.3),vt<22&&w.lerp(d,1-be.smoothstep(vt,10,22)),o[it*3]=w.r,o[it*3+1]=w.g,o[it*3+2]=w.b}s.setAttribute("color",new un(o,3)),s.computeVertexNormals();let v=Uu(),f=new qt({vertexColors:!0,map:v,roughness:.88,metalness:.06}),P=new V(s,f);P.receiveShadow=!0,t.add(P);let x=new Ri(1150,64);x.rotateX(-Math.PI/2);let A=new qt({color:2776296,emissive:3807902,emissiveIntensity:.85,roughness:.12,metalness:.55,transparent:!0,opacity:.92}),H=new V(x,A);H.position.y=Gn,t.add(H);let q=new Gt;q.position.copy(on),t.add(q);let y=new V(new me(11.5,13.5,.9,40),new qt({color:3156300,roughness:.55,metalness:.35}));y.position.y=.05,y.receiveShadow=!0,q.add(y);let S=new V(new Ri(11.2,48),new qt({map:Du(),roughness:.45,metalness:.3,emissive:2757717,emissiveIntensity:.4}));S.rotation.x=-Math.PI/2,S.position.y=.52,S.receiveShadow=!0,q.add(S);let Y=[6289151,16739029,16766064,8257386,12087039,16747100];for(let it=0;it<6;it++){let rt=it/6*Math.PI*2,Mt=new V(new me(.14,.22,2.2,8),new qt({color:4537198,metalness:.5,roughness:.4}));Mt.position.set(Math.cos(rt)*10.7,1.1,Math.sin(rt)*10.7),q.add(Mt);let kt=new V(new we(.28,12,12),new ee({color:Y[it]}));kt.position.set(Math.cos(rt)*10.7,2.35,Math.sin(rt)*10.7),q.add(kt)}let Z=new V(new me(.18,2.2,170,16,1,!0),new ee({color:6484735,transparent:!0,opacity:.08,side:Ze,depthWrite:!1,blending:dn}));Z.position.set(0,85,0),q.add(Z);let $=new Gt;$.position.set(17,pn(17,-14),-14);let j=new V(new me(1.1,1.8,11.5,10),new qt({color:14210034,roughness:.4,metalness:.25}));j.position.y=5.75,j.castShadow=!0,$.add(j);let W=new V(new me(3.4,2.1,2.4,12),new qt({color:3877992,roughness:.35,metalness:.45}));W.position.y=11.6,W.castShadow=!0,$.add(W);let pt=new V(new me(3.15,2.85,1.05,12),new ee({color:6944767}));pt.position.y=11.7,$.add(pt);let ot=new V(new Ve(3.6,1.6,12),new qt({color:8146431,roughness:.35}));ot.position.y=13.5,$.add(ot);let St=new Gt;St.position.y=14.8;let Lt=new V(new we(1.2,12,8,0,Math.PI*2,0,Math.PI*.42),new qt({color:15725311,side:Ze,roughness:.4}));Lt.rotation.x=Math.PI*.65,St.add(Lt),$.add(St),t.add($);let Vt=new qt({color:14933247,roughness:.35,metalness:.35}),Me=new qt({color:10178047,roughness:.3});for(let it=0;it<2;it++){let rt=-15-it*3.5,Mt=-15+it*2,kt=new V(new Cn(1.15,3.2,6,14),Vt);kt.position.set(rt,pn(rt,Mt)+2.6,Mt),kt.castShadow=!0,t.add(kt);let vt=new V(new me(1.2,1.2,.55,14),Me);vt.position.copy(kt.position),t.add(vt)}let Zt=108,ut=8,bt=pn(Zt,ut),Ut=new Gt;Ut.position.set(Zt,bt+8,ut),Ut.rotation.y=Math.PI*.46;let Q=new V(new Ie(11,1.35,12,36),new qt({color:6243988,roughness:.6,metalness:.25}));Q.castShadow=!0,Ut.add(Q);let Et=new V(new Ie(9.6,.22,8,48),new ee({color:6488053}));Ut.add(Et),t.add(Ut);let Tt=58,_t=-112,Nt=pn(Tt,_t),zt=new Gt;zt.position.set(Tt,Nt-1,_t);let O=new V(new me(6,7.4,5,16),new qt({color:14275319,roughness:.4}));O.position.y=2.5,zt.add(O);let ie=new V(new we(5.8,18,12,0,Math.PI*2,0,Math.PI*.55),new qt({color:7226575,roughness:.28,metalness:.5}));ie.position.y=5,zt.add(ie);let Dt=new V(new we(.9,12,12),new ee({color:16766840}));Dt.position.y=11.4,zt.add(Dt),t.add(zt);let Qt=new dr(1,0),ht=new qt({color:6506643,roughness:.92}),De=220,ce=new ei(Qt,ht,De);ce.castShadow=!0,ce.receiveShadow=!0;let I=new ln;for(let it=0;it<De;it++){let rt=Le(it*3.1)*Math.PI*2,Mt=24+Le(it*7.3)*270,kt=Math.cos(rt)*Mt,vt=Math.sin(rt)*Mt,mt=pn(kt,vt),Pt=.7+Le(it*11.7)*2.8;I.position.set(kt,mt+Pt*.22,vt),I.rotation.set(Le(it)*3,Le(it*2)*3,Le(it*5)*3),I.scale.set(Pt*(.8+Le(it*13)*.6),Pt*(.45+Le(it*17)*.7),Pt),I.updateMatrix(),ce.setMatrixAt(it,I.matrix)}t.add(ce);let b=new qt({color:4533104,roughness:.85}),lt=[12865023,16727972,3066879,3080128,16752686,16769357,16735324,8257386].map(it=>new qt({color:it,emissive:it,emissiveIntensity:.5,roughness:.45})),wt=140;for(let it=0;it<wt;it++){let rt=Le(it*5.7+10)*Math.PI*2,Mt=26+Le(it*9.1+2)*255,kt=Math.cos(rt)*Mt,vt=Math.sin(rt)*Mt;if(Math.hypot(kt-on.x,vt-on.z)<26)continue;let mt=pn(kt,vt);if(mt<Gn+1.5||mt>24)continue;let Pt=new Gt;Pt.position.set(kt,mt,vt);let de=3.2+Le(it*2.9)*4.5,re=new V(new me(.18,.42,de,7),b);re.position.y=de*.5,re.castShadow=!0,Pt.add(re);let Fe=lt[it%lt.length],Be=new V(new we(1.6+Le(it*4.2)*1.4,9,7),Fe);Be.scale.set(1.25,.55,1.25),Be.position.y=de+.2,Be.castShadow=!0,Pt.add(Be),t.add(Pt)}let yt=new Ve(1,5.2,6),ne=new qt({color:16777215,emissive:8930559,emissiveIntensity:.55,roughness:.16,metalness:.3}),Bt=[new It(5567231),new It(16736210),new It(16766064),new It(8257386),new It(12087039),new It(16747100)],Wt=80,Se=new ei(yt,ne,Wt);for(let it=0;it<Wt;it++){let rt,Mt;if(it<24){let mt=Le(it*6.3)*Math.PI*2,Pt=4+Le(it*8.1)*32;rt=-48+Math.cos(mt)*Pt,Mt=-38+Math.sin(mt)*Pt}else{let mt=Le(it*12.1)*Math.PI*2,Pt=36+Le(it*14.3)*240;rt=Math.cos(mt)*Pt,Mt=Math.sin(mt)*Pt}let kt=pn(rt,Mt),vt=.7+Le(it*15.7)*1.9;I.position.set(rt,kt+vt*1.9,Mt),I.rotation.set((Le(it)-.5)*.45,Le(it*3)*Math.PI,(Le(it*7)-.5)*.45),I.scale.set(vt*.55,vt*1.25,vt*.55),I.updateMatrix(),Se.setMatrixAt(it,I.matrix),Se.setColorAt(it,Bt[it%Bt.length])}Se.instanceColor&&(Se.instanceColor.needsUpdate=!0),t.add(Se);for(let it=0;it<26;it++){let rt=Le(it*3.9+5)*Math.PI*2,Mt=6+Le(it*7.7)*28,kt=-104+Math.cos(rt)*Mt,vt=34+Math.sin(rt)*Mt,mt=pn(kt,vt),Pt=new Gt;Pt.position.set(kt,mt,vt);let de=2.5+Le(it*4.4)*3.5,re=new V(new me(.32,.55,de,8),new qt({color:15128319,roughness:.65}));re.position.y=de*.5,Pt.add(re);let Fe=new V(new we(2.1+Le(it*2.1)*1.4,12,8,0,Math.PI*2,0,Math.PI*.55),new qt({color:[16727972,3080128,16752686,3066879][it%4],emissive:[14685578,1038496,14186496,39128][it%4],emissiveIntensity:.8,roughness:.35}));Fe.position.y=de,Pt.add(Fe),t.add(Pt)}{let it=new we(.3,7,6),rt=new ee({color:16777215}),Mt=520,kt=new ei(it,rt,Mt),vt=[16736210,5435647,16766064,8257386,16747100,12087039].map(Pt=>new It(Pt)),mt=0;for(let Pt=0;Pt<Mt*2&&mt<Mt;Pt++){let de=Le(Pt*4.7+400)*Math.PI*2,re=18+Le(Pt*6.1+400)*290,Fe=Math.cos(de)*re,Be=Math.sin(de)*re,tn=pn(Fe,Be);if(tn<Gn+1.2||Math.hypot(Fe-on.x,Be-on.z)<15)continue;let Ne=.7+Le(Pt*8.3)*1.3;I.position.set(Fe,tn+.55*Ne,Be),I.rotation.set(0,0,0),I.scale.set(Ne,Ne*.75,Ne),I.updateMatrix(),kt.setMatrixAt(mt,I.matrix),kt.setColorAt(mt,vt[mt%vt.length]),mt++}kt.count=mt,kt.instanceColor&&(kt.instanceColor.needsUpdate=!0),t.add(kt)}let Rt=[16727972,3066879,16752686,3080128,12087039,16766064];function jt(it,rt,Mt,kt,vt){let mt=pn(rt,Mt),Pt=new Gt;Pt.position.set(rt,mt,Mt),Pt.rotation.y=vt;let de=new V(new me(2.3,2.6,2.3,12),new qt({color:15919615,roughness:.6}));de.position.y=1.15,de.castShadow=!0,de.receiveShadow=!0,Pt.add(de);let re=new V(new Ve(3.1,2.1,12),new qt({color:kt,emissive:kt,emissiveIntensity:.35,roughness:.45}));re.position.y=3.3,re.castShadow=!0,Pt.add(re);let Fe=new V(new Ae(1.1,1.8,.14),new ee({color:16766064}));Fe.position.set(0,.95,2.45),Pt.add(Fe);let Be=new V(new Ae(.8,.8,.12),new ee({color:8255999}));Be.position.set(1.7,1.5,1.55),Be.rotation.y=Math.PI/4,Pt.add(Be);let tn=new V(new me(.07,.07,2.6,6),new qt({color:4537198,roughness:.5}));tn.position.set(2.9,1.3,1.4),Pt.add(tn);let Ne=new V(new we(.28,10,8),new ee({color:kt}));Ne.position.set(2.9,2.7,1.4),Pt.add(Ne),it.add(Pt)}[{cx:-42,cz:-26,spots:[[-9,-4],[7,-9],[11,5],[-5,11],[0,-15]]},{cx:-100,cz:38,spots:[[-10,2],[8,-8],[12,7],[-4,13],[2,-14]]},{cx:165,cz:150,spots:[[-12,-3],[9,-11],[13,6],[-6,13],[1,-17]]},{cx:-150,cz:-145,spots:[[-11,0],[8,-10],[12,8],[-5,14],[0,-16]]},{cx:212,cz:52,spots:[[-8,-5],[9,3],[4,12],[-3,-13]]}].forEach((it,rt)=>{it.spots.forEach(([Mt,kt],vt)=>{jt(t,it.cx+Mt,it.cz+kt,Rt[(rt+vt)%Rt.length],Le((rt+1)*(vt+3)*7)*Math.PI*2)})});{let it=[{pts:[[0,-11],[-24,-24],[-48,-38]],col:5435647},{pts:[[0,-11],[52,-6],[108,8]],col:16766064},{pts:[[0,-11],[30,-62],[58,-112]],col:12087039},{pts:[[0,-11],[-52,14],[-104,34]],col:16739029},{pts:[[0,-11],[70,66],[165,155]],col:16747100},{pts:[[0,-11],[-78,-84],[-150,-150]],col:5151743},{pts:[[0,-11],[2,100],[6,205]],col:8257386},{pts:[[0,-11],[110,26],[215,55]],col:3080128}],rt=[],Mt=[],kt=new $e,vt=new ri,mt=new L(1,1,1);for(let de of it){let re=de.pts.map(([tn,Ne])=>new L(tn,pn(tn,Ne)+.35,Ne)),Fe=new bs(re),Be=42;for(let tn=0;tn<=Be;tn++){let Ne=Fe.getPoint(tn/Be);Math.hypot(Ne.x-on.x,Ne.z-on.z)<13||(Ne.y=pn(Ne.x,Ne.z)+.3,kt.compose(Ne,vt,mt),rt.push(kt.clone()),Mt.push(new It(de.col)))}}let Pt=new ei(new me(1.25,1.25,.16,10),new ee({color:16777215,transparent:!0,opacity:.85}),rt.length);rt.forEach((de,re)=>{Pt.setMatrixAt(re,de),Pt.setColorAt(re,Mt[re])}),Pt.instanceColor&&(Pt.instanceColor.needsUpdate=!0),t.add(Pt)}let fe=[],te=h1.map(it=>{let rt=pn(it.x,it.z),Mt=new Gt;Mt.position.set(it.x,rt+.3,it.z);let kt=new V(new Ie(3.1,.3,10,32),new ee({color:16766064}));kt.rotation.x=Math.PI/2,Mt.add(kt);let vt=new V(new Ri(2.9,32),new ee({color:5435647,transparent:!0,opacity:.32,side:Ze,depthWrite:!1}));vt.rotation.x=-Math.PI/2,Mt.add(vt);let mt=new V(new me(.5,1.6,26,10,1,!0),new ee({color:16766064,transparent:!0,opacity:.16,blending:dn,depthWrite:!1,side:Ze}));return mt.position.y=13,Mt.add(mt),t.add(Mt),fe.push(Mt),{name:it.name,pos:new L(it.x,rt+.5,it.z)}}),ae=[];{let it=[{x:-48,y:34,z:-38,col:16736210},{x:108,y:46,z:8,col:16766064},{x:-104,y:40,z:34,col:3080128},{x:100,y:72,z:88,col:5435647},{x:165,y:58,z:155,col:16747100},{x:-150,y:52,z:-150,col:5151743},{x:6,y:44,z:205,col:8257386},{x:215,y:38,z:55,col:12087039}];for(let rt of it){let Mt=new Gt;Mt.position.set(rt.x,rt.y,rt.z);let kt=new V(new Ie(9,.65,10,40),new ee({color:rt.col}));Mt.add(kt);let vt=new V(new Ie(7.6,.22,8,40),new ee({color:16777215,transparent:!0,opacity:.85}));Mt.add(vt),Mt.rotation.y=Le(rt.x+rt.z)*Math.PI,t.add(Mt),ae.push({pos:new L(rt.x,rt.y,rt.z),mesh:Mt,radius:9})}}let ge=[],Te=[{x:0,y:66,z:-78,r:16},{x:-66,y:58,z:-18,r:13},{x:74,y:74,z:-34,r:14},{x:24,y:88,z:58,r:12},{x:-140,y:78,z:-120,r:15,col:5151743},{x:150,y:82,z:130,r:16,col:16747100},{x:-185,y:70,z:95,r:13,col:3080128},{x:205,y:64,z:45,r:12,col:16739029},{x:20,y:96,z:185,r:14,col:8257386},{x:-40,y:104,z:-215,r:15,col:12087039},{x:240,y:92,z:-120,r:17,col:16766064},{x:-250,y:86,z:-40,r:14,col:5435647}],G=new qt({color:4861317,roughness:.92}),Ct=[12942079,5435647,16766064,16739029];Te.forEach((it,rt)=>{let Mt=new Gt;Mt.position.set(it.x,it.y,it.z);let kt=it.col||Ct[rt%Ct.length],vt=new qt({color:7161288,emissive:kt,emissiveIntensity:.1,roughness:.78}),mt=new V(new me(it.r,it.r*.88,3.2,18),vt);mt.position.y=-1.6,mt.receiveShadow=!0,Mt.add(mt);let Pt=new V(new Ve(it.r*.86,it.r*1.1,14),G);Pt.rotation.x=Math.PI,Pt.position.y=-3.2-it.r*.55,Mt.add(Pt);let de=new V(new pr(2.4,0),new ee({color:kt}));de.position.y=-3.4-it.r*1.12,Mt.add(de);let re=new V(new Ie(it.r*.86,.2,8,36),new ee({color:kt}));re.rotation.x=Math.PI/2,re.position.y=.08,Mt.add(re);let Fe=new V(new me(.22,.4,3.4,7),new qt({color:4533104,roughness:.85}));Fe.position.set(-it.r*.35,1.7,-it.r*.2),Mt.add(Fe);let Be=new V(new we(2.1,10,8),new qt({color:kt,emissive:kt,emissiveIntensity:.55,roughness:.45}));Be.scale.set(1.3,.55,1.3),Be.position.set(-it.r*.35,3.7,-it.r*.2),Mt.add(Be);for(let tn of[-1,1]){let Ne=new V(new we(.42,10,8),new ee({color:16766064}));Ne.position.set(tn*it.r*.55,1.1,it.r*.3),Mt.add(Ne)}t.add(Mt),ge.push({x:it.x,y:it.y,z:it.z,r:it.r,mesh:Mt,baseY:it.y})});{let it=[[0,1],[0,2],[0,3]],rt=new ee({color:8255999,transparent:!0,opacity:.28,blending:dn,depthWrite:!1});for(let[Mt,kt]of it){let vt=Te[Mt],mt=Te[kt],Pt=new L((vt.x+mt.x)/2,Math.min(vt.y,mt.y)-3.5,(vt.z+mt.z)/2),de=new ur(new L(vt.x,vt.y,vt.z),Pt,new L(mt.x,mt.y,mt.z)),re=new V(new ga(de,24,.55,6),rt);t.add(re)}}let st=new Gt;i.add(st);let ft=[],Ot=new we(1,9,7),Ft=new qt({color:16770298,emissive:12606719,emissiveIntensity:.42,roughness:.95,metalness:0,transparent:!0,opacity:.9}),Yt=[{count:36,yMin:46,yMax:62,rMin:35,rMax:410,scaleMin:1,scaleMax:2},{count:48,yMin:78,yMax:98,rMin:15,rMax:540,scaleMin:1.4,scaleMax:2.8},{count:32,yMin:112,yMax:132,rMin:10,rMax:580,scaleMin:1.8,scaleMax:3.3}],Ue=0;for(let it of Yt)for(let rt=0;rt<it.count;rt++){Ue++;let Mt=new Gt,kt=Le(Ue*3.7)*Math.PI*2,vt=it.rMin+Le(Ue*6.9)*(it.rMax-it.rMin),mt=it.yMin+Le(Ue*11.3)*(it.yMax-it.yMin),Pt=it.scaleMin+Le(Ue*17.1)*(it.scaleMax-it.scaleMin),de=4+Ue%4;for(let re=0;re<de;re++){let Fe=new V(Ot,Ft),Be=(re-de/2)*5.2+(Le(Ue*21+re)-.5)*4,tn=(Le(Ue*27+re)-.35)*2.8,Ne=(Le(Ue*31+re)-.5)*6.5,Ji=(4.2+Le(Ue*37+re)*3.8)*Pt;Fe.position.set(Be*Pt*.55,tn*Pt*.45,Ne*Pt*.5),Fe.scale.set(Ji*1.45,Ji*.58,Ji*1.05),Mt.add(Fe)}Mt.position.set(Math.cos(kt)*vt,mt,Math.sin(kt)*vt),Mt.rotation.y=Le(Ue*41)*Math.PI*2,st.add(Mt),ft.push({mesh:Mt,speed:1.4+Le(Ue*47)*2.2,y:mt,limit:520})}let sn=Lu(),ue=new Jn({map:sn,transparent:!0,opacity:.42,depthWrite:!1,color:16049407});for(let it=0;it<36;it++){let rt=new ti(ue),Mt=Le(it*9.3+200)*Math.PI*2,kt=15+Le(it*12.7+200)*240,vt=72+Le(it*5.1+200)*52;rt.position.set(Math.cos(Mt)*kt,vt,Math.sin(Mt)*kt);let mt=48+Le(it*8.4)*56;rt.scale.set(mt,mt*.52,1),st.add(rt)}function He(it,rt,Mt){St.rotation.y+=it*.9,Et.rotation.z+=it*.4,Z.rotation.y+=it*.25;for(let mt=0;mt<fe.length;mt++)fe[mt].rotation.y=rt*(.5+mt%3*.18);for(let mt=0;mt<ae.length;mt++)ae[mt].mesh.rotation.z=rt*(.35+mt%4*.09),ae[mt].mesh.rotation.y+=it*.12;A.emissiveIntensity=.75+Math.sin(rt*.9)*.18;for(let mt of ft)mt.mesh.position.x+=mt.speed*it,mt.mesh.position.x>mt.limit&&(mt.mesh.position.x=-mt.limit);for(let mt=0;mt<ge.length;mt++){let Pt=ge[mt];Pt.mesh.position.y=Pt.baseY+Math.sin(rt*.6+mt*1.7)*.35,Pt.y=Pt.mesh.position.y}let kt=1-be.smoothstep(Mt,225,310);t.visible=kt>.01,f.opacity=kt,f.transparent=kt<.99,A.opacity=kt*.88;let vt=1-be.smoothstep(Mt,240,340);st.visible=vt>.01,Ft.opacity=vt*.88,ue.opacity=vt*.42}function je(it,rt,Mt){let kt=pn(it,rt);Math.hypot(it-on.x,rt-on.z)<11.2&&Mt>=-1&&(kt=Math.max(kt,.52));for(let vt of ge)Math.hypot(it-vt.x,rt-vt.z)<vt.r-.5&&Mt>=vt.y-2.5&&(kt=Math.max(kt,vt.y));return kt}return{group:t,cloudGroup:st,floatingIslands:ge,teleportPads:te,boostRings:ae,getSurfaceHeight:je,update:He}}function _r(i,t,e=3.2,n=.95){let s=new we(i,36,28),r=new $n({transparent:!0,depthWrite:!1,side:vn,blending:dn,uniforms:{uColor:{value:new It(t)},uPower:{value:e},uIntensity:{value:n},uOpacity:{value:1}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uPower;
      uniform float uIntensity;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        float rim = pow(clamp(1.0 + dot(normalize(vNormal), normalize(vViewPos)), 0.0, 1.0), uPower);
        gl_FragColor = vec4(uColor, rim * uIntensity * uOpacity);
      }
    `});return{mesh:new V(s,r),mat:r}}function Zu(i){let t=new Gt;i.add(t);let e=new we(2600,32,20),n=new ee({map:Hu(),side:vn,depthWrite:!1}),s=new V(e,n);s.renderOrder=-20,t.add(s);let r=6500,o=new Float32Array(r*3),a=new Float32Array(r*3),c=[new It(16777215),new It(14465279),new It(10284799),new It(16769448),new It(16758254)];for(let vt=0;vt<r;vt++){let mt=Math.random()*Math.PI*2,Pt=Math.acos(2*Math.random()-1),de=900+Math.random()*1450;o[vt*3]=de*Math.sin(Pt)*Math.cos(mt),o[vt*3+1]=de*Math.cos(Pt),o[vt*3+2]=de*Math.sin(Pt)*Math.sin(mt);let re=c[vt%c.length];a[vt*3]=re.r,a[vt*3+1]=re.g,a[vt*3+2]=re.b}let l=new fn;l.setAttribute("position",new un(o,3)),l.setAttribute("color",new un(a,3));let h=new Gi({size:6.4,vertexColors:!0,transparent:!0,opacity:.9,map:Si("rgba(255,255,255,1)","rgba(200,170,255,0.4)"),depthWrite:!1,blending:dn,sizeAttenuation:!0}),u=new hs(l,h);t.add(u);let d=new L(0,-235,0),m=215,_=new Gt;_.position.copy(d);let E=new qt({map:Fu(),roughness:.72,metalness:.08,emissive:2495060,emissiveIntensity:.35,transparent:!0,opacity:0}),g=new V(new we(m,48,36),E);_.add(g);let p=_r(m*1.13,11041535,3,1);_.add(p.mesh),t.add(_);let w=new L(-290,410,-260),v=64,f=new Gt;f.position.copy(w);let P=new V(new we(v,42,32),new qt({map:Ou(),roughness:.92,metalness:.05}));f.add(P);let x=_r(v*1.12,10079487,3.6,.55);f.add(x.mesh);let A=new V(new me(13,14.5,2.2,32),new qt({color:4541045,roughness:.5,metalness:.35}));A.position.set(0,v-.6,0),f.add(A);let H=new V(new Ie(11.5,.25,8,36),new ee({color:6488053}));H.rotation.x=Math.PI/2,H.position.set(0,v+.6,0),f.add(H);let q=new V(new me(.12,.12,6,8),new ee({color:15132927}));q.position.set(8.5,v+3.2,0),f.add(q);let y=new V(new Ae(2.8,1.5,.12),new ee({color:12609791}));y.position.set(9.9,v+5.2,0),f.add(y),t.add(f);let S=new L(560,520,-760),Y=148,Z=new Gt;Z.position.copy(S);let $=new V(new we(Y,48,36),new qt({map:Nu(),roughness:.65,emissive:3674982,emissiveIntensity:.4}));Z.add($);let j=_r(Y*1.12,14254335,2.8,.95);Z.add(j.mesh);let W=new mr(Y*1.32,Y*2.28,96),pt=W.attributes.position,ot=W.attributes.uv;for(let vt=0;vt<pt.count;vt++){let mt=pt.getX(vt),Pt=pt.getY(vt),re=(Math.hypot(mt,Pt)-Y*1.32)/(Y*(2.28-1.32));ot.setXY(vt,re,.5)}let St=new V(W,new ee({map:zu(),side:Ze,transparent:!0,opacity:.92,depthWrite:!1}));St.rotation.x=Math.PI*.42,St.rotation.y=.25,Z.add(St),t.add(Z);let Lt=new L(-620,480,-780),Vt=86,Me=new Gt;Me.position.copy(Lt);let Zt=new V(new we(Vt,42,32),new qt({map:Bu(),emissive:16734746,emissiveIntensity:.35,roughness:.78}));Me.add(Zt);let ut=_r(Vt*1.14,16742971,3,.85);Me.add(ut.mesh);let bt=new V(new me(14,16,2.2,24),new qt({color:3875630,roughness:.55,metalness:.3}));bt.position.set(0,Vt-.6,0),Me.add(bt);let Ut=new V(new Ie(12.2,.25,8,36),new ee({color:16757575}));Ut.rotation.x=Math.PI/2,Ut.position.set(0,Vt+.6,0),Me.add(Ut),t.add(Me);let Q=new L(430,470,300),Et=66,Tt=new Gt;Tt.position.copy(Q);let _t=new V(new we(Et,42,32),new qt({map:ku(),emissive:7807692,emissiveIntensity:.5,roughness:.35,metalness:.3}));Tt.add(_t);let Nt=_r(Et*1.14,16763230,2.9,1.05);Tt.add(Nt.mesh);let zt=new V(new me(13.5,15.5,2.2,28),new qt({color:3877486,roughness:.4,metalness:.4}));zt.position.set(0,Et-.6,0),Tt.add(zt);let O=new V(new Ie(11.8,.28,8,36),new ee({color:5566719}));O.rotation.x=Math.PI/2,O.position.set(0,Et+.6,0),Tt.add(O);let ie=[16736210,5566719,16766064,8257386,16747100,12087039];for(let vt=0;vt<9;vt++){let mt=vt/9*Math.PI*2,Pt=ie[vt%ie.length],de=new V(new Ve(1.2+vt%3*.5,6+vt%4*2.2,6),new qt({color:Pt,emissive:Pt,emissiveIntensity:.9,roughness:.2})),re=16+vt%3*7;de.position.set(Math.cos(mt)*re,Et-4+vt%4,Math.sin(mt)*re),de.rotation.set(Math.sin(mt)*.25,0,Math.cos(mt)*.25),Tt.add(de)}t.add(Tt);let Dt=[];{let vt=[{from:new L(0,235,0),to:new L(195,365,-170),col:5566719},{from:new L(0,235,0),to:new L(-290,410,-260),col:16736210},{from:new L(195,365,-170),to:new L(430,470,300),col:16766064}];for(let mt of vt)for(let Pt of[.28,.52,.76]){let de=mt.from.clone().lerp(mt.to,Pt),re=new V(new Ie(11,.5,8,36),new ee({color:mt.col,transparent:!0,opacity:.75}));re.position.copy(de),re.lookAt(mt.to),t.add(re),Dt.push(re)}}{let vt=[{p:[720,620,420],r:20,c:3066040},{p:[-760,560,380],r:26,c:16747100},{p:[300,700,-900],r:17,c:16736210},{p:[-480,740,-520],r:22,c:8257386},{p:[820,420,-380],r:14,c:16766064},{p:[-180,620,860],r:24,c:5151743}];for(let mt of vt){let Pt=new V(new we(mt.r,24,18),new qt({color:mt.c,emissive:mt.c,emissiveIntensity:.35,roughness:.6}));Pt.position.set(...mt.p),t.add(Pt);let de=_r(mt.r*1.18,mt.c,3.2,.7);de.mesh.position.set(...mt.p),t.add(de.mesh)}}let Qt=new L(195,365,-170),ht=new Gt;ht.position.copy(Qt);let De=new qt({color:14278911,metalness:.65,roughness:.28}),ce=new V(new Ie(30,3.2,12,48),De);ce.rotation.x=Math.PI*.12,ht.add(ce);let I=new V(new Ie(26.5,.55,8,48),new ee({color:6223615}));I.rotation.copy(ce.rotation),ht.add(I);let b=new qt({color:2778879,emissive:2245836,emissiveIntensity:.75,metalness:.8,roughness:.2});for(let vt of[-1,1]){let mt=new V(new Ae(26,1.4,1.4),De);mt.position.x=vt*43,ht.add(mt);let Pt=new V(new Ae(22,12,.5),b);Pt.position.x=vt*46,ht.add(Pt)}t.add(ht);let X=new Gt;X.position.copy(Qt);let lt=new V(new me(20,21.5,2,36),new qt({color:9412568,metalness:.6,roughness:.35}));lt.position.y=-.5,X.add(lt);let wt=new V(new Ie(18.2,.28,8,48),new ee({color:16766064}));wt.rotation.x=Math.PI/2,wt.position.y=.55,X.add(wt);let yt=new qt({color:14278911,metalness:.55,roughness:.3}),ne=new V(new Ae(9,4.5,6),yt);ne.position.set(-10,2.7,-7),X.add(ne);let Bt=new V(new Ae(6,3,5),new qt({color:12087039,emissive:5904056,emissiveIntensity:.4,roughness:.4}));Bt.position.set(11,2,6),X.add(Bt);let Wt=new V(new Ae(9.2,1.2,6.2),new ee({color:8255999}));Wt.position.set(-10,3.4,-7),X.add(Wt);let Se=new V(new we(.7,12,10),new ee({color:16733542}));Se.position.set(-10,5.8,-7),X.add(Se);let Rt=new V(new me(.12,.12,9,6),yt);Rt.position.set(13,5,-10),X.add(Rt);let jt=new V(new we(.45,10,8),new ee({color:16766064}));jt.position.set(13,9.6,-10),X.add(jt),t.add(X);let xe=new L(0,620,-1020),fe=new Gt;fe.position.copy(xe);let te=new V(new Ie(54,4.2,14,64),new qt({color:8015103,emissive:3871385,emissiveIntensity:.7,metalness:.6,roughness:.25}));fe.add(te);let ae=new V(new Ie(49,1.1,10,64),new ee({color:6488053}));fe.add(ae);let ge=new V(new Ri(48,48),new ee({color:12019967,transparent:!0,opacity:.18,side:Ze,blending:dn,depthWrite:!1}));fe.add(ge),t.add(fe);let Te=260,G=new dr(1,0),Ct=new qt({color:7299215,roughness:.9,metalness:.12}),st=new ei(G,Ct,Te),ft=[],Ot=new ln;for(let vt=0;vt<Te;vt++){let mt=vt/Te*Math.PI*2+(Math.random()-.5)*.2,Pt=390+Math.random()*520,de=Math.cos(mt)*Pt,re=Math.sin(mt)*Pt-280,Fe=330+Math.random()*340,Be=3.5+Math.random()*14;ft.push({x:de,y:Fe,z:re,s:Be,rx:Math.random()*6,ry:Math.random()*6,vrx:(Math.random()-.5)*.5,vry:(Math.random()-.5)*.6}),Ot.position.set(de,Fe,re),Ot.scale.set(Be,Be*.78,Be*.92),Ot.updateMatrix(),st.setMatrixAt(vt,Ot.matrix)}t.add(st);let Ft=new Gt,Yt=new V(new we(5.5,16,12),new ee({color:14679807}));Ft.add(Yt);let Ue=new V(new Ve(8,120,12,1,!0),new ee({color:6809849,transparent:!0,opacity:.35,side:Ze,blending:dn,depthWrite:!1}));Ue.rotation.x=Math.PI/2,Ue.position.z=60,Ft.add(Ue),t.add(Ft);let sn=new Gt,ue=new V(new we(4,14,10),new ee({color:16769272}));sn.add(ue);let He=new V(new Ve(6,90,12,1,!0),new ee({color:16739029,transparent:!0,opacity:.8,side:Ze,blending:dn,depthWrite:!1}));He.rotation.x=Math.PI/2,He.position.z=45,sn.add(He),t.add(sn);let je=new ti(new Jn({map:Si("rgba(255,250,225,1)","rgba(255,130,220,0.45)"),blending:dn,depthWrite:!1}));je.position.set(-1e3,820,-1700),je.scale.set(360,360,1),t.add(je);let it=[{name:"AURELIA",pos:new L(0,15,0),color:"#c57aff",spaceOnly:!0},{name:"LUNA-V",pos:new L(w.x,w.y+v+6,w.z),color:"#9ee8ff",radius:v,padY:w.y+v+.5},{name:"AMETHYST",pos:S.clone(),color:"#e879ff",radius:Y},{name:"EMBER",pos:new L(Lt.x,Lt.y+Vt+6,Lt.z),color:"#ff9d5c",radius:Vt,padY:Lt.y+Vt+.5},{name:"PRISM-9",pos:new L(Q.x,Q.y+Et+6,Q.z),color:"#ffd470",radius:Et,padY:Q.y+Et+.5},{name:"SKY CITY",pos:new L(152,46,-88),color:"#ff5fd2",spaceOnly:!1},{name:"NOVA STN",pos:Qt.clone(),color:"#5ef6ff",radius:30},{name:"WARP GATE",pos:xe.clone(),color:"#a5b4fc",radius:54}],rt=[{name:"LUNA-V",center:w,radius:v,padRadius:13.5,gravity:4.8},{name:"EMBER",center:Lt,radius:Vt,padRadius:14.5,gravity:6.4},{name:"PRISM-9",center:Q,radius:Et,padRadius:14,gravity:7.2},{name:"NOVA STATION",center:new L(Qt.x,Qt.y-24,Qt.z),radius:24,padRadius:19,gravity:6}],Mt=[{center:S,radius:Y+4},{center:d,radius:m-8}];function kt(vt,mt,Pt){let de=Pt.y,re=be.smoothstep(de,150,235);g.visible=re>.01,p.mesh.visible=re>.01,E.opacity=re,p.mat.uniforms.uOpacity.value=re,g.rotation.y+=vt*.015,Se.material.color.setHex(Math.sin(mt*4.2)>0?16733542:6689058),$.rotation.y+=vt*.035,ht.rotation.z+=vt*.24,ht.rotation.y+=vt*.06,ae.rotation.z-=vt*.55,ge.rotation.z+=vt*.35,s.position.copy(Pt),u.position.copy(Pt),h.opacity=be.lerp(.32,.98,be.smoothstep(de,55,195));let Fe=mt*.045;Ft.position.set(Math.cos(Fe)*760,560+Math.sin(Fe*2)*80,Math.sin(Fe)*760-260),Ft.rotation.y=-Fe;let Be=mt*.028+2.6;sn.position.set(Math.cos(Be)*950,700+Math.sin(Be*2)*90,Math.sin(Be)*950+120),sn.rotation.y=-Be,_t.rotation.y+=vt*.05;for(let tn of Dt)tn.rotation.z+=vt*.4;for(let tn=0;tn<Te;tn++){let Ne=ft[tn];Ne.rx+=Ne.vrx*vt,Ne.ry+=Ne.vry*vt,Ot.position.set(Ne.x,Ne.y,Ne.z),Ot.rotation.set(Ne.rx,Ne.ry,0),Ot.scale.set(Ne.s,Ne.s*.78,Ne.s*.92),Ot.updateMatrix(),st.setMatrixAt(tn,Ot.matrix)}st.instanceMatrix.needsUpdate=!0}return{spaceGroup:t,landmarks:it,landableBodies:rt,solidSpheres:Mt,stationPos:Qt,gatePos:xe,moonPos:w,moonRadius:v,giantPos:S,giantRadius:Y,emberPos:Lt,emberRadius:Vt,prismPos:Q,prismRadius:Et,aureliaCenter:d,aureliaRadius:m,update:kt}}function $u(){let i=new Gt,t=new Gt;i.add(t);let e=new qt({color:15855871,roughness:.42,metalness:.08}),n=new qt({color:11032063,emissive:5904056,emissiveIntensity:.35,roughness:.4,metalness:.25}),s=new qt({color:2498375,roughness:.65}),r=new qt({color:5108991,emissive:1476778,emissiveIntensity:.65,metalness:.78,roughness:.14}),o=new V(new Cn(.42,.68,6,12),e);o.position.y=1.24,o.castShadow=!0,t.add(o);let a=new V(new me(.44,.44,.22,12),n);a.position.y=1.05,t.add(a);let c=new V(new Ae(.24,.18,.1),new ee({color:6488053}));c.position.set(0,1.32,.4),t.add(c);let l=new V(new we(.46,20,16),e);l.position.y=2.02,l.castShadow=!0,t.add(l);let h=new V(new Ie(.36,.07,8,18),n);h.rotation.x=Math.PI/2,h.position.y=1.66,t.add(h);let u=new V(new we(.35,18,14),r);u.scale.set(1.02,.76,.52),u.position.set(0,2.03,.31),t.add(u);let d=new V(new me(.025,.025,.35,6),s);d.position.set(.34,2.38,-.05),t.add(d);let m=new V(new we(.06,8,8),new ee({color:16740568}));m.position.set(.34,2.57,-.05),t.add(m);let _=new V(new Ae(.66,.76,.32),s);_.position.set(0,1.34,-.44),_.castShadow=!0,t.add(_);let E=[];for(let v of[-.2,.2]){let f=new V(new me(.09,.13,.26,8),n);f.position.set(v,.88,-.46),t.add(f);let P=new V(new Ve(.11,.75,8),new ee({color:6289151,transparent:!0,opacity:.9,blending:dn,depthWrite:!1}));P.rotation.x=Math.PI,P.position.set(v,.42,-.46),P.visible=!1,t.add(P),E.push(P)}let g=[];for(let v of[-.21,.21]){let f=new Gt;f.position.set(v,.78,0);let P=new V(new Cn(.13,.36,4,8),s);P.position.y=-.32,P.castShadow=!0,f.add(P);let x=new V(new Ae(.28,.2,.42),e);x.position.set(0,-.66,.08),f.add(x),t.add(f),g.push(f)}let p=[];for(let v of[-.52,.52]){let f=new Gt;f.position.set(v,1.54,0);let P=new V(new Cn(.11,.42,4,8),e);P.position.y=-.26,P.rotation.z=v>0?.16:-.16,P.castShadow=!0,f.add(P);let x=new V(new we(.12,8,8),n);x.position.set(v>0?.06:-.06,-.54,0),f.add(x),t.add(f),p.push(f)}let w=new ti(new Jn({map:Si("rgba(130,245,255,0.45)","rgba(130,80,255,0.12)"),transparent:!0,depthWrite:!1}));return w.scale.set(2.2,2.2,1),w.position.y=.05,i.add(w),{mesh:i,bodyPivot:t,legs:g,arms:p,jetFlames:E,setSuit(v){n.color.setHex(v),n.emissive.setHex(v).multiplyScalar(.35)},setJetpack(v,f){for(let P of E)if(P.visible=v,v){let x=.85+Math.sin(f*45)*.25;P.scale.set(.95,x*1.15,.95)}},animateWalk(v,f,P){if(f)g[0].rotation.x=be.lerp(g[0].rotation.x,.28,.15),g[1].rotation.x=be.lerp(g[1].rotation.x,-.2,.15),p[0].rotation.x=be.lerp(p[0].rotation.x,-.55,.15),p[1].rotation.x=be.lerp(p[1].rotation.x,-.55,.15),t.position.y=be.lerp(t.position.y,.05,.15);else if(v>.08){let x=Math.sin(P*11.5)*.72*v;g[0].rotation.x=x,g[1].rotation.x=-x,p[0].rotation.x=-x*.7,p[1].rotation.x=x*.7,t.position.y=Math.abs(Math.sin(P*11.5))*.11*v,t.rotation.x=.1*v}else g[0].rotation.x=be.lerp(g[0].rotation.x,0,.18),g[1].rotation.x=be.lerp(g[1].rotation.x,0,.18),p[0].rotation.x=be.lerp(p[0].rotation.x,0,.18),p[1].rotation.x=be.lerp(p[1].rotation.x,0,.18),t.position.y=Math.sin(P*2.2)*.025,t.rotation.x=be.lerp(t.rotation.x,0,.18)}}}function Ju(){let i=new Gt,t=new Gt;i.add(t);let e=new qt({color:16052991,roughness:.28,metalness:.32}),n=new qt({color:8274175,roughness:.32,metalness:.42}),s=new qt({color:16762980,roughness:.26,metalness:.72}),r=new qt({color:2498626,roughness:.52,metalness:.55}),o=new qt({color:6289151,emissive:1474730,emissiveIntensity:.72,metalness:.85,roughness:.12}),a=new V(new me(1.55,2.05,8.8,20),e);a.position.y=6.2,a.castShadow=!0,t.add(a);let c=new V(new me(1.74,1.82,1.35,20),n);c.position.y=8.4,t.add(c);let l=new V(new me(1.86,1.94,.5,20),new qt({color:16736210,emissive:16723886,emissiveIntensity:.5,roughness:.3}));l.position.y=5.6,t.add(l);let h=new V(new me(1.94,2,.55,20),s);h.position.y=3.35,t.add(h);let u=new V(new Ve(1.55,3.8,20),n);u.position.y=12.5,u.castShadow=!0,t.add(u);let d=new V(new we(.32,12,12),s);d.position.y=14.35,t.add(d);let m=new V(new Ie(.86,.12,10,22),r);m.position.set(0,8.5,1.72),t.add(m);let _=new V(new we(.82,16,12),o);_.scale.set(1,1,.42),_.position.set(0,8.5,1.66),t.add(_);let E=[];for(let y of[-2.45,2.45]){let S=new V(new me(.56,.68,5.2,12),e);S.position.set(y,4.1,0),S.castShadow=!0,t.add(S);let Y=new V(new Ve(.56,1.3,12),s);Y.position.set(y,7.35,0),t.add(Y);let Z=new V(new me(.36,.52,.75,10),r);Z.position.set(y,1.2,0),t.add(Z);let $=new V(new Ve(.46,3.6,10),new ee({color:7665151,transparent:!0,opacity:.9,blending:dn,depthWrite:!1}));$.rotation.x=Math.PI,$.position.set(y,-.8,0),$.visible=!1,t.add($),E.push($)}let g=new Ae(.26,3.6,2.4),p=[16727972,16751165,12087039].map(y=>new qt({color:y,emissive:y,emissiveIntensity:.35,roughness:.3,metalness:.4}));for(let y=0;y<3;y++){let S=y/3*Math.PI*2+Math.PI/6,Y=new V(g,p[y]);Y.position.set(Math.sin(S)*2.35,3.1,Math.cos(S)*2.35),Y.rotation.y=S,Y.castShadow=!0,t.add(Y)}let w=new V(new me(.95,1.48,1.35,16),r);w.position.y=1.25,t.add(w);let v=new Gt;v.position.y=.65;let f=new V(new Ve(1.38,7.2,14),new ee({color:16736968,transparent:!0,opacity:.85,blending:dn,depthWrite:!1}));f.rotation.x=Math.PI,f.position.y=-3.4,v.add(f);let P=new V(new Ve(.76,5.2,12),new ee({color:10485759,transparent:!0,opacity:.96,blending:dn,depthWrite:!1}));P.rotation.x=Math.PI,P.position.y=-2.3,v.add(P);let x=new ti(new Jn({map:Si("rgba(255,255,255,0.95)","rgba(195,90,255,0.55)"),blending:dn,depthWrite:!1}));x.scale.set(6.5,6.5,1),x.position.y=-.7,v.add(x),v.visible=!1,t.add(v);let A=new V(new Ve(3.5,6.5,20,1,!0),new ee({color:16747069,transparent:!0,opacity:0,side:Ze,blending:dn,depthWrite:!1}));A.position.y=12.2,t.add(A);let H=[];for(let y=0;y<4;y++){let S=y/4*Math.PI*2+Math.PI/4,Y=new Gt;Y.position.set(Math.sin(S)*1.9,2.35,Math.cos(S)*1.9),Y.rotation.y=S;let Z=new V(new Ae(.28,2.8,.34),r);Z.position.set(0,-1.25,.72),Z.rotation.x=-.46,Y.add(Z);let $=new V(new me(.52,.56,.2,8),s);$.position.set(0,-2.28,1.35),Y.add($),t.add(Y),H.push(Y)}let q=1;return{mesh:i,bodyGroup:t,setPaint(y){n.color.setHex(y),n.emissive.setHex(y),n.emissiveIntensity=.18},setThrust(y,S,Y){let Z=y>.05;v.visible=Z;for(let $ of E)$.visible=Z&&(y>.45||S);if(Z){let $=.86+Math.sin(Y*58)*.16,j=S?1.85:1,W=(.6+y*.9)*j*$;v.scale.set(.95+(S?.35:0),W,.95+(S?.35:0)),f.material.color.setHex(S?6748415:16737996);for(let pt of E)pt.scale.set(1,W*.8,1),pt.material.color.setHex(S?16777215:6747903)}},setReentry(y){A.material.opacity=be.clamp(y*.58,0,.58),A.visible=y>.02},updateLegs(y,S){let Y=y?1:0;q=be.lerp(q,Y,Math.min(1,S*4.5));for(let Z of H)Z.rotation.x=-(1-q)*1.15}}}function Ku(i,t=240){let e=new we(.42,6,5),n=new ee({color:16777215,transparent:!0,opacity:.78,depthWrite:!1}),s=new ei(e,n,t);s.frustumCulled=!1,s.instanceMatrix.setUsage(vu);let r=[];for(let l=0;l<t;l++)r.push(new It(16777215));let o=new ln,a=Array.from({length:t},()=>({active:!1,life:0,maxLife:1,pos:new L,vel:new L,size:1,grow:1.5})),c=0;o.scale.set(0,0,0),o.updateMatrix();for(let l=0;l<t;l++)s.setMatrixAt(l,o.matrix),s.setColorAt(l,r[l]);return i.add(s),{spawn(l,h,u,d,m,_,E,g,p=15259903,w=1.6){let v=a[c];c=(c+1)%t,v.active=!0,v.life=0,v.maxLife=g,v.pos.set(l,h,u),v.vel.set(d,m,_),v.size=E,v.grow=w,s.setColorAt(c===0?t-1:c-1,new It(p)),s.instanceColor&&(s.instanceColor.needsUpdate=!0)},update(l){let h=!1;for(let u=0;u<t;u++){let d=a[u];if(!d.active)continue;if(h=!0,d.life+=l,d.life>=d.maxLife){d.active=!1,o.scale.set(0,0,0),o.updateMatrix(),s.setMatrixAt(u,o.matrix);continue}let m=d.life/d.maxLife;d.pos.addScaledVector(d.vel,l);let _=d.size*(1+m*d.grow)*(1-m*m);o.position.copy(d.pos),o.scale.set(_,_,_),o.updateMatrix(),s.setMatrixAt(u,o.matrix)}h&&(s.instanceMatrix.needsUpdate=!0)}}}function Qu(i,t,e,n,s){let r=[],o=new pr(1.05,0),a=new Ie(1.5,.08,8,28),c=Si("rgba(160,255,255,0.95)","rgba(180,90,255,0.35)");return[{x:0,z:-28,ground:!0,zone:"Launchpad North"},{x:-38,z:-28,ground:!0,zone:"Crystal Grove"},{x:-56,z:-48,ground:!0,zone:"Deep Grove"},{x:108,z:8,ground:!0,yOffset:4.5,zone:"Ancient Ring Gate"},{x:58,z:-112,ground:!0,yOffset:12.2,zone:"Observatory Peak"},{x:-104,z:34,ground:!0,zone:"Coral Crater"},{x:34,z:68,ground:!0,zone:"South Meadow"},{x:-72,z:-124,ground:!0,zone:"West Peak"},{x:165,z:150,ground:!0,zone:"Prism Mesa"},{x:-150,z:-145,ground:!0,zone:"Aurora Village"},{x:-175,z:125,ground:!0,zone:"Sunflower Valley"},{x:215,z:55,ground:!0,zone:"Coral Coast"},{x:6,z:205,ground:!0,zone:"South Shrine"},{x:30,z:-235,ground:!0,zone:"Aurora Peaks"},{x:-104,z:34,ground:!0,yOffset:7,zone:"Coral Mushrooms"},{x:108,z:8,ground:!0,yOffset:11,zone:"Ring Gate Crown"},...n?[{x:n.center.x,y:n.top+4.5,z:n.center.z,zone:"Sky City Plaza",scale:1.4,color:16736210},{x:n.center.x+n.radius*.76,y:n.top+5,z:n.center.z-2,zone:"Sky City Terminal",scale:1.4,color:16766064}]:[],...t.floatingIslands.map((h,u)=>({x:h.x,y:h.y+2.4,z:h.z,zone:`Sky Island ${u+1}`,scale:1.15})),{x:e.stationPos.x,y:e.stationPos.y,z:e.stationPos.z,zone:"Nova Station",scale:2.3,color:6289151},{x:e.moonPos.x-4,y:e.moonPos.y+e.moonRadius+2.8,z:e.moonPos.z+2,zone:"Luna-V Moon",scale:1.35,color:10873087},{x:e.moonPos.x+6,y:e.moonPos.y+e.moonRadius+4.5,z:e.moonPos.z-4,zone:"Luna-V Ridge",scale:1.35,color:14264575},{x:e.emberPos.x+3,y:e.emberPos.y+e.emberRadius+2.8,z:e.emberPos.z+3,zone:"Ember World",scale:1.5,color:16755285},{x:e.giantPos.x-245,y:e.giantPos.y+25,z:e.giantPos.z+40,zone:"Amethyst Rings",scale:2.8,color:16020223},{x:e.giantPos.x+210,y:e.giantPos.y-30,z:e.giantPos.z-120,zone:"Outer Rings",scale:2.8,color:10191615},{x:e.gatePos.x,y:e.gatePos.y,z:e.gatePos.z,zone:"Warp Gate",scale:3.4,color:16769146},{x:0,y:200,z:0,zone:"High Orbit",scale:2.2,color:7403775},{x:e.prismPos.x-3,y:e.prismPos.y+e.prismRadius+3,z:e.prismPos.z+3,zone:"Prism-9",scale:1.6,color:16766064},{x:e.prismPos.x+14,y:e.prismPos.y+e.prismRadius+6,z:e.prismPos.z-10,zone:"Prism Spires",scale:1.5,color:16736210},...s&&s.relicSpots?s.relicSpots:[]].forEach((h,u)=>{var v;let d=new Gt,m=h.color||6813951,_=new V(o,new qt({color:m,emissive:m,emissiveIntensity:1.55,metalness:.25,roughness:.15}));d.add(_);let E=new V(a,new ee({color:16777215,transparent:!0,opacity:.78}));E.rotation.x=Math.PI/2,d.add(E);let g=new ti(new Jn({map:c,transparent:!0,opacity:.7,blending:dn,depthWrite:!1}));g.scale.set(5.2,5.2,1),d.add(g);let p=h.ground?pn(h.x,h.z)+((v=h.yOffset)!=null?v:2.2):h.y,w=h.scale||1;d.scale.setScalar(w),d.position.set(h.x,p,h.z),i.add(d),r.push({mesh:d,baseY:p,phase:u*.9,collected:!1,collectRadius:Math.max(3.6,w*3.8),zone:h.zone})}),{relics:r,total:r.length,update(h,u){for(let d of r)d.collected||(d.mesh.rotation.y+=u*1.65,d.mesh.position.y=d.baseY+Math.sin(h*2.2+d.phase)*.42)},reset(){for(let h of r)h.collected=!1,h.mesh.visible=!0},setCollected(h){let u=new Set(h||[]);r.forEach((d,m)=>{d.collected=u.has(m),d.mesh.visible=!d.collected})},collectedIndexes(){let h=[];return r.forEach((u,d)=>{u.collected&&h.push(d)}),h}}}function ju(){let i=null,t=!0,e=null,n=null,s=null,r=null,o=null,a=null,c=!1,l=1,h=!0;function u(){if(c){i&&i.state==="suspended"&&i.resume().catch(()=>{});return}try{let H=window.AudioContext||window.webkitAudioContext;if(!H)return;i=new H,e=i.createGain(),e.gain.value=t?.55*l:0,e.connect(i.destination);let q=i.sampleRate*2,y=i.createBuffer(1,q,i.sampleRate),S=y.getChannelData(0);for(let W=0;W<q;W++)S[W]=Math.random()*2-1;let Y=i.createBufferSource();Y.buffer=y,Y.loop=!0,s=i.createBiquadFilter(),s.type="bandpass",s.frequency.value=260,s.Q.value=1.6,n=i.createGain(),n.gain.value=.04,Y.connect(s).connect(n).connect(e),Y.start();let Z=i.createBufferSource();Z.buffer=y,Z.loop=!0,o=i.createBiquadFilter(),o.type="lowpass",o.frequency.value=240,r=i.createGain(),r.gain.value=0,Z.connect(o).connect(r).connect(e),Z.start(),a=i.createGain(),a.gain.value=.025;let $=i.createBiquadFilter();$.type="lowpass",$.frequency.value=620,a.connect($).connect(e);let j=[130.81,196,233.08,293.66];for(let W of j){let pt=i.createOscillator();pt.type="sine",pt.frequency.value=W;let ot=i.createGain();ot.gain.value=.14,pt.connect(ot).connect(a),pt.start()}c=!0}catch{}}function d(H){t=H,e&&i&&e.gain.setTargetAtTime(H?.55*l:0,i.currentTime,.08)}function m(H){l=Math.min(1,Math.max(0,H)),e&&i&&t&&e.gain.setTargetAtTime(.55*l,i.currentTime,.05)}function _(H){h=!!H}function E(){if(!c||!t||!i)return;let H=i.currentTime,q=i.createBufferSource(),y=i.sampleRate*1.6,S=i.createBuffer(1,y,i.sampleRate),Y=S.getChannelData(0),Z=0;for(let W=0;W<y;W++){let pt=Math.random()*2-1;Z=(Z+.02*pt)/1.02,Y[W]=Z*3.2*(1-W/y)}q.buffer=S;let $=i.createBiquadFilter();$.type="lowpass",$.frequency.value=220;let j=i.createGain();j.gain.setValueAtTime(.55,H),j.gain.exponentialRampToValueAtTime(.001,H+1.6),q.connect($).connect(j).connect(e),q.start(H)}function g(H,q,y,S,Y,Z){if(!c||!i)return;let $=i.currentTime,j=Math.min(1,Math.max(0,(H-110)/140)),W=(1-j)*(.045+(Y?.11:0)+Math.min(.14,q*.0022))+Z*.25;n.gain.setTargetAtTime(W,$,.12),s.frequency.setTargetAtTime(Y?520:Z>.1?820:280+q*5,$,.12);let pt=y>.01?.16+y*.22+(S?.18:0):0;r.gain.setTargetAtTime(pt,$,.06),o.frequency.setTargetAtTime(S?680:180+y*260,$,.08),a.gain.setTargetAtTime(h?.02+j*.12:0,$,.25)}function p(H,q,y="sine",S=.2,Y=1){if(!c||!t||!i)return;let Z=i.currentTime,$=i.createOscillator(),j=i.createGain();$.type=y,$.frequency.setValueAtTime(H,Z),Y!==1&&$.frequency.exponentialRampToValueAtTime(Math.max(40,H*Y),Z+q),j.gain.setValueAtTime(S,Z),j.gain.exponentialRampToValueAtTime(.001,Z+q),$.connect(j).connect(e),$.start(Z),$.stop(Z+q)}function w(){[523.25,659.25,783.99,1046.5].forEach((H,q)=>{setTimeout(()=>p(H,.34,"triangle",.22,1.03),q*65)})}function v(){p(220,.55,"sawtooth",.15,2.8),setTimeout(()=>p(440,.48,"triangle",.22,1.8),90)}function f(){p(180,.25,"triangle",.22,1.5),setTimeout(()=>p(320,.28,"sine",.16,1.25),90)}function P(){p(190,.14,"sine",.14,1.9)}function x(){p(540,.06,"sine",.12,.8)}function A(H=20){try{window.AndroidBridge&&typeof window.AndroidBridge.vibrate=="function"?window.AndroidBridge.vibrate(H):navigator.vibrate&&navigator.vibrate(H)}catch{}}return{unlock:u,setEnabled:d,setVolume:m,setMusic:_,isEnabled:()=>t,updateAmbience:g,playThunder:E,playCollect:w,playBoostGate:v,playBoard:f,playJump:P,playClick:x,vibrate:A}}function td(i){let t=new Gt;i.add(t);let e=new L(152,pn(152,-88)+36,-88),n=80,s=e.y,r=[],o=(Q,Et=.45,Tt=.32,_t=0)=>new qt({color:Q,metalness:Et,roughness:Tt,emissive:_t,emissiveIntensity:_t?.65:0}),a=new qt({map:Yu(),color:12571903,metalness:.55,roughness:.38,emissive:1708096,emissiveIntensity:.5}),c=o(2767974,.72,.38),l=o(1055533,.65,.3),h=new ee({color:5565183}),u=new ee({color:16762477}),d=[5565183,16736210,16766064,8257386,16747100,12087039].map(Q=>new ee({color:Q})),m=[4029112,9064416,3066040,12865023,15243069,3825566].map(Q=>new kn({color:Q,metalness:.55,roughness:.18,clearcoat:1,emissive:Q,emissiveIntensity:.12})),_=o(7049141,.8,.22,1460848),E=new V(new me(n*.86,n*.66,18,64,4),l);E.position.set(e.x,s-10,e.z),E.castShadow=!0,t.add(E);let g=new V(new me(n,n*.98,2.4,64),[c,a,c]);g.position.set(e.x,s,e.z),g.receiveShadow=!0,g.castShadow=!0,t.add(g);let p=new V(new Ie(n-.5,.75,10,96),h);p.rotation.x=Math.PI/2,p.position.set(e.x,s+.8,e.z),t.add(p);for(let Q=0;Q<12;Q++){let Et=Q*Math.PI/6,Tt=new V(new me(.55,1.4,17,8),_);Tt.position.set(e.x+Math.cos(Et)*n*.73,s-10,e.z+Math.sin(Et)*n*.73),t.add(Tt)}let w=new V(new mr(22,27,64),l);w.rotation.x=-Math.PI/2,w.position.set(e.x,s+1.25,e.z),t.add(w);let v=new V(new me(13,13,.35,48),o(3887978,.6,.35));v.position.set(e.x,s+1.45,e.z),t.add(v);let f=new V(new Ie(10,.22,8,48),h);f.rotation.x=Math.PI/2,f.position.set(e.x,s+1.7,e.z),t.add(f);let P=[];for(let Q=0;Q<46;Q++){let Et=Q*2.399,Tt=16+Q*7%9*6.2,_t=e.x+Math.cos(Et)*Tt,Nt=e.z+Math.sin(Et)*Tt,zt=19+Q%7*8.5,O=5.2+Q%3*1.8,ie=5.2+Q%2*1.6,Dt=d[Q%d.length],Qt=new Gt;Qt.position.set(_t,s+1.2,Nt);let ht=new V(new Ae(O,zt,ie),m[Q%m.length]);ht.position.y=zt/2,ht.castShadow=!0,ht.receiveShadow=!0,Qt.add(ht);let De=new V(new Ae(O+1,.7,ie+1),_);De.position.y=zt+.35,Qt.add(De);for(let X=1;X<zt/3;X++){let lt=new V(new Ae(O+.08,.12,ie+.08),Dt);lt.position.y=X*3,Qt.add(lt)}if(Q%3===0){let X=new V(new Ae(.5,zt*.55,.18),d[(Q+2)%d.length]);X.position.set(O/2+.35,zt*.55,ie/2+.15),Qt.add(X)}let ce=new V(new Ae(1.9,3.1,.16),new kn({color:3922420,metalness:.5,roughness:.18,transparent:!0,opacity:.72}));ce.position.set(0,1.55,ie/2+.1),Qt.add(ce);let I=new V(new Ae(2.3,.2,.35),u);I.position.set(0,3.25,ie/2+.12),Qt.add(I);let b=new V(new me(.08,.08,Math.max(4,zt*.18),8),h);b.position.y=zt+2.8,Qt.add(b),t.add(Qt),P.push({x:_t,z:Nt,w:O,d:ie,h:zt}),r.push({x:_t,z:Nt,rx:O/2+1,rz:ie/2+1})}let x=new Gt,A=e.x+n*.76,H=e.z-2;x.position.set(A,s+1.2,H);let q=o(1715264,.75,.27),y=new V(new Ae(2.2,9,15),q);y.position.set(-6,4.5,0),x.add(y);let S=new V(new Ae(2.2,9,15),q);S.position.set(6,4.5,0),x.add(S);let Y=new V(new Ae(14,1.4,15),_);Y.position.y=9,x.add(Y);let Z=new V(new Ae(14,9,1),l);Z.position.z=-7,Z.position.y=4.5,x.add(Z);let $=new V(new Ae(10,7.4,.12),new ee({color:3792895,transparent:!0,opacity:.18}));$.position.set(0,4,7.6),x.add($),t.add(x);let j=new V(new me(4.4,4.4,.5,24),new ee({color:5565183,transparent:!0,opacity:.8}));j.position.set(e.x,s+1.85,e.z),t.add(j);let W=new V(new we(1.1,14,12),new ee({color:16736210}));W.position.set(e.x,s+4.2,e.z),t.add(W);let pt=new V(new me(.35,.55,2.6,8),_);pt.position.set(e.x,s+2.9,e.z),t.add(pt);let ot=[16727972,3066879,16752686,3080128,12087039,16766064].map(Q=>o(Q,.2,.55,Q));for(let Q=0;Q<10;Q++){let Et=Q/10*Math.PI*2+.31,Tt=e.x+Math.cos(Et)*17.5,_t=e.z+Math.sin(Et)*17.5,Nt=new Gt;Nt.position.set(Tt,s+1.2,_t),Nt.rotation.y=-Et+Math.PI/2;let zt=new V(new Ae(3.4,1.1,1.6),o(15262463,.3,.5));zt.position.y=.55,Nt.add(zt);let O=new V(new Ve(2.6,1.1,4),ot[Q%ot.length]);O.position.y=2.9,O.rotation.y=Math.PI/4,Nt.add(O);for(let ie of[-1.5,1.5]){let Dt=new V(new me(.09,.09,2.2,6),l);Dt.position.set(ie,1.6,.6),Nt.add(Dt)}for(let ie=0;ie<3;ie++){let Dt=new V(new Ae(.7,.7,.7),d[(Q+ie)%d.length]);Dt.position.set(-1.1+ie*1.1,1.45,0),Nt.add(Dt)}t.add(Nt),r.push({x:Tt,z:_t,rx:2.2,rz:1.6})}for(let Q=0;Q<12;Q++){let Et=Q/12*Math.PI*2,Tt=e.x+Math.cos(Et)*(n-6),_t=e.z+Math.sin(Et)*(n-6),Nt=new V(new me(.12,.16,3.4,6),l);Nt.position.set(Tt,s+2.9,_t),t.add(Nt);let zt=new V(new we(.42,10,8),d[Q%d.length]);zt.position.set(Tt,s+4.8,_t),t.add(zt)}for(let Q=0;Q<9;Q++){let Et=Q*2.4+.8,Tt=e.x+Math.cos(Et)*(n*.68),_t=e.z+Math.sin(Et)*(n*.68),Nt=new Gt;Nt.position.set(Tt,s+1.2,_t);let zt=new V(new me(.25,.45,3.2,7),o(4533104,.1,.85));zt.position.y=1.6,Nt.add(zt);let O=new qt({color:[16727972,3066879,3080128,16752686][Q%4],emissive:[16727972,3066879,3080128,16752686][Q%4],emissiveIntensity:.5,roughness:.45}),ie=new V(new we(2.2,10,8),O);ie.scale.set(1.3,.55,1.3),ie.position.y=3.8,Nt.add(ie),t.add(Nt)}for(let Q=0;Q<4;Q++){let Et=Q/4*Math.PI*2+Math.PI/4,Tt=e.x+Math.cos(Et)*(n-11),_t=e.z+Math.sin(Et)*(n-11),Nt=new V(new me(6.5,7,.4,24),o(3492218,.6,.35));Nt.position.set(Tt,s+1.4,_t),Nt.receiveShadow=!0,t.add(Nt);let zt=new V(new Ie(5.6,.22,8,32),d[Q%d.length]);if(zt.rotation.x=Math.PI/2,zt.position.set(Tt,s+1.65,_t),t.add(zt),Q%2===0){let O=new Gt;O.position.set(Tt,s+2.3,_t),O.rotation.y=Et;let ie=new V(new Cn(1.1,3.4,4,10),o(15919615,.5,.3));ie.rotation.z=Math.PI/2,O.add(ie);let Dt=new V(new we(.85,12,10),new kn({color:5565183,metalness:.4,roughness:.15,transparent:!0,opacity:.8}));Dt.position.set(1.2,.7,0),O.add(Dt);let Qt=new V(new Ae(1.4,1.6,.2),d[(Q+1)%d.length]);Qt.position.set(-2.4,.8,0),O.add(Qt),t.add(O)}}let St=new L(e.x-n+9,s+1.6,e.z),Lt=new V(new Ie(3.1,.3,10,32),u);Lt.rotation.x=Math.PI/2,Lt.position.copy(St).y+=.25,t.add(Lt);let Vt=new V(new Ri(2.9,28),new ee({color:5565183,transparent:!0,opacity:.35,side:Ze,depthWrite:!1}));Vt.rotation.x=-Math.PI/2,Vt.position.copy(St).y+=.1,t.add(Vt);let Me=[],Zt=[5552591,10190079,16751165,4186272,16736160,16766064,6262527];for(let Q=0;Q<36;Q++){let Et=new Gt,Tt=o(Zt[Q%Zt.length],.15,.72),_t=new V(new Cn(.34,.7,4,8),Tt);_t.position.y=1.05,Et.add(_t);let Nt=new V(new we(.27,12,10),o(12094835,.05,.8));Nt.position.y=1.82,Et.add(Nt);let zt=[];for(let Qt of[-1,1]){let ht=new V(new Cn(.11,.48,3,6),Tt);ht.position.set(Qt*.43,1.1,0),Et.add(ht),zt.push(ht)}let O=[];for(let Qt of[-1,1]){let ht=new V(new Cn(.13,.42,3,6),l);ht.position.set(Qt*.17,.34,0),Et.add(ht),O.push(ht)}let ie=Q%4===0,Dt=null;ie&&(Dt=new V(new Ae(.55,.55,.55),u),Dt.position.set(.55,1.45,0),Et.add(Dt)),t.add(Et),Me.push({mesh:Et,legs:O,arms:zt,worker:ie,phase:Q*1.7,radius:10+Q%7*7,speed:.16+Q%3*.035})}let ut=[];for(let Q=0;Q<8;Q++){let Et=new Gt,Tt=new V(new Ae(4,.8,2.1),o([5021634,10186180,16743129,16758861,4186272][Q%5],.78,.22));Et.add(Tt);let _t=new V(new Ae(1.7,.55,1.55),new kn({color:10284287,metalness:.4,roughness:.12,transparent:!0,opacity:.7}));_t.position.y=.62,Et.add(_t);for(let Nt of[-1,1]){let zt=new V(new me(.22,.3,.7,10),h);zt.rotation.z=Math.PI/2,zt.position.set(Nt*2.05,-.1,0),Et.add(zt)}t.add(Et),ut.push({mesh:Et,phase:Q/5,alt:13+Q%3*3})}let bt=[];for(let Q=0;Q<7;Q++){let Et=new Gt,Tt=new V(new Ae(1.2,.8,1.2),u);Et.add(Tt);let _t=new V(new Ie(1,.07,6,20),h);_t.rotation.x=Math.PI/2,Et.add(_t),t.add(Et),bt.push({mesh:Et,phase:Q*1.55})}function Ut(Q){if(Q.y<s-6||Q.y>s+20)return;let Et=Q.x-e.x,Tt=Q.z-e.z;if(Math.hypot(Et,Tt)>n-2){let _t=(n-2)/Math.hypot(Et,Tt);Q.x=e.x+Et*_t,Q.z=e.z+Tt*_t}for(let _t of r){let Nt=Q.x-_t.x,zt=Q.z-_t.z;if(Math.abs(Nt)<_t.rx+.55&&Math.abs(zt)<_t.rz+.55){let O=_t.rx+.55-Math.abs(Nt),ie=_t.rz+.55-Math.abs(zt);O<ie?Q.x=_t.x+Math.sign(Nt||1)*(_t.rx+.56):Q.z=_t.z+Math.sign(zt||1)*(_t.rz+.56)}}}return{center:e,top:s,radius:n,teleportPad:{name:"SKY CITY",pos:St.clone()},surfaceAt(Q,Et){return Math.hypot(Q-e.x,Et-e.z)<n?s+1.2:null},resolvePosition:Ut,update(Q,Et){for(let _t of Me){let Nt=_t.phase+Q*_t.speed/_t.radius;_t.mesh.position.set(e.x+Math.cos(Nt)*_t.radius,s+1.2,e.z+Math.sin(Nt)*_t.radius),_t.mesh.rotation.y=-Nt+Math.PI/2,_t.legs[0].rotation.x=Math.sin(Q*4+_t.phase)*.48,_t.legs[1].rotation.x=-_t.legs[0].rotation.x,_t.arms[0].rotation.x=_t.worker?-.3+Math.sin(Q*2+_t.phase)*.12:Math.sin(Q*4+_t.phase+1)*.35,_t.arms[1].rotation.x=_t.worker?-.3:-_t.arms[0].rotation.x}for(let _t of ut){let Nt=(_t.phase+Q*.045)%1,zt,O,ie,Dt;if(Nt<.72){let Qt=Nt/.72*Math.PI*2;zt=e.x+Math.cos(Qt)*n*.78,O=e.z+Math.sin(Qt)*n*.62,ie=s+_t.alt+Math.sin(Q*1.3+_t.phase)*.5,Dt=-Qt}else{let Qt=(Nt-.72)/.28;zt=be.lerp(e.x+n*.78,A,Qt),O=be.lerp(e.z+n*.62,H+8,Qt),ie=s+_t.alt*(1-Qt)+4*Qt,Dt=Math.PI}_t.mesh.position.set(zt,ie,O),_t.mesh.rotation.y=Dt}for(let _t of bt){let Nt=(Q*.12+_t.phase)%(Math.PI*2);_t.mesh.position.set(e.x+Math.cos(Nt)*30,s+7+Math.sin(Q*1.8+_t.phase)*1.2,e.z+Math.sin(Nt)*30),_t.mesh.rotation.y=-Nt}f.rotation.z=Q*.3;let Tt=1+Math.sin(Q*2.4)*.12;j.scale.set(Tt,1,Tt),W.position.y=s+4.2+Math.sin(Q*1.8)*.35,Lt.rotation.z=Q*.8}}}function ed(i){let t={},e={moveX:0,moveY:0,camDeltaX:0,camDeltaY:0,jumpHeld:!1,jumpPressed:!1,thrustHeld:!1,boostHeld:!1,brakeHeld:!1,sprintHeld:!1,actionPressed:!1};window.addEventListener("keydown",p=>{let w=p.key.toLowerCase();[" ","arrowup","arrowdown","arrowleft","arrowright"].includes(w)&&p.preventDefault(),t[w]||(w===" "&&(e.jumpPressed=!0),(w==="e"||w==="f")&&(e.actionPressed=!0)),t[w]=!0}),window.addEventListener("keyup",p=>{t[p.key.toLowerCase()]=!1});let n=document.getElementById("joystick"),s=document.getElementById("stick"),r=null,o=0,a=0;function c(p,w){let v=n.getBoundingClientRect(),f=p-(v.left+v.width/2),P=w-(v.top+v.height/2),x=Math.max(30,v.width*.36),A=Math.hypot(f,P),H=A>x?x/A:1;o=f*H/x,a=P*H/x,s.style.transform=`translate(${f*H}px, ${P*H}px)`}function l(){r=null,o=0,a=0,s.style.transform="translate(0px, 0px)"}n.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),r=p.pointerId,n.setPointerCapture(p.pointerId),c(p.clientX,p.clientY)}),n.addEventListener("pointermove",p=>{p.pointerId===r&&c(p.clientX,p.clientY)}),n.addEventListener("pointerup",p=>{p.pointerId===r&&l()}),n.addEventListener("pointercancel",p=>{p.pointerId===r&&l()}),n.addEventListener("lostpointercapture",l);let h=null,u=0,d=0;i.addEventListener("pointerdown",p=>{h===null&&(h=p.pointerId,u=p.clientX,d=p.clientY,i.setPointerCapture(p.pointerId))}),i.addEventListener("pointermove",p=>{if(p.pointerId!==h)return;let w=p.clientX-u,v=p.clientY-d;u=p.clientX,d=p.clientY,e.camDeltaX+=w,e.camDeltaY+=v});function m(p){p.pointerId===h&&(h=null)}i.addEventListener("pointerup",m),i.addEventListener("pointercancel",m),i.addEventListener("lostpointercapture",()=>{h=null});function _(p,w,v){let f=null;p.addEventListener("pointerdown",x=>{x.preventDefault(),x.stopPropagation(),f=x.pointerId,p.setPointerCapture(x.pointerId),p.classList.add("active"),e[w]=!0,v&&v()});let P=x=>{x.pointerId!==void 0&&x.pointerId!==f||(f=null,p.classList.remove("active"),e[w]=!1)};p.addEventListener("pointerup",P),p.addEventListener("pointercancel",P),p.addEventListener("lostpointercapture",()=>{f=null,p.classList.remove("active"),e[w]=!1})}_(document.getElementById("jump-btn"),"jumpHeld",()=>{e.jumpPressed=!0}),_(document.getElementById("thrust-btn"),"thrustHeld"),_(document.getElementById("boost-btn"),"boostHeld"),_(document.getElementById("brake-btn"),"brakeHeld");function E(){let p=(t.d||t.arrowright?1:0)-(t.a||t.arrowleft?1:0),w=(t.s||t.arrowdown?1:0)-(t.w||t.arrowup?1:0);return e.moveX=Math.abs(o)>.05?o:p,e.moveY=Math.abs(a)>.05?a:w,e.kbJump=!!t[" "],e.kbBoost=!!t.shift,e.kbBrake=!!(t.q||t.c),e.sprintHeld=!!t.shift,e}function g(){let p=e.camDeltaX,w=e.camDeltaY,v=e.jumpPressed,f=e.actionPressed;return e.camDeltaX=0,e.camDeltaY=0,e.jumpPressed=!1,e.actionPressed=!1,{dx:p,dy:w,jumpPressed:v,actionPressed:f}}return{state:e,sample:E,consumeDeltas:g}}function Ce(i){let t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)}function nd(i){let t=new Gt;i.add(t);let e=pn,n=[],s=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[],d=[],m=[],_=[],E={ads:[],yachts:[],fishes:[],smoke:[],robotArms:[],rotors:[],falls:[],blinkMats:[],gondolas:[],lighthouseBeam:null,poolMats:[]},g=null,p=null,w={x:45,z:-40},v=5,f=(M,R={})=>{var T,U,N,B,k,C;return new qt({color:M,roughness:(T=R.r)!=null?T:.55,metalness:(U=R.m)!=null?U:.3,...R.e!==void 0?{emissive:R.e,emissiveIntensity:(N=R.ei)!=null?N:.5}:{},...R.map?{map:R.map}:{},...R.transparent?{transparent:!0,opacity:(B=R.o)!=null?B:.5,side:(k=R.side)!=null?k:Mi,depthWrite:(C=R.dw)!=null?C:!0}:{}})},P=(M,R={})=>{var T,U,N;return new ee({color:M,...R.map?{map:R.map}:{},...R.transparent?{transparent:!0,opacity:(T=R.o)!=null?T:.9,side:(U=R.side)!=null?U:Mi,depthWrite:(N=R.dw)!=null?N:!0}:{},...R.blending?{blending:R.blending}:{}})};function x(M,R,T,U,N,B,k,C,z=0){let F=new V(new Ae(R,T,U),C);return F.position.set(N,B,k),z&&(F.rotation.y=z),F.castShadow=!0,F.receiveShadow=!0,M.add(F),F}function A(M,R,T,U,N,B,k,C,z=14){let F=new V(new me(R,T,U,z),C);return F.position.set(N,B,k),F.castShadow=!0,F.receiveShadow=!0,M.add(F),F}function H(M,R,T,U,N,B,k=12,C=9){let z=new V(new we(R,k,C),B);return z.position.set(T,U,N),z.castShadow=!0,M.add(z),z}function q(M,R,T,U,N,B){n.push({minX:M-T/2,maxX:M+T/2,minZ:R-U/2,maxZ:R+U/2,minY:N,maxY:B})}function y(M){r.push(M)}function S(M,R,T,U,N,B){y({kind:"aabb",minX:M-T/2,maxX:M+T/2,minZ:R-U/2,maxZ:R+U/2,y:N,zone:B})}function Y(M,R,T,U,N,B=!1){y({kind:"disc",x:M,z:R,r:T,y:U,zone:N,underwater:B})}function Z(M,{x:R,y:T,z:U,axis:N="x",gapW:B=3.2,h:k=3.1,type:C="slide",panelMat:z,frameMat:F,worldCenter:nt,locked:et=!1}){let gt=F||f(9067775,{e:3871385,ei:.5,m:.6,r:.3}),tt=z||new kn({color:5565183,metalness:.3,roughness:.15,transparent:!0,opacity:.55}),xt=new Gt;xt.position.set(R,T,U),M.add(xt);let At=[],dt;if(C==="lift"){let ke=x(xt,B,k,.22,0,k/2,0,tt);for(let ve=-1;ve<=1;ve++)x(ke,B*.96,.16,.3,0,ve*k*.24,0,gt);At.push({mesh:ke,base:ke.position.clone(),dir:new L(0,1,0),amount:k-.35}),dt=x(xt,B+.8,.4,.6,0,k+.2,0,gt)}else{let ke=B/2+.15,ve=x(xt,ke,k,.14,-B/4,k/2,0,tt),mn=x(xt,ke,k,.14,B/4,k/2,0,tt);x(ve,ke*.9,.14,.18,0,k/2-.12,0,gt).position.set(0,k/2-.08,0),At.push({mesh:ve,base:ve.position.clone(),dir:new L(-1,0,0),amount:B/2-.1}),At.push({mesh:mn,base:mn.position.clone(),dir:new L(1,0,0),amount:B/2-.1}),dt=x(xt,B+.7,.35,.55,0,k+.17,0,gt),x(xt,.32,k+.35,.55,-B/2-.16,(k+.35)/2,0,gt),x(xt,.32,k+.35,.55,B/2+.16,(k+.35)/2,0,gt)}let oe={group:xt,panels:At,type:C,axis:N,gapW:B,h:k,open01:0,locked:et,center:nt?nt.clone():new L,gapBox:nt?{minX:nt.x-(N==="x"?B/2:.45),maxX:nt.x+(N==="x"?B/2:.45),minZ:nt.z-(N==="z"?B/2:.45),maxZ:nt.z+(N==="z"?B/2:.45),minY:nt.y-.6,maxY:nt.y+k+.4}:null};return o.push(oe),oe}let $=[new qt({map:Mr("#4a357f",3),roughness:.5,metalness:.35}),new qt({map:Mr("#2c4a7a",11),roughness:.5,metalness:.35}),new qt({map:Mr("#6e2a72",23),roughness:.5,metalness:.35}),new qt({map:Mr("#274a5e",37),roughness:.5,metalness:.35})],j=[P(10480383),P(16766064),P(16752608)];function W({cx:M,cz:R,w:T,d:U,h:N,zone:B,mat:k=null,roofMat:C=null,baseY:z=null,doorGap:F=3.2,doorH:nt=3.1,glassRoof:et=!1,parent:gt=t}){let tt=z!=null?z:e(M,R),xt=new Gt;xt.position.set(M,tt,R),gt.add(xt);let At=k||$[Math.floor(Ce(M+R)*$.length)%$.length],dt=C||f(3484254,{r:.6});x(xt,T+1.4,5,U+1.4,0,-2.95,0,f(4866150,{r:.8})),x(xt,T+.6,.9,U+.6,0,0,0,f(6971294,{r:.5}));let oe=.35,ke=T/2-F/2;ke>.3&&(x(xt,ke,N,oe,-(F/2+ke/2),N/2,U/2-oe/2,At),x(xt,ke,N,oe,F/2+ke/2,N/2,U/2-oe/2,At)),x(xt,F,N-nt,oe,0,nt+(N-nt)/2,U/2-oe/2,At),x(xt,T,N,oe,0,N/2,-U/2+oe/2,At),x(xt,oe,N,U-oe*2,-T/2+oe/2,N/2,0,At),x(xt,oe,N,U-oe*2,T/2-oe/2,N/2,0,At);let ve=Math.max(1,Math.floor(N/3));for(let We=0;We<ve;We++){let Re=2+We*3;if(Re>N-1)break;for(let gn=0;gn<Math.floor(T/3);gn++){let An=-T/2+2+gn*3;Math.abs(An)<F/2+1&&Re<nt+1||(Ce(M*3+An*7+Re)<.75&&x(xt,1.5,1.4,.08,An,Re,U/2+.03,j[Math.floor(Ce(An+Re)*3)%3]),Ce(R*5+An*3+Re)<.6&&x(xt,1.5,1.4,.08,An,Re,-U/2-.03,j[Math.floor(Ce(An-Re)*3)%3]))}for(let gn=0;gn<Math.floor(U/3);gn++){let An=-U/2+2+gn*3;Ce(M+An*11+Re)<.7&&x(xt,.08,1.4,1.5,T/2+.03,Re,An,j[Math.floor(Ce(An+Re)*3)%3]),Ce(R+An*13+Re)<.7&&x(xt,.08,1.4,1.5,-T/2-.03,Re,An,j[Math.floor(Ce(An-Re)*3)%3])}}let mn=P(16773839);for(let We=-1;We<=1;We++)x(xt,T*.22,.08,1.2,We*T*.28,N-.18,0,mn);et?x(xt,T+.8,.3,U+.8,0,N+.15,0,new kn({color:10480383,transparent:!0,opacity:.28,roughness:.1,metalness:.4,side:Ze})):x(xt,T+.8,.35,U+.8,0,N+.17,0,dt),x(xt,T+.8,.55,.3,0,N+.6,U/2+.25,dt),x(xt,T+.8,.55,.3,0,N+.6,-U/2-.25,dt),x(xt,.3,.55,U+.8,-T/2-.25,N+.6,0,dt),x(xt,.3,.55,U+.8,T/2+.25,N+.6,0,dt),x(xt,2.2,1.1,1.6,-T/4,N+.9,-U/4,f(9081784,{m:.6,r:.35})),A(xt,.5,.5,1.4,T/4,N+1.05,U/4,f(16747100,{e:13386752,ei:.4}));let fi=Z(xt,{x:0,y:.45,z:U/2-oe/2,axis:"x",gapW:F,h:nt,worldCenter:new L(M,tt+.45,R+U/2-oe/2)}),Xn=tt+.45,ui=tt+N+.35;return S(M,R,T,U,Xn,B),S(M,R,T+.8,U+.8,ui,B),q(M-T/2+oe/2,R,oe,U,tt,tt+N),q(M+T/2-oe/2,R,oe,U,tt,tt+N),q(M,R-U/2+oe/2,T,oe,tt,tt+N),ke>.3&&(q(M-(F/2+ke/2),R+U/2-oe/2,ke,oe,tt,tt+N),q(M+(F/2+ke/2),R+U/2-oe/2,ke,oe,tt,tt+N)),{group:xt,cx:M,cz:R,w:T,d:U,h:N,baseY:tt,floorY:Xn,roofY:ui,door:fi,wallMat:At}}function pt(M,R,T,U,N,B,k=!1){let C=e(M,R),z=new Gt;z.position.set(M,C,R),t.add(z);let F=Mr(["#4a357f","#2c4a7a","#6e2a72","#274a5e"][Math.floor(Ce(M*7+R)*4)%4],Math.floor(Ce(M+R*3)*900)+3,.5);F.repeat.set(Math.max(1,Math.round(T/7)),Math.max(1,Math.round(N/9)));let nt=new qt({map:F,roughness:.45,metalness:.4,emissive:1577024,emissiveIntensity:.55}),et;if(k)et=A(z,T*.42,T*.55,N,0,N/2,0,nt,20);else{et=x(z,T,N,U,0,N/2,0,nt),x(z,T*.7,2.2,U*.7,0,N+1.1,0,nt);let gt=P([5435647,16736210,16766064][Math.floor(Ce(M)*3)%3]);x(z,T+.15,.28,U+.15,0,N+.15,0,gt),x(z,T+.15,.22,U+.15,0,N*.55,0,gt)}return x(z,T+2.5,7,U+2.5,0,-3,0,f(4536934,{r:.8})),H(z,.4,0,N+2.6,0,P(16733542)),k?(s.push({x:M,z:R,r:T*.58,minY:C,maxY:C+N}),Y(M,R,T*.5,C+N,B)):(q(M,R,T,U,C,C+N),S(M,R,T,U,C+N,B)),{group:z,baseY:C,topY:C+N}}let ot=[];function St(M,R,T,U=16771524,N=14,B=26,k=null){let C=new _a(U,N,B,1.6);C.position.set(M,R,T),C.visible=!1,t.add(C);let z={light:C,x:M,z:T,zone:k,mansion:null};return C.userData.entry=z,ot.push(z),C}function Lt({x0:M,z0:R,y0:T,dirX:U,dirZ:N,steps:B,rise:k,run:C,width:z,zone:F,mat:nt=null}){let et=nt||f(8023992,{r:.5}),gt=Math.atan2(U,N);for(let tt=0;tt<B;tt++){let xt=T+(tt+1)*k,At=(tt+1)*k;x(t,z,At,C+.06,M+U*(tt+.5)*C,T+At/2,R+N*(tt+.5)*C,et,gt)}y({kind:"stairs",x0:M,z0:R,dirX:U,dirZ:N,len:B*C,width:z,y0:T,y1:T+B*k,zone:F})}function Vt({suit:M=5552591,pants:R=2761800,skin:T=14264188,hat:U=null,hair:N=3351583}={}){let B=new Gt,k=f(M,{r:.7,m:.1}),C=new V(new Cn(.32,.62,4,10),k);C.position.y=1.02,C.castShadow=!0,B.add(C);let z=H(B,.26,0,1.74,0,f(T,{r:.75}));if(z.castShadow=!0,H(B,.27,0,1.8,-.02,f(N,{r:.9}),10,7).scale.set(1,.62,1),U!==null){let gt=f(U,{r:.5});A(B,.34,.36,.08,0,1.92,0,gt,12),A(B,.24,.26,.28,0,2.06,0,gt,12)}let nt=[],et=[];for(let gt of[-.16,.16]){let tt=new Gt;tt.position.set(gt,.74,0),B.add(tt);let xt=new V(new Cn(.12,.4,3,8),f(R,{r:.8}));xt.position.y=-.3,xt.castShadow=!0,tt.add(xt),nt.push(tt)}for(let gt of[-.42,.42]){let tt=new Gt;tt.position.set(gt,1.4,0),B.add(tt);let xt=new V(new Cn(.1,.4,3,8),k);xt.position.y=-.26,xt.castShadow=!0,tt.add(xt),et.push(tt)}return{group:B,legs:nt,arms:et,phase:Math.random()*6}}let Me={worker:["Working hard to build the future!","Have you seen the new space elevator? Amazing!"],shopkeeper:["Welcome! Everything is 20% off today!","Try our new star-silk scarves!"],doctor:["Stay hydrated under the twin suns.","The clinic is open day and night."],chef:["Today's special: nebula noodles!","Fresh ingredients daily from the sky farms."],guard:["All areas secure. Move along, citizen.","Keep the sky lanes clear, please."],engineer:["The elevator climbers are running perfectly.","I maintain the industrial robots."],scientist:["The dome corals are glowing beautifully this cycle.","My research on crystal gravity is going well!"],teacher:["Class is in session at the lakeside school.","Remember to visit the library after lessons."],resident:["I love living in the residential district.","The parks here are so peaceful at dusk."],technician:["Hangar 1 shuttle is ready for launch!","Mind the fuel lines, please."],officer:["Patrol report: all districts calm.","Nice flying \u2014 stay safe up there."]};function Zt({name:M,profession:R="resident",suit:T=5552591,hat:U=null,route:N,speed:B=2.1,pauses:k=null,floorY:C=null,lines:z=null,tag:F=null,zone:nt=null}){let et=Vt({suit:T,hat:U}),gt=N.map(([xt,At,dt])=>new L(xt,dt!=null?dt:C!=null?C:e(xt,At),At));et.group.position.copy(gt[0]),t.add(et.group);let tt={name:M,profession:R,tag:F,zone:nt,mesh:et.group,legs:et.legs,arms:et.arms,phase:et.phase,route:gt,seg:1%gt.length,speed:B,pauses:k||gt.map(()=>0),pauseT:0,yaw:et.group.rotation.y,moving:!0,lines:z||Me[R]||Me.resident,lineIdx:0};return a.push(tt),tt}let ut=Gu(),bt=new qt({map:ut,roughness:.85,metalness:.15});function Ut(M,R=7){let T=[];for(let F=0;F<M.length-1;F++){let[nt,et]=M[F],[gt,tt]=M[F+1],xt=Math.hypot(gt-nt,tt-et),At=Math.max(1,Math.round(xt/7));for(let dt=0;dt<At;dt++)T.push([nt+(gt-nt)*(dt/At),et+(tt-et)*(dt/At)])}T.push(M[M.length-1]);let U=[],N=[],B=[],k=0;for(let F=0;F<T.length;F++){let[nt,et]=T[F],gt=T[Math.max(0,F-1)],tt=T[Math.min(T.length-1,F+1)],xt=tt[0]-gt[0],At=tt[1]-gt[1],dt=Math.hypot(xt,At)||1;xt/=dt,At/=dt;let oe=-At*R/2,ke=xt*R/2;if(F>0&&(k+=Math.hypot(nt-T[F-1][0],et-T[F-1][1])),U.push(nt+oe,Math.max(e(nt+oe,et+ke),e(nt,et))+.28,et+ke,nt-oe,Math.max(e(nt-oe,et-ke),e(nt,et))+.28,et-ke),N.push(0,k/11,1,k/11),F>0){let ve=F*2;B.push(ve-2,ve-1,ve,ve-1,ve+1,ve)}}let C=new fn;C.setAttribute("position",new Ge(U,3)),C.setAttribute("uv",new Ge(N,2)),C.setIndex(B),C.computeVertexNormals();let z=new V(C,bt);return z.receiveShadow=!0,t.add(z),z}function Q(M,R,T,U,{width:N=6,deckY:B=null,zone:k="bridge",railColor:C=5435647}={}){let z=B!=null?B:Math.max(e(M,R),e(T,U))+1.5,F=Math.hypot(T-M,U-R),nt=Math.atan2(T-M,U-R),et=Math.max(3,Math.round(F/9)),gt=P(C);for(let tt=0;tt<et;tt++){let xt=tt/et,At=(tt+1)/et,dt=M+(T-M)*xt,oe=R+(U-R)*xt,ke=M+(T-M)*At,ve=R+(U-R)*At,mn=Math.hypot(ke-dt,ve-oe),fi=(dt+ke)/2,Xn=(oe+ve)/2;x(t,N,.5,mn+.4,fi,z-.25,Xn,f(4867192,{m:.5,r:.4}),nt);let ui=Math.cos(nt),We=-Math.sin(nt);for(let Re of[-1,1]){let gn=x(t,.18,.18,mn+.4,fi+ui*Re*(N/2),z+.85,Xn+We*Re*(N/2),gt,nt);gn.castShadow=!1,x(t,.14,.85,.14,dt+ui*Re*(N/2),z+.42,oe+We*Re*(N/2),f(9081784,{m:.6}))}if(y({kind:"segment",ax:dt,az:oe,bx:ke,bz:ve,width:N,y:z,zone:k}),tt%2===0){let Re=Math.min(e(fi,Xn),Gn-2),gn=Math.max(2,z-Re);A(t,1.1,1.5,gn,fi,Re+gn/2,Xn,f(5918606,{r:.7}),10)}}return z}function Et(M,R,T,U,N="#52f0ff",B=0,k=null){let C=k!=null?k:e(M,R),z=new Gt;z.position.set(M,C,R),z.rotation.y=B,t.add(z),A(z,.12,.16,3.2,0,1.6,0,f(4537198,{m:.6}));let F=hh(T,U,N),nt=new V(new Ae(6.4,2.4,.18),[f(1709120),f(1709120),f(1709120),f(1709120),new ee({map:F}),new ee({map:F})]);nt.position.y=3.9,nt.castShadow=!0,z.add(nt);let et=new ti(new Jn({map:Si(),color:6740479,transparent:!0,opacity:.35,depthWrite:!1}));return et.scale.set(8,4,1),et.position.y=3.9,z.add(et),d.push({pos:new L(M,C+1.6,R),title:T,body:U}),z}function Tt(M,R,T,U,N,B,k,C,z="#ff5fd2"){let F=hh(C[0],C[1]||"",z),nt=new ee({map:F,transparent:!0,opacity:.92,side:Ze}),et=new V(new ls(R,T),nt);return et.position.set(U,N,B),et.rotation.y=k,M.add(et),E.ads.push({mat:nt,phase:Ce(U+B)*6}),et}let _t=[];function Nt(M="car",R=15919615){let T=new Gt;T.rotation.order="YXZ";let U=[],N=[],B=f(R,{m:.65,r:.25}),k=new kn({color:5565183,metalness:.4,roughness:.12,transparent:!0,opacity:.75}),C=f(2498626,{m:.55,r:.45});function z(nt,et,gt,tt=.24){let xt=A(T,tt,tt*1.25,.8,nt,et,gt,C,10);xt.rotation.x=Math.PI/2;let At=H(T,tt*.8,nt,et,gt-.45,P(8255999),8,6);return At.castShadow=!1,xt}function F(nt,et,gt,tt,xt="steady",At=0){let dt=P(tt);H(T,.14,nt,et,gt,dt,8,6).castShadow=!1;let oe={mat:dt,mode:xt,phase:At,hex:tt};return U.push(oe),E.blinkMats.push(oe),oe}if(M==="bus")x(T,2.7,2.2,9.5,0,.4,0,B),x(T,2.75,.95,9.2,0,.95,0,P(9368831)),x(T,2.75,.3,9.55,0,-.35,0,P(16766064)),z(-1.5,-.5,-4.6),z(1.5,-.5,-4.6),F(-1.1,.2,4.8,8257386,"steady"),F(1.1,.2,4.8,8257386,"steady"),F(0,1.8,-4.8,16755251,"beacon");else if(M==="cargo")x(T,2.7,1.7,6.4,0,.5,1.2,B),x(T,2.4,1.5,2.6,0,.75,-2.6,f(16751165,{m:.4,r:.5})),x(T,2.4,1.1,2,0,.45,3.4,f(3066040,{m:.4,r:.5})),x(T,2.2,.8,1.6,0,1.15,.8,k),z(-1.8,.2,-1.5,.34),z(1.8,.2,-1.5,.34),z(-1.8,.2,2.5,.3),z(1.8,.2,2.5,.3),F(0,1.7,1.2,16755251,"beacon"),F(-1.4,.5,4.5,16777215,"steady"),F(1.4,.5,4.5,16777215,"steady");else if(M==="emergency"){x(T,2.2,.9,4.8,0,0,0,f(16119295,{m:.5,r:.3})),x(T,2.25,.3,4.85,0,-.15,0,P(16724821)),x(T,1.9,.65,2.3,0,.7,-.2,k);let nt=P(16720435),et=P(3377407);x(T,.8,.28,.5,-.5,1.15,-.2,nt).castShadow=!1,x(T,.8,.28,.5,.5,1.15,-.2,et).castShadow=!1,E.blinkMats.push({mat:nt,mode:"emergR",phase:0,hex:16720435}),E.blinkMats.push({mat:et,mode:"emergB",phase:0,hex:3377407}),z(-1.2,-.3,-2.5),z(1.2,-.3,-2.5)}else if(M==="drone"){A(T,.85,.95,.4,0,0,0,B,14),H(T,.35,0,.25,0,k,10,8);for(let[nt,et]of[[-1.1,-1.1],[1.1,-1.1],[-1.1,1.1],[1.1,1.1]]){let gt=new V(new Ie(.42,.07,6,16),C);gt.rotation.x=Math.PI/2,gt.position.set(nt,.12,et),T.add(gt);let tt=new Gt;tt.position.set(nt,.22,et),T.add(tt),x(tt,.75,.04,.12,0,0,0,P(10480383)).castShadow=!1,x(tt,.12,.04,.75,0,0,0,P(10480383)).castShadow=!1,N.push(tt)}F(0,-.3,0,8257386,"beacon")}else H(T,1.15,0,0,0,B,14,10).scale.set(1,.45,2.1),H(T,.85,0,.42,-.25,k,12,9).scale.set(1,.55,1.5),x(T,2.3,.22,.5,0,-.25,-2.2,C),z(-1.25,-.1,-1.7),z(1.25,-.1,-1.7),z(-1.25,-.1,1.4,.18),z(1.25,-.1,1.4,.18),M==="taxi"&&(x(T,1.1,.4,.5,0,1,-.3,P(16766064)).castShadow=!1,F(0,1.3,-.3,16755251,"beacon")),F(-.9,.05,2.3,8257386,"steady"),F(.9,.05,2.3,8257386,"steady"),F(-.9,.05,-2.35,16724821,"steady"),F(.9,.05,-2.35,16724821,"steady");return T.userData.lights=U,T.userData.rotors=N,N.forEach(nt=>E.rotors.push(nt)),t.add(T),T}let zt=[];function O(M,R,T,U,N,B=0,k=1){let C=Nt(M,R),z=T.map(([et,gt])=>new L(et,U,gt)),F=new bs(z,!0,"catmullrom",.6),nt=F.getLength();return zt.push({mesh:C,curve:F,len:nt,u:B,speed:N*k,yaw:0,roll:0}),C}function ie(M,R,T,U,N=10,B=0){let k=[];for(let C=0;C<N;C++){let z=B+C/N*Math.PI*2;k.push([M+Math.cos(z)*T,R+Math.sin(z)*U])}return k}let Dt={mesh:null,padPos:new L,state:"dwell",t:3,angle:0};function Qt(M,R){if(!Dt.mesh)return;let T=Dt.mesh,U=Dt.padPos;if(Dt.t-=M,Dt.state==="dwell")T.position.copy(U),T.rotation.set(0,.6,0),Dt.t<=0&&(Dt.state="takeoff",Dt.t=2.6);else if(Dt.state==="takeoff"){let N=1-Math.max(0,Dt.t)/2.6;T.position.set(U.x,U.y+N*N*22,U.z),T.rotation.set(-N*.18,.6+N*1.4,0),Dt.t<=0&&(Dt.state="circuit",Dt.t=30,Dt.angle=.6)}else if(Dt.state==="circuit"){Dt.angle+=M*.22;let N=Dt.angle,B=U.x,k=U.z;T.position.set(B+Math.cos(N)*58,U.y+26+Math.sin(N*2)*2,k+Math.sin(N)*42);let C=-Math.sin(N),z=Math.cos(N);T.rotation.order="YXZ",T.rotation.y=Math.atan2(C,z),T.rotation.x=-.06,T.rotation.z=.22,Dt.t<=0&&(Dt.state="land",Dt.t=3.2)}else if(Dt.state==="land"){let N=1-Math.max(0,Dt.t)/3.2,B=Dt.angle+N*1.2,k=U.x+Math.cos(B)*58*(1-N),C=U.z+Math.sin(B)*42*(1-N);T.position.set(k+(U.x-k)*N,U.y+26*(1-N)*(1-N)+N*0,C+(U.z-C)*N),T.rotation.y=.6+(1-N)*2,T.rotation.x=-.15*(1-N),T.rotation.z=.2*(1-N),Dt.t<=0&&(Dt.state="dwell",Dt.t=6,T.position.copy(U),T.rotation.set(0,.6,0))}}let ht={x:120,z:-40,h:13};_.push({name:"CENTRAL MEGACITY",x:ht.x,z:ht.z,color:"#ff5fd2"});function De(M,R,T,U,N=0,B=null){x(M,U,1.05,1.1,R,.98,T,f(15262463,{r:.4}),N),x(M,U,.12,1.25,R,1.56,T,f(16766064,{m:.7,r:.3}),N),B&&q(B.cx+R,B.cz+T,N?1.3:U,N?U:1.3,B.floorY,B.floorY+2)}function ce(M,R,T,U){A(M,.75,.75,.09,R,1.35,T,f(15919615,{r:.35}),14),A(M,.07,.09,.9,R,.9,T,f(4537198,{m:.6}),8),x(M,.5,.55,.5,R+1.1,.72,T,f(16736210,{r:.6})),x(M,.5,.55,.5,R-1.1,.72,T,f(3066879,{r:.6})),A(M,.32,.32,.08,R,1.45,T,f(16766064,{m:.7}),10),U&&s.push({x:U.cx+R,z:U.cz+T,r:1.15,minY:U.floorY,maxY:U.floorY+2})}Ut([[44,-40],[120,-40],[200,-40]],9),Ut([[120,-104],[120,-40],[120,22]],8),Ut([[72,-86],[168,-86],[168,6],[72,6],[72,-86]],7),Ut([[44,-40],[66,30],[40,76]],7);let I=W({cx:96,cz:-18,w:44,d:30,h:13,zone:"central",doorGap:5,doorH:3.6,glassRoof:!0});{let M=I.group;[[-16,10],[-6,11.5],[6,11.5],[16,10],[-18,-2],[18,-4]].forEach(([z,F],nt)=>{De(M,z,F,5.5,F>6?0:Math.PI/2,I),x(M,5,2.2,.3,z,2.4,F+(F>6?-1.2:1.4),f([16727972,3066879,16752686,3080128,12087039,16766064][nt],{e:[16727972,3066879,16752686,3080128,12087039,16766064][nt],ei:.35}));for(let et=0;et<4;et++)x(M,.55,.55,.55,z-1.8+et*1.2,1.9,F,f([16736210,5435647,16766064,8257386][(nt+et)%4],{e:3355443,ei:.4}))});let T=A(M,3.6,3.9,.8,-4,.85,-1,f(9081784,{m:.6,r:.3}),20),U=A(M,3.2,3.2,.15,-4,1.25,-1,P(5565183,{transparent:!0,o:.85}),20);U.castShadow=!1,A(M,.3,.45,2,-4,1.9,-1,f(14278911,{m:.6}),10);let N=H(M,.85,-4,3.1,-1,P(16736210));E.ads.push({mat:N.material,phase:1.3,orb:!0});let B=I.floorY+6.2;x(M,38,.5,10.5,0,5.95,-9.6,f(5918622,{r:.45})),S(I.cx,I.cz-9.6,38,10.5,B,"central"),x(M,13,1,.18,-12.5,6.7,-4.4,f(9081784,{m:.7})),x(M,8,1,.18,15,6.7,-4.4,f(9081784,{m:.7})),q(I.cx-12.5,I.cz-4.4,13,.3,B,B+1.4),q(I.cx+15,I.cz-4.4,8,.3,B,B+1.4),q(I.cx,I.cz-9.6,38,10.5,B-.6,B-.1),n.pop();for(let z=0;z<5;z++){let F=-14+z*7;A(M,1.1,1.1,.1,F,7.05,-10.5,f(15919615,{r:.35}),12),A(M,.08,.08,1.1,F,6.6,-10.5,f(4537198,{m:.6}),8);let nt=new V(new Ve(1.7,.7,10),f([16727972,3066879,16752686,3080128,12087039][z],{e:6693444,ei:.4}));nt.position.set(F,7.9,-10.5),nt.castShadow=!0,M.add(nt),s.push({x:I.cx+F,z:I.cz-10.5,r:1.3,minY:B,maxY:B+2})}Lt({x0:I.cx+15,z0:I.cz+8,y0:I.floorY,dirX:0,dirZ:-1,steps:13,rise:6.2/13,run:.96,width:4.2,zone:"central"});let k=x(M,3,.5,14.5,20.5,3.2,1.5,f(3485806,{m:.7,r:.3}));k.rotation.x=-.42,x(M,.25,.9,14.5,19.1,3.5,1.5,P(5565183)).rotation.x=-.42,x(M,.25,.9,14.5,21.9,3.5,1.5,P(16736210)).rotation.x=-.42,y({kind:"stairs",x0:I.cx+20.5,z0:I.cz+8.2,dirX:0,dirZ:-1,len:12.6,width:3,y0:I.floorY,y1:B,zone:"central"}),A(M,6,6.6,.35,-13,13.5,0,f(3492218,{m:.6,r:.35}),24);let C=new V(new Ie(5.2,.22,8,32),P(16766064));C.rotation.x=Math.PI/2,C.position.set(-13,13.72,0),M.add(C),St(I.cx,I.floorY+9,I.cz,16771524,30,60),Tt(M,17,6.4,0,10.5,15.4,0,["NEO MALL","SHOP \u2022 EAT \u2022 FLY"],"#ff5fd2"),Dt.padPos.set(I.cx-13,I.roofY+.6,I.cz),h.push({x:I.cx-2,z:I.cz-11,y:B+2.3,zone:"Mall Food Court",color:16736210,scale:1.25}),u.push({name:"Neo Mall",pos:new L(I.cx,I.floorY+.5,I.cz+17)})}Zt({name:"Mika",profession:"shopkeeper",tag:"shop",suit:16736160,hat:16766064,floorY:I.floorY,route:[[I.cx-14,I.cz+9.6],[I.cx+2,I.cz+10],[I.cx+14,I.cz+9]],pauses:[2,3,2],lines:["Welcome to Neo Mall! Press E to shop.","Fuel cells, paints and star maps \u2014 all in stock!"]}),Zt({name:"Juno",profession:"resident",suit:16751165,floorY:I.floorY,route:[[I.cx,I.cz+13],[I.cx+14,I.cz+9],[I.cx+15,I.cz+3,I.floorY+3.1],[I.cx+13,I.cz-8,I.floorY+6.2],[I.cx-10,I.cz-10,I.floorY+6.2],[I.cx+15,I.cz+3,I.floorY+3.1]],speed:1.9,pauses:[1,1,0,3,2,0]}),Zt({name:"Pax",profession:"worker",suit:6262527,floorY:I.floorY,route:[[I.cx-16,I.cz+8],[I.cx-6,I.cz+12],[I.cx+8,I.cz+12]],pauses:[2,2,2]});let b=W({cx:138,cz:-16,w:16,d:12,h:6,zone:"central",mat:f(16771572,{r:.5})});De(b.group,0,-3.6,10,0,b),x(b.group,9,1.6,2.2,0,1.25,-4.6,f(9067066,{r:.6})),Tt(b.group,8,2.6,0,4.4,-5.7,0,["STAR CAF\xC9","nebula noodles \u2022 12cr"],"#ffb35c"),[[-4.5,2.5],[.5,3],[4.5,2],[-2,-.5],[3,-1]].forEach(([M,R])=>ce(b.group,M,R,b)),St(b.cx,b.floorY+4.4,b.cz,16767400,16,24),h.push({x:b.cx+3,y:b.floorY+2.4,z:b.cz-1,zone:"Star Caf\xE9",color:16757596}),Zt({name:"Chef Ren",profession:"chef",suit:16777215,hat:16736160,floorY:b.floorY,route:[[b.cx-3.5,b.cz-4.4],[b.cx+3.5,b.cz-4.4]],pauses:[3,3],speed:1.4}),Zt({name:"Sora",profession:"resident",suit:3066040,floorY:b.floorY,route:[[b.cx-4.5,b.cz+3.6],[b.cx+.5,b.cz+4.1]],pauses:[6,6],speed:.8});let X=W({cx:140,cz:-58,w:20,d:16,h:9,zone:"central",mat:f(15398655,{r:.45})});{De(X.group,-4,4.5,8,0,X),Tt(X.group,12,3,0,7.2,8.4,0,["GALAXY CLINIC","OPEN 24/7"],"#54eaff");for(let M=0;M<4;M++){let T=-5+M*3.2;x(X.group,3.4,.7,1.7,5.5,.8,T,f(16777215,{r:.5})),x(X.group,3.3,.25,1.6,5.5,1.25,T,f([5552591,16751280,16766064,10479792][M],{r:.7})),x(X.group,.7,.3,1.2,5.5-1.2,1.35,T,f(16777215,{r:.6})),x(X.group,.9,1.7,.6,5.5+2.2,1.3,T,f(14278911,{m:.5})),q(X.cx+5.5,X.cz+T,3.6,1.9,X.floorY,X.floorY+2)}A(X.group,.5,.6,2.2,-7.5,1.55,-5,f(5565183,{e:1476778,ei:.7,transparent:!0,o:.7}),12),St(X.cx,X.floorY+7,X.cz,14218495,18,30),h.push({x:X.cx-6,y:X.floorY+2.4,z:X.cz-4,zone:"Galaxy Clinic",color:5565183})}Zt({name:"Dr. Aoi",profession:"doctor",suit:16777215,hat:5565183,floorY:X.floorY,route:[[X.cx-4,X.cz+3],[X.cx+4,X.cz-2],[X.cx+2,X.cz-5]],pauses:[2,3,3],speed:1.7}),Zt({name:"Nurse Bea",profession:"doctor",suit:6283456,floorY:X.floorY,route:[[X.cx+6,X.cz+4],[X.cx+6,X.cz-4]],pauses:[3,3],speed:1.5});let lt=W({cx:104,cz:-62,w:18,d:18,h:34,zone:"central",doorGap:4,doorH:3.4}),wt,yt;{let M=lt.group,R=A(M,2.6,2.8,1.1,0,1,2,f(2898542,{m:.6,r:.3}),18);s.push({x:lt.cx,z:lt.cz+2,r:3.1,minY:lt.floorY,maxY:lt.floorY+2}),x(M,4.5,1,1.6,-5.5,.95,5,f(12087039,{r:.7})),x(M,4.5,1,1.6,5.5,.95,5,f(3066879,{r:.7})),Tt(M,10,3.4,0,4.6,-8.6,0,["AURORA TOWER","elevator to roof garden \u2192"],"#b86eff"),x(M,4.6,6,1.2,0,3.45,-8.2,f(9081784,{m:.75,r:.25})),x(M,2.6,3.4,.25,0,2.15,-7.5,f(16766064,{m:.7,e:10053120,ei:.5}));let T=A(M,1.9,1.9,.16,0,.53,-5.2,P(16766064),20);T.castShadow=!1,yt=new L(lt.cx,lt.floorY+.4,lt.cz-5.2);let U=lt.roofY;x(M,16,.3,16,0,34.5,0,f(3055202,{r:.9})),S(lt.cx,lt.cz,16,16,U+.28,"central");for(let[B,k,C]of[[-5,-5,16727972],[5.5,-4,3066879],[-4,5,3080128]])A(M,.22,.4,2.6,B,35.9,k,f(4533104,{r:.85}),8),H(M,1.9,B,37.4,k,f(C,{e:C,ei:.5,r:.45}),10,8).scale.set(1.3,.55,1.3);A(M,4.2,4.2,.3,5,34.65,4.5,f(3492218,{m:.6}),24);let N=new V(new Ie(3.6,.2,8,28),P(5565183));N.rotation.x=Math.PI/2,N.position.set(5,34.85,4.5),M.add(N),x(M,4.4,3,4.4,0,36,-5.2,f(9081784,{m:.7,r:.3})),wt=new L(lt.cx+5,U+.4,lt.cz+4.5),St(lt.cx,lt.floorY+12,lt.cz,16771524,18,34),h.push({x:lt.cx-5,y:U+3,z:lt.cz-5,zone:"Aurora Tower Roof Garden",color:12087039,scale:1.25})}l.push({id:"officeUp",pos:yt,destPos:wt.clone().add(new L(-2.5,.4,-1)),destName:"AURORA TOWER ROOF",kind:"fade"}),l.push({id:"officeDown",pos:wt,destPos:yt.clone().add(new L(2.5,.3,2.5)),destName:"AURORA TOWER LOBBY",kind:"fade"}),Zt({name:"Rei (Reception)",profession:"worker",suit:9067775,hat:16777215,floorY:lt.floorY,route:[[lt.cx-2.5,lt.cz+3.4],[lt.cx+2.5,lt.cz+3.4]],pauses:[4,4],speed:1.2});{let M=e(ht.x,ht.z);A(t,5.2,5.6,.9,ht.x,M+.45,ht.z,f(9081784,{m:.6,r:.3}),24),A(t,4.6,4.6,.16,ht.x,M+.95,ht.z,P(5565183,{transparent:!0,o:.85}),24).castShadow=!1,A(t,.4,.6,2.6,ht.x,M+1.8,ht.z,f(14278911,{m:.6}),10),H(t,1.1,ht.x,M+3.6,ht.z,P(16736210)),s.push({x:ht.x,z:ht.z,r:5.9,minY:M,maxY:M+2}),Y(ht.x,ht.z,5.4,M+.9,"central");for(let R=0;R<8;R++){let T=R/8*Math.PI*2,U=ht.x+Math.cos(T)*10,N=ht.z+Math.sin(T)*10;x(t,3,.7,1,U,M+.55,N,f(9067066,{r:.7}),-T+Math.PI/2);let B=A(t,.09,.12,3.4,ht.x+Math.cos(T+.4)*14,M+1.7,ht.z+Math.sin(T+.4)*14,f(4537198,{m:.6}),8);H(t,.38,ht.x+Math.cos(T+.4)*14,M+3.6,ht.z+Math.sin(T+.4)*14,P(R%2?16766064:16752608),10,8).castShadow=!1}for(let R=0;R<6;R++){let T=R*1.13+.4,U=ht.x+Math.cos(T)*20,N=ht.z+Math.sin(T)*20;A(t,.3,.5,3.6,U,M+1.8,N,f(4533104,{r:.85}),8),H(t,2.3,U,M+4.3,N,f([12865023,16727972,3066879,3080128][R%4],{e:[12865023,16727972,3066879,3080128][R%4],ei:.5,r:.45}),10,8).scale.set(1.3,.55,1.3),s.push({x:U,z:N,r:.8,minY:M,maxY:M+4})}Et(ht.x-13,ht.z+12,"CENTRAL PARK","mind the fountain sprites","#7dff6a",.5),m.push({name:"CENTRAL PARK",pos:new L(ht.x,M+9,ht.z),color:"#7dff6a"})}Zt({name:"Officer Vale",profession:"officer",suit:2902686,hat:2902686,route:[[ht.x-15,ht.z-15],[ht.x+15,ht.z-15],[ht.x+15,ht.z+15],[ht.x-15,ht.z+15]],pauses:[1,1,1,1],speed:2.6}),Zt({name:"Toma",profession:"resident",suit:16766064,route:[[ht.x-9,ht.z+4],[ht.x+9,ht.z+4],[ht.x+4,ht.z-10]],pauses:[4,6,3],speed:1.8}),Zt({name:"Eng. Kira",profession:"engineer",suit:16747069,hat:16766064,route:[[ht.x-30,ht.z],[96,-4],[I.cx,I.cz+17]],pauses:[2,2,3],speed:2.3}),m.push({name:"NEO MALL",pos:new L(I.cx,I.floorY+12,I.cz),color:"#ff5fd2"}),u.push({name:"Central Park",pos:new L(ht.x,ht.h+1,ht.z+12)});let ne=[];function Bt(M,R,T,U){let N=W({cx:M,cz:R,w:9,d:7,h:4.2,zone:U,mat:f(2898542,{m:.6,r:.35}),doorGap:3,doorH:2.8});Tt(N.group,7.5,2.2,0,3.8,3.9,0,["SKYLINE METRO",T],"#54eaff"),A(N.group,2,2,.14,0,.53,-.5,P(5565183),20).castShadow=!1,x(N.group,3.4,.9,1,-2.6,.9,-2.2,f(9081784,{m:.6}));let B=new L(M,N.floorY+.4,R-.5);return ne.push({name:T,pad:B}),N}Bt(120,-2,"CENTRAL STATION","central");for(let M=0;M<15;M++){let R=M/15*Math.PI*2+Ce(M*3.3)*.5,T=54+Ce(M*7.1)*22,U=ht.x+Math.cos(R)*T,N=ht.z+Math.sin(R)*T;Math.hypot(U-I.cx,N-I.cz)<30||Math.hypot(U-lt.cx,N-lt.cz)<24||Math.hypot(U-X.cx,N-X.cz)<24||Math.hypot(U-b.cx,N-b.cz)<22||pt(U,N,11+Ce(M*9.7)*7,11+Ce(M*5.3)*7,24+Ce(M*11.9)*38,"central",M%5===0)}pt(74,-72,30,30,52,"central",!0),pt(166,-68,34,34,58,"central",!0),Tt(t,20,7,74,38,-55,0,["ORBITAL TRAVEL","ride the space elevator!"],"#52f0ff"),Tt(t,22,8,166,42,-49,0,["CYBER PETS","adopt a moon-dragon"],"#ff5fd2"),O("taxi",16766064,ie(ht.x,ht.z,78,62,12),ht.h+30,17,.1,1),O("car",16736160,ie(ht.x,ht.z,78,62,12),ht.h+30,17,.55,1),O("car",3066879,ie(ht.x,ht.z,92,74,12),ht.h+40,20,.3,-1),O("bus",10186180,ie(ht.x,ht.z,92,74,12,.4),ht.h+40,15,.8,-1),O("emergency",16777215,ie(ht.x,ht.z,64,50,12,1.1),ht.h+36,24,.45,1),O("cargo",10135752,[[40,-40],[120,-92],[205,-40],[120,12]],62,16,.2,1),O("drone",16766064,ie(ht.x,ht.z,40,32,8),ht.h+22,13,.7,-1),Dt.mesh=Nt("taxi",16751321),_t.push({a:new L(58,22,6),b:new L(104,26,-34),la:new L(96,20,-18),lb:new L(120,18,-40),dur:10});function Wt(M,R,T=1,U=null){let N=U!=null?U:e(M,R),B=new Gt;B.position.set(M,N,R),B.scale.setScalar(T),t.add(B);let k=A(B,.16,.3,4.6,0,2.3,0,f(9071172,{r:.85}),8);k.rotation.z=.12;let C=f(3055202,{e:875056,ei:.35,r:.6});for(let z=0;z<6;z++){let F=z/6*Math.PI*2,nt=x(B,.28,.06,2.6,Math.cos(F)*1.1,4.9,Math.sin(F)*1.1,C);nt.rotation.y=-F+Math.PI/2,nt.rotation.x=.5}return s.push({x:M,z:R,r:.55*T,minY:N-1,maxY:N+5*T}),B}function Se(M,R,T,U=1,N=null){let B=N!=null?N:e(M,R),k=new Gt;return k.position.set(M,B,R),k.scale.setScalar(U),t.add(k),A(k,.22,.42,3.4,0,1.7,0,f(4533104,{r:.85}),8),H(k,2.1,0,4.1,0,f(T,{e:T,ei:.5,r:.45}),10,8).scale.set(1.3,.6,1.3),s.push({x:M,z:R,r:.7*U,minY:B-1,maxY:B+4*U}),k}function Rt(M){var Kh,Qh;let{id:R,name:T,x:U,z:N,ry:B=0,price:k,bodyColor:C,accent:z,pool:F=!0,skyPad:nt=!1,zone:et="residential"}=M,gt=18,tt=13,xt=8.4,At=e(U,N),dt=new Gt;dt.position.set(U,At,N),dt.rotation.y=B,t.add(dt);let oe=Math.cos(B),ke=Math.sin(B),ve=(Xt,Pe,en)=>new L(U+Xt*oe+en*ke,At+Pe,N-Xt*ke+en*oe),mn=f(C,{r:.45}),fi=f(z,{e:z,ei:.25,r:.45}),Xn=f(3484254,{r:.55}),ui=f(10119748,{r:.6}),We=3.93;x(dt,gt+4,6,tt+13,0,-3.05,2.5,f(5919096,{r:.85})),S(U,N+oe*2.5,gt+4,tt+13,At+.02,et),x(dt,gt,.9,tt,0,0,0,ui),x(dt,gt,.35,tt,0,3.75,0,f(8014478,{r:.8})),S(U,N,gt,tt,At+.45,et),S(U,N,gt,tt,At+We,et);let Re=.35,gn=tt/2-Re/2;for(let Xt of[-1,1])x(dt,gt/2-1.5,xt,Re,Xt*(1.5+(gt/2-1.5)/2),xt/2,gn,mn);x(dt,3,.55,Re,0,3.7,gn,mn),x(dt,2.6,xt-6.85,Re,0,(6.85+xt)/2,gn,mn),x(dt,gt,xt,Re,0,xt/2,-tt/2+Re/2,mn),x(dt,Re,xt,tt-Re*2,-gt/2+Re/2,xt/2,0,mn),x(dt,Re,xt,tt-Re*2,gt/2-Re/2,xt/2,0,mn);for(let Xt of[2.2,5.6]){for(let Pe of[-6.5,-4,4,6.5])Math.abs(Pe)>2&&x(dt,1.6,1.5,.08,Pe,Xt,tt/2+.03,j[Math.floor(Ce(Pe+Xt+U)*3)%3]);for(let Pe of[-4,0,4])x(dt,.08,1.5,1.6,gt/2+.03,Xt,Pe,j[Math.floor(Ce(Pe+Xt)*3)%3]),x(dt,.08,1.5,1.6,-gt/2-.03,Xt,Pe,j[Math.floor(Ce(Pe-Xt)*3)%3]);x(dt,1.8,1.5,.08,-3,Xt,-tt/2-.03,P(10480383)),x(dt,1.8,1.5,.08,3,Xt,-tt/2-.03,P(16766064))}let An=[];for(let Xt of[-5.2,5.2]){let Pe=P(16777215,{transparent:!0,o:0}),en=x(dt,2,1.9,.06,Xt,5.6,tt/2-.42,Pe);en.castShadow=!1,An.push(Pe)}if(x(dt,gt+.7,.35,tt+.7,0,xt+.17,0,Xn),S(U,N,gt+.7,tt+.7,At+xt+.35,et),x(dt,gt+.7,.5,.28,0,xt+.6,tt/2+.2,Xn),x(dt,gt+.7,.5,.28,0,xt+.6,-tt/2-.2,Xn),x(dt,.28,.5,tt+.7,-gt/2-.2,xt+.6,0,Xn),x(dt,.28,.5,tt+.7,gt/2+.2,xt+.6,0,Xn),nt){A(dt,4.6,4.6,.3,0,xt+.5,0,f(3492218,{m:.6}),24);let Xt=new V(new Ie(3.9,.2,8,32),P(16766064));Xt.rotation.x=Math.PI/2,Xt.position.set(0,xt+.68,0),dt.add(Xt),S(U,N,9.4,9.4,At+xt+.68,et);let Pe=Nt("car",z);dt.add(Pe),Pe.position.set(0,xt+1.5,0),Pe.rotation.y=.5}else{for(let Xt of[-6,0,6])for(let Pe of[-4,4])A(dt,.14,.14,2.4,Xt,xt+1.5,Pe,f(9067066,{r:.7}),8);for(let Xt=-1;Xt<=1;Xt++)x(dt,13,.16,.3,0,xt+2.75,Xt*4,f(9067066,{r:.7}));for(let Xt=0;Xt<3;Xt++){let Pe=x(dt,4.5,.12,3,-5+Xt*5,xt+.75,-3.5,f(1849998,{m:.85,r:.2}));Pe.rotation.x=-.38}}let ro=tt/2+1.6;x(dt,gt*.64,.35,3.2,0,3.85,ro,fi);{let Xt=ve(0,4.02,ro);S(Xt.x,Xt.z,gt*.64,3.2,At+4.02,et)}x(dt,gt*.64,.9,.12,0,4.5,tt/2+3.14,f(9081784,{m:.7})),x(dt,.12,.9,3.2,-gt*.32,4.5,ro,f(9081784,{m:.7})),x(dt,.12,.9,3.2,gt*.32,4.5,ro,f(9081784,{m:.7}));let Hd=Z(dt,{x:0,y:.45,z:gn,axis:"x",gapW:3,h:3,locked:!0,worldCenter:ve(0,.45,gn)}),Nd=Z(dt,{x:0,y:We,z:gn,axis:"x",gapW:2.6,h:2.9,locked:!0,worldCenter:ve(0,We,gn)}),Oh=P(1052702);x(dt,.18,2,3.8,gt/2-.32,2.2,-.5,f(1314852,{r:.4}));let zd=x(dt,.1,1.7,3.4,gt/2-.45,2.2,-.5,Oh);zd.castShadow=!1,x(dt,1.5,.85,3.4,5.4,.88,-.5,f(z,{r:.75})),x(dt,.5,1.5,3.4,4.6,1.2,-.5,f(z,{r:.75})),x(dt,4.2,.07,4.2,6.2,.49,-.5,f(9321082,{r:.9})),x(dt,1.8,.5,1,6.9,.7,-.5,f(9067066,{r:.6})),x(dt,7,1.1,1.3,-4.6,1,-5.5,f(15262463,{r:.4})),x(dt,7.2,.14,1.5,-4.6,1.62,-5.5,f(3485806,{m:.5})),x(dt,3.2,1.1,1.5,-4,1,-2.6,f(15262463,{r:.4})),x(dt,1.5,2.7,1.3,-8.1,1.8,-5.3,f(12109032,{m:.7,r:.3}));for(let Xt=0;Xt<3;Xt++)A(dt,.32,.32,.1,-6+Xt*1.4,1.72,-5.5,f(2236472,{r:.4}),12);x(dt,4.2,.18,2.1,1.6,1.25,-3.9,ui);for(let Xt of[-1.8,1.8])for(let Pe of[-.8,.8])x(dt,.18,.8,.18,1.6+Xt,.85,-3.9+Pe,ui);for(let Xt=0;Xt<4;Xt++)x(dt,.55,.9,.55,.4+Xt*1.4,.9,-2.4,f(16736210,{r:.6}));A(dt,.32,.42,1.05,2.5,.98,tt/2-2.3,f(2898542,{m:.6}),10);let Bh=H(dt,.42,2.5,2,tt/2-2.3,P(5565183,{transparent:!0,o:.85}),12,10);Bh.castShadow=!1,E.ads.push({mat:Bh.material,phase:2.2,orb:!0});let Od=ve(2.5,.45,tt/2-2.3);{let Xt=ve(-7.4,.45,4.6),Pe=-ke*0+(0*oe+-1*ke),en=-(0*ke)+-1*oe;Lt({x0:Xt.x,z0:Xt.z,y0:At+.45,dirX:Pe,dirZ:en,steps:12,rise:(We-.45)/12,run:.78,width:2.6,zone:et})}x(dt,.25,3.4,5,-1,We+1.7,-3.4,f(C,{r:.6}));{let Xt=ve(-1,We,-3.4);q(Xt.x,Xt.z,.45,5,At+We,At+We+3.4)}x(dt,3.8,.75,2.7,-5.4,We+.83,-.5,f(16777215,{r:.6})),x(dt,3.7,.3,2.6,-5.4,We+1.35,-.5,fi),x(dt,.8,.35,1.8,-7,We+1.45,-.5,f(16777215,{r:.6})),x(dt,1.2,3.1,3.6,-8.2,We+1.55,-4,ui),x(dt,3.6,.9,1.7,6.4,We+.9,-5,f(14677247,{r:.3})),x(dt,3.3,.14,1.45,6.4,We+1.32,-5,P(5565183,{transparent:!0,o:.8})),x(dt,2.2,1,1,7.6,We+.95,-2.6,f(15262463,{r:.4})),x(dt,3,1.05,1.3,6.6,We+.95,3.4,ui);let Bd=x(dt,1.7,1.05,.1,6.6,We+2,2.85,P(8255999));Bd.castShadow=!1;let oo=new Gt;oo.position.set(3.2,We+2.7,-tt/2+.5),dt.add(oo);let Fd=new V(new Ie(.75,.09,8,20),f(9081784,{m:.7}));oo.add(Fd);let Ba=new Gt;for(let Xt=0;Xt<3;Xt++){let Pe=x(Ba,.28,1.3,.05,0,0,0,f(12577535,{transparent:!0,o:.8}));Pe.rotation.z=Xt/3*Math.PI*2,Pe.position.set(Math.sin(Xt/3*Math.PI*2)*.3,Math.cos(Xt/3*Math.PI*2)*.3,0)}oo.add(Ba);let Ds=((Kh=M.garageSide)!=null?Kh:1)*(gt/2+6.8),Us=.5,Hn=new Gt;Hn.position.set(Ds,0,Us),dt.add(Hn),x(Hn,10.6,.9,8.6,0,-.05,0,f(5919096,{r:.7})),x(Hn,10,4.2,.35,0,2.55,-4,mn),x(Hn,.35,4.2,8,-5,2.55,0,mn),x(Hn,.35,4.2,8,5,2.55,0,mn),x(Hn,2.5,4.2,.35,-3.75,2.55,4,mn),x(Hn,2.5,4.2,.35,3.75,2.55,4,mn),x(Hn,5,.8,.35,0,4.25,4,mn),x(Hn,10.8,.35,8.8,0,4.85,0,Xn);let kd=Z(Hn,{x:0,y:.45,z:4,axis:"x",gapW:5,h:3.4,type:"lift",locked:!0,panelMat:f(10123828,{m:.8,r:.3}),worldCenter:ve(Ds,.45,Us+4)});A(Hn,2.9,3.2,.4,0,.65,-.5,f(2898542,{m:.6}),20);let Fa=new V(new Ie(2.5,.14,8,28),P(8257386));Fa.rotation.x=Math.PI/2,Fa.position.set(0,.88,-.5),Hn.add(Fa);let ka=Nt("car",z);Hn.add(ka),ka.position.set(0,1.6,-.5),ka.rotation.y=.3,x(Hn,3.4,2.2,1,-3.4,1.55,-3.3,f(9067066,{r:.6})),x(Hn,2.4,1.6,1,3.8,1.25,-3.4,f(16747069,{m:.5}));let Fh=ve(Ds,0,Us);S(Fh.x,Fh.z,10,8,At+.45,et);for(let Xt of[-1,1]){let Pe=ve(Ds+Xt*3.75,0,Us+4);q(Pe.x,Pe.z,2.5,.4,At,At+4.2);let en=ve(Ds+Xt*5,0,Us);q(en.x,en.z,.4,8,At,At+4.2)}let kh=ve(Ds,0,Us-4);q(kh.x,kh.z,10,.4,At,At+4.2);let Gh=[],Cr=null;if(F){let Xt=-((Qh=M.garageSide)!=null?Qh:1)*(gt/2+5.6),Pe=1,en=new Gt;en.position.set(Xt,0,Pe),dt.add(en),x(en,8,1.6,11.5,0,-.3,0,f(5919096,{r:.8})),x(en,7.5,.55,11,0,.55,0,f(14272936,{r:.6})),Cr=new ee({color:3528191,transparent:!0,opacity:.78}),x(en,5.8,.16,9.3,0,.66,0,Cr).castShadow=!1;let jh=H(en,.3,-3.2,1.1,-4.5,P(16766064));jh.castShadow=!1;let tf=H(en,.3,3.2,1.1,4.5,P(16766064));tf.castShadow=!1,Gh.push(jh.material,tf.material),A(en,.07,.07,2.6,-3,2.1,-4.8,f(9067066,{r:.6}),8);let Ga=new V(new Ve(1.9,.7,10),fi);Ga.position.set(-3,3.5,-4.8),Ga.castShadow=!0,en.add(Ga),x(en,.8,.35,2,3.1,1,-3,f(16777215,{r:.6}));let ii=ve(Xt,0,Pe);S(ii.x,ii.z-5.1,7.5,.9,At+.82,et),S(ii.x,ii.z+5.1,7.5,.9,At+.82,et),S(ii.x-3.3,ii.z,.9,11,At+.82,et),S(ii.x+3.3,ii.z,.9,11,At+.82,et),y({kind:"aabb",minX:ii.x-2.9,maxX:ii.x+2.9,minZ:ii.z-4.65,maxZ:ii.z+4.65,y:At+.05,zone:et,priority:3}),Cr&&E.poolMats.push(Cr)}let Gd=f(14272936,{r:.8});for(let Xt=0;Xt<5;Xt++)A(dt,1.15,1.15,.18,0,.12,tt/2+1.8+Xt*1.7,Gd,14);for(let Xt of[-1,1]){x(dt,.9,1.2,8.5,Xt*5.4,.6,tt/2+4.6,f(3045962,{e:868384,ei:.4,r:.8}));let Pe=ve(Xt*5.4,0,tt/2+4.6);q(Pe.x,Pe.z,1,8.5,At,At+1.6)}let Vd=[16736210,16766064,5565183,16747100];for(let Xt=0;Xt<14;Xt++){let Pe=(Ce(Xt*7+U)-.5)*11,en=tt/2+1.5+Ce(Xt*13+N)*7;H(dt,.3,Pe,.55,en,P(Vd[Xt%4]),8,6).castShadow=!1}x(dt,.7,3.2,.7,-3.4,1.6,tt/2+8.8,f(14278911,{m:.5})),x(dt,.7,3.2,.7,3.4,1.6,tt/2+8.8,f(14278911,{m:.5})),H(dt,.42,-3.4,3.5,tt/2+8.8,P(16766064)),H(dt,.42,3.4,3.5,tt/2+8.8,P(16766064));let Wd=Z(dt,{x:0,y:.05,z:tt/2+8.8,axis:"x",gapW:6.2,h:2.7,locked:!0,panelMat:f(10123828,{m:.85,r:.28}),worldCenter:ve(0,.05,tt/2+8.8)}),Vh=P(16724804),Wh=P(16724804);H(dt,.2,-3.4,3.9,tt/2+8.8,Vh).castShadow=!1,H(dt,.2,3.4,3.9,tt/2+8.8,Wh).castShadow=!1;let Yh=N+oe*(tt/2-Re/2);q(U-5.25,Yh,gt/2-1.5,Re,At,At+xt),q(U+5.25,Yh,gt/2-1.5,Re,At,At+xt),q(U,N-oe*(tt/2-Re/2),gt,Re,At,At+xt),q(U-gt/2+Re/2,N,Re,tt,At,At+xt),q(U+gt/2-Re/2,N,Re,tt,At,At+xt);let Xh=ve(5.4,0,-.5);s.push({x:Xh.x,z:Xh.z,r:2.1,minY:At,maxY:At+2.4});let qh=ve(-4,0,-2.6);q(qh.x,qh.z,3.4,1.7,At,At+2);let Zh=ve(-5.4,0,-.5);q(Zh.x,Zh.z,4,2.9,At+We,At+We+2);let $h=ve(0,0,0),Jh=St($h.x,At+6.4,$h.z,16771524,20,34),Hs={id:R,name:T,price:k,x:U,z:N,baseY:At,ry:B,zone:et,group:dt,wallMat:mn,accentMat:fi,doors:{front:Hd,balcony:Nd,garage:kd,gate:Wd},tvMat:Oh,poolMat:Cr,poolLightMats:Gh,curtainMats:An,fanBlades:Ba,securityMats:[Vh,Wh],pedestalPos:Od,signPos:ve(5.4,0,tt/2+7.6),homeSpawn:ve(0,.45,tt/2-3.4),owned:!1,smart:{lights:!0,tv:!0,pool:!0,garageAuto:!0,garageOpen:!1,curtains:!1,ac:!1,music:!1,security:!0}};Jh.userData.entry.mansion=Hs,Hs.interiorLight=Jh,c.push(Hs),Et(Hs.signPos.x,Hs.signPos.z,T.toUpperCase(),`${k} CR \u2022 TAP E`,"#ffd470",B,At);let Yd=[[-7,tt/2+3],[7,tt/2+3],[7,tt/2+7.6],[-7,tt/2+7.6]].map(([Xt,Pe])=>{let en=ve(Xt,0,Pe);return[en.x,en.z,At+.1]});Zt({name:`${T.split(" ")[0]} Gardener`,profession:"resident",suit:4169311,hat:16766064,route:Yd,pauses:[2,2,2,2],speed:1.6});let Xd=[[3,2],[-4,-1],[-5,-4],[1.5,-3]].map(([Xt,Pe])=>{let en=ve(Xt,0,Pe);return[en.x,en.z,At+.45]});return Zt({name:`${T.split(" ")[0]} Housekeeper`,profession:"resident",suit:16771572,route:Xd,pauses:[3,3,4,2],speed:1.5}),h.push({x:ve(6.8,0,-.5).x,y:At+2.6,z:ve(6.8,0,-.5).z,zone:`${T} Living Room`,color:z,scale:1.15}),Hs}_.push({name:"PALM RESIDENTIAL",x:-40,z:80,color:"#7dff6a"}),Ut([[-72,48],[-8,48],[-8,112],[-72,112],[-72,48]],7),Ut([[40,76],[-20,78],[-48,80]],6);let jt=Rt({id:"mansion1",name:"Palm Breeze Mansion",x:-58,z:74,ry:0,price:800,bodyColor:15919615,accent:3066040,pool:!0,garageSide:1}),xe=Rt({id:"mansion2",name:"Sakura House",x:-22,z:94,ry:Math.PI,price:1500,bodyColor:16771572,accent:16736160,pool:!1,garageSide:-1}),fe=Rt({id:"mansion3",name:"Skyline Smart Villa",x:-44,z:104,ry:0,price:2500,bodyColor:3820174,accent:5565183,pool:!0,skyPad:!0,garageSide:-1});for(let[M,R]of[[-8,4],[8,5],[-9,-3]]){let T=new L(-22+M*Math.cos(Math.PI)+R*Math.sin(Math.PI),0,94-M*Math.sin(Math.PI)+R*Math.cos(Math.PI));Se(T.x,T.z,16752600,1.25)}pt(-70,54,13,13,24,"residential"),pt(-12,56,12,12,20,"residential"),pt(-68,106,14,12,26,"residential",!0),pt(-10,104,12,12,22,"residential");function te(M,R,T,U,N){let B=W({cx:M,cz:R,w:10,d:8,h:4.6,zone:"residential",mat:f(16773856,{r:.6})});return x(B.group,3.4,.9,1.6,-2,.9,-1,f(U,{r:.7})),x(B.group,2,1.1,1.4,2.5,1,-2,f(N,{r:.6})),x(B.group,3,.7,1.8,1,.85,2.4,f(16777215,{r:.6})),x(B.group,3,.25,1.7,1,1.3,2.4,f(U,{r:.7})),St(M,B.floorY+3.4,R,16771524,10,18),B}te(-30,60,0,16736160,9067066),te(-64,90,0,3066879,9067066);let ae=W({cx:-12,cz:82,w:18,d:12,h:7,zone:"residential",mat:f(16771529,{r:.55})});{Tt(ae.group,10,2.4,0,4.6,-5.7,0,["LAKESIDE SCHOOL","now enrolling \u2605"],"#7dff6a");for(let M=0;M<6;M++){let R=-6+M%3*5,T=-2+Math.floor(M/3)*4;x(ae.group,2.2,.9,1.2,R,.9,T,f(14264188,{r:.6})),x(ae.group,.7,.9,.7,R,.9,T+1.6,f(5552591,{r:.6})),q(ae.cx+R,ae.cz+T,2.4,1.4,ae.floorY,ae.floorY+2)}St(ae.cx,ae.floorY+5.4,ae.cz,16773839,16,28),h.push({x:ae.cx,y:ae.floorY+2.4,z:ae.cz-3,zone:"Lakeside School",color:8257386})}let ge=Zt({name:"Ms. Kato",profession:"teacher",suit:16766064,floorY:ae.floorY,route:[[ae.cx-6,ae.cz-4],[ae.cx+6,ae.cz-4],[ae.cx,ae.cz+2]],pauses:[4,4,3],speed:1.5}),Te=W({cx:-66,cz:88,w:16,d:12,h:6,zone:"residential",mat:f(15267071,{r:.55})});{Tt(Te.group,9,2.2,0,4.2,-5.7,0,["COMMUNITY CENTRE","clubs \u2022 markets \u2022 yoga"],"#54eaff");for(let M=0;M<3;M++)A(Te.group,1.3,1.3,.12,-4+M*4,1.3,0,f(16777215,{r:.4}),14),A(Te.group,.09,.09,.85,-4+M*4,.88,0,f(4537198,{m:.6}),8),s.push({x:Te.cx-4+M*4,z:Te.cz,r:1.5,minY:Te.floorY,maxY:Te.floorY+2});St(Te.cx,Te.floorY+4.6,Te.cz,16771524,14,26)}Zt({name:"Eli",profession:"resident",suit:10190079,route:[[-40,56],[-16,70],[-38,96],[-58,62]],pauses:[2,3,2,3],speed:2.2}),Zt({name:"Aunt Flower",profession:"resident",suit:16747184,hat:16777215,route:[[-52,66],[-30,62],[-34,74]],pauses:[4,4,4],speed:1.5}),Zt({name:"Coach Rio",profession:"resident",suit:6283424,route:[[-20,100],[-46,112],[-66,100]],pauses:[1,1,1],speed:3.4}),Bt(-20,44,"RESIDENTIAL STATION","residential"),Et(-14,50,"PALM RESIDENTIAL","mansions \u2022 school \u2022 park","#7dff6a",Math.PI),Wt(-16,62,1.1),Wt(-62,58,1.2),Wt(-30,108,1),Se(-36,92,12865023,1.2),Se(-58,100,3066879,1.15),m.push({name:"PALM RESIDENTIAL",pos:new L(-40,16,80),color:"#7dff6a"}),u.push({name:"Residential Park",pos:new L(-40,4,66)}),O("car",16747184,ie(-40,80,42,34,10),30,16,.2,1),O("taxi",16766064,ie(-40,80,42,34,10,.5),30,16,.6,-1),_t.push({a:new L(-84,14,52),b:new L(-52,11,92),la:new L(-58,8,74),lb:new L(-44,10,104),dur:9}),_.push({name:"INDUSTRIAL PARK",x:-165,z:-45,color:"#ff9a3d"}),Ut([[44,-40],[-80,-42],[-165,-45]],8),Ut([[-198,-78],[-132,-78],[-132,-12],[-198,-12],[-198,-78]],7),E.conveyorItems=[];let G=W({cx:-165,cz:-28,w:32,d:22,h:11,zone:"industrial",mat:f(5925514,{m:.65,r:.4}),doorGap:10,doorH:6});{let M=G.group;Tt(M,20,4.5,0,9.4,11.4,0,["ORBITAL WORKS","rocraft assembly plant"],"#ff9a3d"),x(M,20,.9,1.8,0,1.5,-2,f(3485806,{m:.7})),x(M,20,.15,1.5,0,2.02,-2,f(2236472,{r:.5}));for(let R=0;R<6;R++){let T=x(M,1,.8,1,-9+R*3.4,2.5,-2,f([16751165,3066879,16766064,16736160,8257386,12087039][R],{m:.4,r:.4}));E.conveyorItems.push({mesh:T,minX:-9.5,maxX:9.5,speed:1.6})}for(let R of[-7,7]){let T=A(M,.9,1.1,1.6,R,1.25,-6,f(16747069,{m:.7,r:.3}),12),U=new Gt;U.position.set(R,2.1,-6),M.add(U),x(U,.55,3.2,.55,0,1.6,0,f(16766064,{m:.7,r:.3}));let N=new Gt;N.position.set(0,3.2,0),U.add(N),x(N,.45,2.6,.45,0,1.3,0,f(9081784,{m:.8,r:.25})),x(N,.9,.5,.9,0,2.7,0,f(16724821,{m:.6})),E.robotArms.push({shoulder:U,elbow:N,phase:R}),s.push({x:G.cx+R,z:G.cz-6,r:1.4,minY:G.floorY,maxY:G.floorY+3})}for(let[R,T]of[[-12,5],[-12,8],[12,6],[13,-6]]){for(let U=0;U<3;U++)x(M,2,1.6,2,R,1.25+U*1.62,T,f([16751165,3055202,3828424][U],{r:.65}));q(G.cx+R,G.cz+T,2.3,2.3,G.floorY,G.floorY+5)}St(G.cx,G.floorY+9,G.cz,16769720,22,44),h.push({x:G.cx+9,y:G.floorY+2.6,z:G.cz-5,zone:"Orbital Works Factory",color:16751165,scale:1.2}),u.push({name:"Orbital Works",pos:new L(G.cx,G.floorY+.5,G.cz+13)})}Zt({name:"Wrench",profession:"engineer",suit:16747069,hat:16724821,floorY:G.floorY,route:[[G.cx-8,G.cz-1],[G.cx+8,G.cz-1]],pauses:[4,4],speed:1.6}),Zt({name:"Bolt",profession:"worker",suit:3828424,floorY:G.floorY,route:[[G.cx-12,G.cz+6],[G.cx+12,G.cz+7],[G.cx+12,G.cz-6]],pauses:[3,3,3],speed:2});let Ct=W({cx:-148,cz:-62,w:18,d:13,h:8,zone:"industrial",mat:new kn({color:12577535,metalness:.2,roughness:.15,transparent:!0,opacity:.75})});{Tt(Ct.group,11,2.6,0,6.6,6.9,0,["CRYSTAL LABS","gravity research"],"#54eaff");for(let M=0;M<3;M++){A(Ct.group,.9,.9,2.6,-5+M*5,1.75,-4,f(M%2?8257386:5565183,{e:M%2?1739322:1476778,ei:.9,transparent:!0,o:.75}),14),x(Ct.group,2.4,.9,1.2,-5+M*5,.9,1.5,f(15262463,{m:.5}));let R=x(Ct.group,1.8,1.1,.1,-5+M*5,2.1,.8,P(10480383));R.castShadow=!1,q(Ct.cx-5+M*5,Ct.cz-4,2.1,2.1,Ct.floorY,Ct.floorY+3)}St(Ct.cx,Ct.floorY+6.4,Ct.cz,13169919,16,28),h.push({x:Ct.cx,y:Ct.floorY+2.5,z:Ct.cz+2,zone:"Crystal Labs",color:8257386})}Zt({name:"Dr. Prisma",profession:"scientist",suit:16777215,hat:8257386,floorY:Ct.floorY,route:[[Ct.cx-5,Ct.cz-2],[Ct.cx+5,Ct.cz-2],[Ct.cx,Ct.cz+3]],pauses:[4,4,3],speed:1.5});{let M=A(t,6,9.5,21,-186,e(-186,-62)+10.5,-62,f(9081784,{r:.7}),20);H(t,1.3,-186,e(-186,-62)+21.6,-62,P(16751165));let R=H(t,2.2,-186,e(-186,-62)+20.2,-62,P(16755251));E.ads.push({mat:R.material,mesh:R,phase:.7,orb:!0,hex:16755251}),s.push({x:-186,z:-62,r:9.8,minY:e(-186,-62),maxY:e(-186,-62)+21});for(let[B,k]of[[-192,-24],[-178,-24]]){A(t,1.1,1.5,15,B,e(B,k)+7.5,k,f(10111562,{r:.7}),12);for(let C=0;C<6;C++){let z=new Jn({map:Si("rgba(230,220,255,0.55)","rgba(160,140,220,0.18)"),transparent:!0,opacity:.4,depthWrite:!1}),F=new ti(z);F.position.set(B,e(B,k)+16,k),t.add(F),E.smoke.push({sprite:F,mat:z,x:B,y:e(B,k)+16,z:k,phase:C/6})}}let T=[16736160,3066879,16766064,8257386,16747069,12087039];for(let B=0;B<8;B++){let k=-144+B%4*5.4,C=-18+Math.floor(B/4)*6;x(t,4.8,2.4,2.4,k,e(k,C)+1.2+B%2*2.4,C,f(T[B%6],{m:.5,r:.5}),B%2*Math.PI/2),q(k,C,5,2.6,e(k,C),e(k,C)+5)}A(t,9,9.6,.5,-166,e(-166,-72)+.25,-72,f(3492218,{m:.6}),28);let U=new V(new Ie(7.8,.25,8,36),P(16751165));U.rotation.x=Math.PI/2,U.position.set(-166,e(-166,-72)+.55,-72),t.add(U),Y(-166,-72,9,e(-166,-72)+.5,"industrial");let N=Nt("cargo",16758861);N.position.set(-166,e(-166,-72)+2.2,-72),N.rotation.y=.7;for(let[B,k]of[[-136,-38],[-136,-52]])H(t,3.1,B,e(B,k)+3.4,k,f(15919615,{m:.5,r:.3}),16,12),A(t,.3,.4,3.4,B,e(B,k)+1.2,k,f(9081784,{m:.6}),8),s.push({x:B,z:k,r:3.4,minY:e(B,k),maxY:e(B,k)+7});Et(-150,-12,"INDUSTRIAL PARK","factories \u2022 labs \u2022 cargo","#ff9a3d",0),m.push({name:"INDUSTRIAL PARK",pos:new L(-165,22,-45),color:"#ff9a3d"})}Zt({name:"Foreman Iggy",profession:"engineer",suit:16724821,hat:16777215,route:[[-160,-34],[-180,-40],[-166,-64]],pauses:[2,3,2],speed:2.4}),O("cargo",16758861,ie(-165,-45,56,44,10),40,15,.15,1),O("drone",16751165,ie(-165,-45,38,30,8,.4),32,12,.5,-1),_.push({name:"WATERFRONT MARINA",x:225,z:60,color:"#54eaff"}),Ut([[168,-40],[200,10],[206,34]],8),Ut([[206,34],[216,54],[232,84]],7);let st=W({cx:206,cz:38,w:20,d:15,h:19,zone:"waterfront",mat:f(16054527,{r:.4})});De(st.group,0,3,10,0,st),Tt(st.group,13,3,0,8,7.9,0,["WAVECREST HOTEL","rooms from 80cr"],"#54eaff"),x(st.group,5,1,1.8,-5,.95,0,f(3066879,{r:.7})),x(st.group,5,1,1.8,5,.95,0,f(16751280,{r:.7})),A(st.group,1.1,1.3,1.6,0,1.25,-4,f(5565183,{e:1476778,ei:.8,transparent:!0,o:.7}),14),St(st.cx,st.floorY+8,st.cz,16771524,18,32),h.push({x:st.cx+4,y:st.floorY+2.5,z:st.cz-3,zone:"Wavecrest Hotel",color:5565183}),Zt({name:"Marina Desk",profession:"shopkeeper",suit:3066879,hat:16777215,floorY:st.floorY,route:[[st.cx-3,st.cz+4.2],[st.cx+3,st.cz+4.2]],pauses:[5,5],speed:1.1});let ft=W({cx:198,cz:66,w:16,d:12,h:6,zone:"waterfront",mat:f(16771529,{r:.55})});{De(ft.group,-2,-4,9,0,ft),Tt(ft.group,9,2.4,0,4.4,-5.7,0,["SKY-SEA SEAFOOD","catch of the day"],"#ff9a3d"),[[-4,2],[.5,2.6],[4.5,1.6]].forEach(([R,T])=>ce(ft.group,R,T,ft));let M=ft.baseY+.45;x(t,15,.4,6,ft.cx,M-.2,ft.cz+9,f(9067066,{r:.7})),S(ft.cx,ft.cz+9,15,6,M,"waterfront");for(let R of[-6,0,6])A(t,.3,.35,5,ft.cx+R,M-2.6,ft.cz+11.5,f(6965812,{r:.8}),8);x(t,15,.8,.18,ft.cx,M+.9,ft.cz+11.9,f(9081784,{m:.6})),St(ft.cx,ft.floorY+4.6,ft.cz,16767400,15,26),h.push({x:ft.cx-4,y:ft.floorY+2.4,z:ft.cz+1,zone:"Sky-Sea Seafood",color:16751165})}Zt({name:"Chef Brine",profession:"chef",suit:16777215,hat:3066879,floorY:ft.floorY,route:[[ft.cx-4,ft.cz-4.8],[ft.cx+2,ft.cz-4.8]],pauses:[3,3],speed:1.4});let Ot=Rt({id:"mansion4",name:"Azure Bay Mansion",x:230,z:80,ry:0,price:1800,bodyColor:16054527,accent:16751165,pool:!0,garageSide:-1,zone:"waterfront"});function Ft(M,R,T,U){let N=new Gt;N.position.set(M,-3.1,R),N.rotation.y=T,t.add(N),H(N,1.7,0,.4,0,f(U,{m:.5,r:.3}),14,10).scale.set(1,.42,2.6),H(N,1.15,0,1.05,-.4,new kn({color:5565183,transparent:!0,opacity:.7,roughness:.15,metalness:.3}),12,9).scale.set(1,.55,1.8),x(N,2.6,.18,.8,0,.85,-3.4,f(16766064,{m:.7}));let k=x(N,.1,3.4,2.2,0,2.6,1.8,f(16752608,{e:11149943,ei:.5,r:.4}));k.rotation.x=.16;let C=P(16766064);return H(N,.22,0,1.55,2.6,C),E.blinkMats.push({mat:C,mode:"beacon",phase:Ce(M)*3,hex:16766064}),E.yachts.push({mesh:N,baseY:-3.1,phase:Ce(M+R)*6,ry:T}),N}{for(let F=0;F<6;F++){let nt=246+F*9,et=54+F*1.2;x(t,9.4,.5,5.4,nt,-2.4,et,f(9071178,{r:.65}),-.13),y({kind:"segment",ax:nt-4.5,az:et+.6,bx:nt+4.5,bz:et-.6,width:5.2,y:-2.4+.28,zone:"waterfront"}),A(t,.35,.4,4.5,nt-3,-2.4-2.2,et-1.8,f(6965812,{r:.8}),8),A(t,.35,.4,4.5,nt+3,-2.4-2.2,et+1.8,f(6965812,{r:.8}),8);let gt=H(t,.3,nt,-2.4+2.2,et-2.4,P(16766064),10,8);gt.castShadow=!1,A(t,.08,.1,2,nt,-2.4+1.1,et-2.4,f(4537198,{m:.6}),8)}Ft(252,62,.2,16777215),Ft(264,47,-.4,16736210),Ft(278,63,.9,3066879),Ft(292,50,2.6,16766064),Ft(258,44,2.9,8257386),Zt({name:"Captain Wren",profession:"resident",suit:16777215,hat:2902686,route:[[244,54,-2.4+.3],[268,57,-2.4+.3],[292,59,-2.4+.3]],pauses:[3,2,4],speed:2.2});let R=324,T=110;A(t,12.5,15,13,R,-3.6,T,f(8022670,{r:.85}),20),Y(R,T,12.3,3.05,"waterfront"),s.push({x:R,z:T,r:12.8,minY:-10,maxY:3});let U=3;for(let F=0;F<4;F++)A(t,2.6-F*.18,2.9-F*.18,4,R,U+2+F*4,T,f(F%2?16777215:16724821,{r:.5}),14);A(t,3.4,3.4,.4,R,U+16.2,T,f(2898542,{m:.6}),16),Y(R,T,3.4,U+16.4,"waterfront");let N=H(t,1.15,R,U+17.6,T,P(16771496));N.castShadow=!1,E.blinkMats.push({mat:N.material,mode:"lighthouse",hex:16771496,phase:0});let B=new Gt;B.position.set(R,U+17.6,T),t.add(B);let k=new V(new Ve(3.2,30,14,1,!0),new ee({color:16771496,transparent:!0,opacity:.16,blending:dn,depthWrite:!1,side:Ze}));k.rotation.z=Math.PI/2,k.position.x=16,B.add(k),E.lighthouseBeam=B,x(t,4.5,2.6,3.5,R-6,4.3,T+4,f(16054527,{r:.5})),x(t,5.2,.4,4.2,R-6,5.8,T+4,f(16724821,{r:.5}));let C=Q(240,86,316,104,{width:6.5,deckY:5,zone:"waterfront",railColor:16766064}),z=[16727972,3066879,16766064,8257386,16747100,12087039];[[228,34],[234,44],[224,52],[236,64],[226,72],[238,78]].forEach(([F,nt],et)=>{let gt=Math.max(e(F,nt),Gn+.4);A(t,.07,.07,2.4,F,gt+1.2,nt,f(14278911,{m:.5}),8);let tt=new V(new Ve(2.1,.9,12),f(z[et%6],{e:z[et%6],ei:.3,r:.6}));tt.position.set(F,gt+2.6,nt),tt.castShadow=!0,t.add(tt),x(t,.9,.3,2,F+1.6,gt+.45,nt+.6,f(16777215,{r:.6}),.4)});{let et=Math.max(e(225,58),Gn+.3);for(let[gt,tt]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]])A(t,.14,.18,4.4,225+gt,et+2.2,58+tt,f(16747069,{r:.6}),8);x(t,3.4,.3,3.4,225,et+4.5,58,f(16777215,{r:.5})),x(t,3.8,.25,3.8,225,et+6.6,58,f(16724821,{r:.5})),x(t,2.6,1.1,.2,225,et+5.5,58+1.7,f(16777215,{r:.5})),s.push({x:225,z:58,r:2.2,minY:et,maxY:et+4.4})}Wt(220,30,1.1),Wt(238,42,1.2),Wt(222,66,1),Wt(240,92,1.15),Wt(214,52,.95),Et(214,46,"WAVECREST","marina \u2022 hotel \u2022 ocean bridge","#54eaff",Math.PI/2),m.push({name:"WATERFRONT MARINA",pos:new L(252,10,60),color:"#54eaff"}),m.push({name:"LIGHTHOUSE",pos:new L(R,24,T),color:"#ffd470"}),u.push({name:"Marina Pier",pos:new L(252,-1,56)}),h.push({x:R,y:U+19.4,z:T,zone:"Lighthouse Lamp Room",color:16771496,scale:1.1})}Zt({name:"Jogger Finn",profession:"resident",suit:8257386,route:[[214,44],[230,60],[222,76],[208,58]],pauses:[1,1,1,1],speed:4.2}),O("car",5565183,ie(225,60,46,36,10),26,17,.25,1),O("drone",16777215,ie(250,58,30,20,8,.5),18,11,.6,-1),_.push({name:"MOUNTAIN RESORT",x:42,z:-96,color:"#9feaff"});let Yt=W({cx:40,cz:-94,w:20,d:14,h:8,zone:"mountain",mat:f(10123878,{r:.7})}),Ue,sn;{let M=Yt.group;x(M,3.6,3.2,1.2,0,2.05,-6.2,f(8022670,{r:.85}));let R=x(M,2.2,1.4,.4,0,1.35,-5.5,P(16747069));R.castShadow=!1,E.ads.push({mat:R.material,phase:2.9,orb:!1,hex:16747069,fire:!0}),De(M,-6,3.5,7,0,Yt),ce(M,5,2,Yt),ce(M,-3,-1,Yt),Tt(M,11,2.8,0,6.2,-6.85,0,["SUMMIT LODGE","telescope terrace \u2192"],"#9feaff"),St(Yt.cx,Yt.floorY+6,Yt.cz,16763274,16,30);let T=Yt.floorY;x(t,18,.5,7.5,Yt.cx,T-.25,Yt.cz+10.6,f(9067066,{r:.65})),S(Yt.cx,Yt.cz+10.6,18,7.5,T,"mountain"),x(t,18,.85,.16,Yt.cx,T+.85,Yt.cz+14.2,f(9081784,{m:.6})),q(Yt.cx,Yt.cz+14.2,18,.3,T,T+1.3);for(let C of[-7,7])A(t,.35,.4,3.4,Yt.cx+C,T-1.8,Yt.cz+13.6,f(6965812,{r:.8}),8);let U=new Gt;U.position.set(Yt.cx,T,Yt.cz+12.6),t.add(U);for(let C=0;C<3;C++){let z=A(U,.07,.07,1.9,Math.cos(C*2.1)*.55,.9,Math.sin(C*2.1)*.55,f(9081784,{m:.7}),6);z.rotation.z=Math.cos(C*2.1)*.35,z.rotation.x=-Math.sin(C*2.1)*.35}let N=A(U,.34,.42,3.4,0,2.1,.4,f(16766064,{m:.8,r:.25}),14);N.rotation.x=1.05,H(U,.3,0,2.9,1.6,P(10480383)),s.push({x:Yt.cx,z:Yt.cz+12.6,r:1.1,minY:T,maxY:T+3});let B=e(40,-77);A(t,3.6,4,.7,40,B+.3,-77,f(3492218,{m:.6}),20),Y(40,-77,3.6,B+.68,"mountain"),Ue=new L(40,B+.7,-77);let k=e(50,-104);A(t,3.6,4.2,1.4,50,k+.3,-104,f(9081784,{m:.5}),20),Y(50,-104,3.6,k+1.05,"mountain"),sn=new L(50,k+1.1,-104),h.push({x:Yt.cx+4,y:Yt.floorY+2.5,z:Yt.cz-2,zone:"Summit Lodge",color:16763274}),u.push({name:"Summit Lodge",pos:new L(Yt.cx,Yt.floorY+.5,Yt.cz+9)})}l.push({id:"gondolaUp",pos:Ue,destPos:sn.clone().add(new L(3,.4,2)),destName:"OBSERVATORY PEAK",kind:"fade"}),l.push({id:"gondolaDown",pos:sn,destPos:Ue.clone().add(new L(3,.4,2)),destName:"SUMMIT LODGE",kind:"fade"}),Zt({name:"Lodge Keeper",profession:"resident",suit:16747069,floorY:Yt.floorY,route:[[Yt.cx-6,Yt.cz+3.5],[Yt.cx+4,Yt.cz-3]],pauses:[4,4],speed:1.5}),Zt({name:"Guest Yuki",profession:"resident",suit:5565183,floorY:Yt.floorY,route:[[Yt.cx,Yt.cz+12.6,Yt.floorY],[Yt.cx+3,Yt.cz+4,Yt.floorY]],pauses:[7,3],speed:1.6});{let M=new L(40,Ue.y+7,-77),R=new L(50,sn.y+7,-104);for(let B of[.33,.66]){let k=M.x+(R.x-M.x)*B,C=M.z+(R.z-M.z)*B,z=M.y+(R.y-M.y)*B,F=e(k,C);A(t,.5,.8,z-F,k,(z+F)/2,C,f(9081784,{m:.7}),10);let nt=x(t,5,.5,.5,k,z-.3,C,f(9081784,{m:.7}));nt.rotation.y=Math.atan2(R.x-M.x,R.z-M.z)+Math.PI/2}for(let B=0;B<2;B++){let k=new Gt;t.add(k),A(k,.09,.09,1.8,0,-.9,0,f(9081784,{m:.7}),8),x(k,2.7,2.3,2.7,0,-3,0,f(16736210,{m:.5,r:.35})),x(k,2.75,1,2.75,0,-2.7,0,P(10480383)).castShadow=!1,x(k,3,.3,3,0,-1.75,0,f(3485806,{m:.6})),H(k,.22,0,-4.4,0,P(8257386)).castShadow=!1,E.gondolas.push({mesh:k,a:M.clone(),b:R.clone(),len:M.distanceTo(R),phase:B*.5,speed:6.5})}let T=M.clone().add(R).multiplyScalar(.5),U=M.distanceTo(R),N=x(t,.12,.12,U,T.x,T.y,T.z,f(2236472,{m:.8}));N.rotation.y=Math.atan2(R.x-M.x,R.z-M.z),N.rotation.x=Math.atan2(R.y-M.y,Math.hypot(R.x-M.x,R.z-M.z))}{let M=new L(28,e(28,-109)+1,-109),R=new L(37,e(37,-87),-87),T=Vu();T.repeat.set(2,3);let U=new ee({map:T,transparent:!0,opacity:.8,side:Ze,depthWrite:!1}),N=R.clone().sub(M),B=N.length(),k=new V(new Ae(7,B,.3),U);k.position.copy(M).add(R).multiplyScalar(.5),k.quaternion.setFromUnitVectors(new L(0,1,0),N.clone().normalize().negate()),t.add(k),E.falls.push(T),A(t,7.5,8.2,.5,R.x,R.y+.2,R.z,P(3528191,{transparent:!0,o:.85}),22).castShadow=!1,Y(R.x,R.z,7.5,R.y+.1,"mountain");let C=new V(new Ie(3.4,.5,8,24),P(16777215,{transparent:!0,o:.55}));C.rotation.x=Math.PI/2,C.position.set(R.x,R.y+.55,R.z),C.castShadow=!1,t.add(C);for(let z=0;z<6;z++){let F=z/6*Math.PI*2+.4,nt=H(t,1.4+Ce(z*3)*1.2,R.x+Math.cos(F)*8.5,e(R.x+Math.cos(F)*8.5,R.z+Math.sin(F)*8.5)+.5,R.z+Math.sin(F)*8.5,f(8022670,{r:.9}),9,7);nt.scale.y=.65}Et(40,-80,"SUMMIT FALLS","gondola to observatory \u2191","#9feaff",0)}Q(-8,-122,94,-114,{width:7,deckY:40,zone:"mountain",railColor:10480383});for(let[M,R]of[[-8,-122],[94,-114]]){let T=e(M,R);x(t,9,40-T+3,11,M,T+(40-T)/2,R,f(6971294,{r:.75}))}Et(2,-118,"TWIN PEAKS BRIDGE","mind the wind","#9feaff",Math.PI/2),h.push({x:43,y:42.5,z:-118,zone:"Twin Peaks Bridge",color:10480383,scale:1.3}),Zt({name:"Hiker Sol",profession:"resident",suit:16766064,hat:16736160,route:[[-4,-121],[43,-118,40.2],[90,-115]],pauses:[2,3,2],speed:3.2});for(let M=0;M<22;M++){let R=M%2?[58,-112]:[-68,-128],T=R[0]+(Ce(M*3.7)-.5)*85,U=R[1]+(Ce(M*9.1)-.5)*85,N=e(T,U);if(N<12)continue;let B=new Gt;B.position.set(T,N,U),t.add(B),A(B,.2,.34,1.8,0,.9,0,f(5913126,{r:.9}),7);let k=new V(new Ve(2.1,3.2,10),f(1993290,{r:.8}));k.position.y=3,k.castShadow=!0,B.add(k);let C=new V(new Ve(1.5,2.6,10),f(2787934,{r:.8}));C.position.y=4.9,C.castShadow=!0,B.add(C);let z=new V(new Ve(.85,1.7,10),f(16777215,{r:.6}));z.position.y=6.6,z.castShadow=!0,B.add(z),s.push({x:T,z:U,r:.7,minY:N,maxY:N+3})}m.push({name:"MOUNTAIN RESORT",pos:new L(42,Yt.floorY+8,-96),color:"#9feaff"}),_t.push({a:new L(-6,30,-66),b:new L(46,42,-98),la:new L(58,36,-112),lb:new L(58,38,-112),dur:10}),_.push({name:"SPACEPORT",x:20,z:-28,color:"#ffd470"}),Ut([[2,-14],[26,-26],[45,-34]],7),Ut([[-48,-54],[20,-62],[78,-44],[80,-12],[-48,-10],[-48,-54]],7);{let M=w.x,R=w.z,T=5.6;A(t,11.5,13,1.4,M,T+.3,R,f(9081784,{m:.6,r:.35}),28),Y(M,R,11.5,T+1.05,"spaceport"),s.push({x:M,z:R,r:6.4,minY:T,maxY:T+235});let U=new Gt;U.position.set(M,T,R),t.add(U);let N=f(12109032,{m:.75,r:.28});for(let[nt,et]of[[-4.5,-4.5],[4.5,-4.5],[-4.5,4.5],[4.5,4.5]])x(U,1.3,219,1.3,nt,109.5,et,N);let B=[5565183,16766064,16736210];for(let nt=0;nt<10;nt++){let et=12+nt*22;x(U,10.3,.8,.8,0,et,4.5,N),x(U,10.3,.8,.8,0,et,-4.5,N),x(U,.8,.8,10.3,-4.5,et,0,N),x(U,.8,.8,10.3,4.5,et,0,N);let gt=x(U,.55,19,.2,0,et+11,5.35,P(B[nt%3]));gt.castShadow=!1;let tt=x(U,.55,19,.2,0,et+11,-5.35,P(B[(nt+1)%3]));tt.castShadow=!1}x(U,17,6,17,0,222,0,f(14278911,{m:.6,r:.3}));let k=new V(new Ie(11,.5,8,40),P(16766064));k.rotation.x=Math.PI/2,k.position.y=222,U.add(k);let C=x(U,17.2,1.6,17.2,0,222.6,0,P(8255999));C.castShadow=!1;let z=P(16733542);H(U,.9,0,226.2,0,z),E.blinkMats.push({mat:z,mode:"beacon",phase:1,hex:16733542}),Y(M,R,9,T+225.1,"spaceport"),h.push({x:M,y:T+228,z:R,zone:"Space Elevator Top",color:16766064,scale:1.4}),g=new Gt,g.position.set(M,14,R),t.add(g),x(g,7,9,7,0,0,0,f(15919615,{m:.55,r:.28})),x(g,7.25,2.1,7.25,0,1.1,0,P(8255999)).castShadow=!1,x(g,7.25,.5,7.25,0,-2.6,0,P(16766064)).castShadow=!1,x(g,5,1.4,5,0,5.2,0,f(3485806,{m:.65}));let F=P(16733542);H(g,.4,0,6.1,0,F).castShadow=!1,E.blinkMats.push({mat:F,mode:"beacon",phase:2.4,hex:16733542}),H(g,.9,0,-4.9,0,P(5565183)).castShadow=!1}let ue=W({cx:45,cz:-24,w:14,d:10,h:6.5,zone:"spaceport",mat:f(14278911,{m:.55,r:.3}),doorGap:3.6,doorH:3});{Tt(ue.group,10,2.6,0,5,5.4,0,["SPACE ELEVATOR","rides to Nova Station \u2191"],"#ffd470");for(let U=0;U<3;U++)x(ue.group,4.5,.8,1.1,-3.5,.85,-1+U*2.2,f(2898542,{r:.5})),x(ue.group,4.5,.8,1.1,3.5,.85,-1+U*2.2,f(2898542,{r:.5}));De(ue.group,-4.5,2.8,4,0,ue),A(ue.group,.35,.45,1.1,0,1,.5,f(2898542,{m:.6}),10);let M=H(ue.group,.95,0,2.6,.5,f(3832575,{e:1718937,ei:.7,r:.3}),18,14);M.rotation.z=.4;let R=new V(new Ie(1.5,.09,8,28),P(16766064));R.position.set(0,2.6,.5),R.rotation.x=1.1,ue.group.add(R);let T=A(ue.group,2,2,.14,0,.53,-4,P(16766064),20);T.castShadow=!1,St(ue.cx,ue.floorY+5,ue.cz,16771524,16,26),u.push({name:"Space Elevator Terminal",pos:new L(ue.cx,ue.floorY+.5,ue.cz+6)})}Zt({name:"Lift Operator",profession:"technician",tag:"info",suit:16766064,hat:2898542,floorY:ue.floorY,route:[[ue.cx-3,ue.cz-3],[ue.cx+3,ue.cz-3]],pauses:[5,5],speed:1.1,lines:["Step on the gold pad to ride the elevator to Nova Station!","The climber takes about ten seconds. Mind the view!"]});let He=W({cx:-32,cz:-34,w:24,d:20,h:10,zone:"spaceport",mat:f(6978216,{m:.65,r:.4}),doorGap:10,doorH:6});{Tt(He.group,14,3,0,8.8,10.4,0,["HANGAR 01","shuttle maintenance"],"#54eaff");let M=Nt("cargo",15919615);He.group.add(M),M.position.set(-4,2.4,-2),M.rotation.y=.2,M.scale.setScalar(1.7);for(let[R,T]of[[8,4],[9,-3],[-10,6]])x(He.group,2,1.6,2,R,1.25,T,f(16747069,{r:.6})),q(He.cx+R,He.cz+T,2.3,2.3,He.floorY,He.floorY+2.5);for(let R=0;R<3;R++)A(He.group,.55,.55,1.5,6+R*1.5,1.2,7.5,f(16766064,{m:.6}),10);St(He.cx,He.floorY+8,He.cz,16773839,20,38),h.push({x:He.cx+7,y:He.floorY+2.6,z:He.cz-5,zone:"Hangar 01",color:5565183})}Zt({name:"Mech Ola",profession:"engineer",suit:16747069,hat:16777215,floorY:He.floorY,route:[[He.cx-6,He.cz+2],[He.cx+5,He.cz-4],[He.cx+8,He.cz+6]],pauses:[3,4,3],speed:1.9});let je=W({cx:-32,cz:-13,w:18,d:15,h:8.5,zone:"spaceport",mat:f(8018590,{m:.6,r:.4}),doorGap:8,doorH:5});{Tt(je.group,11,2.6,0,7.4,7.9,0,["HANGAR 02","personal flyers"],"#ff5fd2");for(let[M,R]of[[-4.5,16736160],[4.5,3066879]]){let T=Nt("car",R);je.group.add(T),T.position.set(M,1.4,-2),T.rotation.y=M<0?.15:-.1,A(je.group,2,2.2,.3,M,.6,-2,f(2898542,{m:.6}),18)}x(je.group,5,2.2,1.2,0,1.55,-6.4,f(9067066,{r:.6})),St(je.cx,je.floorY+7,je.cz,16771524,18,34)}Zt({name:"Tech Bram",profession:"technician",suit:6262527,floorY:je.floorY,route:[[je.cx-4,je.cz+2],[je.cx+4,je.cz+2]],pauses:[3,3],speed:1.6});let it=W({cx:64,cz:-60,w:16,d:11,h:7,zone:"spaceport",mat:f(16054527,{r:.45})});{Tt(it.group,10,2.4,0,5.8,5.9,0,["ASTRONAUT DORMS","crew quarters"],"#7dff6a");for(let M=0;M<4;M++)x(it.group,3,.7,1.7,-5.5+M*3.6,.8,-3,f(16777215,{r:.6})),x(it.group,2.9,.25,1.6,-5.5+M*3.6,1.28,-3,f(2910920,{r:.7})),x(it.group,1.1,2.4,.8,-7+M*3.6,1.65,-3,f(9081784,{m:.6})),q(it.cx-5.5+M*3.6,it.cz-3,3.2,1.9,it.floorY,it.floorY+2);St(it.cx,it.floorY+5.6,it.cz,16771524,14,26)}Zt({name:"Cmdr. Vega",profession:"resident",suit:16777215,hat:16724821,floorY:it.floorY,route:[[it.cx-4,it.cz+1],[it.cx+4,it.cz+1]],pauses:[4,4],speed:1.4}),pt(24,-34,10,10,21,"spaceport");{for(let[M,R]of[[14,-56],[21,-59],[27,-53]])H(t,3,M,e(M,R)+3.6,R,f(16766064,{m:.55,r:.3}),16,12),A(t,.28,.4,3.6,M,e(M,R)+1.2,R,f(9081784,{m:.6}),8),s.push({x:M,z:R,r:3.3,minY:e(M,R),maxY:e(M,R)+7});Et(30,-22,"ORBITAL SPACEPORT","elevator terminal \u2192 east","#ffd470",Math.PI/2),m.push({name:"SPACE ELEVATOR",pos:new L(45,90,-40),color:"#ffd470"}),m.push({name:"HANGAR 01",pos:new L(-32,18,-34),color:"#54eaff"})}O("car",5565183,ie(25,-28,88,48,12),58,21,.1,1),O("drone",16766064,ie(25,-28,70,38,10,.4),46,13,.55,-1),Bt(18,-16,"SPACEPORT STATION","spaceport"),_t.push({a:new L(-14,10,8),b:new L(34,96,-14),la:new L(45,130,-40),lb:new L(45,190,-40),dur:11}),_.push({name:"NEPTUNE DOMES",x:-285,z:255,color:"#35d5ff"});let rt={x:-285,z:255,r:26},Mt={x:-319,z:221,r:15};rt.floorY=Math.max(e(rt.x,rt.z)+.8,-10),Mt.floorY=Math.max(e(Mt.x,Mt.z)+.8,-11);function kt(M,R){let{x:T,z:U,r:N,floorY:B}=M;A(t,N+3,N+5.5,3.4,T,B-1.7,U,f(6971278,{r:.85}),36),A(t,N,N,1.2,T,B-.6,U,f(9087176,{m:.4,r:.4}),36),Y(T,U,N-.5,B,"underwater",!0);let k=new V(new we(N,32,16,0,Math.PI*2,0,Math.PI/2),new kn({color:10480383,transparent:!0,opacity:.16,roughness:.06,metalness:.1,side:Ze,depthWrite:!1}));k.position.set(T,B,U),k.renderOrder=4,t.add(k);for(let F of[0,Math.PI/3,2*Math.PI/3]){let nt=new V(new Ie(N,.16,6,48),P(5565183));nt.position.set(T,B,U),nt.rotation.y=F,t.add(nt)}let C=new V(new Ie(N,.3,8,48),f(9081784,{m:.7}));C.rotation.x=Math.PI/2,C.position.set(T,B+.2,U),t.add(C);let z=P(5565183);return H(t,.8,T,B+N+.8,U,z).castShadow=!1,E.blinkMats.push({mat:z,mode:"beacon",phase:T,hex:5565183}),M}kt(rt,"Neptune Dome"),kt(Mt,"Coral Lab Dome");{let M=rt.x,R=rt.z,T=Mt.x,U=Mt.z,N=Math.hypot(T-M,U-R),B=(rt.floorY+Mt.floorY)/2,k=(T-M)/N,C=(U-R)/N,z=M+k*(rt.r-2),F=R+C*(rt.r-2),nt=T-k*(Mt.r-2),et=U-C*(Mt.r-2),gt=Math.hypot(nt-z,et-F),tt=rt.floorY+2.4,xt=Mt.floorY+2.4,At=Math.hypot(gt,xt-tt),dt=new V(new me(2.7,2.7,At,16,1,!0),new kn({color:10480383,transparent:!0,opacity:.22,roughness:.1,side:Ze,depthWrite:!1}));dt.position.set((z+nt)/2,(tt+xt)/2,(F+et)/2);let oe=new L(k,(xt-tt)/At,C);dt.quaternion.setFromUnitVectors(new L(0,1,0),oe),dt.renderOrder=4,t.add(dt),y({kind:"segment",ax:z,az:F,bx:nt,bz:et,width:4.4,y:rt.floorY,y2:Mt.floorY,zone:"underwater"}),x(t,4.2,.3,gt,(z+nt)/2,B+.1,(F+et)/2,f(9087176,{m:.4}),Math.atan2(nt-z,et-F))}let vt=W({cx:-297,cz:246,w:10,d:8,h:6,zone:"underwater",baseY:rt.floorY-.45,mat:f(14677247,{r:.4})});W({cx:-272,cz:263,w:10,d:8,h:6,zone:"underwater",baseY:rt.floorY-.45,mat:f(16771572,{r:.4})});{for(let T=0;T<3;T++)A(vt.group,.8,.8,2.4,-2.5+T*2.5,1.65,-2.5,f(8257386,{e:1739322,ei:.9,transparent:!0,o:.75}),12);let M=[[-275,243],[-292,267],[-268,253]];for(let[T,U]of M){A(t,3.1,3.4,7,T,rt.floorY+3.5,U,$[1],16);let N=H(t,3.2,T,rt.floorY+7,U,f(5565183,{e:1476778,ei:.5,r:.3}),16,10);N.scale.y=.55,s.push({x:T,z:U,r:3.6,minY:rt.floorY,maxY:rt.floorY+8})}let R=new V(new Ie(4.2,.2,8,32),P(16766064));R.rotation.x=Math.PI/2,R.position.set(rt.x,rt.floorY+.25,rt.z),t.add(R);for(let T=0;T<4;T++){let U=T/4*Math.PI*2+.4;A(t,.08,.1,2.8,rt.x+Math.cos(U)*7,rt.floorY+1.4,rt.z+Math.sin(U)*7,f(4537198,{m:.6}),8),H(t,.34,rt.x+Math.cos(U)*7,rt.floorY+2.9,rt.z+Math.sin(U)*7,P(10480383)).castShadow=!1}St(rt.x,rt.floorY+14,rt.z,10480383,26,60),Et(rt.x+8,rt.z-7,"NEPTUNE DOME","pop. 212 \u2022 mind the glass","#35d5ff",Math.PI*.75,rt.floorY),A(t,2.2,2.4,.5,rt.x+17,rt.floorY+.25,rt.z+13,f(3492218,{m:.6}),20),h.push({x:rt.x,y:rt.floorY+2.6,z:rt.z,zone:"Neptune Dome Plaza",color:3528191,scale:1.35}),u.push({name:"Neptune Dome",pos:new L(rt.x+6,rt.floorY+1,rt.z+6)})}Zt({name:"Dr. Pelagia",profession:"scientist",suit:16777215,hat:5565183,route:[[-297,250,rt.floorY+.45],[-285,255,rt.floorY+.45],[-272,262,rt.floorY+.45]],pauses:[4,2,4],speed:2}),Zt({name:"Marin",profession:"resident",suit:3066040,route:[[-275,247,rt.floorY+.45],[-285,259,rt.floorY+.45],[-292,263,rt.floorY+.45]],pauses:[3,3,3],speed:2.1}),W({cx:Mt.x,cz:Mt.z,w:11,d:8,h:5.5,zone:"underwater",baseY:Mt.floorY-.45,mat:f(14677247,{r:.4})}),Zt({name:"Reefkeeper",profession:"scientist",suit:8257386,route:[[Mt.x-6,Mt.z+4,Mt.floorY+.45],[Mt.x,Mt.z,Mt.floorY+.45],[Mt.x+6,Mt.z-4,Mt.floorY+.45]],pauses:[4,2,4],speed:1.9}),h.push({x:Mt.x+3,y:Mt.floorY+2.5,z:Mt.z-2,zone:"Coral Reef Lab",color:8257386,scale:1.2});{let M=new Ve(.55,2.4,7),R=new qt({color:16777215,emissive:6693444,emissiveIntensity:.35,roughness:.5}),T=new ei(M,R,150),U=new ln,N=[16736160,16751165,3528191,12087039,16766064].map(F=>new It(F));for(let F=0;F<150;F++){let nt=F%3===2?Mt:rt,et=Ce(F*3.9)*Math.PI*2,gt=nt.r+2.5+Ce(F*7.3)*24,tt=nt.x+Math.cos(et)*gt,xt=nt.z+Math.sin(et)*gt,dt=gt<nt.r+4?nt.floorY:e(tt,xt),oe=.6+Ce(F*11)*1.7;U.position.set(tt,dt+1.1*oe,xt),U.rotation.set((Ce(F)-.5)*.5,Ce(F*2)*Math.PI,(Ce(F*3)-.5)*.5),U.scale.set(oe,oe*(.8+Ce(F*5)*.9),oe),U.updateMatrix(),T.setMatrixAt(F,U.matrix),T.setColorAt(F,N[F%N.length])}T.instanceColor&&(T.instanceColor.needsUpdate=!0),t.add(T);for(let F=0;F<12;F++){let nt=new Gt,et=[16751165,3528191,16736160,16766064][F%4],gt=new V(new Ve(.34,1.5,8),f(et,{e:et,ei:.55,r:.4}));gt.rotation.x=Math.PI/2,nt.add(gt);let tt=x(nt,.08,.75,.5,0,0,-.95,f(et,{e:et,ei:.4}));tt.rotation.y=.3,t.add(nt),E.fishes.push({mesh:nt,cx:rt.x,cz:rt.z,r:30+Ce(F*7)*9,speed:.14+Ce(F*3)*.12,phase:Ce(F*11)*6,y:-2-Ce(F*5)*9})}E.seaweed=[];for(let F=0;F<12;F++){let nt=F/12*Math.PI*2+.3,et=rt,gt=et.x+Math.cos(nt)*(et.r+6+Ce(F*7)*8),tt=et.z+Math.sin(nt)*(et.r+6+Ce(F*7)*8),xt=new V(new Ve(.22,4.6,6),f(2006626,{e:875056,ei:.4,r:.7}));xt.position.set(gt,e(gt,tt)+2.2,tt),t.add(xt),E.seaweed.push({mesh:xt,phase:F*1.3})}let B=70,k=new Float32Array(B*3);for(let F=0;F<B;F++){let nt=Ce(F*3)*Math.PI*2,et=Ce(F*7)*22;k[F*3]=rt.x+Math.cos(nt)*et,k[F*3+1]=rt.floorY+Ce(F*11)*18,k[F*3+2]=rt.z+Math.sin(nt)*et}let C=new fn;C.setAttribute("position",new un(k,3));let z=new hs(C,new Gi({size:.55,map:Si("rgba(200,245,255,0.9)","rgba(120,200,255,0.25)"),transparent:!0,opacity:.55,depthWrite:!1}));z.frustumCulled=!1,t.add(z),E.bubbles={points:z,geo:C,floorY:rt.floorY,topY:rt.floorY+19}}let mt=W({cx:-205,cz:220,w:12,d:10,h:6,zone:"aurelia",mat:f(14677247,{r:.4})});Tt(mt.group,9,2.4,0,4.8,5.4,0,["NEPTUNE TRAM","underwater city \u2193"],"#35d5ff"),A(mt.group,2.1,2.1,.14,0,.53,-1.5,P(3528191),20).castShadow=!1,x(mt.group,6,1.4,2.4,0,.9,-4.2,f(3485806,{m:.6})),St(mt.cx,mt.floorY+4.8,mt.cz,12578815,14,24),Zt({name:"Tram Officer",profession:"officer",suit:2910920,hat:16777215,floorY:mt.floorY,route:[[mt.cx-3,mt.cz+2],[mt.cx+3,mt.cz+2]],pauses:[5,5],speed:1.2}),l.push({id:"domeIn",pos:new L(mt.cx,mt.floorY+.4,mt.cz-1.5),destPos:new L(rt.x+12,rt.floorY+.5,rt.z+9),destName:"NEPTUNE DOME CITY",kind:"fade"}),l.push({id:"domeOut",pos:new L(rt.x+17,rt.floorY+.5,rt.z+13),destPos:new L(mt.cx,mt.floorY+.5,mt.cz+3),destName:"SHORE TRAM STATION",kind:"fade"}),Ut([[6,200],[-90,212],[-205,220]],7),Et(-198,214,"NEPTUNE TRAM","underwater domes \u2193","#35d5ff",Math.PI/3),m.push({name:"NEPTUNE DOME",pos:new L(rt.x,rt.floorY+24,rt.z),color:"#35d5ff"}),_t.push({a:new L(-228,16,198),b:new L(-266,3,240),la:new L(rt.x,2,rt.z),lb:new L(rt.x,-4,rt.z),dur:10});for(let M=0;M<ne.length;M++){let R=ne[M],T=ne[(M+1)%ne.length];l.push({id:`metro${M}`,pos:R.pad,destPos:T.pad.clone().add(new L(3,.3,3)),destName:T.name,kind:"metro"})}function Pt(M,R,T){var N,B,k,C;let U={y:e(M,R),zone:"aurelia",underwater:!1,kind:"terrain",priority:0};for(let z of r){let F=-1/0;if(z.kind==="aabb"){if(M<z.minX||M>z.maxX||R<z.minZ||R>z.maxZ)continue;F=z.y}else if(z.kind==="disc"){let et=M-z.x,gt=R-z.z;if(et*et+gt*gt>z.r*z.r)continue;F=z.y}else if(z.kind==="segment"){let et=z.bx-z.ax,gt=z.bz-z.az,tt=et*et+gt*gt||1,xt=((M-z.ax)*et+(R-z.az)*gt)/tt;if(xt<0||xt>1)continue;let At=z.ax+et*xt,dt=z.az+gt*xt,oe=M-At,ke=R-dt;if(oe*oe+ke*ke>z.width/2*(z.width/2))continue;F=z.y2!==void 0?z.y+(z.y2-z.y)*xt:z.y}else if(z.kind==="stairs"){let et=M-z.x0,gt=R-z.z0,tt=et*z.dirX+gt*z.dirZ;if(tt<0||tt>z.len||Math.abs(gt*z.dirX-et*z.dirZ)>z.width/2)continue;F=z.y0+(z.y1-z.y0)*(tt/z.len)}else continue;let nt=((N=z.priority)!=null?N:0)>=3||z.zone==="underwater"?1.5:.55;F>T+nt||(F>U.y||F===U.y&&((B=z.priority)!=null?B:0)>U.priority)&&(U={y:F,zone:(k=z.zone)!=null?k:"aurelia",underwater:!!z.underwater||z.zone==="underwater",kind:z.kind,priority:(C=z.priority)!=null?C:0})}return U}function de(M,R,T,U){let N=Math.max(T.minX,Math.min(M.x,T.maxX)),B=Math.max(T.minZ,Math.min(M.z,T.maxZ)),k=M.x-N,C=M.z-B,z=k*k+C*C;if(!(z>=R*R))if(z>1e-8){let F=Math.sqrt(z);M.x=N+k/F*R,M.z=B+C/F*R}else U==="x"?M.x+=(M.x>=(T.minX+T.maxX)/2?1:-1)*(R+.15):M.z+=(M.z>=(T.minZ+T.maxZ)/2?1:-1)*(R+.15)}function re(M,R=.45,T=1.8){let U=M.y;for(let N of n)U>=N.maxY||U+T<=N.minY||de(M,R,N,null);for(let N of s){if(U>=N.maxY||U+T<=N.minY)continue;let B=M.x-N.x,k=M.z-N.z,C=N.r+R,z=B*B+k*k;if(z>=C*C)continue;let F=Math.sqrt(z)||1e-4;M.x=N.x+B/F*C,M.z=N.z+k/F*C}for(let N of o){if(!N.gapBox||N.open01>.65)continue;let B=N.gapBox;U>=B.maxY||U+T<=B.minY||de(M,R,B,N.axis==="z"?"x":"z")}return M}let Fe=11.2,Be=224.8,tn=0,Ne=null,Ji=0;function D(M){tn=M,g&&g.position.set(w.x,Fe+(Be-Fe)*M,w.z)}function J(M){if(M==null){p=null,Ne={t:tn,at:Ji};return}p=Math.max(0,Math.min(1,M)),D(p)}function at(){return g?g.position.clone():new L(w.x,Fe,w.z)}function ct(M){return c.find(R=>R.id===M)||null}function K(M){if(!M)return;let R=M.smart;M.interiorLight&&(M.interiorLight.userData.baseI===void 0&&(M.interiorLight.userData.baseI=M.interiorLight.intensity),M.interiorLight.intensity=R.lights?M.interiorLight.userData.baseI:0),M.tvMat&&M.tvMat.color.setHex(R.tv?3524863:1052702),M.poolMat&&(M.poolMat.opacity=R.pool?.78:.32,M.poolMat.color.setHex(R.pool?3528191:2783902));for(let T of M.poolLightMats)T.color.setHex(R.pool?16766064:5588019);for(let T of M.curtainMats)T.opacity=R.curtains?.15:.9;M.doors.garage&&(M.doors.garage.locked=!(M.owned&&R.garageAuto));for(let T of M.securityMats)T.color.setHex(16724804)}function Ht(M,R){let T=ct(M);return T?(T.owned=!!R,T.doors.front.locked=!T.owned,T.doors.balcony.locked=!T.owned,T.doors.gate.locked=!T.owned,K(T),T):null}function Kt(M,R){let T=ct(M);T&&T.wallMat&&T.wallMat.color.setHex(R)}let se=null;function le(M){return 1-(1-M)*(1-M)}function _e(M,R,T,U=6){let N=R-M;for(;N>Math.PI;)N-=Math.PI*2;for(;N<-Math.PI;)N+=Math.PI*2;return M+N*Math.min(1,T*U)}function Ee(M,R,T){Ji=R;let U=T?T.x:0,N=T?T.z:0,B=T?T.y:0;if(p===null&&g)if(Ne){let C=Math.acos(Math.max(-1,Math.min(1,1-2*Ne.t)));D(.5-.5*Math.cos(C+(R-Ne.at)*(Math.PI*2/55)))}else D(.5-.5*Math.cos(R*(Math.PI*2/55)));let k=new Set;for(let C of c)C.owned&&C.smart.garageOpen&&C.doors.garage&&k.add(C.doors.garage);for(let C of o){let z=0;if(k.has(C))z=1;else if(!C.locked&&C.center){let nt=U-C.center.x,et=N-C.center.z,gt=B-C.center.y;nt*nt+et*et<12&&gt>-2.5&&gt<3.5&&(z=1)}C.open01+=(z-C.open01)*Math.min(1,M*4.5),Math.abs(z-C.open01)<.002&&(C.open01=z);let F=le(C.open01);for(let nt of C.panels)nt.mesh.position.copy(nt.base).addScaledVector(nt.dir,nt.amount*F)}for(let C of a){let z=C.mesh.position;if(C.pauseT>0){C.pauseT-=M,C.legs[0]&&(C.legs[0].rotation.x*=.8,C.legs[1].rotation.x*=.8,C.arms[0].rotation.x*=.85,C.arms[1].rotation.x*=.85);continue}let F=C.route[C.seg],nt=F.x-z.x,et=F.z-z.z,gt=F.y-z.y,tt=Math.hypot(nt,et);if(tt<.3){C.pauseT=C.pauses[C.seg]||0,C.seg=(C.seg+1)%C.route.length;continue}let xt=Math.min(tt,C.speed*M);z.x+=nt/tt*xt,z.z+=et/tt*xt,z.y+=gt*(xt/tt),C.yaw=_e(C.yaw,Math.atan2(nt,et),M),C.mesh.rotation.y=C.yaw,C.phase+=M*C.speed*2.7;let At=Math.sin(C.phase)*.55;C.legs[0]&&(C.legs[0].rotation.x=At,C.legs[1].rotation.x=-At,C.arms[0].rotation.x=-At*.7,C.arms[1].rotation.x=At*.7)}for(let C of zt){C.u=((C.u+C.speed*M/C.len)%1+1)%1,C.mesh.position.copy(C.curve.getPointAt(C.u));let z=C.curve.getTangentAt(C.u),F=C.speed<0?-1:1,nt=Math.atan2(z.x*F,z.z*F),et=nt-C.yaw;for(;et>Math.PI;)et-=Math.PI*2;for(;et<-Math.PI;)et+=Math.PI*2;let gt=Math.max(-.45,Math.min(.45,et*1.6));C.roll+=(gt-C.roll)*Math.min(1,M*2.5),C.yaw=nt,C.mesh.rotation.order="YXZ",C.mesh.rotation.y=nt,C.mesh.rotation.z=-C.roll}for(let C of E.rotors)C.rotation.y+=M*28;Qt(M,R);for(let C of E.gondolas){let z=(R*C.speed/C.len+C.phase)%1,F=z<.5?z*2:2-z*2,nt=z<.5?1:-1;C.mesh.position.lerpVectors(C.a,C.b,F),C.mesh.rotation.y=Math.atan2((C.b.x-C.a.x)*nt,(C.b.z-C.a.z)*nt)}if(E.conveyorItems)for(let C of E.conveyorItems)C.mesh.position.x+=C.speed*M,C.mesh.position.x>C.maxX&&(C.mesh.position.x-=C.maxX-C.minX);for(let C of E.robotArms)C.shoulder.rotation.y=Math.sin(R*.7+C.phase)*.7,C.shoulder.rotation.z=Math.sin(R*.5+C.phase*1.3)*.15,C.elbow.rotation.z=.6+Math.sin(R*.9+C.phase*2)*.5,C.elbow.rotation.x=Math.cos(R*.6+C.phase)*.3;for(let C of E.smoke){let z=(R*.09+C.phase)%1;C.sprite.position.set(C.x+z*3.5,C.y+z*9,C.z+z*1.6);let F=2.2+z*6.5;C.sprite.scale.set(F,F,1),C.mat.opacity=(1-z)*.42}for(let C of E.yachts)C.mesh.position.y=C.baseY+Math.sin(R*.9+C.phase)*.22,C.mesh.rotation.z=Math.sin(R*.7+C.phase)*.03,C.mesh.rotation.x=Math.cos(R*.55+C.phase*1.4)*.02;E.lighthouseBeam&&(E.lighthouseBeam.rotation.y=R*.45);for(let C of E.fishes){let z=C.phase+R*C.speed;C.mesh.position.set(C.cx+Math.cos(z)*C.r,C.y+Math.sin(R*.8+C.phase)*.8,C.cz+Math.sin(z)*C.r),C.mesh.rotation.y=Math.atan2(-Math.sin(z),Math.cos(z))}if(E.seaweed)for(let C of E.seaweed)C.mesh.rotation.z=Math.sin(R*.9+C.phase)*.16,C.mesh.rotation.x=Math.cos(R*.7+C.phase)*.1;if(E.bubbles){let C=E.bubbles,z=C.geo.attributes.position.array;for(let F=1;F<z.length;F+=3)z[F]+=M*(1.1+F%5*.3),z[F]>C.topY&&(z[F]=C.floorY+.5);C.geo.attributes.position.needsUpdate=!0}for(let C of E.falls)C.wrapT!==_i&&(C.wrapT=_i),C.offset.y=-(R*.75%1);for(let C of E.blinkMats){let z=1,F=Math.sin(R*2.6+C.phase*1.7);C.mode==="beacon"?z=F>.25?1:.12:C.mode==="lighthouse"?z=.85+.15*Math.sin(R*1.3+C.phase):C.mode==="emergR"?z=Math.sin(R*9)>0?1:.15:C.mode==="emergB"?z=Math.sin(R*9)>0?.15:1:C.mode==="steady"?z=1:z=.72+.28*F,C.hex!==void 0&&C.mat.color.setHex(C.hex).multiplyScalar(z)}for(let C of E.ads){let z;if(C.fire?z=.85+.15*Math.sin(R*11+C.phase*7)*Math.sin(R*5.3+C.phase):z=.82+.18*Math.sin(R*2.2+C.phase*3),C.hex!==void 0?C.mat.color.setHex(C.hex).multiplyScalar(z):(C.mat.userData._base||(C.mat.userData._base=C.mat.color.clone()),C.mat.color.copy(C.mat.userData._base).multiplyScalar(z)),C.orb&&C.mesh){let F=1+.1*Math.sin(R*2+C.phase*2);C.mesh.scale.setScalar(F)}}if(!se){se=new Map;for(let C of c)C.poolMat&&se.set(C.poolMat,C)}E.poolMats.forEach((C,z)=>{let F=se.get(C);F&&!F.smart.pool||(C.opacity=.72+.1*Math.sin(R*1.4+z*1.7))});for(let C of c){if(C.smart.ac&&C.fanBlades&&(C.fanBlades.rotation.z+=M*9),C.smart.tv&&C.tvMat){let z=.85+.15*Math.sin(R*3.1+C.x);C.tvMat.color.setHex(3524863).multiplyScalar(z)}if(C.smart.security){let z=Math.sin(R*3.4+C.x)>0;for(let F of C.securityMats)F.color.setHex(z?16724804:5570577)}}for(let C of ot){let z=U-C.x,F=N-C.z,nt=(C.light.distance||26)+12;C.light.visible=z*z+F*F<nt*nt}}return{group:t,colliders:n,surfaces:r,doors:o,npcs:a,mansions:c,surfaceAt:Pt,resolvePosition:re,update:Ee,landmarks:m,districtCenters:_,relicSpots:h,jobSpots:u,rides:l,infoBoards:d,elevatorBasePad:new L(w.x,6.7,w.z+12),elevatorDeckOffset:5.9,setElevatorProgress:J,getElevatorPodPos:at,applySmartHome:K,setMansionOwned:Ht,setMansionWall:Kt,mansionById:ct,cinematicShots:_t}}var u1=document.getElementById("game-root"),Qe=new ca;Qe.background=new It(1837885);Qe.fog=new aa(8011729,.00135);var Ke=new On(64,window.innerWidth/window.innerHeight,.25,4600),ni=new oa({antialias:!0,powerPreference:"high-performance"});ni.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));ni.setSize(window.innerWidth,window.innerHeight);ni.shadowMap.enabled=!0;ni.shadowMap.type=$l;ni.toneMapping=Jl;ni.toneMappingExposure=1.34;ni.outputColorSpace=qe;u1.appendChild(ni.domElement);var Ed=new ya(15324671,3809382,1.95);Qe.add(Ed);var an=new xr(16773334,2.9);an.position.set(-65,115,-90);an.castShadow=!0;an.shadow.mapSize.set(1536,1536);an.shadow.camera.near=10;an.shadow.camera.far=380;var Ha=125;an.shadow.camera.left=-Ha;an.shadow.camera.right=Ha;an.shadow.camera.top=Ha;an.shadow.camera.bottom=-Ha;Qe.add(an);Qe.add(an.target);var vd=new xr(5428479,1);vd.position.set(80,40,120);Qe.add(vd);var Sd=new xr(16739029,.55);Sd.position.set(-120,30,90);Qe.add(Sd);var{sky:Mh,mat:Er}=Xu();Qe.add(Mh);var br=qu(Qe),Vn=td(Qe),Ln=Zu(Qe),Ps=Ku(Qe,420),Ye=nd(Qe),hi=Qu(Qe,br,Ln,Vn,Ye);for(let i of Ye.mansions)i._defWall=i.wallMat.color.getHex();var bh=900,Ra=new Float32Array(bh*3);for(let i=0;i<bh;i++)Ra[i*3]=(Math.random()-.5)*80,Ra[i*3+1]=Math.random()*42,Ra[i*3+2]=(Math.random()-.5)*80;var Ca=new fn;Ca.setAttribute("position",new un(Ra,3));var Td=new Gi({size:1.7,map:Wu(),color:12577023,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0}),Rr=new hs(Ca,Td);Rr.frustumCulled=!1;Rr.visible=!1;Qe.add(Rr);var wr=[...br.teleportPads,Vn.teleportPad],wa=0,he=$u();he.mesh.position.set(0,.52,-3.5);Qe.add(he.mesh);var ye=Ju();ye.mesh.position.set(on.x,.52,on.z);Qe.add(ye.mesh);var pe=ju(),id=ed(ni.domElement),d1=document.getElementById("hud"),p1=document.getElementById("controls"),m1=document.getElementById("menu"),Rh=document.getElementById("pause-overlay"),Ah=document.getElementById("victory-overlay"),g1=document.getElementById("waypoints"),Vi=document.getElementById("speed-vignette"),_h=document.getElementById("toast"),x1=document.getElementById("zone-label"),y1=document.getElementById("subzone-label"),sd=document.getElementById("zone-dot"),M1=document.getElementById("alt-val"),_1=document.getElementById("spd-val"),E1=document.getElementById("relic-val"),rd=document.getElementById("fuel-label"),od=document.getElementById("fuel-fill"),Pa=document.getElementById("minimap"),Eh=Pa?Pa.getContext("2d"):null,ad=document.getElementById("victory-total");ad&&(ad.textContent=String(hi.total));var wd=document.getElementById("action-prompt"),v1=document.getElementById("board-btn"),cd=document.getElementById("foot-buttons"),ld=document.getElementById("rocket-buttons"),bd=document.getElementById("exit-btn"),S1=document.getElementById("thrust-label"),hd=document.getElementById("audio-btn"),fd=document.getElementById("board-label"),ud=document.getElementById("credit-val"),dd=document.getElementById("fade"),Ch=document.getElementById("customize-panel"),Ph=document.getElementById("settings-panel"),Ih=document.getElementById("home-panel"),T1=document.getElementById("world-map"),Ia=document.getElementById("map-canvas"),pd=Ia?Ia.getContext("2d"):null,md=[...Ln.landmarks,...Ye.landmarks].map(i=>{let t=document.createElement("div");return t.className="waypoint",t.style.color=i.color,t.innerHTML='<div class="wp-dot"></div><span class="wp-name"></span>',g1.appendChild(t),{lm:i,el:t,nameEl:t.querySelector(".wp-name")}}),_n="menu",Wn="foot",Mn="aurelia",Ar=0,vh=!1,wn=new L,Dn=!0,Is=100,Kn=Math.PI,Ls=.22,rn=new L,Ai=0,qi=0,li=!0,ci=100,vr=0,ds=0,to=0,Wi=0,Aa=0;function bn(i,t=2.4){_h.textContent=i,_h.classList.remove("hidden"),Aa=t}function Na(){E1.textContent=`${Ar} / ${hi.total}`}Na();var $i=0;function no(){ud&&(ud.textContent=String($i))}function w1(i){$i+=i,no()}var Un={volume:.85,music:!0,quality:"high"};function io(){pe.setVolume(Un.volume),pe.setMusic(Un.music);let i=window.devicePixelRatio||1;ni.setPixelRatio(Un.quality==="low"?1:Un.quality==="med"?1.3:Math.min(i,1.75));let t=Un.quality==="low"?1024:Un.quality==="med"?1536:2048;an.shadow.mapSize.x!==t&&(an.shadow.mapSize.set(t,t),an.shadow.map&&(an.shadow.map.dispose(),an.shadow.map=null));let e=document.getElementById("vol-slider");e&&(e.value=String(Math.round(Un.volume*100)));let n=document.getElementById("music-toggle");n&&(n.textContent=Un.music?"MUSIC: ON \u{1F3B5}":"MUSIC: OFF \u{1F507}"),document.querySelectorAll(".qual-btn").forEach(s=>s.classList.toggle("active",s.dataset.q===Un.quality))}var Rd=[11032063,5565183,16736160,16766064,8257386,16747069,6262527,15919615],Ad=[15919615,16736160,3066879,16766064,8257386,16747069,12087039,3485806],La=Rd[0],Da=Ad[0];function Sh(i,t,e,n){let s=document.getElementById(i);if(s){s.innerHTML="";for(let r of t){let o=document.createElement("button");o.className="swatch"+(r===e?" selected":""),o.style.background="#"+r.toString(16).padStart(6,"0"),o.addEventListener("click",()=>{n(r),Sh(i,t,r,n)}),s.appendChild(o)}}}function za(){Sh("paint-swatches",Ad,Da,i=>{Da=i,ye.setPaint(i),pe.playClick(),Yn()}),Sh("suit-swatches",Rd,La,i=>{La=i,he.setSuit(i),pe.playClick(),Yn()})}var Lh="purple-galaxy-save-v2";function Yn(){try{let i={v:2,credits:$i,relics:hi.collectedIndexes?hi.collectedIndexes():[],mansions:Ye.mansions.map(t=>({id:t.id,owned:t.owned,smart:{...t.smart},wall:t.wallMat.color.getHex()})),suit:La,paint:Da,settings:{...Un},pos:Wn==="foot"?[he.mesh.position.x,he.mesh.position.y,he.mesh.position.z]:null,body:Mn};localStorage.setItem(Lh,JSON.stringify(i))}catch{}}function Cd(){try{let i=localStorage.getItem(Lh);return i?JSON.parse(i):null}catch{return null}}function b1(i){if(i){if($i=i.credits||0,no(),Array.isArray(i.relics)&&(hi.setCollected(i.relics),Ar=i.relics.length,Na()),Array.isArray(i.mansions))for(let t of i.mansions){let e=Ye.mansionById(t.id);e&&(t.smart&&Object.assign(e.smart,t.smart),typeof t.wall=="number"&&Ye.setMansionWall(e.id,t.wall),Ye.setMansionOwned(e.id,!!t.owned),Ye.applySmartHome(e))}typeof i.suit=="number"&&(La=i.suit,he.setSuit(i.suit)),typeof i.paint=="number"&&(Da=i.paint,ye.setPaint(i.paint)),za(),i.settings&&Object.assign(Un,i.settings),io(),Array.isArray(i.pos)&&i.body==="aurelia"&&(he.mesh.position.set(i.pos[0],i.pos[1],i.pos[2]),wn.set(0,0,0),Dn=!0)}}function Pd(){Ar=0,vh=!1,hi.reset(),Na(),$i=0,no();for(let i of Ye.mansions)Ye.setMansionOwned(i.id,!1),Object.assign(i.smart,{lights:!0,tv:!0,pool:!0,garageAuto:!0,garageOpen:!1,curtains:!1,ac:!1,music:!1,security:!0}),i._defWall!==void 0&&Ye.setMansionWall(i.id,i._defWall),Ye.applySmartHome(i);Uh=null,Zi=null,R1=!1,Ye.setElevatorProgress(null);try{localStorage.removeItem(Lh)}catch{}zh()}function Id(){pe.unlock(),pe.playClick(),pe.vibrate(18),_n="playing",m1.classList.add("hidden"),d1.classList.remove("hidden"),p1.classList.remove("hidden")}var Th=null;function so(i){i.classList.remove("hidden"),Th=_n,_n==="playing"&&(_n="paused"),pe.playClick()}function Oa(i){i.classList.add("hidden"),pe.playClick(),Th==="playing"&&_n==="paused"&&(_n="playing"),Th=null,Yn()}var fh=!1;function Dh(i){if(fh){i&&i();return}fh=!0,dd.style.opacity="1",setTimeout(()=>{i&&i(),dd.style.opacity="0",setTimeout(()=>{fh=!1},240)},230)}var Zi=null,R1=!1,Uh=null,wh=null,Sr=null,A1=pn(45,-24)+.45;function C1(i){Dh(()=>{he.mesh.position.copy(i.destPos),wn.set(0,0,0),Dn=!0}),pe.playBoard(),pe.vibrate(20),bn(`\u2728 \u2192 ${i.destName}`,2.4),Yn()}function uh(i,t){let e=()=>{Ye.setElevatorProgress(i==="up"?0:1);let n=Ye.getElevatorPodPos();he.mesh.position.set(n.x,n.y+Ye.elevatorDeckOffset,n.z),wn.set(0,0,0),Dn=!0,Zi={dir:i,t:0,dur:12},Kn=Math.PI,Ls=.8,bn(i==="up"?"\u{1F6D7} CLIMBER ASCENDING TO NOVA STATION\u2026":"\u{1F6D7} CLIMBER DESCENDING\u2026",3)};pe.playBoard(),pe.vibrate(25),t?Dh(e):e()}function P1(i){if(Zi)return null;let t=Ye.getElevatorPodPos(),e=Math.hypot(i.x-45,i.z+40);return Math.hypot(i.x-45,i.z+28)<2.4&&Math.abs(i.y-A1)<3.2?{label:"\u{1F6D7} RIDE SPACE ELEVATOR \u2192 NOVA STATION",action:()=>uh("up",!0)}:t.y<20&&e<5.5&&i.y<13?{label:"\u{1F6D7} BOARD THE CLIMBER \u2192 NOVA STATION",action:()=>uh("up",!0)}:t.y>210&&e<5&&i.y>200?{label:"\u{1F6D7} RIDE CLIMBER DOWN \u2193 SPACEPORT",action:()=>uh("down",!0)}:null}function I1(i){Uh={spot:i,t:0},pe.playClick(),bn(`\u{1F4BC} WORKING AT ${i.name}\u2026 STAY HERE!`,2.2)}function L1(i){if($i>=i.price){$i-=i.price,no(),Ye.setMansionOwned(i.id,!0),pe.playCollect(),pe.vibrate(40),bn(`\u{1F3E1} ${i.name.toUpperCase()} IS YOURS! ENTER & FIND THE HOLO PEDESTAL \u2302`,4);for(let t=0;t<22;t++)Ps.spawn(i.signPos.x,i.baseY+2,i.signPos.z,(Math.random()-.5)*10,Math.random()*7,(Math.random()-.5)*10,.8,.8,16766064,1.3);Yn()}else pe.playClick(),bn(`NOT ENOUGH CREDITS \u2014 ${$i}/${i.price} \u{1FA99} \xB7 RELICS +25 \xB7 SHIFTS +200`,3.4)}function D1(i){let t=P1(i);if(t)return t;for(let s of Ye.rides)if(Math.abs(i.x-s.pos.x)<2.4&&Math.abs(i.z-s.pos.z)<2.4&&Math.abs(i.y-s.pos.y)<3.4)return{label:`\u2728 RIDE \u2192 ${s.destName}`,action:()=>C1(s)};for(let s of Ye.mansions)if(s.owned){if(Math.hypot(i.x-s.pedestalPos.x,i.z-s.pedestalPos.z)<3.4&&Math.abs(i.y-s.baseY)<5.5)return{label:`\u2302 SMART HOME \u2014 ${s.name.toUpperCase()}`,action:()=>N1(s)}}else if(Math.hypot(i.x-s.signPos.x,i.z-s.signPos.z)<4.6&&Math.abs(i.y-s.baseY)<4.5)return{label:`\u{1F3E1} BUY ${s.name.toUpperCase()} \u2014 ${s.price} \u{1FA99}`,action:()=>L1(s)};for(let s of Ye.jobSpots)if(Math.hypot(i.x-s.pos.x,i.z-s.pos.z)<3.2&&Math.abs(i.y-s.pos.y)<3.5)return{label:`\u{1F4BC} WORK AT ${s.name.toUpperCase()} (+200 \u{1FA99})`,action:()=>I1(s)};for(let s of Ye.infoBoards)if(Math.hypot(i.x-s.pos.x,i.z-s.pos.z)<4.4&&Math.abs(i.y-s.pos.y)<4)return{label:`\u2139 ${s.title}`,action:()=>{bn(`${s.title} \u2014 ${s.body}`,6),pe.playClick()}};let e=null,n=3.6;for(let s of Ye.npcs){let r=i.x-s.mesh.position.x,o=i.z-s.mesh.position.z,a=i.y+1-s.mesh.position.y,c=Math.hypot(r,o)+Math.abs(a)*.5;c<n&&(n=c,e=s)}return e?{label:`\u{1F4AC} TALK TO ${e.name.toUpperCase()}`,action:()=>{let s=e.lines[e.lineIdx%e.lines.length];e.lineIdx++,bn(`\u{1F4AC} ${e.name}: \u201C${s}\u201D`,4.5),pe.playClick()}}:null}var Hh=null,U1=[["lights","\u{1F4A1} Interior Lights"],["tv","\u{1F4FA} TV Wall"],["pool","\u{1F3CA} Pool & Lights"],["garageAuto","\u{1F697} Garage Auto-Door"],["garageOpen","\u2B06 Garage Door Open"],["curtains","\u{1FA9F} Curtains Open"],["ac","\u2744 Air Conditioning"],["music","\u{1F3B5} Home Music"],["security","\u{1F6E1} Security Strobes"]],H1=[15919615,16771572,3820174,3066040,16751165,16736160,5565183,16766064,8257386,9081784];function N1(i){Hh=i,document.getElementById("home-title").textContent=i.name.toUpperCase(),Ld(),so(Ih)}function Ld(){let i=Hh;if(!i)return;let t=document.getElementById("home-toggles");t.innerHTML="";for(let[s,r]of U1){let o=document.createElement("div");o.className="toggle-row";let a=document.createElement("span");a.textContent=r;let c=document.createElement("button");c.className="toggle-btn"+(i.smart[s]?" on":""),c.textContent=i.smart[s]?"ON":"OFF",c.addEventListener("click",()=>{i.smart[s]=!i.smart[s],s==="music"&&(Un.music=i.smart.music,io()),Ye.applySmartHome(i),c.classList.toggle("on",i.smart[s]),c.textContent=i.smart[s]?"ON":"OFF",pe.playClick(),Yn()}),o.appendChild(a),o.appendChild(c),t.appendChild(o)}let e=document.getElementById("wall-swatches");e.innerHTML="";let n=i.wallMat.color.getHex();for(let s of H1){let r=document.createElement("button");r.className="swatch"+(s===n?" selected":""),r.style.background="#"+s.toString(16).padStart(6,"0"),r.addEventListener("click",()=>{Ye.setMansionWall(i.id,s),pe.playClick(),Ld(),Yn()}),e.appendChild(r)}}var eo=!1;function Nh(i){eo=i!==void 0?i:!eo,T1.classList.toggle("hidden",!eo),eo&&_n==="playing"&&Dd(he.mesh.position),Yn()}window.addEventListener("keydown",i=>{i.code==="KeyM"&&_n==="playing"&&Nh()});document.getElementById("menu-customize-btn").addEventListener("click",()=>{za(),so(Ch)});document.getElementById("pause-customize-btn").addEventListener("click",()=>{za(),so(Ch)});document.getElementById("menu-settings-btn").addEventListener("click",()=>so(Ph));document.getElementById("pause-settings-btn").addEventListener("click",()=>so(Ph));document.getElementById("customize-close").addEventListener("click",()=>Oa(Ch));document.getElementById("settings-close").addEventListener("click",()=>Oa(Ph));document.getElementById("home-close").addEventListener("click",()=>Oa(Ih));document.getElementById("map-btn").addEventListener("click",()=>{_n==="playing"&&Nh()});document.getElementById("map-close").addEventListener("click",()=>Nh(!1));document.getElementById("vol-slider").addEventListener("input",i=>{Un.volume=Number(i.target.value)/100,pe.setVolume(Un.volume)});document.getElementById("vol-slider").addEventListener("change",()=>Yn());document.getElementById("music-toggle").addEventListener("click",()=>{Un.music=!Un.music,io(),pe.playClick(),Yn()});document.querySelectorAll(".qual-btn").forEach(i=>i.addEventListener("click",()=>{Un.quality=i.dataset.q,io(),pe.playClick(),Yn()}));document.getElementById("home-teleport").addEventListener("click",()=>{let i=Hh;Oa(Ih),i&&(Dh(()=>{he.mesh.position.copy(i.homeSpawn),he.mesh.rotation.y=i.ry+Math.PI,wn.set(0,0,0),Dn=!0,Kn=Math.PI+i.ry,Ls=.3}),bn(`\u2302 HOME \u2014 ${i.name.toUpperCase()}`,2.4))});window.addEventListener("beforeunload",()=>Yn());io();za();no();Cd()&&document.getElementById("continue-btn").classList.remove("hidden");function z1(i){if(!Eh)return;let t=Eh,e=Pa.width,n=Pa.height,s=e/2,r=i.y>215,o=r?1150:Mn==="aurelia"||Mn==="sky-city"?340:175,a=u=>s+(u-i.x)/o*e,c=u=>s+(u-i.z)/o*n;t.clearRect(0,0,e,n),t.save(),t.beginPath(),t.arc(s,s,s-1,0,Math.PI*2),t.clip();let l=t.createRadialGradient(s,s,8,s,s,s);l.addColorStop(0,r?"#2a1160":"#3d1a78"),l.addColorStop(1,"#140830"),t.fillStyle=l,t.fillRect(0,0,e,n),t.strokeStyle="rgba(140,220,255,0.25)",t.lineWidth=1;for(let u of[.33,.66,.98])t.beginPath(),t.arc(s,s,s*u,0,Math.PI*2),t.stroke();if(t.fillStyle="#9ee8ff",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("N",s,12),!r&&(Mn==="aurelia"||Mn==="sky-city")){t.beginPath(),t.arc(a(0),c(0),us/o*e,0,Math.PI*2),t.strokeStyle="rgba(255,150,225,0.55)",t.lineWidth=2,t.stroke();let u=Vn.radius/o*e;a(Vn.center.x)>-u&&a(Vn.center.x)<e+u&&(t.fillStyle="rgba(255,95,210,0.35)",t.beginPath(),t.arc(a(Vn.center.x),c(Vn.center.z),Math.max(3,u),0,Math.PI*2),t.fill())}t.fillStyle="#54f0ff";for(let u of hi.relics){if(u.collected)continue;let d=a(u.mesh.position.x),m=c(u.mesh.position.z);d<0||d>e||m<0||m>n||(t.beginPath(),t.arc(d,m,2,0,Math.PI*2),t.fill())}for(let u of wr){let d=a(u.pos.x),m=c(u.pos.z);d<-4||d>e+4||m<-4||m>n+4||(t.strokeStyle="#ffd470",t.lineWidth=1.6,t.beginPath(),t.arc(d,m,3.4,0,Math.PI*2),t.stroke())}for(let u of Ln.landmarks){let d=a(u.pos.x),m=c(u.pos.z);d<-6||d>e+6||m<-6||m>n+6||(t.fillStyle=u.color,t.beginPath(),t.arc(d,m,3,0,Math.PI*2),t.fill())}if(Wn==="foot"){let u=a(ye.mesh.position.x),d=c(ye.mesh.position.z);u>=0&&u<=e&&d>=0&&d<=n&&(t.font="11px sans-serif",t.fillText("\u{1F680}",u,d+4))}t.restore(),t.save(),t.translate(s,s);let h=-Kn;Wn==="rocket"?h=rn.lengthSq()>4?Math.atan2(rn.x,-rn.z):Math.atan2(-Math.sin(Ai),Math.cos(Ai)):h=Math.atan2(Math.sin(Kn),-Math.cos(Kn)),t.rotate(h),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(0,-6),t.lineTo(4.5,5),t.lineTo(-4.5,5),t.closePath(),t.fill(),t.restore()}function Dd(i){if(!pd)return;let t=pd,e=Ia.width,n=Ia.height,s=950,r=h=>e/2+h/s*e,o=h=>n/2+h/s*n;t.clearRect(0,0,e,n);let a=t.createRadialGradient(e/2,n/2,40,e/2,n/2,e*.62);a.addColorStop(0,"#2a1270"),a.addColorStop(1,"#0d0526"),t.fillStyle=a,t.fillRect(0,0,e,n),t.strokeStyle="rgba(140,220,255,0.18)",t.lineWidth=1;for(let h of[120,240,360,470])t.beginPath(),t.arc(e/2,n/2,h/s*e,0,Math.PI*2),t.stroke();t.fillStyle="#9ee8ff",t.font="bold 11px sans-serif",t.textAlign="center",t.fillText("N",e/2,16),t.strokeStyle="rgba(255,150,225,0.8)",t.lineWidth=2,t.beginPath(),t.arc(r(0),o(0),us/s*e,0,Math.PI*2),t.stroke(),t.fillStyle="#ffffff",t.font="bold 9px sans-serif",t.beginPath(),t.arc(r(on.x),o(on.z),3.4,0,Math.PI*2),t.fill(),t.fillText("LAUNCHPAD",r(on.x),o(on.z)-7);for(let h of Ye.districtCenters){let u=r(h.x),d=o(h.z);u<-40||u>e+40||d<-40||d>n+40||(t.globalAlpha=.32,t.fillStyle=h.color,t.beginPath(),t.arc(u,d,30,0,Math.PI*2),t.fill(),t.globalAlpha=1,t.beginPath(),t.arc(u,d,4,0,Math.PI*2),t.fill(),t.font="bold 11px sans-serif",t.fillText(h.name,u,d-36))}t.font="9px sans-serif";for(let h of Ye.landmarks){let u=r(h.pos.x),d=o(h.pos.z);u<-30||u>e+30||d<-30||d>n+30||(t.fillStyle=h.color,t.beginPath(),t.moveTo(u,d-4),t.lineTo(u+4,d),t.lineTo(u,d+4),t.lineTo(u-4,d),t.closePath(),t.fill(),t.fillText(h.name,u,d-8))}t.fillStyle="rgba(255,95,210,0.4)",t.beginPath(),t.arc(r(Vn.center.x),o(Vn.center.z),Vn.radius/s*e,0,Math.PI*2),t.fill(),t.fillStyle="#ff5fd2",t.font="bold 11px sans-serif",t.fillText("SKY CITY",r(Vn.center.x),o(Vn.center.z)+4),t.strokeStyle="#ffd470",t.lineWidth=1.6;for(let h of wr)t.beginPath(),t.arc(r(h.pos.x),o(h.pos.z),5,0,Math.PI*2),t.stroke();t.fillStyle="#54f0ff";for(let h of hi.relics){if(h.collected)continue;let u=h.mesh.position;if(u.y>215||Math.abs(u.x)>480||Math.abs(u.z)>480)continue;let d=r(u.x),m=o(u.z);d<0||d>e||m<0||m>n||(t.beginPath(),t.arc(d,m,2.2,0,Math.PI*2),t.fill())}Wn==="foot"&&(t.font="13px sans-serif",t.fillText("\u{1F680}",r(ye.mesh.position.x),o(ye.mesh.position.z)+4));let c=r(i.x),l=o(i.z);if(c>-20&&c<e+20&&l>-20&&l<n+20){t.save(),t.translate(c,l);let h=0;Wn==="rocket"?h=rn.lengthSq()>4?Math.atan2(rn.x,-rn.z):Math.atan2(-Math.sin(Ai),Math.cos(Ai)):h=Math.atan2(Math.sin(Kn),-Math.cos(Kn)),t.rotate(h),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(0,-9),t.lineTo(6,7),t.lineTo(-6,7),t.closePath(),t.fill(),t.restore()}t.fillStyle="rgba(220,205,255,0.75)",t.font="10px sans-serif",t.textAlign="left",t.fillText("AURELIA SURFACE MAP \u2014 districts, portals & relics",10,n-10),t.textAlign="right",t.fillText(`\u{1FA99} ${$i}`,e-10,n-10)}var O1=0;function Ua(i){if(Wn=i,Wn==="rocket")he.mesh.visible=!1,cd.classList.add("hidden"),ld.classList.remove("hidden"),wd.classList.add("hidden"),rd.textContent="BOOST",to=0,pe.playBoard(),pe.vibrate(25),bn(li?"HOLD LAUNCH TO BLAST OFF!":"FLIGHT MODE ENGAGED");else{he.mesh.visible=!0,cd.classList.remove("hidden"),ld.classList.add("hidden"),rd.textContent="JET";let t=new L(Math.cos(Ai)*4.8,.4,-Math.sin(Ai)*4.8);he.mesh.position.copy(ye.mesh.position).add(t),wn.set(0,0,0),Dn=!0,pe.playBoard(),pe.vibrate(20)}}function zh(){Mn="aurelia",ye.mesh.position.set(on.x,.52,on.z),ye.mesh.rotation.set(0,0,0),rn.set(0,0,0),Ai=0,qi=0,li=!0,ci=100,Is=100,he.mesh.position.set(0,.52,-3.5),wn.set(0,0,0),Dn=!0,Kn=Math.PI,Ls=.22,Wn==="rocket"&&Ua("foot"),bn("RETURNED TO LAUNCHPAD")}document.getElementById("play-btn").addEventListener("click",()=>{Pd(),Id(),document.getElementById("continue-btn").classList.remove("hidden"),bn("EXPLORE FREELY! GOLD PORTALS, METRO & RIDES FAST-TRAVEL",3.4)});document.getElementById("continue-btn").addEventListener("click",()=>{let i=Cd();i&&b1(i),Id(),bn("WELCOME BACK, EXPLORER! \u2726",3)});document.getElementById("pause-btn").addEventListener("click",()=>{pe.playClick(),Yn(),_n="paused",Rh.classList.remove("hidden")});document.getElementById("resume-btn").addEventListener("click",()=>{pe.playClick(),_n="playing",Rh.classList.add("hidden")});document.getElementById("reset-btn").addEventListener("click",()=>{pe.playClick(),zh(),_n="playing",Rh.classList.add("hidden")});document.getElementById("keep-playing-btn").addEventListener("click",()=>{pe.playClick(),_n="playing",Ah.classList.add("hidden")});document.getElementById("restart-btn").addEventListener("click",()=>{pe.playClick(),Pd(),_n="playing",Ah.classList.add("hidden")});hd.addEventListener("click",()=>{pe.unlock();let i=!pe.isEnabled();pe.setEnabled(i),hd.textContent=i?"\u{1F50A}":"\u{1F507}",pe.playClick()});document.getElementById("rocket-recall-btn").addEventListener("click",()=>{pe.unlock(),pe.playClick(),Wn==="rocket"?zh():(he.mesh.position.set(ye.mesh.position.x,ye.mesh.position.y+.5,ye.mesh.position.z+5.2),wn.set(0,0,0),Kn=Math.PI,bn("RETURNED TO ROCKET"))});v1.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),pe.unlock(),_n==="playing"&&Wn==="foot"&&wh&&wh()});bd.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),pe.unlock(),_n==="playing"&&Wn==="rocket"&&Ua("foot")});function gd(i,t,e){for(let r of Ln.landableBodies)if(Math.hypot(i-r.center.x,e-r.center.z)<r.padRadius+1.5&&Math.abs(t-(r.center.y+r.radius+.5))<18)return{y:r.center.y+r.radius+.5,body:r.name.toLowerCase(),gravity:r.gravity};let n=Vn.surfaceAt(i,e);if(n!==null&&t>=n-16&&t<=n+5)return{y:n,body:"sky-city",gravity:19.5};if(Math.hypot(i,e)<us+60&&t<262){let r=br.getSurfaceHeight(i,e,t),o=Wn==="rocket"?3.2:Math.min(2,Math.max(0,-wn.y*.017)),a=Ye.surfaceAt(i,e,t+o);return a&&a.y>=r?{y:a.y,body:"aurelia",gravity:19.5,zone:a.zone,underwater:a.underwater,kind:a.kind}:r>Gn?{y:r,body:"aurelia",gravity:19.5}:{y:Gn,body:"aurelia",gravity:19.5}}return null}var Yi=new L,xd=new L,B1=new L(0,1,0),Ti=new L,Tr=new L,ba=new L,yd=new ri,Md=new oi(0,0,0,"YXZ"),F1=new Ea,In=0,dh=0,ph=0,mh=.3,gh="clear",xh=50,Xi=0,jr=0,yh=!1,k1=new It(6970014),G1=new It(1706803),V1=new It(674406),W1=new It(9414911),Y1=new It(16773334),X1=new It(16751186),q1=new It(853540),Z1=new It(1837885),$1=new It(459551),J1=new It(2757232),K1=new It(1837892),Q1=new It(7156932),j1=new It(3807846),tM=new It(16747232),_d=new L,eM={central:["CENTRAL MEGACITY","NEO MALL DISTRICT","#ff5fd2"],residential:["PALM RESIDENTIAL","MANSIONS & PARKS","#7dff6a"],industrial:["INDUSTRIAL PARK","ORBITAL WORKS","#ff9a3d"],waterfront:["WATERFRONT MARINA","PIER & LIGHTHOUSE","#35d5ff"],mountain:["MOUNTAIN RESORT","SUMMIT LODGE","#9feaff"],spaceport:["ORBITAL SPACEPORT","SPACE ELEVATOR","#ffd470"],underwater:["NEPTUNE DOMES","UNDERWATER CITY","#35d5ff"],aurelia:["AURELIA","SURFACE","#5ef6ff"]};function Ud(){requestAnimationFrame(Ud);let i=Math.min(F1.getDelta(),.05);In+=i,Vn.update(In,i),Ye.update(i,In,he.mesh.position);let t=id.sample(),{dx:e,dy:n,jumpPressed:s,actionPressed:r}=id.consumeDeltas();Aa>0&&(Aa-=i,Aa<=0&&_h.classList.add("hidden"));let o=Wn==="rocket"?ye.mesh.position:he.mesh.position;an.position.set(o.x-65,o.y+115,o.z-90),an.target.position.copy(o),an.target.updateMatrixWorld();let a=0,c=0,l=!1,h=0;if(_n==="menu"){let f=Ye.cinematicShots;if(f&&f.length){let P=0;for(let y of f)P+=y.dur;let x=In%P,A=f[0];for(let y of f){if(x<y.dur){A=y;break}x-=y.dur}let H=Math.min(1,Math.max(0,x/A.dur)),q=H*H*(3-2*H);Ke.position.lerpVectors(A.a,A.b,q),Ke.position.y+=Math.sin(In*.5)*.6,Tr.lerpVectors(A.la,A.lb,q),Ke.lookAt(Tr)}else{let P=In*.16+.6;Ke.position.set(on.x+Math.sin(P)*26,9.5+Math.sin(In*.4)*1.4,on.z+Math.cos(P)*28),Ke.lookAt(on.x,6.2,on.z)}ye.updateLegs(!0,i),ye.setThrust(0,!1,In),he.animateWalk(0,!1,In)}else if(_n==="playing"){if(vr=Math.max(0,vr-i),ds=Math.max(0,ds-i),wa=Math.max(0,wa-i),dh+=i,dh>12&&(dh=0,Yn()),Wn==="foot"){Kn-=e*.0055,Ls=be.clamp(Ls+n*.0042,-.25,1.15);let f=Math.hypot(t.moveX,t.moveY),P=(t.sprintHeld?21:13)*Math.min(1,f);if(f>.06&&!Zi){let j=Math.sin(Kn),W=Math.cos(Kn),pt=j,ot=W,St=-W,Lt=j,Vt=(pt*-t.moveY+St*t.moveX)/f,Me=(ot*-t.moveY+Lt*t.moveX)/f;he.mesh.position.x+=Vt*P*i,he.mesh.position.z+=Me*P*i,Vn.resolvePosition(he.mesh.position),Ye.resolvePosition(he.mesh.position,.45,1.8);let ut=Math.atan2(Vt,Me)-he.mesh.rotation.y;for(;ut>Math.PI;)ut-=Math.PI*2;for(;ut<-Math.PI;)ut+=Math.PI*2;he.mesh.rotation.y+=ut*Math.min(1,i*12)}let x=gd(he.mesh.position.x,he.mesh.position.y,he.mesh.position.z),A=x?x.gravity:4.8;if(x&&(Mn=x.body,Sr=x),Mn==="aurelia"){let j=Math.hypot(he.mesh.position.x,he.mesh.position.z);if(j>us-12){let W=(us-12)/j;he.mesh.position.x*=W,he.mesh.position.z*=W}}else{let j=Ln.landableBodies.find(W=>W.name.toLowerCase()===Mn);if(j){let W=he.mesh.position.x-j.center.x,pt=he.mesh.position.z-j.center.z,ot=Math.hypot(W,pt);if(ot>j.padRadius-1.1){let St=(j.padRadius-1.1)/ot;he.mesh.position.x=j.center.x+W*St,he.mesh.position.z=j.center.z+pt*St}}}let H=t.jumpHeld||t.kbJump;!Zi&&s&&Dn?(wn.y=Mn==="aurelia"?11.2:8.5,Dn=!1,pe.playJump(),pe.vibrate(12)):!Zi&&H&&!Dn&&Is>1?(wn.y=Math.min(wn.y+42*i,23),Is=Math.max(0,Is-22*i),c=.35,he.setJetpack(!0,In),Math.random()<.7&&Ps.spawn(he.mesh.position.x+(Math.random()-.5)*.4,he.mesh.position.y+.5,he.mesh.position.z+(Math.random()-.5)*.4,(Math.random()-.5)*1.6,-5,(Math.random()-.5)*1.6,.38,.35,6813951,1.4)):(he.setJetpack(!1,In),Is=Math.min(100,Is+(Dn?55:12)*i)),Zi||(wn.y-=A*i,he.mesh.position.y+=wn.y*i);let q=x?x.y:Gn;if(Zi?Dn=!0:he.mesh.position.y<=q&&wn.y<=.5?(he.mesh.position.y=q,wn.y=0,Dn=!0):he.mesh.position.y>q+.15&&(Dn=!1),Dn&&wa<=0)for(let j=0;j<wr.length;j++){let W=wr[j],pt=he.mesh.position.x-W.pos.x,ot=he.mesh.position.z-W.pos.z;if(Math.hypot(pt,ot)<2.7&&Math.abs(he.mesh.position.y-W.pos.y)<3.5){let St=wr[(j+1)%wr.length];wa=2.5,he.mesh.position.set(St.pos.x+5.5,St.pos.y+.6,St.pos.z+2),St.name==="SKY CITY"&&(Mn="sky-city"),wn.set(0,0,0),Dn=!0,pe.playBoostGate(),pe.vibrate(35),bn(`\u{1F300} PORTAL \u2192 ${St.name}`,2.6);for(let Lt=0;Lt<16;Lt++)Ps.spawn(St.pos.x+5.5,St.pos.y+1.2,St.pos.z+2,(Math.random()-.5)*10,Math.random()*8,(Math.random()-.5)*10,.7,.7,16766064,1.3);break}}Mn==="aurelia"&&he.mesh.position.y<=Gn+.05&&wn.y<=0&&(wn.y=0),he.animateWalk(f>.06?t.sprintHeld?1.2:.9:0,!Dn,In),a=Math.hypot(P,Math.abs(wn.y)*.3);let y=null,S=null;if(Zi)y="\u{1F6D7} SPACE ELEVATOR \u2014 CLIMBING\u2026";else if(Uh)y="\u{1F4BC} WORKING\u2026 STAY HERE!";else if(Dn){let j=he.mesh.position;if(j.distanceTo(ye.mesh.position)<10.5)y="BOARD ROCKET",S=()=>Ua("rocket");else{let W=D1(j);W&&(y=W.label,S=W.action)}}fd&&(fd.textContent=y||"BOARD ROCKET"),wd.classList.toggle("hidden",!y),wh=S,S&&r&&S();let Y=11.2,Z=Y*Math.cos(Ls);Ti.set(he.mesh.position.x-Math.sin(Kn)*Z,he.mesh.position.y+3.2+Y*Math.sin(Ls),he.mesh.position.z-Math.cos(Kn)*Z);let $=br.getSurfaceHeight(Ti.x,Ti.z,Ti.y);Mn==="aurelia"&&Ti.y<$+1.4&&he.mesh.position.y<140&&(Ti.y=$+1.4),Ke.position.lerp(Ti,Math.min(1,i*10)),Tr.set(he.mesh.position.x,he.mesh.position.y+2,he.mesh.position.z),Ke.lookAt(Tr),Ke.fov=be.lerp(Ke.fov,64,i*5),Ke.updateProjectionMatrix(),ye.updateLegs(!0,i),ye.setThrust(0,!1,In),ye.setReentry(0),od.style.width=`${Is}%`}else{let f=t.thrustHeld||t.kbJump,P=(t.boostHeld||t.kbBoost)&&ci>1,x=t.brakeHeld||t.kbBrake;to-=e*.0045,Math.abs(e)<.5&&(to=be.lerp(to,0,i*1.4));let A=ye.mesh.position.y,H=A>215;if(li?qi=be.lerp(qi,0,i*6):(Ai-=t.moveX*i*(H?1.85:1.55),qi=be.clamp(qi-t.moveY*i*(H?1.45:1.15),-Math.PI*.42,Math.PI*.88)),Md.set(-qi,Ai,-t.moveX*.25,"YXZ"),yd.setFromEuler(Md),ye.mesh.quaternion.slerp(yd,Math.min(1,i*8)),Yi.set(0,1,0).applyQuaternion(ye.mesh.quaternion).normalize(),f||P){li&&(li=!1,Wi=.7,pe.vibrate(40),bn("LIFTOFF! \u{1F680}",2));let j=P?115:54;rn.addScaledVector(Yi,j*i),c=P?1:.78,l=P,Wi=Math.max(Wi,P?.32:.14),P?ci=Math.max(0,ci-20*i):ci=Math.min(100,ci+8*i);let W=ye.mesh.position.clone().addScaledVector(Yi,-1.2),pt=P?6486271:A<24?15918335:16743136;if(Ps.spawn(W.x+(Math.random()-.5)*1.1,W.y+(Math.random()-.5)*1.1,W.z+(Math.random()-.5)*1.1,-Yi.x*16+(Math.random()-.5)*6,-Yi.y*16+(Math.random()-.5)*6,-Yi.z*16+(Math.random()-.5)*6,P?1.35:.95,.55,pt,2.1),A<12&&Math.random()<.9){let ot=Math.random()*Math.PI*2;Ps.spawn(ye.mesh.position.x+Math.cos(ot)*2.5,Math.max(.6,A-.2),ye.mesh.position.z+Math.sin(ot)*2.5,Math.cos(ot)*12,1.5,Math.sin(ot)*12,1.6,.9,15260927,2.4)}}else ci=Math.min(100,ci+16*i);if(!H&&Math.hypot(ye.mesh.position.x,ye.mesh.position.z)<340){let j=1-be.smoothstep(A,130,215);rn.y-=13.5*j*i}else for(let j of Ln.landableBodies)ye.mesh.position.distanceTo(j.center)<j.radius+55&&(rn.y-=j.gravity*.45*i);x?rn.multiplyScalar(Math.max(0,1-i*3.8)):rn.multiplyScalar(Math.max(0,1-i*(H?.35:.55)));let q=P||vr>0?200:122;rn.length()>q&&rn.setLength(q),ye.mesh.position.addScaledVector(rn,i);for(let j of Ln.solidSpheres){if(j.center===Ln.aureliaCenter&&ye.mesh.position.y>-10)continue;let W=ye.mesh.position.clone().sub(j.center);W.length()<j.radius&&(W.normalize(),ye.mesh.position.copy(j.center).addScaledVector(W,j.radius),rn.reflect(W).multiplyScalar(.3))}let y=gd(ye.mesh.position.x,ye.mesh.position.y,ye.mesh.position.z);if(y?(Mn=y.body,Sr=y,ye.mesh.position.y<=y.y?(ye.mesh.position.y=y.y,rn.y<-16&&(Wi=.55,pe.vibrate(30)),rn.y<0&&(rn.y=0),rn.x*=.84,rn.z*=.84,li=!f&&!P&&Math.abs(rn.y)<1,qi=be.lerp(qi,0,i*8)):li=!1):li=!1,ye.mesh.position.y>65&&ye.mesh.position.y<215&&rn.y<-22&&(h=be.clamp((-rn.y-22)/55,0,1)),ds<=0&&ye.mesh.position.distanceTo(Ln.stationPos)<28&&(ds=3,vr=2.6,ci=100,rn.addScaledVector(Yi,85),pe.playBoostGate(),pe.vibrate(35),bn("\u26A1 NOVA STATION BOOST!")),ds<=0){for(let j of br.boostRings)if(ye.mesh.position.distanceTo(j.pos)<8.5){ds=2.5,vr=2.2,ci=100,rn.addScaledVector(Yi,55),pe.playBoostGate(),pe.vibrate(30),bn("\u25CE BOOST RING! FUEL REFILLED");break}}ds<=0&&ye.mesh.position.distanceTo(Ln.gatePos)<50&&(ds=4,vr=3.2,ci=100,pe.playBoostGate(),pe.vibrate(50),bn("\u2726 WARP GATE SURGE! FULL FUEL")),ye.setThrust(c,l,In),ye.setReentry(h),ye.updateLegs(li||y&&ye.mesh.position.y-y.y<14,i),a=rn.length(),S1.textContent=li?"LAUNCH":"THRUST",od.style.width=`${ci}%`;let S=li||y&&ye.mesh.position.y-y.y<8&&a<10;bd.classList.toggle("hidden",!S),S&&r&&Ua("foot");let Y=Ai+to,Z=P?28:22+Math.min(8,a*.08);xd.set(Math.sin(Y),0,Math.cos(Y)),Ti.copy(ye.mesh.position).addScaledVector(xd,Z).addScaledVector(B1,li?8.5:5.5-Math.sin(qi)*6.5),y&&Ti.y<y.y+2.5&&(Ti.y=y.y+2.5),Ke.position.lerp(Ti,Math.min(1,i*7.5)),Wi=Math.max(0,Wi-i*1.8),Wi>.01&&(Ke.position.x+=(Math.random()-.5)*Wi,Ke.position.y+=(Math.random()-.5)*Wi),Tr.copy(ye.mesh.position).addScaledVector(Yi,8.5),Ke.lookAt(Tr);let $=P?80:64+Math.min(12,a*.1);Ke.fov=be.lerp(Ke.fov,$,i*5),Ke.updateProjectionMatrix()}for(let f of hi.relics)if(!f.collected&&o.distanceTo(f.mesh.position)<f.collectRadius){f.collected=!0,f.mesh.visible=!1,Ar++,Na(),w1(25),Yn(),pe.playCollect(),pe.vibrate(28),bn(`\u2726 ${f.zone.toUpperCase()} (${Ar}/${hi.total})`);for(let P=0;P<14;P++)Ps.spawn(f.mesh.position.x,f.mesh.position.y,f.mesh.position.z,(Math.random()-.5)*14,(Math.random()-.5)*14,(Math.random()-.5)*14,.7,.7,16767352,1.2);Ar===hi.total&&!vh&&(vh=!0,setTimeout(()=>{_n="paused",Ah.classList.remove("hidden")},800))}}let u=Ke.position.y,d=1-be.smoothstep(u,88,225),m=u>=46&&u<=128&&Math.hypot(Ke.position.x,Ke.position.z)<420;if(Mh.position.copy(Ke.position),Er.uniforms.uOpacity.value=d,Mh.visible=d>.01,d<.03)Qe.fog.density=0;else{let f=m?.002:0;Qe.fog.density=d*(.00125+f),Qe.fog.color.setHex(m?12616956:8011729)}mh=(mh+i/540)%1;let _=mh*Math.PI*2,E=Math.sin(_),g=be.smoothstep(E,-.08,.3),p=1-g;if(xh-=i,xh<=0){let f=Math.random();gh=f<.45?"clear":f<.75?"cloudy":"rain",xh=gh==="rain"?35+Math.random()*30:45+Math.random()*55}if(Xi+=((gh==="rain"?1:0)-Xi)*Math.min(1,i*.6),Xi>.02&&o.y<215){Rr.visible=!0,Rr.position.set(Ke.position.x,Ke.position.y-8,Ke.position.z),Td.opacity=Xi*.55;let f=Ca.attributes.position.array;for(let P=0;P<bh;P++)f[P*3+1]-=i*34,f[P*3+1]<0&&(f[P*3+1]+=42);Ca.attributes.position.needsUpdate=!0,Qe.fog.density*=1+Xi*1.3,Qe.fog.color.lerp(k1,Xi*.4),Xi>.5&&Math.random()<i*.05&&(jr=1,pe.playThunder())}else Rr.visible=!1;jr=Math.max(0,jr-i*2.6),an.position.set(o.x+Math.cos(_)*120,o.y+28+Math.max(.1,E)*115,o.z-80),an.intensity=(.32+g*2.6)*(1-Xi*.4)+jr*2.6,an.color.lerpColors(W1,Y1,g);let v=Math.max(0,1-Math.abs(E)/.22)*(E>-.25?1:0);if(v>0&&an.color.lerp(X1,v*.55),Ed.intensity=(.5+g*1.45)*(1-Xi*.18)+jr*1.1,Qe.background.lerpColors(q1,Z1,g),Er.uniforms.uTopColor&&(Er.uniforms.uTopColor.value.lerpColors($1,J1,g),Er.uniforms.uMidColor.value.lerpColors(K1,Q1,g),Er.uniforms.uHorizonColor.value.lerpColors(j1,tM,g),_d.set(an.position.x-o.x,an.position.y-o.y,an.position.z-o.z).normalize(),Er.uniforms.uSunDir.value.copy(_d)),d>.03&&(Qe.fog.color.lerp(G1,p*.55),Qe.fog.density*=1+p*.25),yh=Mn==="aurelia"&&o.y<Gn-1&&!(Sr&&Sr.zone==="underwater"),yh&&d>.03){let f=Math.min(1,i*2.2);Qe.fog.density+=(.03-Qe.fog.density)*f,Qe.fog.color.lerp(V1,f)}if(br.update(i,In,u),Ln.update(i,In,Ke.position),hi.update(In,i),Ps.update(i),pe.updateAmbience(o.y,a,c,l,m,h),h>.05?(Vi.style.background="radial-gradient(circle at center, transparent 42%, rgba(255,120,45,0.52) 100%)",Vi.style.opacity=String(h*.9)):l?(Vi.style.background="radial-gradient(circle at center, transparent 48%, rgba(95,246,255,0.34) 100%)",Vi.style.opacity="0.85"):m&&Wn==="rocket"?(Vi.style.background="radial-gradient(circle at center, transparent 36%, rgba(240,225,255,0.32) 100%)",Vi.style.opacity="0.75"):yh?(Vi.style.background="radial-gradient(circle at center, transparent 40%, rgba(10,90,140,0.55) 100%)",Vi.style.opacity="0.85"):Vi.style.opacity="0",_n==="playing"){let f=Math.max(0,Math.round(o.y));M1.textContent=f>=1e3?`${(f/1e3).toFixed(1)}km`:`${f}m`,_1.textContent=`${Math.round(a)}`;let P="AURELIA",x="SURFACE",A="#5ef6ff",H=Sr&&Mn==="aurelia"&&o.y<215?eM[Sr.zone]:null;H?(P=H[0],x=H[1],A=H[2]):Mn==="sky-city"?(P="SKY CITY",x="FLOATING MEGACITY",A="#ff5fd2"):Mn==="prism-9"&&o.distanceTo(Ln.prismPos)<Ln.prismRadius+45?(P="PRISM-9",x="CRYSTAL PLANETOID",A="#ffd470"):Mn==="luna"&&o.distanceTo(Ln.moonPos)<Ln.moonRadius+45?(P="LUNA-V",x="LOW GRAVITY MOON",A="#a8e6ff"):Mn==="ember"&&o.distanceTo(Ln.emberPos)<Ln.emberRadius+45?(P="EMBER WORLD",x="VOLCANIC PLATEAU",A="#ff9a52"):o.y>220?(P="PURPLE GALAXY",x="OUTER SPACE",A="#d88aff"):o.y>128?(P="AURELIA",x="STRATOSPHERE",A="#a78bfa"):o.y>46&&(P="AURELIA",x="CLOUD SEA",A="#f0abfc"),x1.textContent=P,y1.textContent=x,sd.style.background=A,sd.style.boxShadow=`0 0 10px ${A}`;let q=window.innerWidth,y=window.innerHeight;for(let S of md){if(S.lm.spaceOnly&&o.y<140){S.el.style.display="none";continue}let Y=o.distanceTo(S.lm.pos);if(Y<42){S.el.style.display="none";continue}if(ba.copy(S.lm.pos).project(Ke),ba.z>1){S.el.style.display="none";continue}let Z=(ba.x*.5+.5)*q,$=(-ba.y*.5+.5)*y;if(Z<24||Z>q-24||$<56||$>y-24){S.el.style.display="none";continue}S.el.style.display="flex",S.el.style.left=`${Z}px`,S.el.style.top=`${$}px`;let j=Y>=1e3?`${(Y/1e3).toFixed(1)}km`:`${Math.round(Y)}m`;S.nameEl.textContent=`${S.lm.name} \xB7 ${j}`}Eh&&++O1%5===0&&z1(o),eo&&(ph-=i,ph<=0&&(Dd(o),ph=.2))}else for(let f of md)f.el.style.display="none";ni.render(Qe,Ke)}Ud();window.addEventListener("resize",()=>{Ke.aspect=window.innerWidth/window.innerHeight,Ke.updateProjectionMatrix(),ni.setSize(window.innerWidth,window.innerHeight),ni.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75))});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

import { createRequire } from 'module';
import { jsx } from 'preact/jsx-runtime';
import 'preact';

createRequire(import.meta.url);

// src/components/styles/did-you-know.scss
var did_you_know_default = "#did-you-know {\n  margin: 1rem 0;\n}\n#did-you-know ul {\n  margin: 0;\n  padding-left: 1.25rem;\n}\n#did-you-know li {\n  margin: 0.25rem 0;\n}";

// src/components/scripts/bootstrap.inline.ts
var bootstrap_inline_default = 'var Pe,v,Re,Tn,O,ke,Le,Te,se,Q,X,Me,pe,de,fe,Mn,Ue={},ee=[],Un=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,te=Array.isArray;function M(e,n){for(var t in n)e[t]=n[t];return e}function De(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function ce(e,n,t,u,r){var l={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++Re,__i:-1,__u:0};return r==null&&v.vnode!=null&&v.vnode(l),l}function H(e){return e.children}function Z(e,n){this.props=e,this.context=n}function z(e,n){if(n==null)return e.__?z(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?z(e):null}function In(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],r=[],l=M({},n);l.__v=n.__v+1,v.vnode&&v.vnode(l),$e(e.__P,l,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??z(n),!!(32&n.__u),r),l.__v=n.__v,l.__.__k[l.__i]=l,$n(u,l,r),n.__e=n.__=null,l.__e!=t&&Ie(l)}}function Ie(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Ie(e)}function be(e){(!e.__d&&(e.__d=!0)&&O.push(e)&&!ne.__r++||ke!=v.debounceRendering)&&((ke=v.debounceRendering)||Le)(ne)}function ne(){try{for(var e,n=1;O.length;)O.length>n&&O.sort(Te),e=O.shift(),n=O.length,In(e)}finally{O.length=ne.__r=0}}function Oe(e,n,t,u,r,l,o,s,d,a,f){var p,i,D,_,A,C,E,h=u&&u.__k||ee,x=n.length;for(d=On(t,n,h,d,x),p=0;p<x;p++)(D=t.__k[p])!=null&&(i=D.__i!=-1&&h[D.__i]||Ue,D.__i=p,C=$e(e,D,i,r,l,o,s,d,a,f),_=D.__e,D.ref&&i.ref!=D.ref&&(i.ref&&he(i.ref,null,D),f.push(D.ref,D.__c||_,D)),A==null&&_!=null&&(A=_),(E=!!(4&D.__u))||i.__k===D.__k?(d=je(D,d,e,E),E&&i.__e&&(i.__e=null)):typeof D.type=="function"&&C!==void 0?d=C:_&&(d=_.nextSibling),D.__u&=-7);return t.__e=A,d}function On(e,n,t,u,r){var l,o,s,d,a,f=t.length,p=f,i=0;for(e.__k=new Array(r),l=0;l<r;l++)(o=n[l])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o=="string"||typeof o=="number"||typeof o=="bigint"||o.constructor==String?o=e.__k[l]=ce(null,o,null,null,null):te(o)?o=e.__k[l]=ce(H,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=e.__k[l]=ce(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):e.__k[l]=o,d=l+i,o.__=e,o.__b=e.__b+1,s=null,(a=o.__i=jn(o,t,d,p))!=-1&&(p--,(s=t[a])&&(s.__u|=2)),s==null||s.__v==null?(a==-1&&(r>f?i--:r<f&&i++),typeof o.type!="function"&&(o.__u|=4)):a!=d&&(a==d-1?i--:a==d+1?i++:(a>d?i--:i++,o.__u|=4))):e.__k[l]=null;if(p)for(l=0;l<f;l++)(s=t[l])!=null&&(2&s.__u)==0&&(s.__e==u&&(u=z(s)),ze(s,s));return u}function je(e,n,t,u){var r,l;if(typeof e.type=="function"){for(r=e.__k,l=0;r&&l<r.length;l++)r[l]&&(r[l].__=e,n=je(r[l],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=z(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function jn(e,n,t,u){var r,l,o,s=e.key,d=e.type,a=n[t],f=a!=null&&(2&a.__u)==0;if(a===null&&s==null||f&&s==a.key&&d==a.type)return t;if(u>(f?1:0)){for(r=t-1,l=t+1;r>=0||l<n.length;)if((a=n[o=r>=0?r--:l++])!=null&&(2&a.__u)==0&&s==a.key&&d==a.type)return o}return-1}function Se(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||Un.test(n)?t:t+"px"}function J(e,n,t,u,r){var l,o;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||Se(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||Se(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")l=n!=(n=n.replace(Me,"$1")),o=n.toLowerCase(),n=o in e||n=="onFocusOut"||n=="onFocusIn"?o.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+l]=t,t?u?t[X]=u[X]:(t[X]=pe,e.addEventListener(n,l?fe:de,l)):e.removeEventListener(n,l?fe:de,l);else{if(r=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function Be(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[Q]==null)n[Q]=pe++;else if(n[Q]<t[X])return;return t(v.event?v.event(n):n)}}}function $e(e,n,t,u,r,l,o,s,d,a){var f,p,i,D,_,A,C,E,h,x,R,k,I,q,j,W,b=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(d=!!(32&t.__u),l=[s=n.__e=t.__e]),(f=v.__b)&&f(n);e:if(typeof b=="function"){p=o.length;try{if(h=n.props,x=b.prototype&&b.prototype.render,R=(f=b.contextType)&&u[f.__c],k=f?R?R.props.value:f.__:u,t.__c?E=(i=n.__c=t.__c).__=i.__E:(x?n.__c=i=new b(h,k):(n.__c=i=new Z(h,k),i.constructor=b,i.render=Wn),R&&R.sub(i),i.state||(i.state={}),i.__n=u,D=i.__d=!0,i.__h=[],i._sb=[]),x&&i.__s==null&&(i.__s=i.state),x&&b.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=M({},i.__s)),M(i.__s,b.getDerivedStateFromProps(h,i.__s))),_=i.props,A=i.state,i.__v=n,D)x&&b.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),x&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(x&&b.getDerivedStateFromProps==null&&h!==_&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(h,k),n.__v==t.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(h,i.__s,k)===!1){n.__v!=t.__v&&(i.props=h,i.state=i.__s,i.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(T){T&&(T.__=n)}),ee.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&o.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(h,i.__s,k),x&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(_,A,C)})}if(i.context=k,i.props=h,i.__P=e,i.__e=!1,I=v.__r,q=0,x)i.state=i.__s,i.__d=!1,I&&I(n),f=i.render(i.props,i.state,i.context),ee.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,I&&I(n),f=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++q<25);i.state=i.__s,i.getChildContext!=null&&(u=M(M({},u),i.getChildContext())),x&&!D&&i.getSnapshotBeforeUpdate!=null&&(C=i.getSnapshotBeforeUpdate(_,A)),j=f!=null&&f.type===H&&f.key==null?We(f.props.children):f,s=Oe(e,te(j)?j:[j],n,t,u,r,l,o,s,d,a),i.base=n.__e,n.__u&=-161,i.__h.length&&o.push(i),E&&(i.__E=i.__=null)}catch(T){if(o.length=p,n.__v=null,d||l!=null){if(T.then){for(n.__u|=d?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;l!=null&&(l[l.indexOf(s)]=null),n.__e=s}else if(l!=null)for(W=l.length;W--;)De(l[W])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),T.then||Ne(n),v.__e(T,n,t)}}else l==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):s=n.__e=Nn(t.__e,n,t,u,r,l,o,d,a);return(f=v.diffed)&&f(n),128&n.__u?void 0:s}function Ne(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ne))}function $n(e,n,t){for(var u=0;u<t.length;u++)he(t[u],t[++u],t[++u]);v.__c&&v.__c(n,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(l){l.call(r)})}catch(l){v.__e(l,r.__v)}})}function We(e){return typeof e!="object"||e==null||e.__b>0?e:te(e)?e.map(We):e.constructor!==void 0?null:M({},e)}function Nn(e,n,t,u,r,l,o,s,d){var a,f,p,i,D,_,A,C=t.props||Ue,E=n.props,h=n.type;if(h=="svg"?r="http://www.w3.org/2000/svg":h=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),l!=null){for(a=0;a<l.length;a++)if((D=l[a])&&"setAttribute"in D==!!h&&(h?D.localName==h:D.nodeType==3)){e=D,l[a]=null;break}}if(e==null){if(h==null)return document.createTextNode(E);e=document.createElementNS(r,h,E.is&&E),s&&(v.__m&&v.__m(n,l),s=!1),l=null}if(h==null)C===E||s&&e.data==E||(e.data=E);else{if(l=h=="textarea"&&E.defaultValue!=null?null:l&&Pe.call(e.childNodes),!s&&l!=null)for(C={},a=0;a<e.attributes.length;a++)C[(D=e.attributes[a]).name]=D.value;for(a in C)D=C[a],a=="dangerouslySetInnerHTML"?p=D:a=="children"||a in E||a=="value"&&"defaultValue"in E||a=="checked"&&"defaultChecked"in E||J(e,a,null,D,r);for(a in E)D=E[a],a=="children"?i=D:a=="dangerouslySetInnerHTML"?f=D:a=="value"?_=D:a=="checked"?A=D:s&&typeof D!="function"||C[a]===D||J(e,a,D,C[a],r);if(f)s||p&&(f.__html==p.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),n.__k=[];else if(p&&(e.innerHTML=""),Oe(n.type=="template"?e.content:e,te(i)?i:[i],n,t,u,h=="foreignObject"?"http://www.w3.org/1999/xhtml":r,l,o,l?l[0]:t.__k&&z(t,0),s,d),l!=null)for(a=l.length;a--;)De(l[a]);s&&h!="textarea"||(a="value",h=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[a]||h=="progress"&&!_||h=="option"&&_!=C[a])&&J(e,a,_,C[a],r),a="checked",A!=null&&A!=e[a]&&J(e,a,A,C[a],r))}return e}function he(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(r){v.__e(r,t)}}function ze(e,n,t){var u,r;if(v.unmount&&v.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||he(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(l){v.__e(l,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(r=0;r<u.length;r++)u[r]&&ze(u[r],n,t||typeof e.type!="function");t||De(e.__e),e.__c=e.__=e.__e=void 0}function Wn(e,n,t){return this.constructor(e,t)}Pe=ee.slice,v={__e:function(e,n,t,u){for(var r,l,o;n=n.__;)if((r=n.__c)&&!r.__)try{if((l=r.constructor)&&l.getDerivedStateFromError!=null&&(r.setState(l.getDerivedStateFromError(e)),o=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,u||{}),o=r.__d),o)return r.__E=r}catch(s){e=s}throw e}},Re=0,Tn=function(e){return e!=null&&e.constructor===void 0},Z.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=M({},this.state),typeof e=="function"&&(e=e(M({},t),this.props)),e&&M(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),be(this))},Z.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),be(this))},Z.prototype.render=H,O=[],Le=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Te=function(e,n){return e.__v.__b-n.__v.__b},ne.__r=0,se=Math.random().toString(8),Q="__d"+se,X="__a"+se,Me=/(PointerCapture)$|Capture$/i,pe=0,de=Be(!1),fe=Be(!0),Mn=0;var Hn=Object.create,ye=Object.defineProperty,Yn=Object.getOwnPropertyDescriptor,Xe=Object.getOwnPropertyNames,Kn=Object.getPrototypeOf,Gn=Object.prototype.hasOwnProperty,le=(e,n)=>function(){return n||(0,e[Xe(e)[0]])((n={exports:{}}).exports,n),n.exports},qn=(e,n)=>{for(var t in n)ye(e,t,{get:n[t],enumerable:!0})},Xn=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Xe(n))!Gn.call(e,r)&&r!==t&&ye(e,r,{get:()=>n[r],enumerable:!(u=Yn(n,r))||u.enumerable});return e},Vn=(e,n,t)=>(t=e!=null?Hn(Kn(e)):{},Xn(ye(t,"default",{value:e,enumerable:!0}),e)),Jn=le({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,r=/^\\s*/,l=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,o=/^:\\s*/,s=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,d=/^[;\\s]*/,a=/^\\s+|\\s+$/g,f=`\n`,p="/",i="*",D="",_="comment",A="declaration";function C(h,x){if(typeof h!="string")throw new TypeError("First argument must be a string");if(!h)return[];x=x||{};var R=1,k=1;function I(m){var F=m.match(u);F&&(R+=F.length);var L=m.lastIndexOf(f);k=~L?m.length-L:k+m.length}function q(){var m={line:R,column:k};return function(F){return F.position=new j(m),T(),F}}function j(m){this.start=m,this.end={line:R,column:k},this.source=x.source}j.prototype.content=h;function W(m){var F=new Error(x.source+":"+R+":"+k+": "+m);if(F.reason=m,F.filename=x.source,F.line=R,F.column=k,F.source=h,!x.silent)throw F}function b(m){var F=m.exec(h);if(F){var L=F[0];return I(L),h=h.slice(L.length),F}}function T(){b(r)}function xe(m){var F;for(m=m||[];F=we();)F!==!1&&m.push(F);return m}function we(){var m=q();if(!(p!=h.charAt(0)||i!=h.charAt(1))){for(var F=2;D!=h.charAt(F)&&(i!=h.charAt(F)||p!=h.charAt(F+1));)++F;if(F+=2,D===h.charAt(F-1))return W("End of comment missing");var L=h.slice(2,F-2);return k+=2,I(L),h=h.slice(F),k+=2,m({type:_,comment:L})}}function Pn(){var m=q(),F=b(l);if(F){if(we(),!b(o))return W("property missing \':\'");var L=b(s),Ln=m({type:A,property:E(F[0].replace(t,D)),value:L?E(L[0].replace(t,D)):D});return b(d),Ln}}function Rn(){var m=[];xe(m);for(var F;F=Pn();)F!==!1&&(m.push(F),xe(m));return m}return T(),Rn()}function E(h){return h?h.replace(a,D):D}n.exports=C}}),Qn=le({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(Jn());function u(r,l){let o=null;if(!r||typeof r!="string")return o;let s=(0,t.default)(r),d=typeof l=="function";return s.forEach(a=>{if(a.type!=="declaration")return;let{property:f,value:p}=a;d?l(f,p,a):p&&(o=o||{},o[f]=p)}),o}}}),Zn=le({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,r=/^-(webkit|moz|ms|o|khtml)-/,l=/^-(ms)-/,o=function(f){return!f||u.test(f)||n.test(f)},s=function(f,p){return p.toUpperCase()},d=function(f,p){return"".concat(p,"-")},a=function(f,p){return p===void 0&&(p={}),o(f)?f:(f=f.toLowerCase(),p.reactCompat?f=f.replace(l,d):f=f.replace(r,d),f.replace(t,s))};e.camelCase=a}}),et=le({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}},u=t(Qn()),r=Zn();function l(o,s){var d={};return!o||typeof o!="string"||(0,u.default)(o,function(a,f){a&&f&&(d[(0,r.camelCase)(a,s)]=f)}),d}l.default=l,n.exports=l}}),nt=/[\\0-\\x1F!-,\\.\\/:-@\\[-\\^`\\{-\\xA9\\xAB-\\xB4\\xB6-\\xB9\\xBB-\\xBF\\xD7\\xF7\\u02C2-\\u02C5\\u02D2-\\u02DF\\u02E5-\\u02EB\\u02ED\\u02EF-\\u02FF\\u0375\\u0378\\u0379\\u037E\\u0380-\\u0385\\u0387\\u038B\\u038D\\u03A2\\u03F6\\u0482\\u0530\\u0557\\u0558\\u055A-\\u055F\\u0589-\\u0590\\u05BE\\u05C0\\u05C3\\u05C6\\u05C8-\\u05CF\\u05EB-\\u05EE\\u05F3-\\u060F\\u061B-\\u061F\\u066A-\\u066D\\u06D4\\u06DD\\u06DE\\u06E9\\u06FD\\u06FE\\u0700-\\u070F\\u074B\\u074C\\u07B2-\\u07BF\\u07F6-\\u07F9\\u07FB\\u07FC\\u07FE\\u07FF\\u082E-\\u083F\\u085C-\\u085F\\u086B-\\u089F\\u08B5\\u08C8-\\u08D2\\u08E2\\u0964\\u0965\\u0970\\u0984\\u098D\\u098E\\u0991\\u0992\\u09A9\\u09B1\\u09B3-\\u09B5\\u09BA\\u09BB\\u09C5\\u09C6\\u09C9\\u09CA\\u09CF-\\u09D6\\u09D8-\\u09DB\\u09DE\\u09E4\\u09E5\\u09F2-\\u09FB\\u09FD\\u09FF\\u0A00\\u0A04\\u0A0B-\\u0A0E\\u0A11\\u0A12\\u0A29\\u0A31\\u0A34\\u0A37\\u0A3A\\u0A3B\\u0A3D\\u0A43-\\u0A46\\u0A49\\u0A4A\\u0A4E-\\u0A50\\u0A52-\\u0A58\\u0A5D\\u0A5F-\\u0A65\\u0A76-\\u0A80\\u0A84\\u0A8E\\u0A92\\u0AA9\\u0AB1\\u0AB4\\u0ABA\\u0ABB\\u0AC6\\u0ACA\\u0ACE\\u0ACF\\u0AD1-\\u0ADF\\u0AE4\\u0AE5\\u0AF0-\\u0AF8\\u0B00\\u0B04\\u0B0D\\u0B0E\\u0B11\\u0B12\\u0B29\\u0B31\\u0B34\\u0B3A\\u0B3B\\u0B45\\u0B46\\u0B49\\u0B4A\\u0B4E-\\u0B54\\u0B58-\\u0B5B\\u0B5E\\u0B64\\u0B65\\u0B70\\u0B72-\\u0B81\\u0B84\\u0B8B-\\u0B8D\\u0B91\\u0B96-\\u0B98\\u0B9B\\u0B9D\\u0BA0-\\u0BA2\\u0BA5-\\u0BA7\\u0BAB-\\u0BAD\\u0BBA-\\u0BBD\\u0BC3-\\u0BC5\\u0BC9\\u0BCE\\u0BCF\\u0BD1-\\u0BD6\\u0BD8-\\u0BE5\\u0BF0-\\u0BFF\\u0C0D\\u0C11\\u0C29\\u0C3A-\\u0C3C\\u0C45\\u0C49\\u0C4E-\\u0C54\\u0C57\\u0C5B-\\u0C5F\\u0C64\\u0C65\\u0C70-\\u0C7F\\u0C84\\u0C8D\\u0C91\\u0CA9\\u0CB4\\u0CBA\\u0CBB\\u0CC5\\u0CC9\\u0CCE-\\u0CD4\\u0CD7-\\u0CDD\\u0CDF\\u0CE4\\u0CE5\\u0CF0\\u0CF3-\\u0CFF\\u0D0D\\u0D11\\u0D45\\u0D49\\u0D4F-\\u0D53\\u0D58-\\u0D5E\\u0D64\\u0D65\\u0D70-\\u0D79\\u0D80\\u0D84\\u0D97-\\u0D99\\u0DB2\\u0DBC\\u0DBE\\u0DBF\\u0DC7-\\u0DC9\\u0DCB-\\u0DCE\\u0DD5\\u0DD7\\u0DE0-\\u0DE5\\u0DF0\\u0DF1\\u0DF4-\\u0E00\\u0E3B-\\u0E3F\\u0E4F\\u0E5A-\\u0E80\\u0E83\\u0E85\\u0E8B\\u0EA4\\u0EA6\\u0EBE\\u0EBF\\u0EC5\\u0EC7\\u0ECE\\u0ECF\\u0EDA\\u0EDB\\u0EE0-\\u0EFF\\u0F01-\\u0F17\\u0F1A-\\u0F1F\\u0F2A-\\u0F34\\u0F36\\u0F38\\u0F3A-\\u0F3D\\u0F48\\u0F6D-\\u0F70\\u0F85\\u0F98\\u0FBD-\\u0FC5\\u0FC7-\\u0FFF\\u104A-\\u104F\\u109E\\u109F\\u10C6\\u10C8-\\u10CC\\u10CE\\u10CF\\u10FB\\u1249\\u124E\\u124F\\u1257\\u1259\\u125E\\u125F\\u1289\\u128E\\u128F\\u12B1\\u12B6\\u12B7\\u12BF\\u12C1\\u12C6\\u12C7\\u12D7\\u1311\\u1316\\u1317\\u135B\\u135C\\u1360-\\u137F\\u1390-\\u139F\\u13F6\\u13F7\\u13FE-\\u1400\\u166D\\u166E\\u1680\\u169B-\\u169F\\u16EB-\\u16ED\\u16F9-\\u16FF\\u170D\\u1715-\\u171F\\u1735-\\u173F\\u1754-\\u175F\\u176D\\u1771\\u1774-\\u177F\\u17D4-\\u17D6\\u17D8-\\u17DB\\u17DE\\u17DF\\u17EA-\\u180A\\u180E\\u180F\\u181A-\\u181F\\u1879-\\u187F\\u18AB-\\u18AF\\u18F6-\\u18FF\\u191F\\u192C-\\u192F\\u193C-\\u1945\\u196E\\u196F\\u1975-\\u197F\\u19AC-\\u19AF\\u19CA-\\u19CF\\u19DA-\\u19FF\\u1A1C-\\u1A1F\\u1A5F\\u1A7D\\u1A7E\\u1A8A-\\u1A8F\\u1A9A-\\u1AA6\\u1AA8-\\u1AAF\\u1AC1-\\u1AFF\\u1B4C-\\u1B4F\\u1B5A-\\u1B6A\\u1B74-\\u1B7F\\u1BF4-\\u1BFF\\u1C38-\\u1C3F\\u1C4A-\\u1C4C\\u1C7E\\u1C7F\\u1C89-\\u1C8F\\u1CBB\\u1CBC\\u1CC0-\\u1CCF\\u1CD3\\u1CFB-\\u1CFF\\u1DFA\\u1F16\\u1F17\\u1F1E\\u1F1F\\u1F46\\u1F47\\u1F4E\\u1F4F\\u1F58\\u1F5A\\u1F5C\\u1F5E\\u1F7E\\u1F7F\\u1FB5\\u1FBD\\u1FBF-\\u1FC1\\u1FC5\\u1FCD-\\u1FCF\\u1FD4\\u1FD5\\u1FDC-\\u1FDF\\u1FED-\\u1FF1\\u1FF5\\u1FFD-\\u203E\\u2041-\\u2053\\u2055-\\u2070\\u2072-\\u207E\\u2080-\\u208F\\u209D-\\u20CF\\u20F1-\\u2101\\u2103-\\u2106\\u2108\\u2109\\u2114\\u2116-\\u2118\\u211E-\\u2123\\u2125\\u2127\\u2129\\u212E\\u213A\\u213B\\u2140-\\u2144\\u214A-\\u214D\\u214F-\\u215F\\u2189-\\u24B5\\u24EA-\\u2BFF\\u2C2F\\u2C5F\\u2CE5-\\u2CEA\\u2CF4-\\u2CFF\\u2D26\\u2D28-\\u2D2C\\u2D2E\\u2D2F\\u2D68-\\u2D6E\\u2D70-\\u2D7E\\u2D97-\\u2D9F\\u2DA7\\u2DAF\\u2DB7\\u2DBF\\u2DC7\\u2DCF\\u2DD7\\u2DDF\\u2E00-\\u2E2E\\u2E30-\\u3004\\u3008-\\u3020\\u3030\\u3036\\u3037\\u303D-\\u3040\\u3097\\u3098\\u309B\\u309C\\u30A0\\u30FB\\u3100-\\u3104\\u3130\\u318F-\\u319F\\u31C0-\\u31EF\\u3200-\\u33FF\\u4DC0-\\u4DFF\\u9FFD-\\u9FFF\\uA48D-\\uA4CF\\uA4FE\\uA4FF\\uA60D-\\uA60F\\uA62C-\\uA63F\\uA673\\uA67E\\uA6F2-\\uA716\\uA720\\uA721\\uA789\\uA78A\\uA7C0\\uA7C1\\uA7CB-\\uA7F4\\uA828-\\uA82B\\uA82D-\\uA83F\\uA874-\\uA87F\\uA8C6-\\uA8CF\\uA8DA-\\uA8DF\\uA8F8-\\uA8FA\\uA8FC\\uA92E\\uA92F\\uA954-\\uA95F\\uA97D-\\uA97F\\uA9C1-\\uA9CE\\uA9DA-\\uA9DF\\uA9FF\\uAA37-\\uAA3F\\uAA4E\\uAA4F\\uAA5A-\\uAA5F\\uAA77-\\uAA79\\uAAC3-\\uAADA\\uAADE\\uAADF\\uAAF0\\uAAF1\\uAAF7-\\uAB00\\uAB07\\uAB08\\uAB0F\\uAB10\\uAB17-\\uAB1F\\uAB27\\uAB2F\\uAB5B\\uAB6A-\\uAB6F\\uABEB\\uABEE\\uABEF\\uABFA-\\uABFF\\uD7A4-\\uD7AF\\uD7C7-\\uD7CA\\uD7FC-\\uD7FF\\uE000-\\uF8FF\\uFA6E\\uFA6F\\uFADA-\\uFAFF\\uFB07-\\uFB12\\uFB18-\\uFB1C\\uFB29\\uFB37\\uFB3D\\uFB3F\\uFB42\\uFB45\\uFBB2-\\uFBD2\\uFD3E-\\uFD4F\\uFD90\\uFD91\\uFDC8-\\uFDEF\\uFDFC-\\uFDFF\\uFE10-\\uFE1F\\uFE30-\\uFE32\\uFE35-\\uFE4C\\uFE50-\\uFE6F\\uFE75\\uFEFD-\\uFF0F\\uFF1A-\\uFF20\\uFF3B-\\uFF3E\\uFF40\\uFF5B-\\uFF65\\uFFBF-\\uFFC1\\uFFC8\\uFFC9\\uFFD0\\uFFD1\\uFFD8\\uFFD9\\uFFDD-\\uFFFF]|\\uD800[\\uDC0C\\uDC27\\uDC3B\\uDC3E\\uDC4E\\uDC4F\\uDC5E-\\uDC7F\\uDCFB-\\uDD3F\\uDD75-\\uDDFC\\uDDFE-\\uDE7F\\uDE9D-\\uDE9F\\uDED1-\\uDEDF\\uDEE1-\\uDEFF\\uDF20-\\uDF2C\\uDF4B-\\uDF4F\\uDF7B-\\uDF7F\\uDF9E\\uDF9F\\uDFC4-\\uDFC7\\uDFD0\\uDFD6-\\uDFFF]|\\uD801[\\uDC9E\\uDC9F\\uDCAA-\\uDCAF\\uDCD4-\\uDCD7\\uDCFC-\\uDCFF\\uDD28-\\uDD2F\\uDD64-\\uDDFF\\uDF37-\\uDF3F\\uDF56-\\uDF5F\\uDF68-\\uDFFF]|\\uD802[\\uDC06\\uDC07\\uDC09\\uDC36\\uDC39-\\uDC3B\\uDC3D\\uDC3E\\uDC56-\\uDC5F\\uDC77-\\uDC7F\\uDC9F-\\uDCDF\\uDCF3\\uDCF6-\\uDCFF\\uDD16-\\uDD1F\\uDD3A-\\uDD7F\\uDDB8-\\uDDBD\\uDDC0-\\uDDFF\\uDE04\\uDE07-\\uDE0B\\uDE14\\uDE18\\uDE36\\uDE37\\uDE3B-\\uDE3E\\uDE40-\\uDE5F\\uDE7D-\\uDE7F\\uDE9D-\\uDEBF\\uDEC8\\uDEE7-\\uDEFF\\uDF36-\\uDF3F\\uDF56-\\uDF5F\\uDF73-\\uDF7F\\uDF92-\\uDFFF]|\\uD803[\\uDC49-\\uDC7F\\uDCB3-\\uDCBF\\uDCF3-\\uDCFF\\uDD28-\\uDD2F\\uDD3A-\\uDE7F\\uDEAA\\uDEAD-\\uDEAF\\uDEB2-\\uDEFF\\uDF1D-\\uDF26\\uDF28-\\uDF2F\\uDF51-\\uDFAF\\uDFC5-\\uDFDF\\uDFF7-\\uDFFF]|\\uD804[\\uDC47-\\uDC65\\uDC70-\\uDC7E\\uDCBB-\\uDCCF\\uDCE9-\\uDCEF\\uDCFA-\\uDCFF\\uDD35\\uDD40-\\uDD43\\uDD48-\\uDD4F\\uDD74\\uDD75\\uDD77-\\uDD7F\\uDDC5-\\uDDC8\\uDDCD\\uDDDB\\uDDDD-\\uDDFF\\uDE12\\uDE38-\\uDE3D\\uDE3F-\\uDE7F\\uDE87\\uDE89\\uDE8E\\uDE9E\\uDEA9-\\uDEAF\\uDEEB-\\uDEEF\\uDEFA-\\uDEFF\\uDF04\\uDF0D\\uDF0E\\uDF11\\uDF12\\uDF29\\uDF31\\uDF34\\uDF3A\\uDF45\\uDF46\\uDF49\\uDF4A\\uDF4E\\uDF4F\\uDF51-\\uDF56\\uDF58-\\uDF5C\\uDF64\\uDF65\\uDF6D-\\uDF6F\\uDF75-\\uDFFF]|\\uD805[\\uDC4B-\\uDC4F\\uDC5A-\\uDC5D\\uDC62-\\uDC7F\\uDCC6\\uDCC8-\\uDCCF\\uDCDA-\\uDD7F\\uDDB6\\uDDB7\\uDDC1-\\uDDD7\\uDDDE-\\uDDFF\\uDE41-\\uDE43\\uDE45-\\uDE4F\\uDE5A-\\uDE7F\\uDEB9-\\uDEBF\\uDECA-\\uDEFF\\uDF1B\\uDF1C\\uDF2C-\\uDF2F\\uDF3A-\\uDFFF]|\\uD806[\\uDC3B-\\uDC9F\\uDCEA-\\uDCFE\\uDD07\\uDD08\\uDD0A\\uDD0B\\uDD14\\uDD17\\uDD36\\uDD39\\uDD3A\\uDD44-\\uDD4F\\uDD5A-\\uDD9F\\uDDA8\\uDDA9\\uDDD8\\uDDD9\\uDDE2\\uDDE5-\\uDDFF\\uDE3F-\\uDE46\\uDE48-\\uDE4F\\uDE9A-\\uDE9C\\uDE9E-\\uDEBF\\uDEF9-\\uDFFF]|\\uD807[\\uDC09\\uDC37\\uDC41-\\uDC4F\\uDC5A-\\uDC71\\uDC90\\uDC91\\uDCA8\\uDCB7-\\uDCFF\\uDD07\\uDD0A\\uDD37-\\uDD39\\uDD3B\\uDD3E\\uDD48-\\uDD4F\\uDD5A-\\uDD5F\\uDD66\\uDD69\\uDD8F\\uDD92\\uDD99-\\uDD9F\\uDDAA-\\uDEDF\\uDEF7-\\uDFAF\\uDFB1-\\uDFFF]|\\uD808[\\uDF9A-\\uDFFF]|\\uD809[\\uDC6F-\\uDC7F\\uDD44-\\uDFFF]|[\\uD80A\\uD80B\\uD80E-\\uD810\\uD812-\\uD819\\uD824-\\uD82B\\uD82D\\uD82E\\uD830-\\uD833\\uD837\\uD839\\uD83D\\uD83F\\uD87B-\\uD87D\\uD87F\\uD885-\\uDB3F\\uDB41-\\uDBFF][\\uDC00-\\uDFFF]|\\uD80D[\\uDC2F-\\uDFFF]|\\uD811[\\uDE47-\\uDFFF]|\\uD81A[\\uDE39-\\uDE3F\\uDE5F\\uDE6A-\\uDECF\\uDEEE\\uDEEF\\uDEF5-\\uDEFF\\uDF37-\\uDF3F\\uDF44-\\uDF4F\\uDF5A-\\uDF62\\uDF78-\\uDF7C\\uDF90-\\uDFFF]|\\uD81B[\\uDC00-\\uDE3F\\uDE80-\\uDEFF\\uDF4B-\\uDF4E\\uDF88-\\uDF8E\\uDFA0-\\uDFDF\\uDFE2\\uDFE5-\\uDFEF\\uDFF2-\\uDFFF]|\\uD821[\\uDFF8-\\uDFFF]|\\uD823[\\uDCD6-\\uDCFF\\uDD09-\\uDFFF]|\\uD82C[\\uDD1F-\\uDD4F\\uDD53-\\uDD63\\uDD68-\\uDD6F\\uDEFC-\\uDFFF]|\\uD82F[\\uDC6B-\\uDC6F\\uDC7D-\\uDC7F\\uDC89-\\uDC8F\\uDC9A-\\uDC9C\\uDC9F-\\uDFFF]|\\uD834[\\uDC00-\\uDD64\\uDD6A-\\uDD6C\\uDD73-\\uDD7A\\uDD83\\uDD84\\uDD8C-\\uDDA9\\uDDAE-\\uDE41\\uDE45-\\uDFFF]|\\uD835[\\uDC55\\uDC9D\\uDCA0\\uDCA1\\uDCA3\\uDCA4\\uDCA7\\uDCA8\\uDCAD\\uDCBA\\uDCBC\\uDCC4\\uDD06\\uDD0B\\uDD0C\\uDD15\\uDD1D\\uDD3A\\uDD3F\\uDD45\\uDD47-\\uDD49\\uDD51\\uDEA6\\uDEA7\\uDEC1\\uDEDB\\uDEFB\\uDF15\\uDF35\\uDF4F\\uDF6F\\uDF89\\uDFA9\\uDFC3\\uDFCC\\uDFCD]|\\uD836[\\uDC00-\\uDDFF\\uDE37-\\uDE3A\\uDE6D-\\uDE74\\uDE76-\\uDE83\\uDE85-\\uDE9A\\uDEA0\\uDEB0-\\uDFFF]|\\uD838[\\uDC07\\uDC19\\uDC1A\\uDC22\\uDC25\\uDC2B-\\uDCFF\\uDD2D-\\uDD2F\\uDD3E\\uDD3F\\uDD4A-\\uDD4D\\uDD4F-\\uDEBF\\uDEFA-\\uDFFF]|\\uD83A[\\uDCC5-\\uDCCF\\uDCD7-\\uDCFF\\uDD4C-\\uDD4F\\uDD5A-\\uDFFF]|\\uD83B[\\uDC00-\\uDDFF\\uDE04\\uDE20\\uDE23\\uDE25\\uDE26\\uDE28\\uDE33\\uDE38\\uDE3A\\uDE3C-\\uDE41\\uDE43-\\uDE46\\uDE48\\uDE4A\\uDE4C\\uDE50\\uDE53\\uDE55\\uDE56\\uDE58\\uDE5A\\uDE5C\\uDE5E\\uDE60\\uDE63\\uDE65\\uDE66\\uDE6B\\uDE73\\uDE78\\uDE7D\\uDE7F\\uDE8A\\uDE9C-\\uDEA0\\uDEA4\\uDEAA\\uDEBC-\\uDFFF]|\\uD83C[\\uDC00-\\uDD2F\\uDD4A-\\uDD4F\\uDD6A-\\uDD6F\\uDD8A-\\uDFFF]|\\uD83E[\\uDC00-\\uDFEF\\uDFFA-\\uDFFF]|\\uD869[\\uDEDE-\\uDEFF]|\\uD86D[\\uDF35-\\uDF3F]|\\uD86E[\\uDC1E\\uDC1F]|\\uD873[\\uDEA2-\\uDEAF]|\\uD87A[\\uDFE1-\\uDFFF]|\\uD87E[\\uDE1E-\\uDFFF]|\\uD884[\\uDF4B-\\uDFFF]|\\uDB40[\\uDC00-\\uDCFF\\uDDF0-\\uDFFF]/g,qt=Object.hasOwnProperty;function tt(e,n){return typeof e!="string"?"":(n||(e=e.toLowerCase()),e.replace(nt,"").replace(/ /g,"-"))}function Ve(e){let n=K(ut(e,"index"),!0);return n.length===0?"/":n}function rt(e,n){e=K(e);let t=Je(e),u=e.replace(new RegExp(t+"$"),""),r=n||[".md",".html",void 0].includes(t)?"":t,l=at(u);Y(l,"_index")&&(l=l.replace(/_index$/,"index"));let o=l.split("/");return o.length>=2&&o[o.length-1]===o[o.length-2]&&(o[o.length-1]="index",l=o.join("/")),l+(r??"")}function ie(...e){if(e.length===0)return"";let n=e.filter(r=>r!==""&&r!=="/").map(r=>K(r)).join("/"),t=e[0],u=e[e.length-1];return t?.startsWith("/")&&(n="/"+n),u?.endsWith("/")&&(n=n+"/"),n}function Y(e,n){return e===n||e.endsWith("/"+n)}function ut(e,n){return Y(e,n)&&(e=e.slice(0,-n.length)),e}function K(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Je(e){return e.match(/\\.[A-Za-z0-9]+$/)?.[0]}function re(e){return e.endsWith("/")||Y(e,"index")||Y(e,"index.md")||Y(e,"index.html")}function Qe(e){let n=e.split("/").filter(t=>t!=="").slice(0,-1).map(t=>"..").join("/");return n.length===0&&(n="."),n}function ot(e,n){return ie(Qe(e),Ve(n))}function lt(e){return tt(e)}function Ze(e){let[n,t]=e.split("#",2);if(n.endsWith(".pdf"))return[n,t===void 0?"":`#${t}`];if(t===void 0)return[n,""];let u=t.startsWith("^")?t.slice(1):t,r="#"+lt(u);return[n,r]}function en(e){let[n,t]=Ze(decodeURI(e)),u=n.split("/").filter(i=>i.length>0),r=u.filter(He).join("/"),l=u.filter(i=>!He(i)&&i!=="").join("/"),o=rt(l),s=Ve(o),d=re(n)||re(o),a=ie(K(r),K(s)),f=d?"/":"";return st(a)+f+t}function _e(e,n,t){let u=en(n);if(t.strategy==="relative")return it(e,n)??u;{let r=!Y(e,"index")&&t.allSlugs.includes(`${e}/index`)?`${e}/index`:e,l=re(u)?"/":"",o=K(u.slice(1)),[s,d]=Ze(o);if(t.strategy==="shortest"){let a=s.includes("/"),f=re(u),p=t.allSlugs.filter(i=>{if(a){if(i===s||i.endsWith("/"+s))return!0;if(f){let A=s+"/index";return i===A||i.endsWith("/"+A)}return!1}let _=i.split("/").at(-1);return s===_});if(p.length===0&&!a&&(p=t.allSlugs.filter(i=>{let D=i.split("/");return D.at(-1)==="index"&&D.at(-2)===s})),p.length===1){let i=p[0];return ot(r,i)+d}}return ie(Qe(r),o)+l}}function it(e,n){let t;try{t=decodeURI(n)}catch{return}let u=t.indexOf("#"),r=u===-1?t:t.slice(0,u),l=u===-1?"":t.slice(u);if(r===""||r.endsWith("/")||r.startsWith("/"))return;let o=Je(r);if(![".md",".html",void 0].includes(o))return;let s=r.split("/"),d=s[s.length-1],a=ue(o?d.slice(0,-o.length):d);if(a==="index")return;let f=e.split("/").slice(0,-1);for(let p of s.slice(0,-1))if(!(p===""||p==="."))if(p===".."){if(f.length===0)return;f.pop()}else f.push(ue(p));if(!(f.length===0||f[f.length-1]!==a))return s[s.length-1]="index"+(o??""),en(encodeURI(s.join("/")+l))}function ue(e){return e.split("/").map(n=>n.replace(/\\s/g,"-").replace(/&/g,"-and-").replace(/%/g,"-percent").replace(/\\?/g,"").replace(/#/g,"").replace(/[<>:"|*]/g,"").toLowerCase()).join("/").replace(/\\/$/,"")}function at(e){return ue(e)}function He(e){return/^\\.{0,2}$/.test(e)}function st(e){return e===""&&(e="."),e.startsWith(".")||(e=ie(".",e)),e}var V=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};V.prototype.normal={};V.prototype.property={};V.prototype.space=void 0;function nn(e,n){let t={},u={};for(let r of e)Object.assign(t,r.property),Object.assign(u,r.normal);return new V(t,u,n)}function Ye(e){return e.toLowerCase()}var B=class{constructor(e,n){this.attribute=n,this.property=e}};B.prototype.attribute="";B.prototype.booleanish=!1;B.prototype.boolean=!1;B.prototype.commaOrSpaceSeparated=!1;B.prototype.commaSeparated=!1;B.prototype.defined=!1;B.prototype.mustUseProperty=!1;B.prototype.number=!1;B.prototype.overloadedBoolean=!1;B.prototype.property="";B.prototype.spaceSeparated=!1;B.prototype.space=void 0;var oe={};qn(oe,{boolean:()=>g,booleanish:()=>w,commaOrSpaceSeparated:()=>S,commaSeparated:()=>$,number:()=>c,overloadedBoolean:()=>Fe,spaceSeparated:()=>y});var ct=0,g=N(),w=N(),Fe=N(),c=N(),y=N(),$=N(),S=N();function N(){return 2**++ct}var ge=Object.keys(oe),tn=class extends B{constructor(e,n,t,u){let r=-1;if(super(e,n),Ke(this,"space",u),typeof t=="number")for(;++r<ge.length;){let l=ge[r];Ke(this,ge[r],(t&oe[l])===oe[l])}}};tn.prototype.defined=!0;function Ke(e,n,t){t&&(e[n]=t)}function G(e){let n={},t={};for(let[u,r]of Object.entries(e.properties)){let l=new tn(u,e.transform(e.attributes||{},u),r,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(l.mustUseProperty=!0),n[u]=l,t[Ye(u)]=u,t[Ye(l.attribute)]=u}return new V(n,t,e.space)}var rn=G({properties:{ariaActiveDescendant:null,ariaAtomic:w,ariaAutoComplete:null,ariaBusy:w,ariaChecked:w,ariaColCount:c,ariaColIndex:c,ariaColSpan:c,ariaControls:y,ariaCurrent:null,ariaDescribedBy:y,ariaDetails:null,ariaDisabled:w,ariaDropEffect:y,ariaErrorMessage:null,ariaExpanded:w,ariaFlowTo:y,ariaGrabbed:w,ariaHasPopup:null,ariaHidden:w,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:y,ariaLevel:c,ariaLive:null,ariaModal:w,ariaMultiLine:w,ariaMultiSelectable:w,ariaOrientation:null,ariaOwns:y,ariaPlaceholder:null,ariaPosInSet:c,ariaPressed:w,ariaReadOnly:w,ariaRelevant:null,ariaRequired:w,ariaRoleDescription:y,ariaRowCount:c,ariaRowIndex:c,ariaRowSpan:c,ariaSelected:w,ariaSetSize:c,ariaSort:null,ariaValueMax:c,ariaValueMin:c,ariaValueNow:c,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function un(e,n){return n in e?e[n]:n}function on(e,n){return un(e,n.toLowerCase())}var dt=G({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:$,acceptCharset:y,accessKey:y,action:null,allow:null,allowFullScreen:g,allowPaymentRequest:g,allowUserMedia:g,alpha:g,alt:null,as:null,async:g,autoCapitalize:null,autoComplete:y,autoFocus:g,autoPlay:g,blocking:y,capture:null,charSet:null,checked:g,cite:null,className:y,closedBy:null,colorSpace:null,cols:c,colSpan:c,command:null,commandFor:null,content:null,contentEditable:w,controls:g,controlsList:y,coords:c|$,crossOrigin:null,data:null,dateTime:null,decoding:null,default:g,defer:g,dir:null,dirName:null,disabled:g,download:Fe,draggable:w,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:g,formTarget:null,headers:y,height:c,hidden:Fe,high:c,href:null,hrefLang:null,htmlFor:y,httpEquiv:y,id:null,imageSizes:null,imageSrcSet:null,inert:g,inputMode:null,integrity:null,is:null,isMap:g,itemId:null,itemProp:y,itemRef:y,itemScope:g,itemType:y,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:g,low:c,manifest:null,max:null,maxLength:c,media:null,method:null,min:null,minLength:c,multiple:g,muted:g,name:null,nonce:null,noModule:g,noValidate:g,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:g,optimum:c,pattern:null,ping:y,placeholder:null,playsInline:g,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:g,referrerPolicy:null,rel:y,required:g,reversed:g,rows:c,rowSpan:c,sandbox:y,scope:null,scoped:g,seamless:g,selected:g,shadowRootClonable:g,shadowRootCustomElementRegistry:g,shadowRootDelegatesFocus:g,shadowRootMode:null,shadowRootSerializable:g,shape:null,size:c,sizes:null,slot:null,span:c,spellCheck:w,src:null,srcDoc:null,srcLang:null,srcSet:null,start:c,step:null,style:null,tabIndex:c,target:null,title:null,translate:null,type:null,typeMustMatch:g,useMap:null,value:w,width:c,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:y,axis:null,background:null,bgColor:null,border:c,borderColor:null,bottomMargin:c,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:g,declare:g,event:null,face:null,frame:null,frameBorder:null,hSpace:c,leftMargin:c,link:null,longDesc:null,lowSrc:null,marginHeight:c,marginWidth:c,noResize:g,noHref:g,noShade:g,noWrap:g,object:null,profile:null,prompt:null,rev:null,rightMargin:c,rules:null,scheme:null,scrolling:w,standby:null,summary:null,text:null,topMargin:c,valueType:null,version:null,vAlign:null,vLink:null,vSpace:c,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:g,disablePictureInPicture:g,disableRemotePlayback:g,exportParts:$,part:y,prefix:null,property:null,results:c,security:null,unselectable:null},space:"html",transform:on}),ft=G({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:S,accentHeight:c,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:c,amplitude:c,arabicForm:null,ascent:c,attributeName:null,attributeType:null,azimuth:c,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:c,by:null,calcMode:null,capHeight:c,className:y,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:c,diffuseConstant:c,direction:null,display:null,dur:null,divisor:c,dominantBaseline:null,download:g,dx:null,dy:null,edgeMode:null,editable:null,elevation:c,enableBackground:null,end:null,event:null,exponent:c,externalResourcesRequired:null,fill:null,fillOpacity:c,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:$,g2:$,glyphName:$,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:c,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:c,horizOriginX:c,horizOriginY:c,id:null,ideographic:c,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:c,k:c,k1:c,k2:c,k3:c,k4:c,kernelMatrix:S,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:c,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:c,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:c,overlineThickness:c,paintOrder:null,panose1:null,path:null,pathLength:c,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:y,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:c,pointsAtY:c,pointsAtZ:c,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:S,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:S,rev:S,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:S,requiredFeatures:S,requiredFonts:S,requiredFormats:S,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:c,specularExponent:c,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:c,strikethroughThickness:c,string:null,stroke:null,strokeDashArray:S,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:c,strokeOpacity:c,strokeWidth:null,style:null,surfaceScale:c,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:S,tabIndex:c,tableValues:null,target:null,targetX:c,targetY:c,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:S,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:c,underlineThickness:c,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:c,values:null,vAlphabetic:c,vMathematical:c,vectorEffect:null,vHanging:c,vIdeographic:c,version:null,vertAdvY:c,vertOriginX:c,vertOriginY:c,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:c,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:un}),ln=G({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),an=G({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:on}),sn=G({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var Xt=nn([rn,dt,ln,an,sn],"html"),Vt=nn([rn,ft,ln,an,sn],"svg");var Jt=Vn(et()),Qt=pt("start");function pt(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function Dt(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?Ge(e.position):"start"in e||"end"in e?Ge(e):"line"in e||"column"in e?me(e):""}function me(e){return qe(e&&e.line)+":"+qe(e&&e.column)}function Ge(e){return me(e&&e.start)+"-"+me(e&&e.end)}function qe(e){return e&&typeof e=="number"?e:1}var P=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",r={},l=!1;if(n&&("line"in n&&"column"in n?r={place:n}:"start"in n&&"end"in n?r={place:n}:"type"in n?r={ancestors:[n],place:n.position}:r={...n}),typeof e=="string"?u=e:!r.cause&&e&&(l=!0,u=e.message,r.cause=e),!r.ruleId&&!r.source&&typeof t=="string"){let s=t.indexOf(":");s===-1?r.ruleId=t:(r.source=t.slice(0,s),r.ruleId=t.slice(s+1))}if(!r.place&&r.ancestors&&r.ancestors){let s=r.ancestors[r.ancestors.length-1];s&&(r.place=s.position)}let o=r.place&&"start"in r.place?r.place.start:r.place;this.ancestors=r.ancestors||void 0,this.cause=r.cause||void 0,this.column=o?o.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=o?o.line:void 0,this.name=Dt(r.place)||"1:1",this.place=r.place||void 0,this.reason=this.message,this.ruleId=r.ruleId||void 0,this.source=r.source||void 0,this.stack=l&&r.cause&&typeof r.cause.stack=="string"?r.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};P.prototype.file="";P.prototype.name="";P.prototype.reason="";P.prototype.message="";P.prototype.stack="";P.prototype.column=void 0;P.prototype.line=void 0;P.prototype.ancestors=void 0;P.prototype.cause=void 0;P.prototype.fatal=void 0;P.prototype.place=void 0;P.prototype.ruleId=void 0;P.prototype.source=void 0;var Zt={}.hasOwnProperty;function cn(e){let n=[],t="",u=0,r=()=>{t.length>0&&(n.push({kind:"text",value:t}),t="")};for(;u<e.length;){if(e.startsWith("[[",u)){let l=e.indexOf("]]",u+2);if(l===-1){t+=e.slice(u),u=e.length;break}let o=ht(e.slice(u+2,l));if(o===null){t+=e.slice(u,l+2),u=l+2;continue}r(),n.push(o),u=l+2;continue}t+=e.charAt(u),u++}return r(),n}function ht(e){let n=e.indexOf("|"),t=n===-1?e:e.slice(0,n),u=n===-1?void 0:e.slice(n+1),r=t.indexOf("#"),l=r===-1?t:t.slice(0,r),o=r===-1?void 0:t.slice(r+1),s=l.trim();if(s.length===0)return null;let d=u===void 0?void 0:u.trim(),a=o===void 0?void 0:o.trim();return{kind:"link",slug:s,...a!==void 0&&a.length>0?{anchor:a}:{},...d!==void 0&&d.length>0?{label:d}:{}}}function gt(e){let t=e.split("/").filter(u=>u.length>0).length-1;return t<=0?".":Array(t).fill("..").join("/")}function dn(e){let n=e.split("#")[0]??e;return(n.split("/").filter(r=>r.length>0).at(-1)??n).replace(/-/g," ")}function Ft(e,n){let t=Object.keys(e),u={strategy:"shortest",allSlugs:t},r=new Map;for(let l of t){let o=_e(n,l,u).split("#")[0]??"";r.set(o,l)}return{options:u,hrefToSlug:r}}function fn(e,n,t){let u=Ft(e,n);return{resolve(r){let l=[];for(let o of cn(r)){if(o.kind==="text"){l.push({kind:"text",value:o.value});continue}let s=_e(n,o.slug,u.options),d=u.hrefToSlug.get(s.split("#")[0]??s);if(d===void 0){t?.(o.slug),l.push({kind:"text",value:o.label??dn(o.slug)});continue}let a=e[d]?.title;l.push({kind:"link",slug:d,...o.anchor!==void 0?{anchor:o.anchor}:{},label:o.label??(a!==void 0&&a.length>0?a:dn(o.slug)),href:`${s}${o.anchor?`#${o.anchor}`:""}`})}return l}}}function pn(e,n){let t=[];for(let u of e.resolve(n))u.kind==="link"&&t.push(u.slug);return t}function mt(e,n){let t=gt(e);return`${t==="."?"./":`${t}/`}static/${encodeURIComponent(n)}`}function ve(e,n,t){return new URL(mt(e,n),t).href}function Ce(e){let n=new URL(e.toString()),t=new URL(".",n);return new URL("..",t).href}function Ee(e,n){let t=new URL(e.toString()),u=new URL(n.toString()),r=u.pathname.endsWith("/")?u.pathname:`${u.pathname}/`,l=t.pathname;if(!l.startsWith(r))return"";let o=l.slice(r.length);if(o.endsWith("/index.html")&&(o=o.slice(0,-10)),o.endsWith("/")&&(o=o.slice(0,-1)),o==="")return"index";try{o=decodeURI(o)}catch{}return o.endsWith(".html")&&(o=o.slice(0,-5)),o.endsWith("/index")&&(o=`${o.slice(0,-6)}index`),o}function Dn(e,n,t){let u=Ce(e),r=Ee(t,u)||"index";return ve(r,n,t)}function yt(e){let n=typeof e=="number"?e:e.getTime();return Math.floor(n/864e5)}function hn(e){if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(e))return;let n=Date.parse(`${e}T00:00:00.000Z`);if(!(Number.isNaN(n)||new Date(n).toISOString().slice(0,10)!==e))return Math.floor(n/864e5)}function _t(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return n>>>0}function vt(e,n){let t=_t(n);return t=Math.imul(t^e,2246822507)>>>0,t=Math.imul(t^t>>>16,3266489909)>>>0,(t^t>>>13)>>>0}function Ct(e){let n=e>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Et=(e,n,t)=>{let u=e[n],r=e[t];if(u===void 0||r===void 0)throw new Error(`Fisher-Yates index out of bounds: ${n}, ${t}`);e[n]=u,e[t]=r};function At(e,n){let t=e.slice();for(let u=t.length-1;u>0;u--){let r=Math.floor(n()*(u+1));Et(t,u,r)}return t}function xt(e){return[...e].sort((n,t)=>n.id<t.id?-1:n.id>t.id?1:0)}function wt(e,n,t){return`${e}:${n}:${t}`}function kt(e,n,t,u){let r=wt(n,e.length,t),l=u.get(r);if(l!==void 0)return l;let o=At(e,Ct(vt(n,t)));return u.set(r,o),o}function gn(e){let n=yt(e.now),t=e.sourcesLoaded??!0,u=xt(e.facts.filter(i=>!i.hidden&&(i.fromDay===void 0||n>=i.fromDay))),r=u.length;if(r===0)return{day:n,facts:[],eligibleCount:0,perDay:0,cycle:0,slot:0,daysPerCycle:0,deck:[],sourcesLoaded:t};let l=Math.min(e.factsPerDay,r),o=Math.floor(r/l),s=Math.floor(n/o),d=(n%o+o)%o,a=e.deckCache??new Map,f=kt(u,s,e.seedSalt??"",a),p=f.slice(d*l,(d+1)*l);return{day:n,facts:p,eligibleCount:r,perDay:l,cycle:s,slot:d,daysPerCycle:o,deck:f,sourcesLoaded:t}}var bt="[did-you-know]";function U(e){console.warn(`${bt} ${e}`)}function Ae(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function St(e){return e===null?"null":Array.isArray(e)?"array":typeof e}function Fn(e,n){if(!Array.isArray(e))return U(`${n}: expected a JSON array of facts, got ${St(e)}`),{facts:[],ok:!1};let t=new Set,u=[];return e.forEach((r,l)=>{let o=`${n}#${l}`;if(!Ae(r)){U(`${o}: skipping entry, expected an object`);return}let s=r.id;if(typeof s!="string"||s.trim().length===0){U(`${o}: skipping entry, "id" must be a non-empty string`);return}let d=s.trim(),a=r.text;if(typeof a!="string"||a.trim().length===0){U(`${o} (id "${d}"): skipping entry, "text" must be a non-empty string`);return}if(r.hidden!==void 0&&typeof r.hidden!="boolean"){U(`${o} (id "${d}"): skipping entry, "hidden" must be a boolean when present`);return}let f;if(r.from!==void 0){if(typeof r.from!="string"){U(`${o} (id "${d}"): skipping entry, "from" must be an ISO date string YYYY-MM-DD`);return}let p=hn(r.from);if(p===void 0){U(`${o} (id "${d}"): skipping entry, "from" is not a valid UTC date (YYYY-MM-DD)`);return}f=p}if(t.has(d)){U(`${o} (id "${d}"): duplicate id, keeping the first occurrence`);return}t.add(d),u.push({id:d,text:a,...r.hidden===void 0?{}:{hidden:r.hidden},...f===void 0?{}:{fromDay:f}})}),{facts:u,ok:!0}}function mn(e){let n=new Map,t=[];for(let u of e)for(let r of u.facts){let l=n.get(r.id);if(l!==void 0){U(`duplicate id "${r.id}": keeping the first entry from "${l}", ignoring "${u.source}"`);continue}n.set(r.id,u.source),t.push(r)}return t}function Bt(e){return e.length>0&&e!=="."&&e!==".."&&!e.includes("/")&&!e.includes("\\\\")&&!e.includes("\\0")}function yn(e){return e instanceof Error?e.message:String(e)}function Pt(e){return yn(e).includes("Failed to construct \'URL\'")}async function _n(e,n,t=fetch){let u=await Promise.all(e.map(async o=>{if(!Bt(o))return console.warn(`[did-you-know] Ignoring invalid source name "${o}" (use a single file name without paths)`),{source:o,facts:[],ok:!1};let s;try{s=n(o)}catch{return{source:o,facts:[],ok:!1}}try{let d=await t(s,{cache:"no-cache"});if(!d.ok)throw new Error(`HTTP ${d.status}${d.statusText?` ${d.statusText}`:""}`);let a=await d.json(),f=Fn(a,o);return{source:o,facts:f.facts,ok:f.ok}}catch(d){return Pt(d)?{source:o,facts:[],ok:!1}:(console.warn(`[did-you-know] Could not load facts from "${o}": ${yn(d)}`),{source:o,facts:[],ok:!1})}})),r=u.some(o=>o.ok);return{facts:mn(u.map(o=>({source:o.source,facts:o.facts}))),ok:r}}function vn(e,n){return t=>ve(e,t,n)}function Cn(e,n){return t=>Dn(e,t,n)}var ae="index";function Rt(e){if(typeof e!="object"||e===null||Array.isArray(e)||!Ae(e))return!1;let{slug:n,title:t,links:u}=e;return typeof n=="string"&&typeof t=="string"&&Array.isArray(u)&&u.every(r=>typeof r=="string")}function En(e){return typeof e!="object"||e===null||Array.isArray(e)?!1:Object.values(e).every(n=>Rt(n))}function Lt(e){let n=new Set,t=[];for(let u of e)n.has(u)||(n.add(u),t.push(u));return t}function An(e,n,t,u){try{let r=e[ae];if(r===void 0)return console.warn(`[did-you-know] No "${ae}" entry in the content index; leaving graph links unchanged`),e;if(!Array.isArray(r.links))return console.warn("[did-you-know] Index entry has no links array; leaving graph links unchanged"),e;let l=fn(e,ae),o=new Set,s=[];for(let p of n.facts){let i=[...new Set(pn(l,p.text))].filter(D=>D!==ae);s.push(i);for(let D of i)o.add(D)}let d=new Set([r]);if(t.linkFactsTogether)for(let p of s)for(let i of p){let D=e[i];D!==void 0&&d.add(D)}for(let p of d)u.has(p)||u.set(p,p.links);let a=new Map;for(let p of d)a.set(p,new Set);for(let p of o)a.get(r)?.add(p);if(t.linkFactsTogether)for(let p of s){let i=[...new Set(p)];for(let D of i){let _=e[D];if(_===void 0)continue;let A=a.get(_);if(A!==void 0)for(let C of i)C!==D&&A.add(C)}}let f=new Map;for(let p of d){let i=u.get(p)??[];f.set(p,Lt([...i,...a.get(p)??[]]))}for(let[p,i]of f)p.links=i;return e}catch(r){return console.warn(`[did-you-know] Failed to patch the content index: ${r instanceof Error?r.message:String(r)}`),e}}var xn={sources:["did-you-know.json"],factsPerDay:5,seedSalt:"",linkFactsTogether:!1};function wn(){let e=window.__didYouKnow;if(e!==void 0)return e;let n={selection:null,patchedData:null,baseLinks:new WeakMap,warnedSlugs:new Set,deckCache:new Map,factsOk:!1,interceptorInstalled:!1,patchedPromises:new WeakSet,bound:!1,onNav:null,onPrenav:null};return window.__didYouKnow=n,n}function kn(){let e=window.__didYouKnowOptions;return e===void 0?(console.warn("[did-you-know] Embedded options missing; using defaults."),xn):e}function bn(){let e=document.body?.dataset.slug;if(typeof e=="string"&&e.length>0)return e;if(typeof window.quartzStaticUrl=="string"&&window.quartzStaticUrl.length>0){let n=Ce(`${window.quartzStaticUrl}contentIndex.json`),t=Ee(window.location.href,n);if(t.length>0)return t}return""}function Sn(e,n){if(n.interceptorInstalled)return;n.interceptorInstalled=!0;let t=window.fetch.bind(window);window.fetch=((u,r)=>{let l=Tt(u);return Mt(l)?t(u,r).then(async o=>{if(!o.ok)return o;try{let s=await o.clone().json(),d=await Ot(s,e,n,l);return d===null?o:Ut(o,d)}catch(s){return console.warn(`[did-you-know] Could not patch the content index: ${Bn(s)}`),o}}):t(u,r)})}function Tt(e){return typeof e=="string"?e:e instanceof URL?e.href:e.url}function Mt(e){try{return new URL(e,window.location.href).pathname.endsWith("/static/contentIndex.json")}catch{return!1}}function Ut(e,n){let t=new Headers(e.headers);return t.set("Content-Type","application/json"),t.delete("Content-Encoding"),t.delete("Content-Length"),new Response(JSON.stringify(n),{status:e.status,statusText:e.statusText,headers:t})}function Bn(e){return e instanceof Error?e.message:String(e)}function It(e,n,t){if(n.selection!==null)return n.selection;let u=t!==void 0?Cn(t,window.location.href):vn(bn()||"index",window.location.href),r=_n(e.sources,u,fetch).then(l=>(n.factsOk=l.ok,gn({facts:l.facts,now:Date.now(),factsPerDay:e.factsPerDay,seedSalt:e.seedSalt,sourcesLoaded:l.ok,deckCache:n.deckCache})));return n.selection=r,r}async function Ot(e,n,t,u){try{if(!En(e))return console.warn("[did-you-know] contentIndex.json has an unexpected shape; leaving it untouched"),null;let r=await It(n,t,u);if(!r.sourcesLoaded)return null;let l=An(e,r,n,t.baseLinks);return t.patchedData=l,l}catch(r){return console.warn(`[did-you-know] Could not patch the content index: ${Bn(r)}`),null}}Sn(kn(),wn());\n';

// src/components/scripts/client.inline.ts
var client_inline_default = 'var Ne,v,$e,Hn,O,Ie,We,ze,fe,Q,X,He,ge,De,he,Yn,Ye={},ee=[],Kn=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,te=Array.isArray;function M(e,n){for(var t in n)e[t]=n[t];return e}function Fe(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function pe(e,n,t,u,r){var l={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++$e,__i:-1,__u:0};return r==null&&v.vnode!=null&&v.vnode(l),l}function H(e){return e.children}function Z(e,n){this.props=e,this.context=n}function z(e,n){if(n==null)return e.__?z(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?z(e):null}function Gn(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],r=[],l=M({},n);l.__v=n.__v+1,v.vnode&&v.vnode(l),Xe(e.__P,l,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??z(n),!!(32&n.__u),r),l.__v=n.__v,l.__.__k[l.__i]=l,Vn(u,l,r),n.__e=n.__=null,l.__e!=t&&Ke(l)}}function Ke(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Ke(e)}function Ue(e){(!e.__d&&(e.__d=!0)&&O.push(e)&&!ne.__r++||Ie!=v.debounceRendering)&&((Ie=v.debounceRendering)||We)(ne)}function ne(){try{for(var e,n=1;O.length;)O.length>n&&O.sort(ze),e=O.shift(),n=O.length,Gn(e)}finally{O.length=ne.__r=0}}function Ge(e,n,t,u,r,l,o,s,d,a,f){var p,i,D,_,A,C,E,h=u&&u.__k||ee,x=n.length;for(d=qn(t,n,h,d,x),p=0;p<x;p++)(D=t.__k[p])!=null&&(i=D.__i!=-1&&h[D.__i]||Ye,D.__i=p,C=Xe(e,D,i,r,l,o,s,d,a,f),_=D.__e,D.ref&&i.ref!=D.ref&&(i.ref&&me(i.ref,null,D),f.push(D.ref,D.__c||_,D)),A==null&&_!=null&&(A=_),(E=!!(4&D.__u))||i.__k===D.__k?(d=qe(D,d,e,E),E&&i.__e&&(i.__e=null)):typeof D.type=="function"&&C!==void 0?d=C:_&&(d=_.nextSibling),D.__u&=-7);return t.__e=A,d}function qn(e,n,t,u,r){var l,o,s,d,a,f=t.length,p=f,i=0;for(e.__k=new Array(r),l=0;l<r;l++)(o=n[l])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o=="string"||typeof o=="number"||typeof o=="bigint"||o.constructor==String?o=e.__k[l]=pe(null,o,null,null,null):te(o)?o=e.__k[l]=pe(H,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=e.__k[l]=pe(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):e.__k[l]=o,d=l+i,o.__=e,o.__b=e.__b+1,s=null,(a=o.__i=Xn(o,t,d,p))!=-1&&(p--,(s=t[a])&&(s.__u|=2)),s==null||s.__v==null?(a==-1&&(r>f?i--:r<f&&i++),typeof o.type!="function"&&(o.__u|=4)):a!=d&&(a==d-1?i--:a==d+1?i++:(a>d?i--:i++,o.__u|=4))):e.__k[l]=null;if(p)for(l=0;l<f;l++)(s=t[l])!=null&&(2&s.__u)==0&&(s.__e==u&&(u=z(s)),Qe(s,s));return u}function qe(e,n,t,u){var r,l;if(typeof e.type=="function"){for(r=e.__k,l=0;r&&l<r.length;l++)r[l]&&(r[l].__=e,n=qe(r[l],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=z(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Xn(e,n,t,u){var r,l,o,s=e.key,d=e.type,a=n[t],f=a!=null&&(2&a.__u)==0;if(a===null&&s==null||f&&s==a.key&&d==a.type)return t;if(u>(f?1:0)){for(r=t-1,l=t+1;r>=0||l<n.length;)if((a=n[o=r>=0?r--:l++])!=null&&(2&a.__u)==0&&s==a.key&&d==a.type)return o}return-1}function Oe(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||Kn.test(n)?t:t+"px"}function J(e,n,t,u,r){var l,o;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||Oe(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||Oe(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")l=n!=(n=n.replace(He,"$1")),o=n.toLowerCase(),n=o in e||n=="onFocusOut"||n=="onFocusIn"?o.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+l]=t,t?u?t[X]=u[X]:(t[X]=ge,e.addEventListener(n,l?he:De,l)):e.removeEventListener(n,l?he:De,l);else{if(r=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function je(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[Q]==null)n[Q]=ge++;else if(n[Q]<t[X])return;return t(v.event?v.event(n):n)}}}function Xe(e,n,t,u,r,l,o,s,d,a){var f,p,i,D,_,A,C,E,h,x,R,k,U,q,j,W,b=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(d=!!(32&t.__u),l=[s=n.__e=t.__e]),(f=v.__b)&&f(n);e:if(typeof b=="function"){p=o.length;try{if(h=n.props,x=b.prototype&&b.prototype.render,R=(f=b.contextType)&&u[f.__c],k=f?R?R.props.value:f.__:u,t.__c?E=(i=n.__c=t.__c).__=i.__E:(x?n.__c=i=new b(h,k):(n.__c=i=new Z(h,k),i.constructor=b,i.render=Qn),R&&R.sub(i),i.state||(i.state={}),i.__n=u,D=i.__d=!0,i.__h=[],i._sb=[]),x&&i.__s==null&&(i.__s=i.state),x&&b.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=M({},i.__s)),M(i.__s,b.getDerivedStateFromProps(h,i.__s))),_=i.props,A=i.state,i.__v=n,D)x&&b.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),x&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(x&&b.getDerivedStateFromProps==null&&h!==_&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(h,k),n.__v==t.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(h,i.__s,k)===!1){n.__v!=t.__v&&(i.props=h,i.state=i.__s,i.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(T){T&&(T.__=n)}),ee.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&o.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(h,i.__s,k),x&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(_,A,C)})}if(i.context=k,i.props=h,i.__P=e,i.__e=!1,U=v.__r,q=0,x)i.state=i.__s,i.__d=!1,U&&U(n),f=i.render(i.props,i.state,i.context),ee.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,U&&U(n),f=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++q<25);i.state=i.__s,i.getChildContext!=null&&(u=M(M({},u),i.getChildContext())),x&&!D&&i.getSnapshotBeforeUpdate!=null&&(C=i.getSnapshotBeforeUpdate(_,A)),j=f!=null&&f.type===H&&f.key==null?Je(f.props.children):f,s=Ge(e,te(j)?j:[j],n,t,u,r,l,o,s,d,a),i.base=n.__e,n.__u&=-161,i.__h.length&&o.push(i),E&&(i.__E=i.__=null)}catch(T){if(o.length=p,n.__v=null,d||l!=null){if(T.then){for(n.__u|=d?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;l!=null&&(l[l.indexOf(s)]=null),n.__e=s}else if(l!=null)for(W=l.length;W--;)Fe(l[W])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),T.then||Ve(n),v.__e(T,n,t)}}else l==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):s=n.__e=Jn(t.__e,n,t,u,r,l,o,d,a);return(f=v.diffed)&&f(n),128&n.__u?void 0:s}function Ve(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ve))}function Vn(e,n,t){for(var u=0;u<t.length;u++)me(t[u],t[++u],t[++u]);v.__c&&v.__c(n,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(l){l.call(r)})}catch(l){v.__e(l,r.__v)}})}function Je(e){return typeof e!="object"||e==null||e.__b>0?e:te(e)?e.map(Je):e.constructor!==void 0?null:M({},e)}function Jn(e,n,t,u,r,l,o,s,d){var a,f,p,i,D,_,A,C=t.props||Ye,E=n.props,h=n.type;if(h=="svg"?r="http://www.w3.org/2000/svg":h=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),l!=null){for(a=0;a<l.length;a++)if((D=l[a])&&"setAttribute"in D==!!h&&(h?D.localName==h:D.nodeType==3)){e=D,l[a]=null;break}}if(e==null){if(h==null)return document.createTextNode(E);e=document.createElementNS(r,h,E.is&&E),s&&(v.__m&&v.__m(n,l),s=!1),l=null}if(h==null)C===E||s&&e.data==E||(e.data=E);else{if(l=h=="textarea"&&E.defaultValue!=null?null:l&&Ne.call(e.childNodes),!s&&l!=null)for(C={},a=0;a<e.attributes.length;a++)C[(D=e.attributes[a]).name]=D.value;for(a in C)D=C[a],a=="dangerouslySetInnerHTML"?p=D:a=="children"||a in E||a=="value"&&"defaultValue"in E||a=="checked"&&"defaultChecked"in E||J(e,a,null,D,r);for(a in E)D=E[a],a=="children"?i=D:a=="dangerouslySetInnerHTML"?f=D:a=="value"?_=D:a=="checked"?A=D:s&&typeof D!="function"||C[a]===D||J(e,a,D,C[a],r);if(f)s||p&&(f.__html==p.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),n.__k=[];else if(p&&(e.innerHTML=""),Ge(n.type=="template"?e.content:e,te(i)?i:[i],n,t,u,h=="foreignObject"?"http://www.w3.org/1999/xhtml":r,l,o,l?l[0]:t.__k&&z(t,0),s,d),l!=null)for(a=l.length;a--;)Fe(l[a]);s&&h!="textarea"||(a="value",h=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[a]||h=="progress"&&!_||h=="option"&&_!=C[a])&&J(e,a,_,C[a],r),a="checked",A!=null&&A!=e[a]&&J(e,a,A,C[a],r))}return e}function me(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(r){v.__e(r,t)}}function Qe(e,n,t){var u,r;if(v.unmount&&v.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||me(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(l){v.__e(l,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(r=0;r<u.length;r++)u[r]&&Qe(u[r],n,t||typeof e.type!="function");t||Fe(e.__e),e.__c=e.__=e.__e=void 0}function Qn(e,n,t){return this.constructor(e,t)}Ne=ee.slice,v={__e:function(e,n,t,u){for(var r,l,o;n=n.__;)if((r=n.__c)&&!r.__)try{if((l=r.constructor)&&l.getDerivedStateFromError!=null&&(r.setState(l.getDerivedStateFromError(e)),o=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,u||{}),o=r.__d),o)return r.__E=r}catch(s){e=s}throw e}},$e=0,Hn=function(e){return e!=null&&e.constructor===void 0},Z.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=M({},this.state),typeof e=="function"&&(e=e(M({},t),this.props)),e&&M(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),Ue(this))},Z.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ue(this))},Z.prototype.render=H,O=[],We=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ze=function(e,n){return e.__v.__b-n.__v.__b},ne.__r=0,fe=Math.random().toString(8),Q="__d"+fe,X="__a"+fe,He=/(PointerCapture)$|Capture$/i,ge=0,De=je(!1),he=je(!0),Yn=0;var et=Object.create,Ce=Object.defineProperty,nt=Object.getOwnPropertyDescriptor,un=Object.getOwnPropertyNames,tt=Object.getPrototypeOf,rt=Object.prototype.hasOwnProperty,le=(e,n)=>function(){return n||(0,e[un(e)[0]])((n={exports:{}}).exports,n),n.exports},ut=(e,n)=>{for(var t in n)Ce(e,t,{get:n[t],enumerable:!0})},ot=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of un(n))!rt.call(e,r)&&r!==t&&Ce(e,r,{get:()=>n[r],enumerable:!(u=nt(n,r))||u.enumerable});return e},lt=(e,n,t)=>(t=e!=null?et(tt(e)):{},ot(Ce(t,"default",{value:e,enumerable:!0}),e)),it=le({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,r=/^\\s*/,l=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,o=/^:\\s*/,s=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,d=/^[;\\s]*/,a=/^\\s+|\\s+$/g,f=`\n`,p="/",i="*",D="",_="comment",A="declaration";function C(h,x){if(typeof h!="string")throw new TypeError("First argument must be a string");if(!h)return[];x=x||{};var R=1,k=1;function U(m){var F=m.match(u);F&&(R+=F.length);var L=m.lastIndexOf(f);k=~L?m.length-L:k+m.length}function q(){var m={line:R,column:k};return function(F){return F.position=new j(m),T(),F}}function j(m){this.start=m,this.end={line:R,column:k},this.source=x.source}j.prototype.content=h;function W(m){var F=new Error(x.source+":"+R+":"+k+": "+m);if(F.reason=m,F.filename=x.source,F.line=R,F.column=k,F.source=h,!x.silent)throw F}function b(m){var F=m.exec(h);if(F){var L=F[0];return U(L),h=h.slice(L.length),F}}function T(){b(r)}function Te(m){var F;for(m=m||[];F=Me();)F!==!1&&m.push(F);return m}function Me(){var m=q();if(!(p!=h.charAt(0)||i!=h.charAt(1))){for(var F=2;D!=h.charAt(F)&&(i!=h.charAt(F)||p!=h.charAt(F+1));)++F;if(F+=2,D===h.charAt(F-1))return W("End of comment missing");var L=h.slice(2,F-2);return k+=2,U(L),h=h.slice(F),k+=2,m({type:_,comment:L})}}function $n(){var m=q(),F=b(l);if(F){if(Me(),!b(o))return W("property missing \':\'");var L=b(s),zn=m({type:A,property:E(F[0].replace(t,D)),value:L?E(L[0].replace(t,D)):D});return b(d),zn}}function Wn(){var m=[];Te(m);for(var F;F=$n();)F!==!1&&(m.push(F),Te(m));return m}return T(),Wn()}function E(h){return h?h.replace(a,D):D}n.exports=C}}),at=le({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(it());function u(r,l){let o=null;if(!r||typeof r!="string")return o;let s=(0,t.default)(r),d=typeof l=="function";return s.forEach(a=>{if(a.type!=="declaration")return;let{property:f,value:p}=a;d?l(f,p,a):p&&(o=o||{},o[f]=p)}),o}}}),st=le({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,r=/^-(webkit|moz|ms|o|khtml)-/,l=/^-(ms)-/,o=function(f){return!f||u.test(f)||n.test(f)},s=function(f,p){return p.toUpperCase()},d=function(f,p){return"".concat(p,"-")},a=function(f,p){return p===void 0&&(p={}),o(f)?f:(f=f.toLowerCase(),p.reactCompat?f=f.replace(l,d):f=f.replace(r,d),f.replace(t,s))};e.camelCase=a}}),ct=le({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(o){return o&&o.__esModule?o:{default:o}},u=t(at()),r=st();function l(o,s){var d={};return!o||typeof o!="string"||(0,u.default)(o,function(a,f){a&&f&&(d[(0,r.camelCase)(a,s)]=f)}),d}l.default=l,n.exports=l}}),dt=/[\\0-\\x1F!-,\\.\\/:-@\\[-\\^`\\{-\\xA9\\xAB-\\xB4\\xB6-\\xB9\\xBB-\\xBF\\xD7\\xF7\\u02C2-\\u02C5\\u02D2-\\u02DF\\u02E5-\\u02EB\\u02ED\\u02EF-\\u02FF\\u0375\\u0378\\u0379\\u037E\\u0380-\\u0385\\u0387\\u038B\\u038D\\u03A2\\u03F6\\u0482\\u0530\\u0557\\u0558\\u055A-\\u055F\\u0589-\\u0590\\u05BE\\u05C0\\u05C3\\u05C6\\u05C8-\\u05CF\\u05EB-\\u05EE\\u05F3-\\u060F\\u061B-\\u061F\\u066A-\\u066D\\u06D4\\u06DD\\u06DE\\u06E9\\u06FD\\u06FE\\u0700-\\u070F\\u074B\\u074C\\u07B2-\\u07BF\\u07F6-\\u07F9\\u07FB\\u07FC\\u07FE\\u07FF\\u082E-\\u083F\\u085C-\\u085F\\u086B-\\u089F\\u08B5\\u08C8-\\u08D2\\u08E2\\u0964\\u0965\\u0970\\u0984\\u098D\\u098E\\u0991\\u0992\\u09A9\\u09B1\\u09B3-\\u09B5\\u09BA\\u09BB\\u09C5\\u09C6\\u09C9\\u09CA\\u09CF-\\u09D6\\u09D8-\\u09DB\\u09DE\\u09E4\\u09E5\\u09F2-\\u09FB\\u09FD\\u09FF\\u0A00\\u0A04\\u0A0B-\\u0A0E\\u0A11\\u0A12\\u0A29\\u0A31\\u0A34\\u0A37\\u0A3A\\u0A3B\\u0A3D\\u0A43-\\u0A46\\u0A49\\u0A4A\\u0A4E-\\u0A50\\u0A52-\\u0A58\\u0A5D\\u0A5F-\\u0A65\\u0A76-\\u0A80\\u0A84\\u0A8E\\u0A92\\u0AA9\\u0AB1\\u0AB4\\u0ABA\\u0ABB\\u0AC6\\u0ACA\\u0ACE\\u0ACF\\u0AD1-\\u0ADF\\u0AE4\\u0AE5\\u0AF0-\\u0AF8\\u0B00\\u0B04\\u0B0D\\u0B0E\\u0B11\\u0B12\\u0B29\\u0B31\\u0B34\\u0B3A\\u0B3B\\u0B45\\u0B46\\u0B49\\u0B4A\\u0B4E-\\u0B54\\u0B58-\\u0B5B\\u0B5E\\u0B64\\u0B65\\u0B70\\u0B72-\\u0B81\\u0B84\\u0B8B-\\u0B8D\\u0B91\\u0B96-\\u0B98\\u0B9B\\u0B9D\\u0BA0-\\u0BA2\\u0BA5-\\u0BA7\\u0BAB-\\u0BAD\\u0BBA-\\u0BBD\\u0BC3-\\u0BC5\\u0BC9\\u0BCE\\u0BCF\\u0BD1-\\u0BD6\\u0BD8-\\u0BE5\\u0BF0-\\u0BFF\\u0C0D\\u0C11\\u0C29\\u0C3A-\\u0C3C\\u0C45\\u0C49\\u0C4E-\\u0C54\\u0C57\\u0C5B-\\u0C5F\\u0C64\\u0C65\\u0C70-\\u0C7F\\u0C84\\u0C8D\\u0C91\\u0CA9\\u0CB4\\u0CBA\\u0CBB\\u0CC5\\u0CC9\\u0CCE-\\u0CD4\\u0CD7-\\u0CDD\\u0CDF\\u0CE4\\u0CE5\\u0CF0\\u0CF3-\\u0CFF\\u0D0D\\u0D11\\u0D45\\u0D49\\u0D4F-\\u0D53\\u0D58-\\u0D5E\\u0D64\\u0D65\\u0D70-\\u0D79\\u0D80\\u0D84\\u0D97-\\u0D99\\u0DB2\\u0DBC\\u0DBE\\u0DBF\\u0DC7-\\u0DC9\\u0DCB-\\u0DCE\\u0DD5\\u0DD7\\u0DE0-\\u0DE5\\u0DF0\\u0DF1\\u0DF4-\\u0E00\\u0E3B-\\u0E3F\\u0E4F\\u0E5A-\\u0E80\\u0E83\\u0E85\\u0E8B\\u0EA4\\u0EA6\\u0EBE\\u0EBF\\u0EC5\\u0EC7\\u0ECE\\u0ECF\\u0EDA\\u0EDB\\u0EE0-\\u0EFF\\u0F01-\\u0F17\\u0F1A-\\u0F1F\\u0F2A-\\u0F34\\u0F36\\u0F38\\u0F3A-\\u0F3D\\u0F48\\u0F6D-\\u0F70\\u0F85\\u0F98\\u0FBD-\\u0FC5\\u0FC7-\\u0FFF\\u104A-\\u104F\\u109E\\u109F\\u10C6\\u10C8-\\u10CC\\u10CE\\u10CF\\u10FB\\u1249\\u124E\\u124F\\u1257\\u1259\\u125E\\u125F\\u1289\\u128E\\u128F\\u12B1\\u12B6\\u12B7\\u12BF\\u12C1\\u12C6\\u12C7\\u12D7\\u1311\\u1316\\u1317\\u135B\\u135C\\u1360-\\u137F\\u1390-\\u139F\\u13F6\\u13F7\\u13FE-\\u1400\\u166D\\u166E\\u1680\\u169B-\\u169F\\u16EB-\\u16ED\\u16F9-\\u16FF\\u170D\\u1715-\\u171F\\u1735-\\u173F\\u1754-\\u175F\\u176D\\u1771\\u1774-\\u177F\\u17D4-\\u17D6\\u17D8-\\u17DB\\u17DE\\u17DF\\u17EA-\\u180A\\u180E\\u180F\\u181A-\\u181F\\u1879-\\u187F\\u18AB-\\u18AF\\u18F6-\\u18FF\\u191F\\u192C-\\u192F\\u193C-\\u1945\\u196E\\u196F\\u1975-\\u197F\\u19AC-\\u19AF\\u19CA-\\u19CF\\u19DA-\\u19FF\\u1A1C-\\u1A1F\\u1A5F\\u1A7D\\u1A7E\\u1A8A-\\u1A8F\\u1A9A-\\u1AA6\\u1AA8-\\u1AAF\\u1AC1-\\u1AFF\\u1B4C-\\u1B4F\\u1B5A-\\u1B6A\\u1B74-\\u1B7F\\u1BF4-\\u1BFF\\u1C38-\\u1C3F\\u1C4A-\\u1C4C\\u1C7E\\u1C7F\\u1C89-\\u1C8F\\u1CBB\\u1CBC\\u1CC0-\\u1CCF\\u1CD3\\u1CFB-\\u1CFF\\u1DFA\\u1F16\\u1F17\\u1F1E\\u1F1F\\u1F46\\u1F47\\u1F4E\\u1F4F\\u1F58\\u1F5A\\u1F5C\\u1F5E\\u1F7E\\u1F7F\\u1FB5\\u1FBD\\u1FBF-\\u1FC1\\u1FC5\\u1FCD-\\u1FCF\\u1FD4\\u1FD5\\u1FDC-\\u1FDF\\u1FED-\\u1FF1\\u1FF5\\u1FFD-\\u203E\\u2041-\\u2053\\u2055-\\u2070\\u2072-\\u207E\\u2080-\\u208F\\u209D-\\u20CF\\u20F1-\\u2101\\u2103-\\u2106\\u2108\\u2109\\u2114\\u2116-\\u2118\\u211E-\\u2123\\u2125\\u2127\\u2129\\u212E\\u213A\\u213B\\u2140-\\u2144\\u214A-\\u214D\\u214F-\\u215F\\u2189-\\u24B5\\u24EA-\\u2BFF\\u2C2F\\u2C5F\\u2CE5-\\u2CEA\\u2CF4-\\u2CFF\\u2D26\\u2D28-\\u2D2C\\u2D2E\\u2D2F\\u2D68-\\u2D6E\\u2D70-\\u2D7E\\u2D97-\\u2D9F\\u2DA7\\u2DAF\\u2DB7\\u2DBF\\u2DC7\\u2DCF\\u2DD7\\u2DDF\\u2E00-\\u2E2E\\u2E30-\\u3004\\u3008-\\u3020\\u3030\\u3036\\u3037\\u303D-\\u3040\\u3097\\u3098\\u309B\\u309C\\u30A0\\u30FB\\u3100-\\u3104\\u3130\\u318F-\\u319F\\u31C0-\\u31EF\\u3200-\\u33FF\\u4DC0-\\u4DFF\\u9FFD-\\u9FFF\\uA48D-\\uA4CF\\uA4FE\\uA4FF\\uA60D-\\uA60F\\uA62C-\\uA63F\\uA673\\uA67E\\uA6F2-\\uA716\\uA720\\uA721\\uA789\\uA78A\\uA7C0\\uA7C1\\uA7CB-\\uA7F4\\uA828-\\uA82B\\uA82D-\\uA83F\\uA874-\\uA87F\\uA8C6-\\uA8CF\\uA8DA-\\uA8DF\\uA8F8-\\uA8FA\\uA8FC\\uA92E\\uA92F\\uA954-\\uA95F\\uA97D-\\uA97F\\uA9C1-\\uA9CE\\uA9DA-\\uA9DF\\uA9FF\\uAA37-\\uAA3F\\uAA4E\\uAA4F\\uAA5A-\\uAA5F\\uAA77-\\uAA79\\uAAC3-\\uAADA\\uAADE\\uAADF\\uAAF0\\uAAF1\\uAAF7-\\uAB00\\uAB07\\uAB08\\uAB0F\\uAB10\\uAB17-\\uAB1F\\uAB27\\uAB2F\\uAB5B\\uAB6A-\\uAB6F\\uABEB\\uABEE\\uABEF\\uABFA-\\uABFF\\uD7A4-\\uD7AF\\uD7C7-\\uD7CA\\uD7FC-\\uD7FF\\uE000-\\uF8FF\\uFA6E\\uFA6F\\uFADA-\\uFAFF\\uFB07-\\uFB12\\uFB18-\\uFB1C\\uFB29\\uFB37\\uFB3D\\uFB3F\\uFB42\\uFB45\\uFBB2-\\uFBD2\\uFD3E-\\uFD4F\\uFD90\\uFD91\\uFDC8-\\uFDEF\\uFDFC-\\uFDFF\\uFE10-\\uFE1F\\uFE30-\\uFE32\\uFE35-\\uFE4C\\uFE50-\\uFE6F\\uFE75\\uFEFD-\\uFF0F\\uFF1A-\\uFF20\\uFF3B-\\uFF3E\\uFF40\\uFF5B-\\uFF65\\uFFBF-\\uFFC1\\uFFC8\\uFFC9\\uFFD0\\uFFD1\\uFFD8\\uFFD9\\uFFDD-\\uFFFF]|\\uD800[\\uDC0C\\uDC27\\uDC3B\\uDC3E\\uDC4E\\uDC4F\\uDC5E-\\uDC7F\\uDCFB-\\uDD3F\\uDD75-\\uDDFC\\uDDFE-\\uDE7F\\uDE9D-\\uDE9F\\uDED1-\\uDEDF\\uDEE1-\\uDEFF\\uDF20-\\uDF2C\\uDF4B-\\uDF4F\\uDF7B-\\uDF7F\\uDF9E\\uDF9F\\uDFC4-\\uDFC7\\uDFD0\\uDFD6-\\uDFFF]|\\uD801[\\uDC9E\\uDC9F\\uDCAA-\\uDCAF\\uDCD4-\\uDCD7\\uDCFC-\\uDCFF\\uDD28-\\uDD2F\\uDD64-\\uDDFF\\uDF37-\\uDF3F\\uDF56-\\uDF5F\\uDF68-\\uDFFF]|\\uD802[\\uDC06\\uDC07\\uDC09\\uDC36\\uDC39-\\uDC3B\\uDC3D\\uDC3E\\uDC56-\\uDC5F\\uDC77-\\uDC7F\\uDC9F-\\uDCDF\\uDCF3\\uDCF6-\\uDCFF\\uDD16-\\uDD1F\\uDD3A-\\uDD7F\\uDDB8-\\uDDBD\\uDDC0-\\uDDFF\\uDE04\\uDE07-\\uDE0B\\uDE14\\uDE18\\uDE36\\uDE37\\uDE3B-\\uDE3E\\uDE40-\\uDE5F\\uDE7D-\\uDE7F\\uDE9D-\\uDEBF\\uDEC8\\uDEE7-\\uDEFF\\uDF36-\\uDF3F\\uDF56-\\uDF5F\\uDF73-\\uDF7F\\uDF92-\\uDFFF]|\\uD803[\\uDC49-\\uDC7F\\uDCB3-\\uDCBF\\uDCF3-\\uDCFF\\uDD28-\\uDD2F\\uDD3A-\\uDE7F\\uDEAA\\uDEAD-\\uDEAF\\uDEB2-\\uDEFF\\uDF1D-\\uDF26\\uDF28-\\uDF2F\\uDF51-\\uDFAF\\uDFC5-\\uDFDF\\uDFF7-\\uDFFF]|\\uD804[\\uDC47-\\uDC65\\uDC70-\\uDC7E\\uDCBB-\\uDCCF\\uDCE9-\\uDCEF\\uDCFA-\\uDCFF\\uDD35\\uDD40-\\uDD43\\uDD48-\\uDD4F\\uDD74\\uDD75\\uDD77-\\uDD7F\\uDDC5-\\uDDC8\\uDDCD\\uDDDB\\uDDDD-\\uDDFF\\uDE12\\uDE38-\\uDE3D\\uDE3F-\\uDE7F\\uDE87\\uDE89\\uDE8E\\uDE9E\\uDEA9-\\uDEAF\\uDEEB-\\uDEEF\\uDEFA-\\uDEFF\\uDF04\\uDF0D\\uDF0E\\uDF11\\uDF12\\uDF29\\uDF31\\uDF34\\uDF3A\\uDF45\\uDF46\\uDF49\\uDF4A\\uDF4E\\uDF4F\\uDF51-\\uDF56\\uDF58-\\uDF5C\\uDF64\\uDF65\\uDF6D-\\uDF6F\\uDF75-\\uDFFF]|\\uD805[\\uDC4B-\\uDC4F\\uDC5A-\\uDC5D\\uDC62-\\uDC7F\\uDCC6\\uDCC8-\\uDCCF\\uDCDA-\\uDD7F\\uDDB6\\uDDB7\\uDDC1-\\uDDD7\\uDDDE-\\uDDFF\\uDE41-\\uDE43\\uDE45-\\uDE4F\\uDE5A-\\uDE7F\\uDEB9-\\uDEBF\\uDECA-\\uDEFF\\uDF1B\\uDF1C\\uDF2C-\\uDF2F\\uDF3A-\\uDFFF]|\\uD806[\\uDC3B-\\uDC9F\\uDCEA-\\uDCFE\\uDD07\\uDD08\\uDD0A\\uDD0B\\uDD14\\uDD17\\uDD36\\uDD39\\uDD3A\\uDD44-\\uDD4F\\uDD5A-\\uDD9F\\uDDA8\\uDDA9\\uDDD8\\uDDD9\\uDDE2\\uDDE5-\\uDDFF\\uDE3F-\\uDE46\\uDE48-\\uDE4F\\uDE9A-\\uDE9C\\uDE9E-\\uDEBF\\uDEF9-\\uDFFF]|\\uD807[\\uDC09\\uDC37\\uDC41-\\uDC4F\\uDC5A-\\uDC71\\uDC90\\uDC91\\uDCA8\\uDCB7-\\uDCFF\\uDD07\\uDD0A\\uDD37-\\uDD39\\uDD3B\\uDD3E\\uDD48-\\uDD4F\\uDD5A-\\uDD5F\\uDD66\\uDD69\\uDD8F\\uDD92\\uDD99-\\uDD9F\\uDDAA-\\uDEDF\\uDEF7-\\uDFAF\\uDFB1-\\uDFFF]|\\uD808[\\uDF9A-\\uDFFF]|\\uD809[\\uDC6F-\\uDC7F\\uDD44-\\uDFFF]|[\\uD80A\\uD80B\\uD80E-\\uD810\\uD812-\\uD819\\uD824-\\uD82B\\uD82D\\uD82E\\uD830-\\uD833\\uD837\\uD839\\uD83D\\uD83F\\uD87B-\\uD87D\\uD87F\\uD885-\\uDB3F\\uDB41-\\uDBFF][\\uDC00-\\uDFFF]|\\uD80D[\\uDC2F-\\uDFFF]|\\uD811[\\uDE47-\\uDFFF]|\\uD81A[\\uDE39-\\uDE3F\\uDE5F\\uDE6A-\\uDECF\\uDEEE\\uDEEF\\uDEF5-\\uDEFF\\uDF37-\\uDF3F\\uDF44-\\uDF4F\\uDF5A-\\uDF62\\uDF78-\\uDF7C\\uDF90-\\uDFFF]|\\uD81B[\\uDC00-\\uDE3F\\uDE80-\\uDEFF\\uDF4B-\\uDF4E\\uDF88-\\uDF8E\\uDFA0-\\uDFDF\\uDFE2\\uDFE5-\\uDFEF\\uDFF2-\\uDFFF]|\\uD821[\\uDFF8-\\uDFFF]|\\uD823[\\uDCD6-\\uDCFF\\uDD09-\\uDFFF]|\\uD82C[\\uDD1F-\\uDD4F\\uDD53-\\uDD63\\uDD68-\\uDD6F\\uDEFC-\\uDFFF]|\\uD82F[\\uDC6B-\\uDC6F\\uDC7D-\\uDC7F\\uDC89-\\uDC8F\\uDC9A-\\uDC9C\\uDC9F-\\uDFFF]|\\uD834[\\uDC00-\\uDD64\\uDD6A-\\uDD6C\\uDD73-\\uDD7A\\uDD83\\uDD84\\uDD8C-\\uDDA9\\uDDAE-\\uDE41\\uDE45-\\uDFFF]|\\uD835[\\uDC55\\uDC9D\\uDCA0\\uDCA1\\uDCA3\\uDCA4\\uDCA7\\uDCA8\\uDCAD\\uDCBA\\uDCBC\\uDCC4\\uDD06\\uDD0B\\uDD0C\\uDD15\\uDD1D\\uDD3A\\uDD3F\\uDD45\\uDD47-\\uDD49\\uDD51\\uDEA6\\uDEA7\\uDEC1\\uDEDB\\uDEFB\\uDF15\\uDF35\\uDF4F\\uDF6F\\uDF89\\uDFA9\\uDFC3\\uDFCC\\uDFCD]|\\uD836[\\uDC00-\\uDDFF\\uDE37-\\uDE3A\\uDE6D-\\uDE74\\uDE76-\\uDE83\\uDE85-\\uDE9A\\uDEA0\\uDEB0-\\uDFFF]|\\uD838[\\uDC07\\uDC19\\uDC1A\\uDC22\\uDC25\\uDC2B-\\uDCFF\\uDD2D-\\uDD2F\\uDD3E\\uDD3F\\uDD4A-\\uDD4D\\uDD4F-\\uDEBF\\uDEFA-\\uDFFF]|\\uD83A[\\uDCC5-\\uDCCF\\uDCD7-\\uDCFF\\uDD4C-\\uDD4F\\uDD5A-\\uDFFF]|\\uD83B[\\uDC00-\\uDDFF\\uDE04\\uDE20\\uDE23\\uDE25\\uDE26\\uDE28\\uDE33\\uDE38\\uDE3A\\uDE3C-\\uDE41\\uDE43-\\uDE46\\uDE48\\uDE4A\\uDE4C\\uDE50\\uDE53\\uDE55\\uDE56\\uDE58\\uDE5A\\uDE5C\\uDE5E\\uDE60\\uDE63\\uDE65\\uDE66\\uDE6B\\uDE73\\uDE78\\uDE7D\\uDE7F\\uDE8A\\uDE9C-\\uDEA0\\uDEA4\\uDEAA\\uDEBC-\\uDFFF]|\\uD83C[\\uDC00-\\uDD2F\\uDD4A-\\uDD4F\\uDD6A-\\uDD6F\\uDD8A-\\uDFFF]|\\uD83E[\\uDC00-\\uDFEF\\uDFFA-\\uDFFF]|\\uD869[\\uDEDE-\\uDEFF]|\\uD86D[\\uDF35-\\uDF3F]|\\uD86E[\\uDC1E\\uDC1F]|\\uD873[\\uDEA2-\\uDEAF]|\\uD87A[\\uDFE1-\\uDFFF]|\\uD87E[\\uDE1E-\\uDFFF]|\\uD884[\\uDF4B-\\uDFFF]|\\uDB40[\\uDC00-\\uDCFF\\uDDF0-\\uDFFF]/g,lr=Object.hasOwnProperty;function ft(e,n){return typeof e!="string"?"":(n||(e=e.toLowerCase()),e.replace(dt,"").replace(/ /g,"-"))}function on(e){let n=K(Dt(e,"index"),!0);return n.length===0?"/":n}function pt(e,n){e=K(e);let t=ln(e),u=e.replace(new RegExp(t+"$"),""),r=n||[".md",".html",void 0].includes(t)?"":t,l=mt(u);Y(l,"_index")&&(l=l.replace(/_index$/,"index"));let o=l.split("/");return o.length>=2&&o[o.length-1]===o[o.length-2]&&(o[o.length-1]="index",l=o.join("/")),l+(r??"")}function ie(...e){if(e.length===0)return"";let n=e.filter(r=>r!==""&&r!=="/").map(r=>K(r)).join("/"),t=e[0],u=e[e.length-1];return t?.startsWith("/")&&(n="/"+n),u?.endsWith("/")&&(n=n+"/"),n}function Y(e,n){return e===n||e.endsWith("/"+n)}function Dt(e,n){return Y(e,n)&&(e=e.slice(0,-n.length)),e}function K(e,n){return e.startsWith("/")&&(e=e.substring(1)),!n&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ln(e){return e.match(/\\.[A-Za-z0-9]+$/)?.[0]}function re(e){return e.endsWith("/")||Y(e,"index")||Y(e,"index.md")||Y(e,"index.html")}function an(e){let n=e.split("/").filter(t=>t!=="").slice(0,-1).map(t=>"..").join("/");return n.length===0&&(n="."),n}function ht(e,n){return ie(an(e),on(n))}function gt(e){return ft(e)}function sn(e){let[n,t]=e.split("#",2);if(n.endsWith(".pdf"))return[n,t===void 0?"":`#${t}`];if(t===void 0)return[n,""];let u=t.startsWith("^")?t.slice(1):t,r="#"+gt(u);return[n,r]}function cn(e){let[n,t]=sn(decodeURI(e)),u=n.split("/").filter(i=>i.length>0),r=u.filter(Ze).join("/"),l=u.filter(i=>!Ze(i)&&i!=="").join("/"),o=pt(l),s=on(o),d=re(n)||re(o),a=ie(K(r),K(s)),f=d?"/":"";return yt(a)+f+t}function Ee(e,n,t){let u=cn(n);if(t.strategy==="relative")return Ft(e,n)??u;{let r=!Y(e,"index")&&t.allSlugs.includes(`${e}/index`)?`${e}/index`:e,l=re(u)?"/":"",o=K(u.slice(1)),[s,d]=sn(o);if(t.strategy==="shortest"){let a=s.includes("/"),f=re(u),p=t.allSlugs.filter(i=>{if(a){if(i===s||i.endsWith("/"+s))return!0;if(f){let A=s+"/index";return i===A||i.endsWith("/"+A)}return!1}let _=i.split("/").at(-1);return s===_});if(p.length===0&&!a&&(p=t.allSlugs.filter(i=>{let D=i.split("/");return D.at(-1)==="index"&&D.at(-2)===s})),p.length===1){let i=p[0];return ht(r,i)+d}}return ie(an(r),o)+l}}function Ft(e,n){let t;try{t=decodeURI(n)}catch{return}let u=t.indexOf("#"),r=u===-1?t:t.slice(0,u),l=u===-1?"":t.slice(u);if(r===""||r.endsWith("/")||r.startsWith("/"))return;let o=ln(r);if(![".md",".html",void 0].includes(o))return;let s=r.split("/"),d=s[s.length-1],a=ue(o?d.slice(0,-o.length):d);if(a==="index")return;let f=e.split("/").slice(0,-1);for(let p of s.slice(0,-1))if(!(p===""||p==="."))if(p===".."){if(f.length===0)return;f.pop()}else f.push(ue(p));if(!(f.length===0||f[f.length-1]!==a))return s[s.length-1]="index"+(o??""),cn(encodeURI(s.join("/")+l))}function ue(e){return e.split("/").map(n=>n.replace(/\\s/g,"-").replace(/&/g,"-and-").replace(/%/g,"-percent").replace(/\\?/g,"").replace(/#/g,"").replace(/[<>:"|*]/g,"").toLowerCase()).join("/").replace(/\\/$/,"")}function mt(e){return ue(e)}function Ze(e){return/^\\.{0,2}$/.test(e)}function yt(e){return e===""&&(e="."),e.startsWith(".")||(e=ie(".",e)),e}var V=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};V.prototype.normal={};V.prototype.property={};V.prototype.space=void 0;function dn(e,n){let t={},u={};for(let r of e)Object.assign(t,r.property),Object.assign(u,r.normal);return new V(t,u,n)}function en(e){return e.toLowerCase()}var B=class{constructor(e,n){this.attribute=n,this.property=e}};B.prototype.attribute="";B.prototype.booleanish=!1;B.prototype.boolean=!1;B.prototype.commaOrSpaceSeparated=!1;B.prototype.commaSeparated=!1;B.prototype.defined=!1;B.prototype.mustUseProperty=!1;B.prototype.number=!1;B.prototype.overloadedBoolean=!1;B.prototype.property="";B.prototype.spaceSeparated=!1;B.prototype.space=void 0;var oe={};ut(oe,{boolean:()=>g,booleanish:()=>w,commaOrSpaceSeparated:()=>S,commaSeparated:()=>N,number:()=>c,overloadedBoolean:()=>_e,spaceSeparated:()=>y});var _t=0,g=$(),w=$(),_e=$(),c=$(),y=$(),N=$(),S=$();function $(){return 2**++_t}var ye=Object.keys(oe),fn=class extends B{constructor(e,n,t,u){let r=-1;if(super(e,n),nn(this,"space",u),typeof t=="number")for(;++r<ye.length;){let l=ye[r];nn(this,ye[r],(t&oe[l])===oe[l])}}};fn.prototype.defined=!0;function nn(e,n,t){t&&(e[n]=t)}function G(e){let n={},t={};for(let[u,r]of Object.entries(e.properties)){let l=new fn(u,e.transform(e.attributes||{},u),r,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(l.mustUseProperty=!0),n[u]=l,t[en(u)]=u,t[en(l.attribute)]=u}return new V(n,t,e.space)}var pn=G({properties:{ariaActiveDescendant:null,ariaAtomic:w,ariaAutoComplete:null,ariaBusy:w,ariaChecked:w,ariaColCount:c,ariaColIndex:c,ariaColSpan:c,ariaControls:y,ariaCurrent:null,ariaDescribedBy:y,ariaDetails:null,ariaDisabled:w,ariaDropEffect:y,ariaErrorMessage:null,ariaExpanded:w,ariaFlowTo:y,ariaGrabbed:w,ariaHasPopup:null,ariaHidden:w,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:y,ariaLevel:c,ariaLive:null,ariaModal:w,ariaMultiLine:w,ariaMultiSelectable:w,ariaOrientation:null,ariaOwns:y,ariaPlaceholder:null,ariaPosInSet:c,ariaPressed:w,ariaReadOnly:w,ariaRelevant:null,ariaRequired:w,ariaRoleDescription:y,ariaRowCount:c,ariaRowIndex:c,ariaRowSpan:c,ariaSelected:w,ariaSetSize:c,ariaSort:null,ariaValueMax:c,ariaValueMin:c,ariaValueNow:c,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function Dn(e,n){return n in e?e[n]:n}function hn(e,n){return Dn(e,n.toLowerCase())}var vt=G({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:N,acceptCharset:y,accessKey:y,action:null,allow:null,allowFullScreen:g,allowPaymentRequest:g,allowUserMedia:g,alpha:g,alt:null,as:null,async:g,autoCapitalize:null,autoComplete:y,autoFocus:g,autoPlay:g,blocking:y,capture:null,charSet:null,checked:g,cite:null,className:y,closedBy:null,colorSpace:null,cols:c,colSpan:c,command:null,commandFor:null,content:null,contentEditable:w,controls:g,controlsList:y,coords:c|N,crossOrigin:null,data:null,dateTime:null,decoding:null,default:g,defer:g,dir:null,dirName:null,disabled:g,download:_e,draggable:w,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:g,formTarget:null,headers:y,height:c,hidden:_e,high:c,href:null,hrefLang:null,htmlFor:y,httpEquiv:y,id:null,imageSizes:null,imageSrcSet:null,inert:g,inputMode:null,integrity:null,is:null,isMap:g,itemId:null,itemProp:y,itemRef:y,itemScope:g,itemType:y,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:g,low:c,manifest:null,max:null,maxLength:c,media:null,method:null,min:null,minLength:c,multiple:g,muted:g,name:null,nonce:null,noModule:g,noValidate:g,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:g,optimum:c,pattern:null,ping:y,placeholder:null,playsInline:g,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:g,referrerPolicy:null,rel:y,required:g,reversed:g,rows:c,rowSpan:c,sandbox:y,scope:null,scoped:g,seamless:g,selected:g,shadowRootClonable:g,shadowRootCustomElementRegistry:g,shadowRootDelegatesFocus:g,shadowRootMode:null,shadowRootSerializable:g,shape:null,size:c,sizes:null,slot:null,span:c,spellCheck:w,src:null,srcDoc:null,srcLang:null,srcSet:null,start:c,step:null,style:null,tabIndex:c,target:null,title:null,translate:null,type:null,typeMustMatch:g,useMap:null,value:w,width:c,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:y,axis:null,background:null,bgColor:null,border:c,borderColor:null,bottomMargin:c,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:g,declare:g,event:null,face:null,frame:null,frameBorder:null,hSpace:c,leftMargin:c,link:null,longDesc:null,lowSrc:null,marginHeight:c,marginWidth:c,noResize:g,noHref:g,noShade:g,noWrap:g,object:null,profile:null,prompt:null,rev:null,rightMargin:c,rules:null,scheme:null,scrolling:w,standby:null,summary:null,text:null,topMargin:c,valueType:null,version:null,vAlign:null,vLink:null,vSpace:c,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:g,disablePictureInPicture:g,disableRemotePlayback:g,exportParts:N,part:y,prefix:null,property:null,results:c,security:null,unselectable:null},space:"html",transform:hn}),Ct=G({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:S,accentHeight:c,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:c,amplitude:c,arabicForm:null,ascent:c,attributeName:null,attributeType:null,azimuth:c,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:c,by:null,calcMode:null,capHeight:c,className:y,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:c,diffuseConstant:c,direction:null,display:null,dur:null,divisor:c,dominantBaseline:null,download:g,dx:null,dy:null,edgeMode:null,editable:null,elevation:c,enableBackground:null,end:null,event:null,exponent:c,externalResourcesRequired:null,fill:null,fillOpacity:c,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:N,g2:N,glyphName:N,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:c,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:c,horizOriginX:c,horizOriginY:c,id:null,ideographic:c,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:c,k:c,k1:c,k2:c,k3:c,k4:c,kernelMatrix:S,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:c,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:c,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:c,overlineThickness:c,paintOrder:null,panose1:null,path:null,pathLength:c,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:y,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:c,pointsAtY:c,pointsAtZ:c,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:S,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:S,rev:S,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:S,requiredFeatures:S,requiredFonts:S,requiredFormats:S,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:c,specularExponent:c,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:c,strikethroughThickness:c,string:null,stroke:null,strokeDashArray:S,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:c,strokeOpacity:c,strokeWidth:null,style:null,surfaceScale:c,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:S,tabIndex:c,tableValues:null,target:null,targetX:c,targetY:c,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:S,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:c,underlineThickness:c,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:c,values:null,vAlphabetic:c,vMathematical:c,vectorEffect:null,vHanging:c,vIdeographic:c,version:null,vertAdvY:c,vertOriginX:c,vertOriginY:c,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:c,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Dn}),gn=G({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),Fn=G({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:hn}),mn=G({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var ir=dn([pn,vt,gn,Fn,mn],"html"),ar=dn([pn,Ct,gn,Fn,mn],"svg");var sr=lt(ct()),cr=Et("start");function Et(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function At(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?tn(e.position):"start"in e||"end"in e?tn(e):"line"in e||"column"in e?ve(e):""}function ve(e){return rn(e&&e.line)+":"+rn(e&&e.column)}function tn(e){return ve(e&&e.start)+"-"+ve(e&&e.end)}function rn(e){return e&&typeof e=="number"?e:1}var P=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",r={},l=!1;if(n&&("line"in n&&"column"in n?r={place:n}:"start"in n&&"end"in n?r={place:n}:"type"in n?r={ancestors:[n],place:n.position}:r={...n}),typeof e=="string"?u=e:!r.cause&&e&&(l=!0,u=e.message,r.cause=e),!r.ruleId&&!r.source&&typeof t=="string"){let s=t.indexOf(":");s===-1?r.ruleId=t:(r.source=t.slice(0,s),r.ruleId=t.slice(s+1))}if(!r.place&&r.ancestors&&r.ancestors){let s=r.ancestors[r.ancestors.length-1];s&&(r.place=s.position)}let o=r.place&&"start"in r.place?r.place.start:r.place;this.ancestors=r.ancestors||void 0,this.cause=r.cause||void 0,this.column=o?o.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=o?o.line:void 0,this.name=At(r.place)||"1:1",this.place=r.place||void 0,this.reason=this.message,this.ruleId=r.ruleId||void 0,this.source=r.source||void 0,this.stack=l&&r.cause&&typeof r.cause.stack=="string"?r.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};P.prototype.file="";P.prototype.name="";P.prototype.reason="";P.prototype.message="";P.prototype.stack="";P.prototype.column=void 0;P.prototype.line=void 0;P.prototype.ancestors=void 0;P.prototype.cause=void 0;P.prototype.fatal=void 0;P.prototype.place=void 0;P.prototype.ruleId=void 0;P.prototype.source=void 0;var dr={}.hasOwnProperty;function yn(e){let n=[],t="",u=0,r=()=>{t.length>0&&(n.push({kind:"text",value:t}),t="")};for(;u<e.length;){if(e.startsWith("[[",u)){let l=e.indexOf("]]",u+2);if(l===-1){t+=e.slice(u),u=e.length;break}let o=xt(e.slice(u+2,l));if(o===null){t+=e.slice(u,l+2),u=l+2;continue}r(),n.push(o),u=l+2;continue}t+=e.charAt(u),u++}return r(),n}function xt(e){let n=e.indexOf("|"),t=n===-1?e:e.slice(0,n),u=n===-1?void 0:e.slice(n+1),r=t.indexOf("#"),l=r===-1?t:t.slice(0,r),o=r===-1?void 0:t.slice(r+1),s=l.trim();if(s.length===0)return null;let d=u===void 0?void 0:u.trim(),a=o===void 0?void 0:o.trim();return{kind:"link",slug:s,...a!==void 0&&a.length>0?{anchor:a}:{},...d!==void 0&&d.length>0?{label:d}:{}}}function wt(e){let t=e.split("/").filter(u=>u.length>0).length-1;return t<=0?".":Array(t).fill("..").join("/")}function _n(e){let n=e.split("#")[0]??e;return(n.split("/").filter(r=>r.length>0).at(-1)??n).replace(/-/g," ")}function kt(e,n){let t=Object.keys(e),u={strategy:"shortest",allSlugs:t},r=new Map;for(let l of t){let o=Ee(n,l,u).split("#")[0]??"";r.set(o,l)}return{options:u,hrefToSlug:r}}function ae(e,n,t){let u=kt(e,n);return{resolve(r){let l=[];for(let o of yn(r)){if(o.kind==="text"){l.push({kind:"text",value:o.value});continue}let s=Ee(n,o.slug,u.options),d=u.hrefToSlug.get(s.split("#")[0]??s);if(d===void 0){t?.(o.slug),l.push({kind:"text",value:o.label??_n(o.slug)});continue}let a=e[d]?.title;l.push({kind:"link",slug:d,...o.anchor!==void 0?{anchor:o.anchor}:{},label:o.label??(a!==void 0&&a.length>0?a:_n(o.slug)),href:`${s}${o.anchor?`#${o.anchor}`:""}`})}return l}}}function vn(e,n){let t=[];for(let u of e.resolve(n))u.kind==="link"&&t.push(u.slug);return t}function bt(e,n){let t=wt(e);return`${t==="."?"./":`${t}/`}static/${encodeURIComponent(n)}`}function Ae(e,n,t){return new URL(bt(e,n),t).href}function xe(e){let n=new URL(e.toString()),t=new URL(".",n);return new URL("..",t).href}function we(e,n){let t=new URL(e.toString()),u=new URL(n.toString()),r=u.pathname.endsWith("/")?u.pathname:`${u.pathname}/`,l=t.pathname;if(!l.startsWith(r))return"";let o=l.slice(r.length);if(o.endsWith("/index.html")&&(o=o.slice(0,-10)),o.endsWith("/")&&(o=o.slice(0,-1)),o==="")return"index";try{o=decodeURI(o)}catch{}return o.endsWith(".html")&&(o=o.slice(0,-5)),o.endsWith("/index")&&(o=`${o.slice(0,-6)}index`),o}function Cn(e,n,t){let u=xe(e),r=we(t,u)||"index";return Ae(r,n,t)}function St(e){let n=typeof e=="number"?e:e.getTime();return Math.floor(n/864e5)}function En(e){if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(e))return;let n=Date.parse(`${e}T00:00:00.000Z`);if(!(Number.isNaN(n)||new Date(n).toISOString().slice(0,10)!==e))return Math.floor(n/864e5)}function Bt(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return n>>>0}function Pt(e,n){let t=Bt(n);return t=Math.imul(t^e,2246822507)>>>0,t=Math.imul(t^t>>>16,3266489909)>>>0,(t^t>>>13)>>>0}function Rt(e){let n=e>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Lt=(e,n,t)=>{let u=e[n],r=e[t];if(u===void 0||r===void 0)throw new Error(`Fisher-Yates index out of bounds: ${n}, ${t}`);e[n]=u,e[t]=r};function Tt(e,n){let t=e.slice();for(let u=t.length-1;u>0;u--){let r=Math.floor(n()*(u+1));Lt(t,u,r)}return t}function Mt(e){return[...e].sort((n,t)=>n.id<t.id?-1:n.id>t.id?1:0)}function It(e,n,t){return`${e}:${n}:${t}`}function Ut(e,n,t,u){let r=It(n,e.length,t),l=u.get(r);if(l!==void 0)return l;let o=Tt(e,Rt(Pt(n,t)));return u.set(r,o),o}function An(e){let n=St(e.now),t=e.sourcesLoaded??!0,u=Mt(e.facts.filter(i=>!i.hidden&&(i.fromDay===void 0||n>=i.fromDay))),r=u.length;if(r===0)return{day:n,facts:[],eligibleCount:0,perDay:0,cycle:0,slot:0,daysPerCycle:0,deck:[],sourcesLoaded:t};let l=Math.min(e.factsPerDay,r),o=Math.floor(r/l),s=Math.floor(n/o),d=(n%o+o)%o,a=e.deckCache??new Map,f=Ut(u,s,e.seedSalt??"",a),p=f.slice(d*l,(d+1)*l);return{day:n,facts:p,eligibleCount:r,perDay:l,cycle:s,slot:d,daysPerCycle:o,deck:f,sourcesLoaded:t}}var Ot="[did-you-know]";function I(e){console.warn(`${Ot} ${e}`)}function ke(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function jt(e){return e===null?"null":Array.isArray(e)?"array":typeof e}function xn(e,n){if(!Array.isArray(e))return I(`${n}: expected a JSON array of facts, got ${jt(e)}`),{facts:[],ok:!1};let t=new Set,u=[];return e.forEach((r,l)=>{let o=`${n}#${l}`;if(!ke(r)){I(`${o}: skipping entry, expected an object`);return}let s=r.id;if(typeof s!="string"||s.trim().length===0){I(`${o}: skipping entry, "id" must be a non-empty string`);return}let d=s.trim(),a=r.text;if(typeof a!="string"||a.trim().length===0){I(`${o} (id "${d}"): skipping entry, "text" must be a non-empty string`);return}if(r.hidden!==void 0&&typeof r.hidden!="boolean"){I(`${o} (id "${d}"): skipping entry, "hidden" must be a boolean when present`);return}let f;if(r.from!==void 0){if(typeof r.from!="string"){I(`${o} (id "${d}"): skipping entry, "from" must be an ISO date string YYYY-MM-DD`);return}let p=En(r.from);if(p===void 0){I(`${o} (id "${d}"): skipping entry, "from" is not a valid UTC date (YYYY-MM-DD)`);return}f=p}if(t.has(d)){I(`${o} (id "${d}"): duplicate id, keeping the first occurrence`);return}t.add(d),u.push({id:d,text:a,...r.hidden===void 0?{}:{hidden:r.hidden},...f===void 0?{}:{fromDay:f}})}),{facts:u,ok:!0}}function wn(e){let n=new Map,t=[];for(let u of e)for(let r of u.facts){let l=n.get(r.id);if(l!==void 0){I(`duplicate id "${r.id}": keeping the first entry from "${l}", ignoring "${u.source}"`);continue}n.set(r.id,u.source),t.push(r)}return t}function Nt(e){return e.length>0&&e!=="."&&e!==".."&&!e.includes("/")&&!e.includes("\\\\")&&!e.includes("\\0")}function kn(e){return e instanceof Error?e.message:String(e)}function $t(e){return kn(e).includes("Failed to construct \'URL\'")}async function bn(e,n,t=fetch){let u=await Promise.all(e.map(async o=>{if(!Nt(o))return console.warn(`[did-you-know] Ignoring invalid source name "${o}" (use a single file name without paths)`),{source:o,facts:[],ok:!1};let s;try{s=n(o)}catch{return{source:o,facts:[],ok:!1}}try{let d=await t(s,{cache:"no-cache"});if(!d.ok)throw new Error(`HTTP ${d.status}${d.statusText?` ${d.statusText}`:""}`);let a=await d.json(),f=xn(a,o);return{source:o,facts:f.facts,ok:f.ok}}catch(d){return $t(d)?{source:o,facts:[],ok:!1}:(console.warn(`[did-you-know] Could not load facts from "${o}": ${kn(d)}`),{source:o,facts:[],ok:!1})}})),r=u.some(o=>o.ok);return{facts:wn(u.map(o=>({source:o.source,facts:o.facts}))),ok:r}}function Sn(e,n){return t=>Ae(e,t,n)}function Bn(e,n){return t=>Cn(e,t,n)}var se="index";function Wt(e){if(typeof e!="object"||e===null||Array.isArray(e)||!ke(e))return!1;let{slug:n,title:t,links:u}=e;return typeof n=="string"&&typeof t=="string"&&Array.isArray(u)&&u.every(r=>typeof r=="string")}function Pn(e){return typeof e!="object"||e===null||Array.isArray(e)?!1:Object.values(e).every(n=>Wt(n))}function zt(e){let n=new Set,t=[];for(let u of e)n.has(u)||(n.add(u),t.push(u));return t}function Rn(e,n,t,u){try{let r=e[se];if(r===void 0)return console.warn(`[did-you-know] No "${se}" entry in the content index; leaving graph links unchanged`),e;if(!Array.isArray(r.links))return console.warn("[did-you-know] Index entry has no links array; leaving graph links unchanged"),e;let l=ae(e,se),o=new Set,s=[];for(let p of n.facts){let i=[...new Set(vn(l,p.text))].filter(D=>D!==se);s.push(i);for(let D of i)o.add(D)}let d=new Set([r]);if(t.linkFactsTogether)for(let p of s)for(let i of p){let D=e[i];D!==void 0&&d.add(D)}for(let p of d)u.has(p)||u.set(p,p.links);let a=new Map;for(let p of d)a.set(p,new Set);for(let p of o)a.get(r)?.add(p);if(t.linkFactsTogether)for(let p of s){let i=[...new Set(p)];for(let D of i){let _=e[D];if(_===void 0)continue;let A=a.get(_);if(A!==void 0)for(let C of i)C!==D&&A.add(C)}}let f=new Map;for(let p of d){let i=u.get(p)??[];f.set(p,zt([...i,...a.get(p)??[]]))}for(let[p,i]of f)p.links=i;return e}catch(r){return console.warn(`[did-you-know] Failed to patch the content index: ${r instanceof Error?r.message:String(r)}`),e}}var Ln={sources:["did-you-know.json"],factsPerDay:5,seedSalt:"",linkFactsTogether:!1};function be(){let e=window.__didYouKnow;if(e!==void 0)return e;let n={selection:null,patchedData:null,baseLinks:new WeakMap,warnedSlugs:new Set,deckCache:new Map,factsOk:!1,interceptorInstalled:!1,patchedPromises:new WeakSet,bound:!1,onNav:null,onPrenav:null};return window.__didYouKnow=n,n}function Se(){let e=window.__didYouKnowOptions;return e===void 0?(console.warn("[did-you-know] Embedded options missing; using defaults."),Ln):e}function ce(){let e=document.body?.dataset.slug;if(typeof e=="string"&&e.length>0)return e;if(typeof window.quartzStaticUrl=="string"&&window.quartzStaticUrl.length>0){let n=xe(`${window.quartzStaticUrl}contentIndex.json`),t=we(window.location.href,n);if(t.length>0)return t}return""}function Tn(e,n){if(n.interceptorInstalled)return;n.interceptorInstalled=!0;let t=window.fetch.bind(window);window.fetch=((u,r)=>{let l=Ht(u);return Yt(l)?t(u,r).then(async o=>{if(!o.ok)return o;try{let s=await o.clone().json(),d=await Pe(s,e,n,l);return d===null?o:Kt(o,d)}catch(s){return console.warn(`[did-you-know] Could not patch the content index: ${Be(s)}`),o}}):t(u,r)})}function Ht(e){return typeof e=="string"?e:e instanceof URL?e.href:e.url}function Yt(e){try{return new URL(e,window.location.href).pathname.endsWith("/static/contentIndex.json")}catch{return!1}}function Kt(e,n){let t=new Headers(e.headers);return t.set("Content-Type","application/json"),t.delete("Content-Encoding"),t.delete("Content-Length"),new Response(JSON.stringify(n),{status:e.status,statusText:e.statusText,headers:t})}function Be(e){return e instanceof Error?e.message:String(e)}function de(e,n,t){if(n.selection!==null)return n.selection;let u=t!==void 0?Bn(t,window.location.href):Sn(ce()||"index",window.location.href),r=bn(e.sources,u,fetch).then(l=>(n.factsOk=l.ok,An({facts:l.facts,now:Date.now(),factsPerDay:e.factsPerDay,seedSalt:e.seedSalt,sourcesLoaded:l.ok,deckCache:n.deckCache})));return n.selection=r,r}async function Pe(e,n,t,u){try{if(!Pn(e))return console.warn("[did-you-know] contentIndex.json has an unexpected shape; leaving it untouched"),null;let r=await de(n,t,u);if(!r.sourcesLoaded)return null;let l=Rn(e,r,n,t.baseLinks);return t.patchedData=l,l}catch(r){return console.warn(`[did-you-know] Could not patch the content index: ${Be(r)}`),null}}async function Gt(){try{let e=window.fetchData??(typeof fetchData<"u"?fetchData:null);return e==null?(console.warn("[did-you-know] fetchData is not available; skipping graph patching"),null):await e}catch(e){return console.warn(`[did-you-know] Could not read the content index: ${Be(e)}`),null}}function Mn(e,n){let t=[];window.fetchData!==void 0&&t.push(window.fetchData),typeof fetchData<"u"&&t.push(fetchData);for(let u of t){if(u==null||n.patchedPromises.has(u))continue;n.patchedPromises.add(u);let r=u.then(l=>Pe(l,e,n)??l);window.fetchData===u&&(window.fetchData=r)}}async function In(e,n){if(n.patchedData!==null)return n.patchedData;if(await de(e,n),!n.factsOk)return null;let t=await Gt();return t===null?null:Pe(t,e,n)}function qt(e){for(;e.firstChild!==null;)e.removeChild(e.firstChild)}function Un(e,n,t,u,r){if(qt(e),n.length===0)return;let l=ae(t,u,r),o=document.createElement("ul");for(let s of n){let d=document.createElement("li");for(let a of l.resolve(s.text)){if(a.kind==="text"){d.appendChild(document.createTextNode(a.value));continue}let f=document.createElement("a");f.setAttribute("href",a.href),f.className="internal internal-link",f.setAttribute("data-slug",a.slug),f.textContent=a.label,d.appendChild(f)}o.appendChild(d)}e.appendChild(o)}var jn="did-you-know";function Le(e){for(;e.firstChild!==null;)e.removeChild(e.firstChild)}function Xt(){let e=document.getElementById(jn);e!==null&&Le(e)}function Nn(){let e=Se(),n=be();if(Tn(e,n),Mn(e,n),n.bound)return;n.bound=!0;let t=()=>{On()},u=()=>{Xt()};document.addEventListener("nav",t),document.addEventListener("prenav",u),n.onNav=t,n.onPrenav=u,On()}var Re=0;async function On(){let e=++Re,n=Se(),t=be(),u=ce(),r=document.getElementById(jn);if(u!=="index"||r===null){r!==null&&Le(r);return}let l=await In(n,t);if(e!==Re)return;if(l===null){r!==null&&Le(r);return}let o=await de(n,t);e===Re&&Un(r,o.facts,l,u,s=>Vt(t,s))}function Vt(e,n){e.warnedSlugs.has(n)||(e.warnedSlugs.add(n),console.warn(`[did-you-know] Unresolved wikilink "${n}"; rendered it as plain text and omitted it from the graph.`))}Nn();\n';

// src/types.ts
var defaultDidYouKnowOptions = {
  sources: ["did-you-know.json"],
  factsPerDay: 5,
  seedSalt: "",
  linkFactsTogether: false
};
var MAX_FACTS_PER_DAY = 100;
function resolveDidYouKnowOptions(userOptions = {}) {
  const options = {
    ...defaultDidYouKnowOptions,
    ...userOptions
  };
  if (userOptions.sources !== void 0) {
    if (!Array.isArray(userOptions.sources) || userOptions.sources.some((source) => typeof source !== "string" || source.trim() === "")) {
      console.warn(
        "[did-you-know] `sources` must be an array of non-empty file names; using the default."
      );
      options.sources = [...defaultDidYouKnowOptions.sources];
    } else {
      options.sources = [...userOptions.sources];
    }
  }
  if (userOptions.factsPerDay !== void 0) {
    const value = userOptions.factsPerDay;
    if (!Number.isFinite(value) || !Number.isInteger(value) || value < 1) {
      console.warn(
        `[did-you-know] Invalid factsPerDay ${String(value)}; expected a positive integer. Using ${defaultDidYouKnowOptions.factsPerDay}.`
      );
      options.factsPerDay = defaultDidYouKnowOptions.factsPerDay;
    } else if (value > MAX_FACTS_PER_DAY) {
      console.warn(
        `[did-you-know] factsPerDay ${value} exceeds the maximum of ${MAX_FACTS_PER_DAY}; clamping.`
      );
      options.factsPerDay = MAX_FACTS_PER_DAY;
    }
  }
  if (userOptions.seedSalt !== void 0 && typeof userOptions.seedSalt !== "string") {
    console.warn('[did-you-know] `seedSalt` must be a string; using the default ("").');
    options.seedSalt = defaultDidYouKnowOptions.seedSalt;
  }
  if (userOptions.linkFactsTogether !== void 0 && typeof userOptions.linkFactsTogether !== "boolean") {
    console.warn("[did-you-know] `linkFactsTogether` must be a boolean; using false.");
    options.linkFactsTogether = false;
  }
  return options;
}

// src/build-options.ts
function resolveComponentOptions(userOptions, buildOptions) {
  const effective = userOptions && Object.keys(userOptions).length > 0 ? { ...buildOptions, ...userOptions } : buildOptions;
  return resolveDidYouKnowOptions(effective);
}
function setBuildOptions(options) {
  globalThis.__didYouKnowBuildOptions = options;
}
function getBuildOptions() {
  return globalThis.__didYouKnowBuildOptions;
}
var withOptions = (script, options) => `window.__didYouKnowOptions = ${JSON.stringify(options).replace(/</g, "\\u003c")};
${script}`;
var DidYouKnow = ((userOptions) => {
  const options = resolveComponentOptions(userOptions, getBuildOptions());
  const Component = (props) => {
    if (props.fileData.slug !== "index") return null;
    return /* @__PURE__ */ jsx("div", { id: "did-you-know" });
  };
  Component.css = did_you_know_default;
  Component.beforeDOMLoaded = withOptions(bootstrap_inline_default, options);
  Component.afterDOMLoaded = withOptions(client_inline_default, options);
  return Component;
});

// src/plugin-options.ts
function init(options) {
  setBuildOptions(resolveDidYouKnowOptions(options));
}

// src/selection.ts
var MILLIS_PER_DAY = 864e5;
function dayNumber(now) {
  const epochMs = typeof now === "number" ? now : now.getTime();
  return Math.floor(epochMs / MILLIS_PER_DAY);
}
function parseUtcDay(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return void 0;
  const ms = Date.parse(`${value}T00:00:00.000Z`);
  if (Number.isNaN(ms)) return void 0;
  const date = new Date(ms);
  if (date.toISOString().slice(0, 10) !== value) return void 0;
  return Math.floor(ms / MILLIS_PER_DAY);
}
function hashString32(value) {
  let hash = 2166136261;
  for (let index2 = 0; index2 < value.length; index2++) {
    hash ^= value.charCodeAt(index2);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
function mixSeed(cycle, salt) {
  let hash = hashString32(salt);
  hash = Math.imul(hash ^ cycle, 2246822507) >>> 0;
  hash = Math.imul(hash ^ hash >>> 16, 3266489909) >>> 0;
  return (hash ^ hash >>> 13) >>> 0;
}
function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = state + 1831565813 >>> 0;
    let value = state;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}
var swap = (array, leftIndex, rightIndex) => {
  const left = array[leftIndex];
  const right = array[rightIndex];
  if (left === void 0 || right === void 0) {
    throw new Error(`Fisher-Yates index out of bounds: ${leftIndex}, ${rightIndex}`);
  }
  array[leftIndex] = left;
  array[rightIndex] = right;
};
function shuffle(items, random) {
  const result = items.slice();
  for (let index2 = result.length - 1; index2 > 0; index2--) {
    const pick = Math.floor(random() * (index2 + 1));
    swap(result, index2, pick);
  }
  return result;
}
function sortFactsById(facts) {
  return [...facts].sort((left, right) => {
    if (left.id < right.id) return -1;
    if (left.id > right.id) return 1;
    return 0;
  });
}
function deckCacheKey(cycle, count, salt) {
  return `${cycle}:${count}:${salt}`;
}
function buildDeck(sortedFacts, cycle, salt, cache) {
  const key = deckCacheKey(cycle, sortedFacts.length, salt);
  const cached = cache.get(key);
  if (cached !== void 0) return cached;
  const deck = shuffle(sortedFacts, mulberry32(mixSeed(cycle, salt)));
  cache.set(key, deck);
  return deck;
}
function selectFacts(input) {
  const day = dayNumber(input.now);
  const sourcesLoaded = input.sourcesLoaded ?? true;
  const eligible = sortFactsById(
    input.facts.filter(
      (fact) => !fact.hidden && (fact.fromDay === void 0 || day >= fact.fromDay)
    )
  );
  const eligibleCount = eligible.length;
  if (eligibleCount === 0) {
    return {
      day,
      facts: [],
      eligibleCount: 0,
      perDay: 0,
      cycle: 0,
      slot: 0,
      daysPerCycle: 0,
      deck: [],
      sourcesLoaded
    };
  }
  const perDay = Math.min(input.factsPerDay, eligibleCount);
  const daysPerCycle = Math.floor(eligibleCount / perDay);
  const cycle = Math.floor(day / daysPerCycle);
  const slot = (day % daysPerCycle + daysPerCycle) % daysPerCycle;
  const cache = input.deckCache ?? /* @__PURE__ */ new Map();
  const deck = buildDeck(eligible, cycle, input.seedSalt ?? "", cache);
  const facts = deck.slice(slot * perDay, (slot + 1) * perDay);
  return {
    day,
    facts,
    eligibleCount,
    perDay,
    cycle,
    slot,
    daysPerCycle,
    deck,
    sourcesLoaded
  };
}

// src/markup.ts
function parseWikilinks(text) {
  const segments = [];
  let buffer = "";
  let index2 = 0;
  const flush = () => {
    if (buffer.length > 0) {
      segments.push({ kind: "text", value: buffer });
      buffer = "";
    }
  };
  while (index2 < text.length) {
    if (text.startsWith("[[", index2)) {
      const close = text.indexOf("]]", index2 + 2);
      if (close === -1) {
        buffer += text.slice(index2);
        index2 = text.length;
        break;
      }
      const parsed = parseLinkInner(text.slice(index2 + 2, close));
      if (parsed === null) {
        buffer += text.slice(index2, close + 2);
        index2 = close + 2;
        continue;
      }
      flush();
      segments.push(parsed);
      index2 = close + 2;
      continue;
    }
    buffer += text.charAt(index2);
    index2++;
  }
  flush();
  return segments;
}
function parseLinkInner(inner) {
  const pipeIndex = inner.indexOf("|");
  const targetPart = pipeIndex === -1 ? inner : inner.slice(0, pipeIndex);
  const rawLabel = pipeIndex === -1 ? void 0 : inner.slice(pipeIndex + 1);
  const hashIndex = targetPart.indexOf("#");
  const slugPart = hashIndex === -1 ? targetPart : targetPart.slice(0, hashIndex);
  const rawAnchor = hashIndex === -1 ? void 0 : targetPart.slice(hashIndex + 1);
  const slug2 = slugPart.trim();
  if (slug2.length === 0) return null;
  const label = rawLabel === void 0 ? void 0 : rawLabel.trim();
  const anchor = rawAnchor === void 0 ? void 0 : rawAnchor.trim();
  return {
    kind: "link",
    slug: slug2,
    // With exactOptionalPropertyTypes, only add optional keys when defined.
    ...anchor !== void 0 && anchor.length > 0 ? { anchor } : {},
    ...label !== void 0 && label.length > 0 ? { label } : {}
  };
}
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  __defProp(target, "default", { value: mod, enumerable: true }),
  mod
));
var require_cjs = __commonJS({
  "node_modules/inline-style-parser/cjs/index.js"(exports, module) {
    var COMMENT_REGEX = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g;
    var NEWLINE_REGEX = /\n/g;
    var WHITESPACE_REGEX = /^\s*/;
    var PROPERTY_REGEX = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/;
    var COLON_REGEX = /^:\s*/;
    var VALUE_REGEX = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/;
    var SEMICOLON_REGEX = /^[;\s]*/;
    var TRIM_REGEX = /^\s+|\s+$/g;
    var NEWLINE = "\n";
    var FORWARD_SLASH = "/";
    var ASTERISK = "*";
    var EMPTY_STRING = "";
    var TYPE_COMMENT = "comment";
    var TYPE_DECLARATION = "declaration";
    function index2(style, options) {
      if (typeof style !== "string") {
        throw new TypeError("First argument must be a string");
      }
      if (!style) return [];
      options = options || {};
      var lineno = 1;
      var column = 1;
      function updatePosition(str) {
        var lines = str.match(NEWLINE_REGEX);
        if (lines) lineno += lines.length;
        var i = str.lastIndexOf(NEWLINE);
        column = ~i ? str.length - i : column + str.length;
      }
      function position3() {
        var start2 = { line: lineno, column };
        return function(node) {
          node.position = new Position(start2);
          whitespace2();
          return node;
        };
      }
      function Position(start2) {
        this.start = start2;
        this.end = { line: lineno, column };
        this.source = options.source;
      }
      Position.prototype.content = style;
      function error(msg) {
        var err = new Error(
          options.source + ":" + lineno + ":" + column + ": " + msg
        );
        err.reason = msg;
        err.filename = options.source;
        err.line = lineno;
        err.column = column;
        err.source = style;
        if (options.silent) ;
        else {
          throw err;
        }
      }
      function match(re2) {
        var m = re2.exec(style);
        if (!m) return;
        var str = m[0];
        updatePosition(str);
        style = style.slice(str.length);
        return m;
      }
      function whitespace2() {
        match(WHITESPACE_REGEX);
      }
      function comments(rules) {
        var c;
        rules = rules || [];
        while (c = comment()) {
          if (c !== false) {
            rules.push(c);
          }
        }
        return rules;
      }
      function comment() {
        var pos = position3();
        if (FORWARD_SLASH != style.charAt(0) || ASTERISK != style.charAt(1)) return;
        var i = 2;
        while (EMPTY_STRING != style.charAt(i) && (ASTERISK != style.charAt(i) || FORWARD_SLASH != style.charAt(i + 1))) {
          ++i;
        }
        i += 2;
        if (EMPTY_STRING === style.charAt(i - 1)) {
          return error("End of comment missing");
        }
        var str = style.slice(2, i - 2);
        column += 2;
        updatePosition(str);
        style = style.slice(i);
        column += 2;
        return pos({
          type: TYPE_COMMENT,
          comment: str
        });
      }
      function declaration() {
        var pos = position3();
        var prop = match(PROPERTY_REGEX);
        if (!prop) return;
        comment();
        if (!match(COLON_REGEX)) return error("property missing ':'");
        var val = match(VALUE_REGEX);
        var ret = pos({
          type: TYPE_DECLARATION,
          property: trim(prop[0].replace(COMMENT_REGEX, EMPTY_STRING)),
          value: val ? trim(val[0].replace(COMMENT_REGEX, EMPTY_STRING)) : EMPTY_STRING
        });
        match(SEMICOLON_REGEX);
        return ret;
      }
      function declarations() {
        var decls = [];
        comments(decls);
        var decl;
        while (decl = declaration()) {
          if (decl !== false) {
            decls.push(decl);
            comments(decls);
          }
        }
        return decls;
      }
      whitespace2();
      return declarations();
    }
    function trim(str) {
      return str ? str.replace(TRIM_REGEX, EMPTY_STRING) : EMPTY_STRING;
    }
    module.exports = index2;
  }
});
var require_cjs2 = __commonJS({
  "node_modules/style-to-object/cjs/index.js"(exports) {
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.default = StyleToObject;
    var inline_style_parser_1 = __importDefault(require_cjs());
    function StyleToObject(style, iterator) {
      let styleObject = null;
      if (!style || typeof style !== "string") {
        return styleObject;
      }
      const declarations = (0, inline_style_parser_1.default)(style);
      const hasIterator = typeof iterator === "function";
      declarations.forEach((declaration) => {
        if (declaration.type !== "declaration") {
          return;
        }
        const { property, value } = declaration;
        if (hasIterator) {
          iterator(property, value, declaration);
        } else if (value) {
          styleObject = styleObject || {};
          styleObject[property] = value;
        }
      });
      return styleObject;
    }
  }
});
var require_utilities = __commonJS({
  "node_modules/style-to-js/cjs/utilities.js"(exports) {
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.camelCase = void 0;
    var CUSTOM_PROPERTY_REGEX = /^--[a-zA-Z0-9_-]+$/;
    var HYPHEN_REGEX = /-([a-z])/g;
    var NO_HYPHEN_REGEX = /^[^-]+$/;
    var VENDOR_PREFIX_REGEX = /^-(webkit|moz|ms|o|khtml)-/;
    var MS_VENDOR_PREFIX_REGEX = /^-(ms)-/;
    var skipCamelCase = function(property) {
      return !property || NO_HYPHEN_REGEX.test(property) || CUSTOM_PROPERTY_REGEX.test(property);
    };
    var capitalize2 = function(match, character) {
      return character.toUpperCase();
    };
    var trimHyphen = function(match, prefix) {
      return "".concat(prefix, "-");
    };
    var camelCase = function(property, options) {
      if (options === void 0) {
        options = {};
      }
      if (skipCamelCase(property)) {
        return property;
      }
      property = property.toLowerCase();
      if (options.reactCompat) {
        property = property.replace(MS_VENDOR_PREFIX_REGEX, trimHyphen);
      } else {
        property = property.replace(VENDOR_PREFIX_REGEX, trimHyphen);
      }
      return property.replace(HYPHEN_REGEX, capitalize2);
    };
    exports.camelCase = camelCase;
  }
});
var require_cjs3 = __commonJS({
  "node_modules/style-to-js/cjs/index.js"(exports, module) {
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    var style_to_object_1 = __importDefault(require_cjs2());
    var utilities_1 = require_utilities();
    function StyleToJS(style, options) {
      var output = {};
      if (!style || typeof style !== "string") {
        return output;
      }
      (0, style_to_object_1.default)(style, function(property, value) {
        if (property && value) {
          output[(0, utilities_1.camelCase)(property, options)] = value;
        }
      });
      return output;
    }
    StyleToJS.default = StyleToJS;
    module.exports = StyleToJS;
  }
});
var regex = /[\0-\x1F!-,\.\/:-@\[-\^`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482\u0530\u0557\u0558\u055A-\u055F\u0589-\u0590\u05BE\u05C0\u05C3\u05C6\u05C8-\u05CF\u05EB-\u05EE\u05F3-\u060F\u061B-\u061F\u066A-\u066D\u06D4\u06DD\u06DE\u06E9\u06FD\u06FE\u0700-\u070F\u074B\u074C\u07B2-\u07BF\u07F6-\u07F9\u07FB\u07FC\u07FE\u07FF\u082E-\u083F\u085C-\u085F\u086B-\u089F\u08B5\u08C8-\u08D2\u08E2\u0964\u0965\u0970\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA\u09BB\u09C5\u09C6\u09C9\u09CA\u09CF-\u09D6\u09D8-\u09DB\u09DE\u09E4\u09E5\u09F2-\u09FB\u09FD\u09FF\u0A00\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A\u0A3B\u0A3D\u0A43-\u0A46\u0A49\u0A4A\u0A4E-\u0A50\u0A52-\u0A58\u0A5D\u0A5F-\u0A65\u0A76-\u0A80\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA\u0ABB\u0AC6\u0ACA\u0ACE\u0ACF\u0AD1-\u0ADF\u0AE4\u0AE5\u0AF0-\u0AF8\u0B00\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A\u0B3B\u0B45\u0B46\u0B49\u0B4A\u0B4E-\u0B54\u0B58-\u0B5B\u0B5E\u0B64\u0B65\u0B70\u0B72-\u0B81\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BBD\u0BC3-\u0BC5\u0BC9\u0BCE\u0BCF\u0BD1-\u0BD6\u0BD8-\u0BE5\u0BF0-\u0BFF\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C45\u0C49\u0C4E-\u0C54\u0C57\u0C5B-\u0C5F\u0C64\u0C65\u0C70-\u0C7F\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA\u0CBB\u0CC5\u0CC9\u0CCE-\u0CD4\u0CD7-\u0CDD\u0CDF\u0CE4\u0CE5\u0CF0\u0CF3-\u0CFF\u0D0D\u0D11\u0D45\u0D49\u0D4F-\u0D53\u0D58-\u0D5E\u0D64\u0D65\u0D70-\u0D79\u0D80\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DC9\u0DCB-\u0DCE\u0DD5\u0DD7\u0DE0-\u0DE5\u0DF0\u0DF1\u0DF4-\u0E00\u0E3B-\u0E3F\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EBE\u0EBF\u0EC5\u0EC7\u0ECE\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F17\u0F1A-\u0F1F\u0F2A-\u0F34\u0F36\u0F38\u0F3A-\u0F3D\u0F48\u0F6D-\u0F70\u0F85\u0F98\u0FBD-\u0FC5\u0FC7-\u0FFF\u104A-\u104F\u109E\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B\u135C\u1360-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u170D\u1715-\u171F\u1735-\u173F\u1754-\u175F\u176D\u1771\u1774-\u177F\u17D4-\u17D6\u17D8-\u17DB\u17DE\u17DF\u17EA-\u180A\u180E\u180F\u181A-\u181F\u1879-\u187F\u18AB-\u18AF\u18F6-\u18FF\u191F\u192C-\u192F\u193C-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DA-\u19FF\u1A1C-\u1A1F\u1A5F\u1A7D\u1A7E\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1AAF\u1AC1-\u1AFF\u1B4C-\u1B4F\u1B5A-\u1B6A\u1B74-\u1B7F\u1BF4-\u1BFF\u1C38-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C89-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CCF\u1CD3\u1CFB-\u1CFF\u1DFA\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u203E\u2041-\u2053\u2055-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u20CF\u20F1-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u215F\u2189-\u24B5\u24EA-\u2BFF\u2C2F\u2C5F\u2CE5-\u2CEA\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7E\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF\u2E00-\u2E2E\u2E30-\u3004\u3008-\u3020\u3030\u3036\u3037\u303D-\u3040\u3097\u3098\u309B\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\u9FFD-\u9FFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA673\uA67E\uA6F2-\uA716\uA720\uA721\uA789\uA78A\uA7C0\uA7C1\uA7CB-\uA7F4\uA828-\uA82B\uA82D-\uA83F\uA874-\uA87F\uA8C6-\uA8CF\uA8DA-\uA8DF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA954-\uA95F\uA97D-\uA97F\uA9C1-\uA9CE\uA9DA-\uA9DF\uA9FF\uAA37-\uAA3F\uAA4E\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAAC3-\uAADA\uAADE\uAADF\uAAF0\uAAF1\uAAF7-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABEB\uABEE\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFDFF\uFE10-\uFE1F\uFE30-\uFE32\uFE35-\uFE4C\uFE50-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF3E\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD3F\uDD75-\uDDFC\uDDFE-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEDF\uDEE1-\uDEFF\uDF20-\uDF2C\uDF4B-\uDF4F\uDF7B-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE04\uDE07-\uDE0B\uDE14\uDE18\uDE36\uDE37\uDE3B-\uDE3E\uDE40-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE7-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD28-\uDD2F\uDD3A-\uDE7F\uDEAA\uDEAD-\uDEAF\uDEB2-\uDEFF\uDF1D-\uDF26\uDF28-\uDF2F\uDF51-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC47-\uDC65\uDC70-\uDC7E\uDCBB-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDCFF\uDD35\uDD40-\uDD43\uDD48-\uDD4F\uDD74\uDD75\uDD77-\uDD7F\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDFF\uDE12\uDE38-\uDE3D\uDE3F-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEEB-\uDEEF\uDEFA-\uDEFF\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A\uDF45\uDF46\uDF49\uDF4A\uDF4E\uDF4F\uDF51-\uDF56\uDF58-\uDF5C\uDF64\uDF65\uDF6D-\uDF6F\uDF75-\uDFFF]|\uD805[\uDC4B-\uDC4F\uDC5A-\uDC5D\uDC62-\uDC7F\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDB6\uDDB7\uDDC1-\uDDD7\uDDDE-\uDDFF\uDE41-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEB9-\uDEBF\uDECA-\uDEFF\uDF1B\uDF1C\uDF2C-\uDF2F\uDF3A-\uDFFF]|\uD806[\uDC3B-\uDC9F\uDCEA-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD36\uDD39\uDD3A\uDD44-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD8\uDDD9\uDDE2\uDDE5-\uDDFF\uDE3F-\uDE46\uDE48-\uDE4F\uDE9A-\uDE9C\uDE9E-\uDEBF\uDEF9-\uDFFF]|\uD807[\uDC09\uDC37\uDC41-\uDC4F\uDC5A-\uDC71\uDC90\uDC91\uDCA8\uDCB7-\uDCFF\uDD07\uDD0A\uDD37-\uDD39\uDD3B\uDD3E\uDD48-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8F\uDD92\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF7-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD80B\uD80E-\uD810\uD812-\uD819\uD824-\uD82B\uD82D\uD82E\uD830-\uD833\uD837\uD839\uD83D\uD83F\uD87B-\uD87D\uD87F\uD885-\uDB3F\uDB41-\uDBFF][\uDC00-\uDFFF]|\uD80D[\uDC2F-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDECF\uDEEE\uDEEF\uDEF5-\uDEFF\uDF37-\uDF3F\uDF44-\uDF4F\uDF5A-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDE3F\uDE80-\uDEFF\uDF4B-\uDF4E\uDF88-\uDF8E\uDFA0-\uDFDF\uDFE2\uDFE5-\uDFEF\uDFF2-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFF\uDD09-\uDFFF]|\uD82C[\uDD1F-\uDD4F\uDD53-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDC9C\uDC9F-\uDFFF]|\uD834[\uDC00-\uDD64\uDD6A-\uDD6C\uDD73-\uDD7A\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDE41\uDE45-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85-\uDE9A\uDEA0\uDEB0-\uDFFF]|\uD838[\uDC07\uDC19\uDC1A\uDC22\uDC25\uDC2B-\uDCFF\uDD2D-\uDD2F\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDEBF\uDEFA-\uDFFF]|\uD83A[\uDCC5-\uDCCF\uDCD7-\uDCFF\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDD2F\uDD4A-\uDD4F\uDD6A-\uDD6F\uDD8A-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEDE-\uDEFF]|\uD86D[\uDF35-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDFFF]|\uDB40[\uDC00-\uDCFF\uDDF0-\uDFFF]/g;
function slug(value, maintainCase) {
  if (typeof value !== "string") return "";
  value = value.toLowerCase();
  return value.replace(regex, "").replace(/ /g, "-");
}
function simplifySlug(fp) {
  const res = stripSlashes(trimSuffix(fp, "index"), true);
  return res.length === 0 ? "/" : res;
}
function slugifyFilePath(fp, excludeExt) {
  fp = stripSlashes(fp);
  const ext = getFileExtension(fp);
  const withoutFileExt = fp.replace(new RegExp(ext + "$"), "");
  const finalExt = [".md", ".html", void 0].includes(ext) ? "" : ext;
  let slug2 = _sluggify(withoutFileExt);
  if (endsWith(slug2, "_index")) {
    slug2 = slug2.replace(/_index$/, "index");
  }
  const segments = slug2.split("/");
  if (segments.length >= 2 && segments[segments.length - 1] === segments[segments.length - 2]) {
    segments[segments.length - 1] = "index";
    slug2 = segments.join("/");
  }
  return slug2 + (finalExt ?? "");
}
function joinSegments(...args) {
  if (args.length === 0) {
    return "";
  }
  let joined = args.filter((segment) => segment !== "" && segment !== "/").map((segment) => stripSlashes(segment)).join("/");
  const first = args[0];
  const last = args[args.length - 1];
  if (first?.startsWith("/")) {
    joined = "/" + joined;
  }
  if (last?.endsWith("/")) {
    joined = joined + "/";
  }
  return joined;
}
function endsWith(s, suffix) {
  return s === suffix || s.endsWith("/" + suffix);
}
function trimSuffix(s, suffix) {
  if (endsWith(s, suffix)) {
    s = s.slice(0, -suffix.length);
  }
  return s;
}
function stripSlashes(s, onlyStripPrefix) {
  if (s.startsWith("/")) {
    s = s.substring(1);
  }
  if (!onlyStripPrefix && s.endsWith("/")) {
    s = s.slice(0, -1);
  }
  return s;
}
function getFileExtension(s) {
  return s.match(/\.[A-Za-z0-9]+$/)?.[0];
}
function isFolderPath(fplike) {
  return fplike.endsWith("/") || endsWith(fplike, "index") || endsWith(fplike, "index.md") || endsWith(fplike, "index.html");
}
function pathToRoot(slug2) {
  let rootPath = slug2.split("/").filter((x) => x !== "").slice(0, -1).map((_) => "..").join("/");
  if (rootPath.length === 0) {
    rootPath = ".";
  }
  return rootPath;
}
function resolveRelative(current, target) {
  const res = joinSegments(pathToRoot(current), simplifySlug(target));
  return res;
}
function slugHeading(text2) {
  return slug(text2);
}
function splitAnchor(link) {
  const [fp, anchor] = link.split("#", 2);
  if (fp.endsWith(".pdf")) {
    return [fp, anchor === void 0 ? "" : `#${anchor}`];
  }
  if (anchor === void 0) {
    return [fp, ""];
  }
  const bare = anchor.startsWith("^") ? anchor.slice(1) : anchor;
  const slugged = "#" + slugHeading(bare);
  return [fp, slugged];
}
function transformInternalLink(link) {
  const [fplike, anchor] = splitAnchor(decodeURI(link));
  const segments = fplike.split("/").filter((x) => x.length > 0);
  const prefix = segments.filter(_isRelativeSegment).join("/");
  const fp = segments.filter((seg) => !_isRelativeSegment(seg) && seg !== "").join("/");
  const slugged = slugifyFilePath(fp);
  const simpleSlug = simplifySlug(slugged);
  const folderPath = isFolderPath(fplike) || isFolderPath(slugged);
  const joined = joinSegments(stripSlashes(prefix), stripSlashes(simpleSlug));
  const trail = folderPath ? "/" : "";
  const res = _addRelativeToStart(joined) + trail + anchor;
  return res;
}
function transformLink(src, target, opts) {
  const targetSlug = transformInternalLink(target);
  if (opts.strategy === "relative") {
    return _resolveRelativeFolderNote(src, target) ?? targetSlug;
  } else {
    const effectiveSrc = !endsWith(src, "index") && opts.allSlugs.includes(`${src}/index`) ? `${src}/index` : src;
    const folderTail = isFolderPath(targetSlug) ? "/" : "";
    const canonicalSlug = stripSlashes(targetSlug.slice(".".length));
    const [targetCanonical, targetAnchor] = splitAnchor(canonicalSlug);
    if (opts.strategy === "shortest") {
      const isMultiSegment = targetCanonical.includes("/");
      const isFolderTarget = isFolderPath(targetSlug);
      let matchingFileNames = opts.allSlugs.filter((slug2) => {
        if (isMultiSegment) {
          if (slug2 === targetCanonical || slug2.endsWith("/" + targetCanonical)) {
            return true;
          }
          if (isFolderTarget) {
            const withIndex = targetCanonical + "/index";
            return slug2 === withIndex || slug2.endsWith("/" + withIndex);
          }
          return false;
        }
        const parts = slug2.split("/");
        const fileName = parts.at(-1);
        return targetCanonical === fileName;
      });
      if (matchingFileNames.length === 0 && !isMultiSegment) {
        matchingFileNames = opts.allSlugs.filter((slug2) => {
          const parts = slug2.split("/");
          return parts.at(-1) === "index" && parts.at(-2) === targetCanonical;
        });
      }
      if (matchingFileNames.length === 1) {
        const matchedSlug = matchingFileNames[0];
        return resolveRelative(effectiveSrc, matchedSlug) + targetAnchor;
      }
    }
    return joinSegments(pathToRoot(effectiveSrc), canonicalSlug) + folderTail;
  }
}
function _resolveRelativeFolderNote(src, target) {
  let decoded;
  try {
    decoded = decodeURI(target);
  } catch {
    return void 0;
  }
  const hashIdx = decoded.indexOf("#");
  const fplike = hashIdx === -1 ? decoded : decoded.slice(0, hashIdx);
  const rest = hashIdx === -1 ? "" : decoded.slice(hashIdx);
  if (fplike === "" || fplike.endsWith("/") || fplike.startsWith("/")) return void 0;
  const ext = getFileExtension(fplike);
  if (![".md", ".html", void 0].includes(ext)) return void 0;
  const segments = fplike.split("/");
  const fileName = segments[segments.length - 1];
  const fileSlug = slugifyPath(ext ? fileName.slice(0, -ext.length) : fileName);
  if (fileSlug === "index") return void 0;
  const resolved = src.split("/").slice(0, -1);
  for (const seg of segments.slice(0, -1)) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") {
      if (resolved.length === 0) return void 0;
      resolved.pop();
    } else {
      resolved.push(slugifyPath(seg));
    }
  }
  if (resolved.length === 0 || resolved[resolved.length - 1] !== fileSlug) return void 0;
  segments[segments.length - 1] = "index" + (ext ?? "");
  return transformInternalLink(encodeURI(segments.join("/") + rest));
}
function slugifyPath(s) {
  return s.split("/").map(
    (segment) => segment.replace(/\s/g, "-").replace(/&/g, "-and-").replace(/%/g, "-percent").replace(/\?/g, "").replace(/#/g, "").replace(/[<>:"|*]/g, "").toLowerCase()
  ).join("/").replace(/\/$/, "");
}
function _sluggify(s) {
  return slugifyPath(s);
}
function _isRelativeSegment(s) {
  return /^\.{0,2}$/.test(s);
}
function _addRelativeToStart(s) {
  if (s === "") {
    s = ".";
  }
  if (!s.startsWith(".")) {
    s = joinSegments(".", s);
  }
  return s;
}
var Schema = class {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(property, normal, space) {
    this.normal = normal;
    this.property = property;
    if (space) {
      this.space = space;
    }
  }
};
Schema.prototype.normal = {};
Schema.prototype.property = {};
Schema.prototype.space = void 0;
function merge(definitions, space) {
  const property = {};
  const normal = {};
  for (const definition of definitions) {
    Object.assign(property, definition.property);
    Object.assign(normal, definition.normal);
  }
  return new Schema(property, normal, space);
}
function normalize(value) {
  return value.toLowerCase();
}
var Info = class {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(property, attribute) {
    this.attribute = attribute;
    this.property = property;
  }
};
Info.prototype.attribute = "";
Info.prototype.booleanish = false;
Info.prototype.boolean = false;
Info.prototype.commaOrSpaceSeparated = false;
Info.prototype.commaSeparated = false;
Info.prototype.defined = false;
Info.prototype.mustUseProperty = false;
Info.prototype.number = false;
Info.prototype.overloadedBoolean = false;
Info.prototype.property = "";
Info.prototype.spaceSeparated = false;
Info.prototype.space = void 0;
var types_exports = {};
__export(types_exports, {
  boolean: () => boolean,
  booleanish: () => booleanish,
  commaOrSpaceSeparated: () => commaOrSpaceSeparated,
  commaSeparated: () => commaSeparated,
  number: () => number,
  overloadedBoolean: () => overloadedBoolean,
  spaceSeparated: () => spaceSeparated
});
var powers = 0;
var boolean = increment();
var booleanish = increment();
var overloadedBoolean = increment();
var number = increment();
var spaceSeparated = increment();
var commaSeparated = increment();
var commaOrSpaceSeparated = increment();
function increment() {
  return 2 ** ++powers;
}
var checks = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(types_exports)
);
var DefinedInfo = class extends Info {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(property, attribute, mask, space) {
    let index2 = -1;
    super(property, attribute);
    mark(this, "space", space);
    if (typeof mask === "number") {
      while (++index2 < checks.length) {
        const check = checks[index2];
        mark(this, checks[index2], (mask & types_exports[check]) === types_exports[check]);
      }
    }
  }
};
DefinedInfo.prototype.defined = true;
function mark(values, key, value) {
  if (value) {
    values[key] = value;
  }
}
function create(definition) {
  const properties = {};
  const normals = {};
  for (const [property, value] of Object.entries(definition.properties)) {
    const info = new DefinedInfo(
      property,
      definition.transform(definition.attributes || {}, property),
      value,
      definition.space
    );
    if (definition.mustUseProperty && definition.mustUseProperty.includes(property)) {
      info.mustUseProperty = true;
    }
    properties[property] = info;
    normals[normalize(property)] = property;
    normals[normalize(info.attribute)] = property;
  }
  return new Schema(properties, normals, definition.space);
}
var aria = create({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: booleanish,
    ariaAutoComplete: null,
    ariaBusy: booleanish,
    ariaChecked: booleanish,
    ariaColCount: number,
    ariaColIndex: number,
    ariaColSpan: number,
    ariaControls: spaceSeparated,
    ariaCurrent: null,
    ariaDescribedBy: spaceSeparated,
    ariaDetails: null,
    ariaDisabled: booleanish,
    ariaDropEffect: spaceSeparated,
    ariaErrorMessage: null,
    ariaExpanded: booleanish,
    ariaFlowTo: spaceSeparated,
    ariaGrabbed: booleanish,
    ariaHasPopup: null,
    ariaHidden: booleanish,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: spaceSeparated,
    ariaLevel: number,
    ariaLive: null,
    ariaModal: booleanish,
    ariaMultiLine: booleanish,
    ariaMultiSelectable: booleanish,
    ariaOrientation: null,
    ariaOwns: spaceSeparated,
    ariaPlaceholder: null,
    ariaPosInSet: number,
    ariaPressed: booleanish,
    ariaReadOnly: booleanish,
    ariaRelevant: null,
    ariaRequired: booleanish,
    ariaRoleDescription: spaceSeparated,
    ariaRowCount: number,
    ariaRowIndex: number,
    ariaRowSpan: number,
    ariaSelected: booleanish,
    ariaSetSize: number,
    ariaSort: null,
    ariaValueMax: number,
    ariaValueMin: number,
    ariaValueNow: number,
    ariaValueText: null,
    role: null
  },
  transform(_, property) {
    return property === "role" ? property : "aria-" + property.slice(4).toLowerCase();
  }
});
function caseSensitiveTransform(attributes, attribute) {
  return attribute in attributes ? attributes[attribute] : attribute;
}
function caseInsensitiveTransform(attributes, property) {
  return caseSensitiveTransform(attributes, property.toLowerCase());
}
var html = create({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: commaSeparated,
    acceptCharset: spaceSeparated,
    accessKey: spaceSeparated,
    action: null,
    allow: null,
    allowFullScreen: boolean,
    allowPaymentRequest: boolean,
    allowUserMedia: boolean,
    alpha: boolean,
    alt: null,
    as: null,
    async: boolean,
    autoCapitalize: null,
    autoComplete: spaceSeparated,
    autoFocus: boolean,
    autoPlay: boolean,
    blocking: spaceSeparated,
    capture: null,
    charSet: null,
    checked: boolean,
    cite: null,
    className: spaceSeparated,
    closedBy: null,
    colorSpace: null,
    cols: number,
    colSpan: number,
    command: null,
    commandFor: null,
    content: null,
    contentEditable: booleanish,
    controls: boolean,
    controlsList: spaceSeparated,
    coords: number | commaSeparated,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: boolean,
    defer: boolean,
    dir: null,
    dirName: null,
    disabled: boolean,
    download: overloadedBoolean,
    draggable: booleanish,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: boolean,
    formTarget: null,
    headers: spaceSeparated,
    height: number,
    hidden: overloadedBoolean,
    high: number,
    href: null,
    hrefLang: null,
    htmlFor: spaceSeparated,
    httpEquiv: spaceSeparated,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: boolean,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: boolean,
    itemId: null,
    itemProp: spaceSeparated,
    itemRef: spaceSeparated,
    itemScope: boolean,
    itemType: spaceSeparated,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: boolean,
    low: number,
    manifest: null,
    max: null,
    maxLength: number,
    media: null,
    method: null,
    min: null,
    minLength: number,
    multiple: boolean,
    muted: boolean,
    name: null,
    nonce: null,
    noModule: boolean,
    noValidate: boolean,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: boolean,
    optimum: number,
    pattern: null,
    ping: spaceSeparated,
    placeholder: null,
    playsInline: boolean,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: boolean,
    referrerPolicy: null,
    rel: spaceSeparated,
    required: boolean,
    reversed: boolean,
    rows: number,
    rowSpan: number,
    sandbox: spaceSeparated,
    scope: null,
    scoped: boolean,
    seamless: boolean,
    selected: boolean,
    shadowRootClonable: boolean,
    shadowRootCustomElementRegistry: boolean,
    shadowRootDelegatesFocus: boolean,
    shadowRootMode: null,
    shadowRootSerializable: boolean,
    shape: null,
    size: number,
    sizes: null,
    slot: null,
    span: number,
    spellCheck: booleanish,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: number,
    step: null,
    style: null,
    tabIndex: number,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: boolean,
    useMap: null,
    value: booleanish,
    width: number,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: spaceSeparated,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: number,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: number,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: boolean,
    // Lists. Use CSS to reduce space between items instead
    declare: boolean,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: number,
    // `<img>` and `<object>`
    leftMargin: number,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: number,
    // `<body>`
    marginWidth: number,
    // `<body>`
    noResize: boolean,
    // `<frame>`
    noHref: boolean,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: boolean,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: boolean,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: number,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: booleanish,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: number,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: number,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    credentialless: boolean,
    disablePictureInPicture: boolean,
    disableRemotePlayback: boolean,
    exportParts: commaSeparated,
    part: spaceSeparated,
    prefix: null,
    property: null,
    results: number,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: caseInsensitiveTransform
});
var svg = create({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    maskType: "mask-type",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: commaOrSpaceSeparated,
    accentHeight: number,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: number,
    amplitude: number,
    arabicForm: null,
    ascent: number,
    attributeName: null,
    attributeType: null,
    azimuth: number,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: number,
    by: null,
    calcMode: null,
    capHeight: number,
    className: spaceSeparated,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: number,
    diffuseConstant: number,
    direction: null,
    display: null,
    dur: null,
    divisor: number,
    dominantBaseline: null,
    download: boolean,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: number,
    enableBackground: null,
    end: null,
    event: null,
    exponent: number,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: number,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: commaSeparated,
    g2: commaSeparated,
    glyphName: commaSeparated,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: number,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: number,
    horizOriginX: number,
    horizOriginY: number,
    id: null,
    ideographic: number,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: number,
    k: number,
    k1: number,
    k2: number,
    k3: number,
    k4: number,
    kernelMatrix: commaOrSpaceSeparated,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: number,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskType: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: number,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: number,
    overlineThickness: number,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: number,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: spaceSeparated,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: number,
    pointsAtY: number,
    pointsAtZ: number,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: commaOrSpaceSeparated,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: commaOrSpaceSeparated,
    rev: commaOrSpaceSeparated,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: commaOrSpaceSeparated,
    requiredFeatures: commaOrSpaceSeparated,
    requiredFonts: commaOrSpaceSeparated,
    requiredFormats: commaOrSpaceSeparated,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: number,
    specularExponent: number,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: number,
    strikethroughThickness: number,
    string: null,
    stroke: null,
    strokeDashArray: commaOrSpaceSeparated,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: number,
    strokeOpacity: number,
    strokeWidth: null,
    style: null,
    surfaceScale: number,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: commaOrSpaceSeparated,
    tabIndex: number,
    tableValues: null,
    target: null,
    targetX: number,
    targetY: number,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: commaOrSpaceSeparated,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: number,
    underlineThickness: number,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: number,
    values: null,
    vAlphabetic: number,
    vMathematical: number,
    vectorEffect: null,
    vHanging: number,
    vIdeographic: number,
    version: null,
    vertAdvY: number,
    vertOriginX: number,
    vertOriginY: number,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: number,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: caseSensitiveTransform
});
var xlink = create({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(_, property) {
    return "xlink:" + property.slice(5).toLowerCase();
  }
});
var xmlns = create({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: caseInsensitiveTransform
});
var xml = create({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(_, property) {
    return "xml:" + property.slice(3).toLowerCase();
  }
});
merge([aria, html, xlink, xmlns, xml], "html");
merge([aria, svg, xlink, xmlns, xml], "svg");
__toESM(require_cjs3());
function stringifyPosition(value) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("position" in value || "type" in value) {
    return position2(value.position);
  }
  if ("start" in value || "end" in value) {
    return position2(value);
  }
  if ("line" in value || "column" in value) {
    return point2(value);
  }
  return "";
}
function point2(point3) {
  return index(point3 && point3.line) + ":" + index(point3 && point3.column);
}
function position2(pos) {
  return point2(pos && pos.start) + "-" + point2(pos && pos.end);
}
function index(value) {
  return value && typeof value === "number" ? value : 1;
}
var VFileMessage = class extends Error {
  /**
   * Create a message for `reason`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {Options | null | undefined} [options]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns
   *   Instance of `VFileMessage`.
   */
  // eslint-disable-next-line complexity
  constructor(causeOrReason, optionsOrParentOrPlace, origin) {
    super();
    if (typeof optionsOrParentOrPlace === "string") {
      origin = optionsOrParentOrPlace;
      optionsOrParentOrPlace = void 0;
    }
    let reason = "";
    let options = {};
    let legacyCause = false;
    if (optionsOrParentOrPlace) {
      if ("line" in optionsOrParentOrPlace && "column" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("start" in optionsOrParentOrPlace && "end" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("type" in optionsOrParentOrPlace) {
        options = {
          ancestors: [optionsOrParentOrPlace],
          place: optionsOrParentOrPlace.position
        };
      } else {
        options = { ...optionsOrParentOrPlace };
      }
    }
    if (typeof causeOrReason === "string") {
      reason = causeOrReason;
    } else if (!options.cause && causeOrReason) {
      legacyCause = true;
      reason = causeOrReason.message;
      options.cause = causeOrReason;
    }
    if (!options.ruleId && !options.source && typeof origin === "string") {
      const index2 = origin.indexOf(":");
      if (index2 === -1) {
        options.ruleId = origin;
      } else {
        options.source = origin.slice(0, index2);
        options.ruleId = origin.slice(index2 + 1);
      }
    }
    if (!options.place && options.ancestors && options.ancestors) {
      const parent = options.ancestors[options.ancestors.length - 1];
      if (parent) {
        options.place = parent.position;
      }
    }
    const start2 = options.place && "start" in options.place ? options.place.start : options.place;
    this.ancestors = options.ancestors || void 0;
    this.cause = options.cause || void 0;
    this.column = start2 ? start2.column : void 0;
    this.fatal = void 0;
    this.file = "";
    this.message = reason;
    this.line = start2 ? start2.line : void 0;
    this.name = stringifyPosition(options.place) || "1:1";
    this.place = options.place || void 0;
    this.reason = this.message;
    this.ruleId = options.ruleId || void 0;
    this.source = options.source || void 0;
    this.stack = legacyCause && options.cause && typeof options.cause.stack === "string" ? options.cause.stack : "";
    this.actual = void 0;
    this.expected = void 0;
    this.note = void 0;
    this.url = void 0;
  }
};
VFileMessage.prototype.file = "";
VFileMessage.prototype.name = "";
VFileMessage.prototype.reason = "";
VFileMessage.prototype.message = "";
VFileMessage.prototype.stack = "";
VFileMessage.prototype.column = void 0;
VFileMessage.prototype.line = void 0;
VFileMessage.prototype.ancestors = void 0;
VFileMessage.prototype.cause = void 0;
VFileMessage.prototype.fatal = void 0;
VFileMessage.prototype.place = void 0;
VFileMessage.prototype.ruleId = void 0;
VFileMessage.prototype.source = void 0;

// src/slugs.ts
function normaliseSlug(input) {
  const withoutDot = input.trim().replace(/^\.\/+/, "");
  const withoutExtension = withoutDot.replace(/\.(md|html)$/i, "");
  const segments = withoutExtension.split("/").filter((segment) => segment.length > 0).map((segment) => slugifyPath(segment));
  const last = segments.length - 1;
  if (last >= 0 && segments[last] === "_index") segments[last] = "index";
  if (last >= 1 && segments[last] === segments[last - 1]) segments[last] = "index";
  return segments.join("/");
}
function pathToRoot2(slug2) {
  const segments = slug2.split("/").filter((segment) => segment.length > 0);
  const parents = segments.length - 1;
  return parents <= 0 ? "." : Array(parents).fill("..").join("/");
}
function simplifySlug2(slug2) {
  const value = slug2.trim();
  if (value === "index") return "/";
  if (value.endsWith("/index")) return `${value.slice(0, "/index".length * -1)}/`;
  const withoutLeading = value.replace(/^\/+/, "");
  return withoutLeading === "" ? "/" : withoutLeading;
}
function relativeUrl(currentSlug, targetSlug) {
  const root = pathToRoot2(currentSlug);
  const target = simplifySlug2(targetSlug);
  if (target === "/") return root === "." ? "./" : `${root}/`;
  const prefix = root === "." ? "./" : `${root}/`;
  return `${prefix}${target}`;
}
function fallbackLabel(slug2) {
  const withoutAnchor = slug2.split("#")[0] ?? slug2;
  const segments = withoutAnchor.split("/").filter((segment) => segment.length > 0);
  const last = segments.at(-1) ?? withoutAnchor;
  return last.replace(/-/g, " ");
}
function createResolverIndex(data, currentSlug) {
  const allSlugs = Object.keys(data);
  const options = { strategy: "shortest", allSlugs };
  const hrefToSlug = /* @__PURE__ */ new Map();
  for (const key of allSlugs) {
    const href = transformLink(currentSlug, key, options).split("#")[0] ?? "";
    hrefToSlug.set(href, key);
  }
  return { options, hrefToSlug };
}
function createSlugResolver(data, currentSlug, onUnresolved) {
  const index2 = createResolverIndex(data, currentSlug);
  return {
    resolve(text) {
      const resolved = [];
      for (const segment of parseWikilinks(text)) {
        if (segment.kind === "text") {
          resolved.push({ kind: "text", value: segment.value });
          continue;
        }
        const resolvedHref = transformLink(currentSlug, segment.slug, index2.options);
        const actual = index2.hrefToSlug.get(resolvedHref.split("#")[0] ?? resolvedHref);
        if (actual === void 0) {
          onUnresolved?.(segment.slug);
          resolved.push({
            kind: "text",
            value: segment.label ?? fallbackLabel(segment.slug)
          });
          continue;
        }
        const title = data[actual]?.title;
        resolved.push({
          kind: "link",
          slug: actual,
          ...segment.anchor !== void 0 ? { anchor: segment.anchor } : {},
          label: segment.label ?? (title !== void 0 && title.length > 0 ? title : fallbackLabel(segment.slug)),
          href: `${resolvedHref}${segment.anchor ? `#${segment.anchor}` : ""}`
        });
      }
      return resolved;
    }
  };
}
function resolvedSlugs(resolver, text) {
  const slugs = [];
  for (const segment of resolver.resolve(text)) {
    if (segment.kind === "link") slugs.push(segment.slug);
  }
  return slugs;
}
function staticRelativePath(currentSlug, file) {
  const root = pathToRoot2(currentSlug);
  const prefix = root === "." ? "./" : `${root}/`;
  return `${prefix}static/${encodeURIComponent(file)}`;
}
function resolveStaticUrl(currentSlug, file, baseUrl) {
  return new URL(staticRelativePath(currentSlug, file), baseUrl).href;
}
function siteRootFromContentIndexUrl(contentIndexUrl) {
  const url = new URL(contentIndexUrl.toString());
  const staticDirectory = new URL(".", url);
  return new URL("..", staticDirectory).href;
}
function slugFromUrl(currentUrl, siteRootUrl) {
  const current = new URL(currentUrl.toString());
  const root = new URL(siteRootUrl.toString());
  const rootPath = root.pathname.endsWith("/") ? root.pathname : `${root.pathname}/`;
  const currentPath = current.pathname;
  if (!currentPath.startsWith(rootPath)) return "";
  let rest = currentPath.slice(rootPath.length);
  if (rest.endsWith("/index.html")) rest = rest.slice(0, -"index.html".length);
  if (rest.endsWith("/")) rest = rest.slice(0, -1);
  if (rest === "") return "index";
  try {
    rest = decodeURI(rest);
  } catch {
  }
  if (rest.endsWith(".html")) rest = rest.slice(0, -".html".length);
  if (rest.endsWith("/index")) rest = `${rest.slice(0, -"/index".length)}index`;
  return rest;
}
function factsUrlForRequest(contentIndexUrl, source, currentUrl) {
  const siteRoot = siteRootFromContentIndexUrl(contentIndexUrl);
  const slug2 = slugFromUrl(currentUrl, siteRoot) || "index";
  return resolveStaticUrl(slug2, source, currentUrl);
}

// src/validate.ts
var PREFIX = "[did-you-know]";
function warn(message) {
  console.warn(`${PREFIX} ${message}`);
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function describeRaw(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}
function parseFactFile(raw, source) {
  if (!Array.isArray(raw)) {
    warn(`${source}: expected a JSON array of facts, got ${describeRaw(raw)}`);
    return { facts: [], ok: false };
  }
  const seen = /* @__PURE__ */ new Set();
  const facts = [];
  raw.forEach((entry, index2) => {
    const at = `${source}#${index2}`;
    if (!isRecord(entry)) {
      warn(`${at}: skipping entry, expected an object`);
      return;
    }
    const id = entry.id;
    if (typeof id !== "string" || id.trim().length === 0) {
      warn(`${at}: skipping entry, "id" must be a non-empty string`);
      return;
    }
    const trimmedId = id.trim();
    const text = entry.text;
    if (typeof text !== "string" || text.trim().length === 0) {
      warn(`${at} (id "${trimmedId}"): skipping entry, "text" must be a non-empty string`);
      return;
    }
    if (entry.hidden !== void 0 && typeof entry.hidden !== "boolean") {
      warn(`${at} (id "${trimmedId}"): skipping entry, "hidden" must be a boolean when present`);
      return;
    }
    let fromDay;
    if (entry.from !== void 0) {
      if (typeof entry.from !== "string") {
        warn(
          `${at} (id "${trimmedId}"): skipping entry, "from" must be an ISO date string YYYY-MM-DD`
        );
        return;
      }
      const parsed = parseUtcDay(entry.from);
      if (parsed === void 0) {
        warn(
          `${at} (id "${trimmedId}"): skipping entry, "from" is not a valid UTC date (YYYY-MM-DD)`
        );
        return;
      }
      fromDay = parsed;
    }
    if (seen.has(trimmedId)) {
      warn(`${at} (id "${trimmedId}"): duplicate id, keeping the first occurrence`);
      return;
    }
    seen.add(trimmedId);
    facts.push({
      id: trimmedId,
      text,
      ...entry.hidden === void 0 ? {} : { hidden: entry.hidden },
      ...fromDay === void 0 ? {} : { fromDay }
    });
  });
  return { facts, ok: true };
}
function mergeFactFiles(entries) {
  const firstSeen = /* @__PURE__ */ new Map();
  const merged = [];
  for (const entry of entries) {
    for (const fact of entry.facts) {
      const prior = firstSeen.get(fact.id);
      if (prior !== void 0) {
        warn(
          `duplicate id "${fact.id}": keeping the first entry from "${prior}", ignoring "${entry.source}"`
        );
        continue;
      }
      firstSeen.set(fact.id, entry.source);
      merged.push(fact);
    }
  }
  return merged;
}

// src/graph-patch.ts
var INDEX_SLUG = "index";
function isGraphEntry(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  if (!isRecord(value)) return false;
  const { slug: slug2, title, links } = value;
  return typeof slug2 === "string" && typeof title === "string" && Array.isArray(links) && links.every((link) => typeof link === "string");
}
function isGraphData(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return Object.values(value).every((entry) => isGraphEntry(entry));
}
function uniqueInOrder(values) {
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  for (const value of values) {
    if (!seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }
  return result;
}
function patchContentIndex(data, selection, options, baseLinks) {
  try {
    const indexEntry = data[INDEX_SLUG];
    if (indexEntry === void 0) {
      console.warn(
        `[did-you-know] No "${INDEX_SLUG}" entry in the content index; leaving graph links unchanged`
      );
      return data;
    }
    if (!Array.isArray(indexEntry.links)) {
      console.warn("[did-you-know] Index entry has no links array; leaving graph links unchanged");
      return data;
    }
    const resolver = createSlugResolver(data, INDEX_SLUG);
    const factSlugs = /* @__PURE__ */ new Set();
    const peersByFact = [];
    for (const fact of selection.facts) {
      const slugs = [...new Set(resolvedSlugs(resolver, fact.text))].filter(
        (slug2) => slug2 !== INDEX_SLUG
      );
      peersByFact.push(slugs);
      for (const slug2 of slugs) factSlugs.add(slug2);
    }
    const touched = /* @__PURE__ */ new Set([indexEntry]);
    if (options.linkFactsTogether) {
      for (const slugs of peersByFact) {
        for (const slug2 of slugs) {
          const entry = data[slug2];
          if (entry !== void 0) touched.add(entry);
        }
      }
    }
    for (const entry of touched) {
      if (!baseLinks.has(entry)) baseLinks.set(entry, entry.links);
    }
    const synthetic = /* @__PURE__ */ new Map();
    for (const entry of touched) synthetic.set(entry, /* @__PURE__ */ new Set());
    for (const slug2 of factSlugs) synthetic.get(indexEntry)?.add(slug2);
    if (options.linkFactsTogether) {
      for (const slugs of peersByFact) {
        const unique = [...new Set(slugs)];
        for (const sourceSlug of unique) {
          const sourceEntry = data[sourceSlug];
          if (sourceEntry === void 0) continue;
          const target = synthetic.get(sourceEntry);
          if (target === void 0) continue;
          for (const targetSlug of unique) {
            if (targetSlug !== sourceSlug) target.add(targetSlug);
          }
        }
      }
    }
    const replacements = /* @__PURE__ */ new Map();
    for (const entry of touched) {
      const base = baseLinks.get(entry) ?? [];
      replacements.set(entry, uniqueInOrder([...base, ...synthetic.get(entry) ?? []]));
    }
    for (const [entry, links] of replacements) entry.links = links;
    return data;
  } catch (error) {
    console.warn(
      `[did-you-know] Failed to patch the content index: ${error instanceof Error ? error.message : String(error)}`
    );
    return data;
  }
}

// src/fact-fetch.ts
function isValidSourceName(source) {
  return source.length > 0 && source !== "." && source !== ".." && !source.includes("/") && !source.includes("\\") && !source.includes("\0");
}
function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}
function isInvalidUrlError(error) {
  return errorMessage(error).includes("Failed to construct 'URL'");
}
async function loadFacts(sources, urlForSource, fetchImpl = fetch) {
  const results = await Promise.all(
    sources.map(async (source) => {
      if (!isValidSourceName(source)) {
        console.warn(
          `[did-you-know] Ignoring invalid source name "${source}" (use a single file name without paths)`
        );
        return { source, facts: [], ok: false };
      }
      let url;
      try {
        url = urlForSource(source);
      } catch {
        return { source, facts: [], ok: false };
      }
      try {
        const response = await fetchImpl(url, { cache: "no-cache" });
        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`
          );
        }
        const raw = await response.json();
        const parsed = parseFactFile(raw, source);
        return { source, facts: parsed.facts, ok: parsed.ok };
      } catch (error) {
        if (isInvalidUrlError(error)) {
          return { source, facts: [], ok: false };
        }
        console.warn(
          `[did-you-know] Could not load facts from "${source}": ${errorMessage(error)}`
        );
        return { source, facts: [], ok: false };
      }
    })
  );
  const ok = results.some((result) => result.ok);
  const facts = mergeFactFiles(
    results.map((result) => ({ source: result.source, facts: result.facts }))
  );
  return { facts, ok };
}

export { DidYouKnow, INDEX_SLUG, buildDeck, createSlugResolver, dayNumber, defaultDidYouKnowOptions, factsUrlForRequest, hashString32, init, isGraphData, isRecord, isValidSourceName, loadFacts, mergeFactFiles, mixSeed, mulberry32, normaliseSlug, parseFactFile, parseUtcDay, parseWikilinks, patchContentIndex, pathToRoot2 as pathToRoot, relativeUrl, resolveDidYouKnowOptions, resolveStaticUrl, resolvedSlugs, selectFacts, shuffle, simplifySlug2 as simplifySlug, siteRootFromContentIndexUrl, slugFromUrl, sortFactsById, staticRelativePath };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map
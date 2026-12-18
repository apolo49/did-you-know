import { createRequire } from 'module';
import { jsx } from 'preact/jsx-runtime';
import 'preact';

createRequire(import.meta.url);

// src/components/styles/did-you-know.scss
var did_you_know_default = "#did-you-know {\n  margin: 1rem 0;\n}\n#did-you-know ul {\n  margin: 0;\n  padding-left: 1.25rem;\n}\n#did-you-know li {\n  margin: 0.25rem 0;\n}";

// src/components/scripts/bootstrap.inline.ts
var bootstrap_inline_default = 'var xe,v,we,An,j,ve,ke,be,ue,V,G,Se,ae,le,ie,xn,Be={},Q=[],wn=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ee=Array.isArray;function M(e,n){for(var t in n)e[t]=n[t];return e}function se(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function oe(e,n,t,u,r){var o={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++we,__i:-1,__u:0};return r==null&&v.vnode!=null&&v.vnode(o),o}function H(e){return e.children}function J(e,n){this.props=e,this.context=n}function z(e,n){if(n==null)return e.__?z(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?z(e):null}function kn(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],r=[],o=M({},n);o.__v=n.__v+1,v.vnode&&v.vnode(o),Te(e.__P,o,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??z(n),!!(32&n.__u),r),o.__v=n.__v,o.__.__k[o.__i]=o,Bn(u,o,r),n.__e=n.__=null,o.__e!=t&&Pe(o)}}function Pe(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Pe(e)}function Ce(e){(!e.__d&&(e.__d=!0)&&j.push(e)&&!Z.__r++||ve!=v.debounceRendering)&&((ve=v.debounceRendering)||ke)(Z)}function Z(){try{for(var e,n=1;j.length;)j.length>n&&j.sort(be),e=j.shift(),n=j.length,kn(e)}finally{j.length=Z.__r=0}}function Re(e,n,t,u,r,o,l,c,d,s,f){var D,i,p,_,w,C,E,h=u&&u.__k||Q,A=n.length;for(d=bn(t,n,h,d,A),D=0;D<A;D++)(p=t.__k[D])!=null&&(i=p.__i!=-1&&h[p.__i]||Be,p.__i=D,C=Te(e,p,i,r,o,l,c,d,s,f),_=p.__e,p.ref&&i.ref!=p.ref&&(i.ref&&ce(i.ref,null,p),f.push(p.ref,p.__c||_,p)),w==null&&_!=null&&(w=_),(E=!!(4&p.__u))||i.__k===p.__k?(d=Le(p,d,e,E),E&&i.__e&&(i.__e=null)):typeof p.type=="function"&&C!==void 0?d=C:_&&(d=_.nextSibling),p.__u&=-7);return t.__e=w,d}function bn(e,n,t,u,r){var o,l,c,d,s,f=t.length,D=f,i=0;for(e.__k=new Array(r),o=0;o<r;o++)(l=n[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[o]=oe(null,l,null,null,null):ee(l)?l=e.__k[o]=oe(H,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[o]=oe(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[o]=l,d=o+i,l.__=e,l.__b=e.__b+1,c=null,(s=l.__i=Sn(l,t,d,D))!=-1&&(D--,(c=t[s])&&(c.__u|=2)),c==null||c.__v==null?(s==-1&&(r>f?i--:r<f&&i++),typeof l.type!="function"&&(l.__u|=4)):s!=d&&(s==d-1?i--:s==d+1?i++:(s>d?i--:i++,l.__u|=4))):e.__k[o]=null;if(D)for(o=0;o<f;o++)(c=t[o])!=null&&(2&c.__u)==0&&(c.__e==u&&(u=z(c)),Ie(c,c));return u}function Le(e,n,t,u){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,n=Le(r[o],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=z(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function Sn(e,n,t,u){var r,o,l,c=e.key,d=e.type,s=n[t],f=s!=null&&(2&s.__u)==0;if(s===null&&c==null||f&&c==s.key&&d==s.type)return t;if(u>(f?1:0)){for(r=t-1,o=t+1;r>=0||o<n.length;)if((s=n[l=r>=0?r--:o++])!=null&&(2&s.__u)==0&&c==s.key&&d==s.type)return l}return-1}function Ee(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||wn.test(n)?t:t+"px"}function X(e,n,t,u,r){var o,l;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||Ee(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||Ee(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")o=n!=(n=n.replace(Se,"$1")),l=n.toLowerCase(),n=l in e||n=="onFocusOut"||n=="onFocusIn"?l.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+o]=t,t?u?t[G]=u[G]:(t[G]=ae,e.addEventListener(n,o?ie:le,o)):e.removeEventListener(n,o?ie:le,o);else{if(r=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function Ae(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[V]==null)n[V]=ae++;else if(n[V]<t[G])return;return t(v.event?v.event(n):n)}}}function Te(e,n,t,u,r,o,l,c,d,s){var f,D,i,p,_,w,C,E,h,A,R,k,I,K,O,W,b=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(d=!!(32&t.__u),o=[c=n.__e=t.__e]),(f=v.__b)&&f(n);e:if(typeof b=="function"){D=l.length;try{if(h=n.props,A=b.prototype&&b.prototype.render,R=(f=b.contextType)&&u[f.__c],k=f?R?R.props.value:f.__:u,t.__c?E=(i=n.__c=t.__c).__=i.__E:(A?n.__c=i=new b(h,k):(n.__c=i=new J(h,k),i.constructor=b,i.render=Rn),R&&R.sub(i),i.state||(i.state={}),i.__n=u,p=i.__d=!0,i.__h=[],i._sb=[]),A&&i.__s==null&&(i.__s=i.state),A&&b.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=M({},i.__s)),M(i.__s,b.getDerivedStateFromProps(h,i.__s))),_=i.props,w=i.state,i.__v=n,p)A&&b.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),A&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(A&&b.getDerivedStateFromProps==null&&h!==_&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(h,k),n.__v==t.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(h,i.__s,k)===!1){n.__v!=t.__v&&(i.props=h,i.state=i.__s,i.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(T){T&&(T.__=n)}),Q.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&l.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(h,i.__s,k),A&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(_,w,C)})}if(i.context=k,i.props=h,i.__P=e,i.__e=!1,I=v.__r,K=0,A)i.state=i.__s,i.__d=!1,I&&I(n),f=i.render(i.props,i.state,i.context),Q.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,I&&I(n),f=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++K<25);i.state=i.__s,i.getChildContext!=null&&(u=M(M({},u),i.getChildContext())),A&&!p&&i.getSnapshotBeforeUpdate!=null&&(C=i.getSnapshotBeforeUpdate(_,w)),O=f!=null&&f.type===H&&f.key==null?Ue(f.props.children):f,c=Re(e,ee(O)?O:[O],n,t,u,r,o,l,c,d,s),i.base=n.__e,n.__u&=-161,i.__h.length&&l.push(i),E&&(i.__E=i.__=null)}catch(T){if(l.length=D,n.__v=null,d||o!=null){if(T.then){for(n.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),n.__e=c}else if(o!=null)for(W=o.length;W--;)se(o[W])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),T.then||Me(n),v.__e(T,n,t)}}else o==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):c=n.__e=Pn(t.__e,n,t,u,r,o,l,d,s);return(f=v.diffed)&&f(n),128&n.__u?void 0:c}function Me(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Me))}function Bn(e,n,t){for(var u=0;u<t.length;u++)ce(t[u],t[++u],t[++u]);v.__c&&v.__c(n,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(o){o.call(r)})}catch(o){v.__e(o,r.__v)}})}function Ue(e){return typeof e!="object"||e==null||e.__b>0?e:ee(e)?e.map(Ue):e.constructor!==void 0?null:M({},e)}function Pn(e,n,t,u,r,o,l,c,d){var s,f,D,i,p,_,w,C=t.props||Be,E=n.props,h=n.type;if(h=="svg"?r="http://www.w3.org/2000/svg":h=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),o!=null){for(s=0;s<o.length;s++)if((p=o[s])&&"setAttribute"in p==!!h&&(h?p.localName==h:p.nodeType==3)){e=p,o[s]=null;break}}if(e==null){if(h==null)return document.createTextNode(E);e=document.createElementNS(r,h,E.is&&E),c&&(v.__m&&v.__m(n,o),c=!1),o=null}if(h==null)C===E||c&&e.data==E||(e.data=E);else{if(o=h=="textarea"&&E.defaultValue!=null?null:o&&xe.call(e.childNodes),!c&&o!=null)for(C={},s=0;s<e.attributes.length;s++)C[(p=e.attributes[s]).name]=p.value;for(s in C)p=C[s],s=="dangerouslySetInnerHTML"?D=p:s=="children"||s in E||s=="value"&&"defaultValue"in E||s=="checked"&&"defaultChecked"in E||X(e,s,null,p,r);for(s in E)p=E[s],s=="children"?i=p:s=="dangerouslySetInnerHTML"?f=p:s=="value"?_=p:s=="checked"?w=p:c&&typeof p!="function"||C[s]===p||X(e,s,p,C[s],r);if(f)c||D&&(f.__html==D.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),n.__k=[];else if(D&&(e.innerHTML=""),Re(n.type=="template"?e.content:e,ee(i)?i:[i],n,t,u,h=="foreignObject"?"http://www.w3.org/1999/xhtml":r,o,l,o?o[0]:t.__k&&z(t,0),c,d),o!=null)for(s=o.length;s--;)se(o[s]);c&&h!="textarea"||(s="value",h=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[s]||h=="progress"&&!_||h=="option"&&_!=C[s])&&X(e,s,_,C[s],r),s="checked",w!=null&&w!=e[s]&&X(e,s,w,C[s],r))}return e}function ce(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(r){v.__e(r,t)}}function Ie(e,n,t){var u,r;if(v.unmount&&v.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||ce(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(o){v.__e(o,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(r=0;r<u.length;r++)u[r]&&Ie(u[r],n,t||typeof e.type!="function");t||se(e.__e),e.__c=e.__=e.__e=void 0}function Rn(e,n,t){return this.constructor(e,t)}xe=Q.slice,v={__e:function(e,n,t,u){for(var r,o,l;n=n.__;)if((r=n.__c)&&!r.__)try{if((o=r.constructor)&&o.getDerivedStateFromError!=null&&(r.setState(o.getDerivedStateFromError(e)),l=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,u||{}),l=r.__d),l)return r.__E=r}catch(c){e=c}throw e}},we=0,An=function(e){return e!=null&&e.constructor===void 0},J.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=M({},this.state),typeof e=="function"&&(e=e(M({},t),this.props)),e&&M(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),Ce(this))},J.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ce(this))},J.prototype.render=H,j=[],ke=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,be=function(e,n){return e.__v.__b-n.__v.__b},Z.__r=0,ue=Math.random().toString(8),V="__d"+ue,G="__a"+ue,Se=/(PointerCapture)$|Capture$/i,ae=0,le=Ae(!1),ie=Ae(!0),xn=0;var Tn=Object.create,De=Object.defineProperty,Mn=Object.getOwnPropertyDescriptor,We=Object.getOwnPropertyNames,Un=Object.getPrototypeOf,In=Object.prototype.hasOwnProperty,te=(e,n)=>function(){return n||(0,e[We(e)[0]])((n={exports:{}}).exports,n),n.exports},jn=(e,n)=>{for(var t in n)De(e,t,{get:n[t],enumerable:!0})},On=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of We(n))!In.call(e,r)&&r!==t&&De(e,r,{get:()=>n[r],enumerable:!(u=Mn(n,r))||u.enumerable});return e},$n=(e,n,t)=>(t=e!=null?Tn(Un(e)):{},On(De(t,"default",{value:e,enumerable:!0}),e)),Nn=te({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,r=/^\\s*/,o=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,l=/^:\\s*/,c=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,d=/^[;\\s]*/,s=/^\\s+|\\s+$/g,f=`\n`,D="/",i="*",p="",_="comment",w="declaration";function C(h,A){if(typeof h!="string")throw new TypeError("First argument must be a string");if(!h)return[];A=A||{};var R=1,k=1;function I(m){var F=m.match(u);F&&(R+=F.length);var L=m.lastIndexOf(f);k=~L?m.length-L:k+m.length}function K(){var m={line:R,column:k};return function(F){return F.position=new O(m),T(),F}}function O(m){this.start=m,this.end={line:R,column:k},this.source=A.source}O.prototype.content=h;function W(m){var F=new Error(A.source+":"+R+":"+k+": "+m);if(F.reason=m,F.filename=A.source,F.line=R,F.column=k,F.source=h,!A.silent)throw F}function b(m){var F=m.exec(h);if(F){var L=F[0];return I(L),h=h.slice(L.length),F}}function T(){b(r)}function ye(m){var F;for(m=m||[];F=_e();)F!==!1&&m.push(F);return m}function _e(){var m=K();if(!(D!=h.charAt(0)||i!=h.charAt(1))){for(var F=2;p!=h.charAt(F)&&(i!=h.charAt(F)||D!=h.charAt(F+1));)++F;if(F+=2,p===h.charAt(F-1))return W("End of comment missing");var L=h.slice(2,F-2);return k+=2,I(L),h=h.slice(F),k+=2,m({type:_,comment:L})}}function vn(){var m=K(),F=b(o);if(F){if(_e(),!b(l))return W("property missing \':\'");var L=b(c),En=m({type:w,property:E(F[0].replace(t,p)),value:L?E(L[0].replace(t,p)):p});return b(d),En}}function Cn(){var m=[];ye(m);for(var F;F=vn();)F!==!1&&(m.push(F),ye(m));return m}return T(),Cn()}function E(h){return h?h.replace(s,p):p}n.exports=C}}),Wn=te({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(Nn());function u(r,o){let l=null;if(!r||typeof r!="string")return l;let c=(0,t.default)(r),d=typeof o=="function";return c.forEach(s=>{if(s.type!=="declaration")return;let{property:f,value:D}=s;d?o(f,D,s):D&&(l=l||{},l[f]=D)}),l}}}),zn=te({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,r=/^-(webkit|moz|ms|o|khtml)-/,o=/^-(ms)-/,l=function(f){return!f||u.test(f)||n.test(f)},c=function(f,D){return D.toUpperCase()},d=function(f,D){return"".concat(D,"-")},s=function(f,D){return D===void 0&&(D={}),l(f)?f:(f=f.toLowerCase(),D.reactCompat?f=f.replace(o,d):f=f.replace(r,d),f.replace(t,c))};e.camelCase=s}}),Hn=te({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(l){return l&&l.__esModule?l:{default:l}},u=t(Wn()),r=zn();function o(l,c){var d={};return!l||typeof l!="string"||(0,u.default)(l,function(s,f){s&&f&&(d[(0,r.camelCase)(s,c)]=f)}),d}o.default=o,n.exports=o}});var St=Object.hasOwnProperty;function ze(e){return e.split("/").map(n=>n.replace(/\\s/g,"-").replace(/&/g,"-and-").replace(/%/g,"-percent").replace(/\\?/g,"").replace(/#/g,"").replace(/[<>:"|*]/g,"").toLowerCase()).join("/").replace(/\\/$/,"")}var q=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};q.prototype.normal={};q.prototype.property={};q.prototype.space=void 0;function He(e,n){let t={},u={};for(let r of e)Object.assign(t,r.property),Object.assign(u,r.normal);return new q(t,u,n)}function je(e){return e.toLowerCase()}var B=class{constructor(e,n){this.attribute=n,this.property=e}};B.prototype.attribute="";B.prototype.booleanish=!1;B.prototype.boolean=!1;B.prototype.commaOrSpaceSeparated=!1;B.prototype.commaSeparated=!1;B.prototype.defined=!1;B.prototype.mustUseProperty=!1;B.prototype.number=!1;B.prototype.overloadedBoolean=!1;B.prototype.property="";B.prototype.spaceSeparated=!1;B.prototype.space=void 0;var ne={};jn(ne,{boolean:()=>g,booleanish:()=>x,commaOrSpaceSeparated:()=>S,commaSeparated:()=>$,number:()=>a,overloadedBoolean:()=>fe,spaceSeparated:()=>y});var Yn=0,g=N(),x=N(),fe=N(),a=N(),y=N(),$=N(),S=N();function N(){return 2**++Yn}var de=Object.keys(ne),Ye=class extends B{constructor(e,n,t,u){let r=-1;if(super(e,n),Oe(this,"space",u),typeof t=="number")for(;++r<de.length;){let o=de[r];Oe(this,de[r],(t&ne[o])===ne[o])}}};Ye.prototype.defined=!0;function Oe(e,n,t){t&&(e[n]=t)}function Y(e){let n={},t={};for(let[u,r]of Object.entries(e.properties)){let o=new Ye(u,e.transform(e.attributes||{},u),r,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(o.mustUseProperty=!0),n[u]=o,t[je(u)]=u,t[je(o.attribute)]=u}return new q(n,t,e.space)}var Ke=Y({properties:{ariaActiveDescendant:null,ariaAtomic:x,ariaAutoComplete:null,ariaBusy:x,ariaChecked:x,ariaColCount:a,ariaColIndex:a,ariaColSpan:a,ariaControls:y,ariaCurrent:null,ariaDescribedBy:y,ariaDetails:null,ariaDisabled:x,ariaDropEffect:y,ariaErrorMessage:null,ariaExpanded:x,ariaFlowTo:y,ariaGrabbed:x,ariaHasPopup:null,ariaHidden:x,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:y,ariaLevel:a,ariaLive:null,ariaModal:x,ariaMultiLine:x,ariaMultiSelectable:x,ariaOrientation:null,ariaOwns:y,ariaPlaceholder:null,ariaPosInSet:a,ariaPressed:x,ariaReadOnly:x,ariaRelevant:null,ariaRequired:x,ariaRoleDescription:y,ariaRowCount:a,ariaRowIndex:a,ariaRowSpan:a,ariaSelected:x,ariaSetSize:a,ariaSort:null,ariaValueMax:a,ariaValueMin:a,ariaValueNow:a,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function Ge(e,n){return n in e?e[n]:n}function qe(e,n){return Ge(e,n.toLowerCase())}var Kn=Y({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:$,acceptCharset:y,accessKey:y,action:null,allow:null,allowFullScreen:g,allowPaymentRequest:g,allowUserMedia:g,alpha:g,alt:null,as:null,async:g,autoCapitalize:null,autoComplete:y,autoFocus:g,autoPlay:g,blocking:y,capture:null,charSet:null,checked:g,cite:null,className:y,closedBy:null,colorSpace:null,cols:a,colSpan:a,command:null,commandFor:null,content:null,contentEditable:x,controls:g,controlsList:y,coords:a|$,crossOrigin:null,data:null,dateTime:null,decoding:null,default:g,defer:g,dir:null,dirName:null,disabled:g,download:fe,draggable:x,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:g,formTarget:null,headers:y,height:a,hidden:fe,high:a,href:null,hrefLang:null,htmlFor:y,httpEquiv:y,id:null,imageSizes:null,imageSrcSet:null,inert:g,inputMode:null,integrity:null,is:null,isMap:g,itemId:null,itemProp:y,itemRef:y,itemScope:g,itemType:y,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:g,low:a,manifest:null,max:null,maxLength:a,media:null,method:null,min:null,minLength:a,multiple:g,muted:g,name:null,nonce:null,noModule:g,noValidate:g,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:g,optimum:a,pattern:null,ping:y,placeholder:null,playsInline:g,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:g,referrerPolicy:null,rel:y,required:g,reversed:g,rows:a,rowSpan:a,sandbox:y,scope:null,scoped:g,seamless:g,selected:g,shadowRootClonable:g,shadowRootCustomElementRegistry:g,shadowRootDelegatesFocus:g,shadowRootMode:null,shadowRootSerializable:g,shape:null,size:a,sizes:null,slot:null,span:a,spellCheck:x,src:null,srcDoc:null,srcLang:null,srcSet:null,start:a,step:null,style:null,tabIndex:a,target:null,title:null,translate:null,type:null,typeMustMatch:g,useMap:null,value:x,width:a,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:y,axis:null,background:null,bgColor:null,border:a,borderColor:null,bottomMargin:a,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:g,declare:g,event:null,face:null,frame:null,frameBorder:null,hSpace:a,leftMargin:a,link:null,longDesc:null,lowSrc:null,marginHeight:a,marginWidth:a,noResize:g,noHref:g,noShade:g,noWrap:g,object:null,profile:null,prompt:null,rev:null,rightMargin:a,rules:null,scheme:null,scrolling:x,standby:null,summary:null,text:null,topMargin:a,valueType:null,version:null,vAlign:null,vLink:null,vSpace:a,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:g,disablePictureInPicture:g,disableRemotePlayback:g,exportParts:$,part:y,prefix:null,property:null,results:a,security:null,unselectable:null},space:"html",transform:qe}),Gn=Y({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:S,accentHeight:a,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:a,amplitude:a,arabicForm:null,ascent:a,attributeName:null,attributeType:null,azimuth:a,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:a,by:null,calcMode:null,capHeight:a,className:y,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:a,diffuseConstant:a,direction:null,display:null,dur:null,divisor:a,dominantBaseline:null,download:g,dx:null,dy:null,edgeMode:null,editable:null,elevation:a,enableBackground:null,end:null,event:null,exponent:a,externalResourcesRequired:null,fill:null,fillOpacity:a,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:$,g2:$,glyphName:$,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:a,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:a,horizOriginX:a,horizOriginY:a,id:null,ideographic:a,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:a,k:a,k1:a,k2:a,k3:a,k4:a,kernelMatrix:S,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:a,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:a,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:a,overlineThickness:a,paintOrder:null,panose1:null,path:null,pathLength:a,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:y,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:a,pointsAtY:a,pointsAtZ:a,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:S,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:S,rev:S,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:S,requiredFeatures:S,requiredFonts:S,requiredFormats:S,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:a,specularExponent:a,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:a,strikethroughThickness:a,string:null,stroke:null,strokeDashArray:S,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:a,strokeOpacity:a,strokeWidth:null,style:null,surfaceScale:a,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:S,tabIndex:a,tableValues:null,target:null,targetX:a,targetY:a,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:S,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:a,underlineThickness:a,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:a,values:null,vAlphabetic:a,vMathematical:a,vectorEffect:null,vHanging:a,vIdeographic:a,version:null,vertAdvY:a,vertOriginX:a,vertOriginY:a,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:a,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:Ge}),Xe=Y({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),Ve=Y({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:qe}),Je=Y({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var Bt=He([Ke,Kn,Xe,Ve,Je],"html"),Pt=He([Ke,Gn,Xe,Ve,Je],"svg");var Rt=$n(Hn()),Lt=qn("start");function qn(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function Xn(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?$e(e.position):"start"in e||"end"in e?$e(e):"line"in e||"column"in e?pe(e):""}function pe(e){return Ne(e&&e.line)+":"+Ne(e&&e.column)}function $e(e){return pe(e&&e.start)+"-"+pe(e&&e.end)}function Ne(e){return e&&typeof e=="number"?e:1}var P=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",r={},o=!1;if(n&&("line"in n&&"column"in n?r={place:n}:"start"in n&&"end"in n?r={place:n}:"type"in n?r={ancestors:[n],place:n.position}:r={...n}),typeof e=="string"?u=e:!r.cause&&e&&(o=!0,u=e.message,r.cause=e),!r.ruleId&&!r.source&&typeof t=="string"){let c=t.indexOf(":");c===-1?r.ruleId=t:(r.source=t.slice(0,c),r.ruleId=t.slice(c+1))}if(!r.place&&r.ancestors&&r.ancestors){let c=r.ancestors[r.ancestors.length-1];c&&(r.place=c.position)}let l=r.place&&"start"in r.place?r.place.start:r.place;this.ancestors=r.ancestors||void 0,this.cause=r.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=l?l.line:void 0,this.name=Xn(r.place)||"1:1",this.place=r.place||void 0,this.reason=this.message,this.ruleId=r.ruleId||void 0,this.source=r.source||void 0,this.stack=o&&r.cause&&typeof r.cause.stack=="string"?r.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};P.prototype.file="";P.prototype.name="";P.prototype.reason="";P.prototype.message="";P.prototype.stack="";P.prototype.column=void 0;P.prototype.line=void 0;P.prototype.ancestors=void 0;P.prototype.cause=void 0;P.prototype.fatal=void 0;P.prototype.place=void 0;P.prototype.ruleId=void 0;P.prototype.source=void 0;var Tt={}.hasOwnProperty;function Qe(e){let n=[],t="",u=0,r=()=>{t.length>0&&(n.push({kind:"text",value:t}),t="")};for(;u<e.length;){if(e.startsWith("[[",u)){let o=e.indexOf("]]",u+2);if(o===-1){t+=e.slice(u),u=e.length;break}let l=Vn(e.slice(u+2,o));if(l===null){t+=e.slice(u,o+2),u=o+2;continue}r(),n.push(l),u=o+2;continue}t+=e.charAt(u),u++}return r(),n}function Vn(e){let n=e.indexOf("|"),t=n===-1?e:e.slice(0,n),u=n===-1?void 0:e.slice(n+1),r=t.indexOf("#"),o=r===-1?t:t.slice(0,r),l=r===-1?void 0:t.slice(r+1),c=o.trim();if(c.length===0)return null;let d=u===void 0?void 0:u.trim(),s=l===void 0?void 0:l.trim();return{kind:"link",slug:c,...s!==void 0&&s.length>0?{anchor:s}:{},...d!==void 0&&d.length>0?{label:d}:{}}}function Ze(e){let u=e.trim().replace(/^\\.\\/+/,"").replace(/\\.(md|html)$/i,"").split("/").filter(o=>o.length>0).map(o=>ze(o)),r=u.length-1;return r>=0&&u[r]==="_index"&&(u[r]="index"),r>=1&&u[r]===u[r-1]&&(u[r]="index"),u.join("/")}function nn(e){let t=e.split("/").filter(u=>u.length>0).length-1;return t<=0?".":Array(t).fill("..").join("/")}function Jn(e){let n=e.trim();if(n==="index")return"/";if(n.endsWith("/index"))return`${n.slice(0,-6)}/`;let t=n.replace(/^\\/+/,"");return t===""?"/":t}function Qn(e,n){let t=nn(e),u=Jn(n);return u==="/"?t==="."?"./":`${t}/`:`${t==="."?"./":`${t}/`}${u}`}function en(e){let n=e.split("#")[0]??e;return(n.split("/").filter(r=>r.length>0).at(-1)??n).replace(/-/g," ")}function tn(e,n,t){let u=new Map;for(let r of Object.keys(e)){let o=Ze(r);u.has(o)||u.set(o,r)}return{resolve(r){let o=[];for(let l of Qe(r)){if(l.kind==="text"){o.push({kind:"text",value:l.value});continue}let c=u.get(Ze(l.slug));if(c===void 0){t?.(l.slug),o.push({kind:"text",value:l.label??en(l.slug)});continue}let d=e[c]?.title,s=l.label??(d!==void 0&&d.length>0?d:en(l.slug)),f=`${Qn(n,c)}${l.anchor?`#${l.anchor}`:""}`;o.push({kind:"link",slug:c,...l.anchor!==void 0?{anchor:l.anchor}:{},label:s,href:f})}return o}}}function rn(e,n){let t=[];for(let u of e.resolve(n))u.kind==="link"&&t.push(u.slug);return t}function Zn(e,n){let t=nn(e);return`${t==="."?"./":`${t}/`}static/${encodeURIComponent(n)}`}function he(e,n,t){return new URL(Zn(e,n),t).href}function ge(e){let n=new URL(e.toString()),t=new URL(".",n);return new URL("..",t).href}function Fe(e,n){let t=new URL(e.toString()),u=new URL(n.toString()),r=u.pathname.endsWith("/")?u.pathname:`${u.pathname}/`,o=t.pathname;if(!o.startsWith(r))return"";let l=o.slice(r.length);if(l.endsWith("/index.html")&&(l=l.slice(0,-10)),l.endsWith("/")&&(l=l.slice(0,-1)),l==="")return"index";try{l=decodeURI(l)}catch{}return l.endsWith(".html")&&(l=l.slice(0,-5)),l.endsWith("/index")&&(l=`${l.slice(0,-6)}index`),l}function un(e,n,t){let u=ge(e),r=Fe(t,u)||"index";return he(r,n,t)}function et(e){let n=typeof e=="number"?e:e.getTime();return Math.floor(n/864e5)}function on(e){if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(e))return;let n=Date.parse(`${e}T00:00:00.000Z`);if(!(Number.isNaN(n)||new Date(n).toISOString().slice(0,10)!==e))return Math.floor(n/864e5)}function nt(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return n>>>0}function tt(e,n){let t=nt(n);return t=Math.imul(t^e,2246822507)>>>0,t=Math.imul(t^t>>>16,3266489909)>>>0,(t^t>>>13)>>>0}function rt(e){let n=e>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ut=(e,n,t)=>{let u=e[n],r=e[t];if(u===void 0||r===void 0)throw new Error(`Fisher-Yates index out of bounds: ${n}, ${t}`);e[n]=u,e[t]=r};function ot(e,n){let t=e.slice();for(let u=t.length-1;u>0;u--){let r=Math.floor(n()*(u+1));ut(t,u,r)}return t}function lt(e){return[...e].sort((n,t)=>n.id<t.id?-1:n.id>t.id?1:0)}function it(e,n,t){return`${e}:${n}:${t}`}function at(e,n,t,u){let r=it(n,e.length,t),o=u.get(r);if(o!==void 0)return o;let l=ot(e,rt(tt(n,t)));return u.set(r,l),l}function ln(e){let n=et(e.now),t=e.sourcesLoaded??!0,u=lt(e.facts.filter(i=>!i.hidden&&(i.fromDay===void 0||n>=i.fromDay))),r=u.length;if(r===0)return{day:n,facts:[],eligibleCount:0,perDay:0,cycle:0,slot:0,daysPerCycle:0,deck:[],sourcesLoaded:t};let o=Math.min(e.factsPerDay,r),l=Math.floor(r/o),c=Math.floor(n/l),d=(n%l+l)%l,s=e.deckCache??new Map,f=at(u,c,e.seedSalt??"",s),D=f.slice(d*o,(d+1)*o);return{day:n,facts:D,eligibleCount:r,perDay:o,cycle:c,slot:d,daysPerCycle:l,deck:f,sourcesLoaded:t}}var st="[did-you-know]";function U(e){console.warn(`${st} ${e}`)}function me(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function ct(e){return e===null?"null":Array.isArray(e)?"array":typeof e}function an(e,n){if(!Array.isArray(e))return U(`${n}: expected a JSON array of facts, got ${ct(e)}`),{facts:[],ok:!1};let t=new Set,u=[];return e.forEach((r,o)=>{let l=`${n}#${o}`;if(!me(r)){U(`${l}: skipping entry, expected an object`);return}let c=r.id;if(typeof c!="string"||c.trim().length===0){U(`${l}: skipping entry, "id" must be a non-empty string`);return}let d=c.trim(),s=r.text;if(typeof s!="string"||s.trim().length===0){U(`${l} (id "${d}"): skipping entry, "text" must be a non-empty string`);return}if(r.hidden!==void 0&&typeof r.hidden!="boolean"){U(`${l} (id "${d}"): skipping entry, "hidden" must be a boolean when present`);return}let f;if(r.from!==void 0){if(typeof r.from!="string"){U(`${l} (id "${d}"): skipping entry, "from" must be an ISO date string YYYY-MM-DD`);return}let D=on(r.from);if(D===void 0){U(`${l} (id "${d}"): skipping entry, "from" is not a valid UTC date (YYYY-MM-DD)`);return}f=D}if(t.has(d)){U(`${l} (id "${d}"): duplicate id, keeping the first occurrence`);return}t.add(d),u.push({id:d,text:s,...r.hidden===void 0?{}:{hidden:r.hidden},...f===void 0?{}:{fromDay:f}})}),{facts:u,ok:!0}}function sn(e){let n=new Map,t=[];for(let u of e)for(let r of u.facts){let o=n.get(r.id);if(o!==void 0){U(`duplicate id "${r.id}": keeping the first entry from "${o}", ignoring "${u.source}"`);continue}n.set(r.id,u.source),t.push(r)}return t}function dt(e){return e.length>0&&e!=="."&&e!==".."&&!e.includes("/")&&!e.includes("\\\\")&&!e.includes("\\0")}function ft(e){return e instanceof Error?e.message:String(e)}async function cn(e,n,t=fetch){let u=await Promise.all(e.map(async l=>{if(!dt(l))return console.warn(`[did-you-know] Ignoring invalid source name "${l}" (use a single file name without paths)`),{source:l,facts:[],ok:!1};try{let c=n(l),d=await t(c,{cache:"no-cache"});if(!d.ok)throw new Error(`HTTP ${d.status}${d.statusText?` ${d.statusText}`:""}`);let s=await d.json(),f=an(s,l);return{source:l,facts:f.facts,ok:f.ok}}catch(c){return console.warn(`[did-you-know] Could not load facts from "${l}": ${ft(c)}`),{source:l,facts:[],ok:!1}}})),r=u.some(l=>l.ok);return{facts:sn(u.map(l=>({source:l.source,facts:l.facts}))),ok:r}}function dn(e,n){return t=>he(e,t,n)}function fn(e,n){return t=>un(e,t,n)}var re="index";function pt(e){if(typeof e!="object"||e===null||Array.isArray(e)||!me(e))return!1;let{slug:n,title:t,links:u}=e;return typeof n=="string"&&typeof t=="string"&&Array.isArray(u)&&u.every(r=>typeof r=="string")}function pn(e){return typeof e!="object"||e===null||Array.isArray(e)?!1:Object.values(e).every(n=>pt(n))}function Dt(e){let n=new Set,t=[];for(let u of e)n.has(u)||(n.add(u),t.push(u));return t}function Dn(e,n,t,u){try{let r=e[re];if(r===void 0)return console.warn(`[did-you-know] No "${re}" entry in the content index; leaving graph links unchanged`),e;if(!Array.isArray(r.links))return console.warn("[did-you-know] Index entry has no links array; leaving graph links unchanged"),e;let o=tn(e,re),l=new Set,c=[];for(let D of n.facts){let i=[...new Set(rn(o,D.text))].filter(p=>p!==re);c.push(i);for(let p of i)l.add(p)}let d=new Set([r]);if(t.linkFactsTogether)for(let D of c)for(let i of D){let p=e[i];p!==void 0&&d.add(p)}for(let D of d)u.has(D)||u.set(D,D.links);let s=new Map;for(let D of d)s.set(D,new Set);for(let D of l)s.get(r)?.add(D);if(t.linkFactsTogether)for(let D of c){let i=[...new Set(D)];for(let p of i){let _=e[p];if(_===void 0)continue;let w=s.get(_);if(w!==void 0)for(let C of i)C!==p&&w.add(C)}}let f=new Map;for(let D of d){let i=u.get(D)??[];f.set(D,Dt([...i,...s.get(D)??[]]))}for(let[D,i]of f)D.links=i;return e}catch(r){return console.warn(`[did-you-know] Failed to patch the content index: ${r instanceof Error?r.message:String(r)}`),e}}var hn={sources:["did-you-know.json"],factsPerDay:5,seedSalt:"",linkFactsTogether:!1};function gn(){let e=window.__didYouKnow;if(e!==void 0)return e;let n={selection:null,patchedData:null,baseLinks:new WeakMap,warnedSlugs:new Set,deckCache:new Map,factsOk:!1,interceptorInstalled:!1,patchedPromises:new WeakSet,bound:!1,onNav:null,onPrenav:null};return window.__didYouKnow=n,n}function Fn(){let e=window.__didYouKnowOptions;return e===void 0?(console.warn("[did-you-know] Embedded options missing; using defaults."),hn):e}function mn(){let e=document.body?.dataset.slug;if(typeof e=="string"&&e.length>0)return e;if(typeof window.quartzStaticUrl=="string"&&window.quartzStaticUrl.length>0){let n=ge(`${window.quartzStaticUrl}contentIndex.json`),t=Fe(window.location.href,n);if(t.length>0)return t}return""}function yn(e,n){if(n.interceptorInstalled)return;n.interceptorInstalled=!0;let t=window.fetch.bind(window);window.fetch=((u,r)=>{let o=ht(u);return gt(o)?t(u,r).then(async l=>{if(!l.ok)return l;try{let c=await l.clone().json(),d=await yt(c,e,n,o);return d===null?l:Ft(l,d)}catch(c){return console.warn(`[did-you-know] Could not patch the content index: ${_n(c)}`),l}}):t(u,r)})}function ht(e){return typeof e=="string"?e:e instanceof URL?e.href:e.url}function gt(e){try{return new URL(e,window.location.href).pathname.endsWith("/static/contentIndex.json")}catch{return!1}}function Ft(e,n){let t=new Headers(e.headers);return t.set("Content-Type","application/json"),t.delete("Content-Encoding"),t.delete("Content-Length"),new Response(JSON.stringify(n),{status:e.status,statusText:e.statusText,headers:t})}function _n(e){return e instanceof Error?e.message:String(e)}function mt(e,n,t){if(n.selection!==null)return n.selection;let u=t!==void 0?fn(t,window.location.href):dn(mn()||"index",window.location.href),r=cn(e.sources,u,fetch).then(o=>(n.factsOk=o.ok,ln({facts:o.facts,now:Date.now(),factsPerDay:e.factsPerDay,seedSalt:e.seedSalt,sourcesLoaded:o.ok,deckCache:n.deckCache})));return n.selection=r,r}async function yt(e,n,t,u){try{if(!pn(e))return console.warn("[did-you-know] contentIndex.json has an unexpected shape; leaving it untouched"),null;let r=await mt(n,t,u);if(!r.sourcesLoaded)return null;let o=Dn(e,r,n,t.baseLinks);return t.patchedData=o,o}catch(r){return console.warn(`[did-you-know] Could not patch the content index: ${_n(r)}`),null}}yn(Fn(),gn());\n';

// src/components/scripts/client.inline.ts
var client_inline_default = 'var Te,v,Me,Tn,j,Be,Ie,Ue,ie,V,G,je,de,se,ce,Mn,Oe={},Q=[],In=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ee=Array.isArray;function M(e,n){for(var t in n)e[t]=n[t];return e}function fe(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function ae(e,n,t,u,r){var o={type:e,props:n,key:t,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++Me,__i:-1,__u:0};return r==null&&v.vnode!=null&&v.vnode(o),o}function H(e){return e.children}function J(e,n){this.props=e,this.context=n}function z(e,n){if(n==null)return e.__?z(e.__,e.__i+1):null;for(var t;n<e.__k.length;n++)if((t=e.__k[n])!=null&&t.__e!=null)return t.__e;return typeof e.type=="function"?z(e):null}function Un(e){if(e.__P&&e.__d){var n=e.__v,t=n.__e,u=[],r=[],o=M({},n);o.__v=n.__v+1,v.vnode&&v.vnode(o),ze(e.__P,o,n,e.__n,e.__P.namespaceURI,32&n.__u?[t]:null,u,t??z(n),!!(32&n.__u),r),o.__v=n.__v,o.__.__k[o.__i]=o,Nn(u,o,r),n.__e=n.__=null,o.__e!=t&&Ne(o)}}function Ne(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(n){if(n!=null&&n.__e!=null)return e.__e=e.__c.base=n.__e}),Ne(e)}function Pe(e){(!e.__d&&(e.__d=!0)&&j.push(e)&&!Z.__r++||Be!=v.debounceRendering)&&((Be=v.debounceRendering)||Ie)(Z)}function Z(){try{for(var e,n=1;j.length;)j.length>n&&j.sort(Ue),e=j.shift(),n=j.length,Un(e)}finally{j.length=Z.__r=0}}function $e(e,n,t,u,r,o,l,c,f,a,d){var D,i,p,_,w,C,E,h=u&&u.__k||Q,A=n.length;for(f=jn(t,n,h,f,A),D=0;D<A;D++)(p=t.__k[D])!=null&&(i=p.__i!=-1&&h[p.__i]||Oe,p.__i=D,C=ze(e,p,i,r,o,l,c,f,a,d),_=p.__e,p.ref&&i.ref!=p.ref&&(i.ref&&pe(i.ref,null,p),d.push(p.ref,p.__c||_,p)),w==null&&_!=null&&(w=_),(E=!!(4&p.__u))||i.__k===p.__k?(f=We(p,f,e,E),E&&i.__e&&(i.__e=null)):typeof p.type=="function"&&C!==void 0?f=C:_&&(f=_.nextSibling),p.__u&=-7);return t.__e=w,f}function jn(e,n,t,u,r){var o,l,c,f,a,d=t.length,D=d,i=0;for(e.__k=new Array(r),o=0;o<r;o++)(l=n[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[o]=ae(null,l,null,null,null):ee(l)?l=e.__k[o]=ae(H,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[o]=ae(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[o]=l,f=o+i,l.__=e,l.__b=e.__b+1,c=null,(a=l.__i=On(l,t,f,D))!=-1&&(D--,(c=t[a])&&(c.__u|=2)),c==null||c.__v==null?(a==-1&&(r>d?i--:r<d&&i++),typeof l.type!="function"&&(l.__u|=4)):a!=f&&(a==f-1?i--:a==f+1?i++:(a>f?i--:i++,l.__u|=4))):e.__k[o]=null;if(D)for(o=0;o<d;o++)(c=t[o])!=null&&(2&c.__u)==0&&(c.__e==u&&(u=z(c)),Ke(c,c));return u}function We(e,n,t,u){var r,o;if(typeof e.type=="function"){for(r=e.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=e,n=We(r[o],n,t,u));return n}e.__e!=n&&(u&&(n&&e.type&&!n.parentNode&&(n=z(e)),t.insertBefore(e.__e,n||null)),n=e.__e);do n=n&&n.nextSibling;while(n!=null&&n.nodeType==8);return n}function On(e,n,t,u){var r,o,l,c=e.key,f=e.type,a=n[t],d=a!=null&&(2&a.__u)==0;if(a===null&&c==null||d&&c==a.key&&f==a.type)return t;if(u>(d?1:0)){for(r=t-1,o=t+1;r>=0||o<n.length;)if((a=n[l=r>=0?r--:o++])!=null&&(2&a.__u)==0&&c==a.key&&f==a.type)return l}return-1}function Re(e,n,t){n[0]=="-"?e.setProperty(n,t??""):e[n]=t==null?"":typeof t!="number"||In.test(n)?t:t+"px"}function X(e,n,t,u,r){var o,l;e:if(n=="style")if(typeof t=="string")e.style.cssText=t;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(n in u)t&&n in t||Re(e.style,n,"");if(t)for(n in t)u&&t[n]==u[n]||Re(e.style,n,t[n])}else if(n[0]=="o"&&n[1]=="n")o=n!=(n=n.replace(je,"$1")),l=n.toLowerCase(),n=l in e||n=="onFocusOut"||n=="onFocusIn"?l.slice(2):n.slice(2),e.l||(e.l={}),e.l[n+o]=t,t?u?t[G]=u[G]:(t[G]=de,e.addEventListener(n,o?ce:se,o)):e.removeEventListener(n,o?ce:se,o);else{if(r=="http://www.w3.org/2000/svg")n=n.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(n!="width"&&n!="height"&&n!="href"&&n!="list"&&n!="form"&&n!="tabIndex"&&n!="download"&&n!="rowSpan"&&n!="colSpan"&&n!="role"&&n!="popover"&&n in e)try{e[n]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&n[4]!="-"?e.removeAttribute(n):e.setAttribute(n,n=="popover"&&t==1?"":t))}}function Le(e){return function(n){if(this.l){var t=this.l[n.type+e];if(n[V]==null)n[V]=de++;else if(n[V]<t[G])return;return t(v.event?v.event(n):n)}}}function ze(e,n,t,u,r,o,l,c,f,a){var d,D,i,p,_,w,C,E,h,A,R,k,U,K,O,W,b=n.type;if(n.constructor!==void 0)return null;128&t.__u&&(f=!!(32&t.__u),o=[c=n.__e=t.__e]),(d=v.__b)&&d(n);e:if(typeof b=="function"){D=l.length;try{if(h=n.props,A=b.prototype&&b.prototype.render,R=(d=b.contextType)&&u[d.__c],k=d?R?R.props.value:d.__:u,t.__c?E=(i=n.__c=t.__c).__=i.__E:(A?n.__c=i=new b(h,k):(n.__c=i=new J(h,k),i.constructor=b,i.render=Wn),R&&R.sub(i),i.state||(i.state={}),i.__n=u,p=i.__d=!0,i.__h=[],i._sb=[]),A&&i.__s==null&&(i.__s=i.state),A&&b.getDerivedStateFromProps!=null&&(i.__s==i.state&&(i.__s=M({},i.__s)),M(i.__s,b.getDerivedStateFromProps(h,i.__s))),_=i.props,w=i.state,i.__v=n,p)A&&b.getDerivedStateFromProps==null&&i.componentWillMount!=null&&i.componentWillMount(),A&&i.componentDidMount!=null&&i.__h.push(i.componentDidMount);else{if(A&&b.getDerivedStateFromProps==null&&h!==_&&i.componentWillReceiveProps!=null&&i.componentWillReceiveProps(h,k),n.__v==t.__v||!i.__e&&i.shouldComponentUpdate!=null&&i.shouldComponentUpdate(h,i.__s,k)===!1){n.__v!=t.__v&&(i.props=h,i.state=i.__s,i.__d=!1),n.__e=t.__e,n.__k=t.__k,n.__k.some(function(T){T&&(T.__=n)}),Q.push.apply(i.__h,i._sb),i._sb=[],i.__h.length&&l.push(i);break e}i.componentWillUpdate!=null&&i.componentWillUpdate(h,i.__s,k),A&&i.componentDidUpdate!=null&&i.__h.push(function(){i.componentDidUpdate(_,w,C)})}if(i.context=k,i.props=h,i.__P=e,i.__e=!1,U=v.__r,K=0,A)i.state=i.__s,i.__d=!1,U&&U(n),d=i.render(i.props,i.state,i.context),Q.push.apply(i.__h,i._sb),i._sb=[];else do i.__d=!1,U&&U(n),d=i.render(i.props,i.state,i.context),i.state=i.__s;while(i.__d&&++K<25);i.state=i.__s,i.getChildContext!=null&&(u=M(M({},u),i.getChildContext())),A&&!p&&i.getSnapshotBeforeUpdate!=null&&(C=i.getSnapshotBeforeUpdate(_,w)),O=d!=null&&d.type===H&&d.key==null?Ye(d.props.children):d,c=$e(e,ee(O)?O:[O],n,t,u,r,o,l,c,f,a),i.base=n.__e,n.__u&=-161,i.__h.length&&l.push(i),E&&(i.__E=i.__=null)}catch(T){if(l.length=D,n.__v=null,f||o!=null){if(T.then){for(n.__u|=f?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;o!=null&&(o[o.indexOf(c)]=null),n.__e=c}else if(o!=null)for(W=o.length;W--;)fe(o[W])}else n.__e=t.__e;n.__k==null&&(n.__k=t.__k||[]),T.then||He(n),v.__e(T,n,t)}}else o==null&&n.__v==t.__v?(n.__k=t.__k,n.__e=t.__e):c=n.__e=$n(t.__e,n,t,u,r,o,l,f,a);return(d=v.diffed)&&d(n),128&n.__u?void 0:c}function He(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(He))}function Nn(e,n,t){for(var u=0;u<t.length;u++)pe(t[u],t[++u],t[++u]);v.__c&&v.__c(n,e),e.some(function(r){try{e=r.__h,r.__h=[],e.some(function(o){o.call(r)})}catch(o){v.__e(o,r.__v)}})}function Ye(e){return typeof e!="object"||e==null||e.__b>0?e:ee(e)?e.map(Ye):e.constructor!==void 0?null:M({},e)}function $n(e,n,t,u,r,o,l,c,f){var a,d,D,i,p,_,w,C=t.props||Oe,E=n.props,h=n.type;if(h=="svg"?r="http://www.w3.org/2000/svg":h=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),o!=null){for(a=0;a<o.length;a++)if((p=o[a])&&"setAttribute"in p==!!h&&(h?p.localName==h:p.nodeType==3)){e=p,o[a]=null;break}}if(e==null){if(h==null)return document.createTextNode(E);e=document.createElementNS(r,h,E.is&&E),c&&(v.__m&&v.__m(n,o),c=!1),o=null}if(h==null)C===E||c&&e.data==E||(e.data=E);else{if(o=h=="textarea"&&E.defaultValue!=null?null:o&&Te.call(e.childNodes),!c&&o!=null)for(C={},a=0;a<e.attributes.length;a++)C[(p=e.attributes[a]).name]=p.value;for(a in C)p=C[a],a=="dangerouslySetInnerHTML"?D=p:a=="children"||a in E||a=="value"&&"defaultValue"in E||a=="checked"&&"defaultChecked"in E||X(e,a,null,p,r);for(a in E)p=E[a],a=="children"?i=p:a=="dangerouslySetInnerHTML"?d=p:a=="value"?_=p:a=="checked"?w=p:c&&typeof p!="function"||C[a]===p||X(e,a,p,C[a],r);if(d)c||D&&(d.__html==D.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),n.__k=[];else if(D&&(e.innerHTML=""),$e(n.type=="template"?e.content:e,ee(i)?i:[i],n,t,u,h=="foreignObject"?"http://www.w3.org/1999/xhtml":r,o,l,o?o[0]:t.__k&&z(t,0),c,f),o!=null)for(a=o.length;a--;)fe(o[a]);c&&h!="textarea"||(a="value",h=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[a]||h=="progress"&&!_||h=="option"&&_!=C[a])&&X(e,a,_,C[a],r),a="checked",w!=null&&w!=e[a]&&X(e,a,w,C[a],r))}return e}function pe(e,n,t){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&n==null||(e.__u=e(n))}else e.current=n}catch(r){v.__e(r,t)}}function Ke(e,n,t){var u,r;if(v.unmount&&v.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||pe(u,null,n)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(o){v.__e(o,n)}u.base=u.__P=u.__n=null}if(u=e.__k)for(r=0;r<u.length;r++)u[r]&&Ke(u[r],n,t||typeof e.type!="function");t||fe(e.__e),e.__c=e.__=e.__e=void 0}function Wn(e,n,t){return this.constructor(e,t)}Te=Q.slice,v={__e:function(e,n,t,u){for(var r,o,l;n=n.__;)if((r=n.__c)&&!r.__)try{if((o=r.constructor)&&o.getDerivedStateFromError!=null&&(r.setState(o.getDerivedStateFromError(e)),l=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(e,u||{}),l=r.__d),l)return r.__E=r}catch(c){e=c}throw e}},Me=0,Tn=function(e){return e!=null&&e.constructor===void 0},J.prototype.setState=function(e,n){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=M({},this.state),typeof e=="function"&&(e=e(M({},t),this.props)),e&&M(t,e),e!=null&&this.__v&&(n&&this._sb.push(n),Pe(this))},J.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Pe(this))},J.prototype.render=H,j=[],Ie=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ue=function(e,n){return e.__v.__b-n.__v.__b},Z.__r=0,ie=Math.random().toString(8),V="__d"+ie,G="__a"+ie,je=/(PointerCapture)$|Capture$/i,de=0,se=Le(!1),ce=Le(!0),Mn=0;var Hn=Object.create,Fe=Object.defineProperty,Yn=Object.getOwnPropertyDescriptor,Je=Object.getOwnPropertyNames,Kn=Object.getPrototypeOf,Gn=Object.prototype.hasOwnProperty,te=(e,n)=>function(){return n||(0,e[Je(e)[0]])((n={exports:{}}).exports,n),n.exports},qn=(e,n)=>{for(var t in n)Fe(e,t,{get:n[t],enumerable:!0})},Xn=(e,n,t,u)=>{if(n&&typeof n=="object"||typeof n=="function")for(let r of Je(n))!Gn.call(e,r)&&r!==t&&Fe(e,r,{get:()=>n[r],enumerable:!(u=Yn(n,r))||u.enumerable});return e},Vn=(e,n,t)=>(t=e!=null?Hn(Kn(e)):{},Xn(Fe(t,"default",{value:e,enumerable:!0}),e)),Jn=te({"node_modules/inline-style-parser/cjs/index.js"(e,n){var t=/\\/\\*[^*]*\\*+([^/*][^*]*\\*+)*\\//g,u=/\\n/g,r=/^\\s*/,o=/^(\\*?[-#/*\\\\\\w]+(\\[[0-9a-z_-]+\\])?)\\s*/,l=/^:\\s*/,c=/^((?:\'(?:\\\\\'|.)*?\'|"(?:\\\\"|.)*?"|\\([^)]*?\\)|[^};])+)/,f=/^[;\\s]*/,a=/^\\s+|\\s+$/g,d=`\n`,D="/",i="*",p="",_="comment",w="declaration";function C(h,A){if(typeof h!="string")throw new TypeError("First argument must be a string");if(!h)return[];A=A||{};var R=1,k=1;function U(m){var F=m.match(u);F&&(R+=F.length);var L=m.lastIndexOf(d);k=~L?m.length-L:k+m.length}function K(){var m={line:R,column:k};return function(F){return F.position=new O(m),T(),F}}function O(m){this.start=m,this.end={line:R,column:k},this.source=A.source}O.prototype.content=h;function W(m){var F=new Error(A.source+":"+R+":"+k+": "+m);if(F.reason=m,F.filename=A.source,F.line=R,F.column=k,F.source=h,!A.silent)throw F}function b(m){var F=m.exec(h);if(F){var L=F[0];return U(L),h=h.slice(L.length),F}}function T(){b(r)}function be(m){var F;for(m=m||[];F=Se();)F!==!1&&m.push(F);return m}function Se(){var m=K();if(!(D!=h.charAt(0)||i!=h.charAt(1))){for(var F=2;p!=h.charAt(F)&&(i!=h.charAt(F)||D!=h.charAt(F+1));)++F;if(F+=2,p===h.charAt(F-1))return W("End of comment missing");var L=h.slice(2,F-2);return k+=2,U(L),h=h.slice(F),k+=2,m({type:_,comment:L})}}function Pn(){var m=K(),F=b(o);if(F){if(Se(),!b(l))return W("property missing \':\'");var L=b(c),Ln=m({type:w,property:E(F[0].replace(t,p)),value:L?E(L[0].replace(t,p)):p});return b(f),Ln}}function Rn(){var m=[];be(m);for(var F;F=Pn();)F!==!1&&(m.push(F),be(m));return m}return T(),Rn()}function E(h){return h?h.replace(a,p):p}n.exports=C}}),Qn=te({"node_modules/style-to-object/cjs/index.js"(e){var n=e&&e.__importDefault||function(r){return r&&r.__esModule?r:{default:r}};Object.defineProperty(e,"__esModule",{value:!0}),e.default=u;var t=n(Jn());function u(r,o){let l=null;if(!r||typeof r!="string")return l;let c=(0,t.default)(r),f=typeof o=="function";return c.forEach(a=>{if(a.type!=="declaration")return;let{property:d,value:D}=a;f?o(d,D,a):D&&(l=l||{},l[d]=D)}),l}}}),Zn=te({"node_modules/style-to-js/cjs/utilities.js"(e){Object.defineProperty(e,"__esModule",{value:!0}),e.camelCase=void 0;var n=/^--[a-zA-Z0-9_-]+$/,t=/-([a-z])/g,u=/^[^-]+$/,r=/^-(webkit|moz|ms|o|khtml)-/,o=/^-(ms)-/,l=function(d){return!d||u.test(d)||n.test(d)},c=function(d,D){return D.toUpperCase()},f=function(d,D){return"".concat(D,"-")},a=function(d,D){return D===void 0&&(D={}),l(d)?d:(d=d.toLowerCase(),D.reactCompat?d=d.replace(o,f):d=d.replace(r,f),d.replace(t,c))};e.camelCase=a}}),et=te({"node_modules/style-to-js/cjs/index.js"(e,n){var t=e&&e.__importDefault||function(l){return l&&l.__esModule?l:{default:l}},u=t(Qn()),r=Zn();function o(l,c){var f={};return!l||typeof l!="string"||(0,u.default)(l,function(a,d){a&&d&&(f[(0,r.camelCase)(a,c)]=d)}),f}o.default=o,n.exports=o}});var $t=Object.hasOwnProperty;function Qe(e){return e.split("/").map(n=>n.replace(/\\s/g,"-").replace(/&/g,"-and-").replace(/%/g,"-percent").replace(/\\?/g,"").replace(/#/g,"").replace(/[<>:"|*]/g,"").toLowerCase()).join("/").replace(/\\/$/,"")}var q=class{constructor(e,n,t){this.normal=n,this.property=e,t&&(this.space=t)}};q.prototype.normal={};q.prototype.property={};q.prototype.space=void 0;function Ze(e,n){let t={},u={};for(let r of e)Object.assign(t,r.property),Object.assign(u,r.normal);return new q(t,u,n)}function Ge(e){return e.toLowerCase()}var B=class{constructor(e,n){this.attribute=n,this.property=e}};B.prototype.attribute="";B.prototype.booleanish=!1;B.prototype.boolean=!1;B.prototype.commaOrSpaceSeparated=!1;B.prototype.commaSeparated=!1;B.prototype.defined=!1;B.prototype.mustUseProperty=!1;B.prototype.number=!1;B.prototype.overloadedBoolean=!1;B.prototype.property="";B.prototype.spaceSeparated=!1;B.prototype.space=void 0;var ne={};qn(ne,{boolean:()=>g,booleanish:()=>x,commaOrSpaceSeparated:()=>S,commaSeparated:()=>N,number:()=>s,overloadedBoolean:()=>he,spaceSeparated:()=>y});var nt=0,g=$(),x=$(),he=$(),s=$(),y=$(),N=$(),S=$();function $(){return 2**++nt}var De=Object.keys(ne),en=class extends B{constructor(e,n,t,u){let r=-1;if(super(e,n),qe(this,"space",u),typeof t=="number")for(;++r<De.length;){let o=De[r];qe(this,De[r],(t&ne[o])===ne[o])}}};en.prototype.defined=!0;function qe(e,n,t){t&&(e[n]=t)}function Y(e){let n={},t={};for(let[u,r]of Object.entries(e.properties)){let o=new en(u,e.transform(e.attributes||{},u),r,e.space);e.mustUseProperty&&e.mustUseProperty.includes(u)&&(o.mustUseProperty=!0),n[u]=o,t[Ge(u)]=u,t[Ge(o.attribute)]=u}return new q(n,t,e.space)}var nn=Y({properties:{ariaActiveDescendant:null,ariaAtomic:x,ariaAutoComplete:null,ariaBusy:x,ariaChecked:x,ariaColCount:s,ariaColIndex:s,ariaColSpan:s,ariaControls:y,ariaCurrent:null,ariaDescribedBy:y,ariaDetails:null,ariaDisabled:x,ariaDropEffect:y,ariaErrorMessage:null,ariaExpanded:x,ariaFlowTo:y,ariaGrabbed:x,ariaHasPopup:null,ariaHidden:x,ariaInvalid:null,ariaKeyShortcuts:null,ariaLabel:null,ariaLabelledBy:y,ariaLevel:s,ariaLive:null,ariaModal:x,ariaMultiLine:x,ariaMultiSelectable:x,ariaOrientation:null,ariaOwns:y,ariaPlaceholder:null,ariaPosInSet:s,ariaPressed:x,ariaReadOnly:x,ariaRelevant:null,ariaRequired:x,ariaRoleDescription:y,ariaRowCount:s,ariaRowIndex:s,ariaRowSpan:s,ariaSelected:x,ariaSetSize:s,ariaSort:null,ariaValueMax:s,ariaValueMin:s,ariaValueNow:s,ariaValueText:null,role:null},transform(e,n){return n==="role"?n:"aria-"+n.slice(4).toLowerCase()}});function tn(e,n){return n in e?e[n]:n}function rn(e,n){return tn(e,n.toLowerCase())}var tt=Y({attributes:{acceptcharset:"accept-charset",classname:"class",htmlfor:"for",httpequiv:"http-equiv"},mustUseProperty:["checked","multiple","muted","selected"],properties:{abbr:null,accept:N,acceptCharset:y,accessKey:y,action:null,allow:null,allowFullScreen:g,allowPaymentRequest:g,allowUserMedia:g,alpha:g,alt:null,as:null,async:g,autoCapitalize:null,autoComplete:y,autoFocus:g,autoPlay:g,blocking:y,capture:null,charSet:null,checked:g,cite:null,className:y,closedBy:null,colorSpace:null,cols:s,colSpan:s,command:null,commandFor:null,content:null,contentEditable:x,controls:g,controlsList:y,coords:s|N,crossOrigin:null,data:null,dateTime:null,decoding:null,default:g,defer:g,dir:null,dirName:null,disabled:g,download:he,draggable:x,encType:null,enterKeyHint:null,fetchPriority:null,form:null,formAction:null,formEncType:null,formMethod:null,formNoValidate:g,formTarget:null,headers:y,height:s,hidden:he,high:s,href:null,hrefLang:null,htmlFor:y,httpEquiv:y,id:null,imageSizes:null,imageSrcSet:null,inert:g,inputMode:null,integrity:null,is:null,isMap:g,itemId:null,itemProp:y,itemRef:y,itemScope:g,itemType:y,kind:null,label:null,lang:null,language:null,list:null,loading:null,loop:g,low:s,manifest:null,max:null,maxLength:s,media:null,method:null,min:null,minLength:s,multiple:g,muted:g,name:null,nonce:null,noModule:g,noValidate:g,onAbort:null,onAfterPrint:null,onAuxClick:null,onBeforeMatch:null,onBeforePrint:null,onBeforeToggle:null,onBeforeUnload:null,onBlur:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onContextLost:null,onContextMenu:null,onContextRestored:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnded:null,onError:null,onFocus:null,onFormData:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLanguageChange:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadEnd:null,onLoadStart:null,onMessage:null,onMessageError:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRejectionHandled:null,onReset:null,onResize:null,onScroll:null,onScrollEnd:null,onSecurityPolicyViolation:null,onSeeked:null,onSeeking:null,onSelect:null,onSlotChange:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnhandledRejection:null,onUnload:null,onVolumeChange:null,onWaiting:null,onWheel:null,open:g,optimum:s,pattern:null,ping:y,placeholder:null,playsInline:g,popover:null,popoverTarget:null,popoverTargetAction:null,poster:null,preload:null,readOnly:g,referrerPolicy:null,rel:y,required:g,reversed:g,rows:s,rowSpan:s,sandbox:y,scope:null,scoped:g,seamless:g,selected:g,shadowRootClonable:g,shadowRootCustomElementRegistry:g,shadowRootDelegatesFocus:g,shadowRootMode:null,shadowRootSerializable:g,shape:null,size:s,sizes:null,slot:null,span:s,spellCheck:x,src:null,srcDoc:null,srcLang:null,srcSet:null,start:s,step:null,style:null,tabIndex:s,target:null,title:null,translate:null,type:null,typeMustMatch:g,useMap:null,value:x,width:s,wrap:null,writingSuggestions:null,align:null,aLink:null,archive:y,axis:null,background:null,bgColor:null,border:s,borderColor:null,bottomMargin:s,cellPadding:null,cellSpacing:null,char:null,charOff:null,classId:null,clear:null,code:null,codeBase:null,codeType:null,color:null,compact:g,declare:g,event:null,face:null,frame:null,frameBorder:null,hSpace:s,leftMargin:s,link:null,longDesc:null,lowSrc:null,marginHeight:s,marginWidth:s,noResize:g,noHref:g,noShade:g,noWrap:g,object:null,profile:null,prompt:null,rev:null,rightMargin:s,rules:null,scheme:null,scrolling:x,standby:null,summary:null,text:null,topMargin:s,valueType:null,version:null,vAlign:null,vLink:null,vSpace:s,allowTransparency:null,autoCorrect:null,autoSave:null,credentialless:g,disablePictureInPicture:g,disableRemotePlayback:g,exportParts:N,part:y,prefix:null,property:null,results:s,security:null,unselectable:null},space:"html",transform:rn}),rt=Y({attributes:{accentHeight:"accent-height",alignmentBaseline:"alignment-baseline",arabicForm:"arabic-form",baselineShift:"baseline-shift",capHeight:"cap-height",className:"class",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",colorProfile:"color-profile",colorRendering:"color-rendering",crossOrigin:"crossorigin",dataType:"datatype",dominantBaseline:"dominant-baseline",enableBackground:"enable-background",fillOpacity:"fill-opacity",fillRule:"fill-rule",floodColor:"flood-color",floodOpacity:"flood-opacity",fontFamily:"font-family",fontSize:"font-size",fontSizeAdjust:"font-size-adjust",fontStretch:"font-stretch",fontStyle:"font-style",fontVariant:"font-variant",fontWeight:"font-weight",glyphName:"glyph-name",glyphOrientationHorizontal:"glyph-orientation-horizontal",glyphOrientationVertical:"glyph-orientation-vertical",hrefLang:"hreflang",horizAdvX:"horiz-adv-x",horizOriginX:"horiz-origin-x",horizOriginY:"horiz-origin-y",imageRendering:"image-rendering",letterSpacing:"letter-spacing",lightingColor:"lighting-color",markerEnd:"marker-end",markerMid:"marker-mid",markerStart:"marker-start",maskType:"mask-type",navDown:"nav-down",navDownLeft:"nav-down-left",navDownRight:"nav-down-right",navLeft:"nav-left",navNext:"nav-next",navPrev:"nav-prev",navRight:"nav-right",navUp:"nav-up",navUpLeft:"nav-up-left",navUpRight:"nav-up-right",onAbort:"onabort",onActivate:"onactivate",onAfterPrint:"onafterprint",onBeforePrint:"onbeforeprint",onBegin:"onbegin",onCancel:"oncancel",onCanPlay:"oncanplay",onCanPlayThrough:"oncanplaythrough",onChange:"onchange",onClick:"onclick",onClose:"onclose",onCopy:"oncopy",onCueChange:"oncuechange",onCut:"oncut",onDblClick:"ondblclick",onDrag:"ondrag",onDragEnd:"ondragend",onDragEnter:"ondragenter",onDragExit:"ondragexit",onDragLeave:"ondragleave",onDragOver:"ondragover",onDragStart:"ondragstart",onDrop:"ondrop",onDurationChange:"ondurationchange",onEmptied:"onemptied",onEnd:"onend",onEnded:"onended",onError:"onerror",onFocus:"onfocus",onFocusIn:"onfocusin",onFocusOut:"onfocusout",onHashChange:"onhashchange",onInput:"oninput",onInvalid:"oninvalid",onKeyDown:"onkeydown",onKeyPress:"onkeypress",onKeyUp:"onkeyup",onLoad:"onload",onLoadedData:"onloadeddata",onLoadedMetadata:"onloadedmetadata",onLoadStart:"onloadstart",onMessage:"onmessage",onMouseDown:"onmousedown",onMouseEnter:"onmouseenter",onMouseLeave:"onmouseleave",onMouseMove:"onmousemove",onMouseOut:"onmouseout",onMouseOver:"onmouseover",onMouseUp:"onmouseup",onMouseWheel:"onmousewheel",onOffline:"onoffline",onOnline:"ononline",onPageHide:"onpagehide",onPageShow:"onpageshow",onPaste:"onpaste",onPause:"onpause",onPlay:"onplay",onPlaying:"onplaying",onPopState:"onpopstate",onProgress:"onprogress",onRateChange:"onratechange",onRepeat:"onrepeat",onReset:"onreset",onResize:"onresize",onScroll:"onscroll",onSeeked:"onseeked",onSeeking:"onseeking",onSelect:"onselect",onShow:"onshow",onStalled:"onstalled",onStorage:"onstorage",onSubmit:"onsubmit",onSuspend:"onsuspend",onTimeUpdate:"ontimeupdate",onToggle:"ontoggle",onUnload:"onunload",onVolumeChange:"onvolumechange",onWaiting:"onwaiting",onZoom:"onzoom",overlinePosition:"overline-position",overlineThickness:"overline-thickness",paintOrder:"paint-order",panose1:"panose-1",pointerEvents:"pointer-events",referrerPolicy:"referrerpolicy",renderingIntent:"rendering-intent",shapeRendering:"shape-rendering",stopColor:"stop-color",stopOpacity:"stop-opacity",strikethroughPosition:"strikethrough-position",strikethroughThickness:"strikethrough-thickness",strokeDashArray:"stroke-dasharray",strokeDashOffset:"stroke-dashoffset",strokeLineCap:"stroke-linecap",strokeLineJoin:"stroke-linejoin",strokeMiterLimit:"stroke-miterlimit",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",tabIndex:"tabindex",textAnchor:"text-anchor",textDecoration:"text-decoration",textRendering:"text-rendering",transformOrigin:"transform-origin",typeOf:"typeof",underlinePosition:"underline-position",underlineThickness:"underline-thickness",unicodeBidi:"unicode-bidi",unicodeRange:"unicode-range",unitsPerEm:"units-per-em",vAlphabetic:"v-alphabetic",vHanging:"v-hanging",vIdeographic:"v-ideographic",vMathematical:"v-mathematical",vectorEffect:"vector-effect",vertAdvY:"vert-adv-y",vertOriginX:"vert-origin-x",vertOriginY:"vert-origin-y",wordSpacing:"word-spacing",writingMode:"writing-mode",xHeight:"x-height",playbackOrder:"playbackorder",timelineBegin:"timelinebegin"},properties:{about:S,accentHeight:s,accumulate:null,additive:null,alignmentBaseline:null,alphabetic:s,amplitude:s,arabicForm:null,ascent:s,attributeName:null,attributeType:null,azimuth:s,bandwidth:null,baselineShift:null,baseFrequency:null,baseProfile:null,bbox:null,begin:null,bias:s,by:null,calcMode:null,capHeight:s,className:y,clip:null,clipPath:null,clipPathUnits:null,clipRule:null,color:null,colorInterpolation:null,colorInterpolationFilters:null,colorProfile:null,colorRendering:null,content:null,contentScriptType:null,contentStyleType:null,crossOrigin:null,cursor:null,cx:null,cy:null,d:null,dataType:null,defaultAction:null,descent:s,diffuseConstant:s,direction:null,display:null,dur:null,divisor:s,dominantBaseline:null,download:g,dx:null,dy:null,edgeMode:null,editable:null,elevation:s,enableBackground:null,end:null,event:null,exponent:s,externalResourcesRequired:null,fill:null,fillOpacity:s,fillRule:null,filter:null,filterRes:null,filterUnits:null,floodColor:null,floodOpacity:null,focusable:null,focusHighlight:null,fontFamily:null,fontSize:null,fontSizeAdjust:null,fontStretch:null,fontStyle:null,fontVariant:null,fontWeight:null,format:null,fr:null,from:null,fx:null,fy:null,g1:N,g2:N,glyphName:N,glyphOrientationHorizontal:null,glyphOrientationVertical:null,glyphRef:null,gradientTransform:null,gradientUnits:null,handler:null,hanging:s,hatchContentUnits:null,hatchUnits:null,height:null,href:null,hrefLang:null,horizAdvX:s,horizOriginX:s,horizOriginY:s,id:null,ideographic:s,imageRendering:null,initialVisibility:null,in:null,in2:null,intercept:s,k:s,k1:s,k2:s,k3:s,k4:s,kernelMatrix:S,kernelUnitLength:null,keyPoints:null,keySplines:null,keyTimes:null,kerning:null,lang:null,lengthAdjust:null,letterSpacing:null,lightingColor:null,limitingConeAngle:s,local:null,markerEnd:null,markerMid:null,markerStart:null,markerHeight:null,markerUnits:null,markerWidth:null,mask:null,maskContentUnits:null,maskType:null,maskUnits:null,mathematical:null,max:null,media:null,mediaCharacterEncoding:null,mediaContentEncodings:null,mediaSize:s,mediaTime:null,method:null,min:null,mode:null,name:null,navDown:null,navDownLeft:null,navDownRight:null,navLeft:null,navNext:null,navPrev:null,navRight:null,navUp:null,navUpLeft:null,navUpRight:null,numOctaves:null,observer:null,offset:null,onAbort:null,onActivate:null,onAfterPrint:null,onBeforePrint:null,onBegin:null,onCancel:null,onCanPlay:null,onCanPlayThrough:null,onChange:null,onClick:null,onClose:null,onCopy:null,onCueChange:null,onCut:null,onDblClick:null,onDrag:null,onDragEnd:null,onDragEnter:null,onDragExit:null,onDragLeave:null,onDragOver:null,onDragStart:null,onDrop:null,onDurationChange:null,onEmptied:null,onEnd:null,onEnded:null,onError:null,onFocus:null,onFocusIn:null,onFocusOut:null,onHashChange:null,onInput:null,onInvalid:null,onKeyDown:null,onKeyPress:null,onKeyUp:null,onLoad:null,onLoadedData:null,onLoadedMetadata:null,onLoadStart:null,onMessage:null,onMouseDown:null,onMouseEnter:null,onMouseLeave:null,onMouseMove:null,onMouseOut:null,onMouseOver:null,onMouseUp:null,onMouseWheel:null,onOffline:null,onOnline:null,onPageHide:null,onPageShow:null,onPaste:null,onPause:null,onPlay:null,onPlaying:null,onPopState:null,onProgress:null,onRateChange:null,onRepeat:null,onReset:null,onResize:null,onScroll:null,onSeeked:null,onSeeking:null,onSelect:null,onShow:null,onStalled:null,onStorage:null,onSubmit:null,onSuspend:null,onTimeUpdate:null,onToggle:null,onUnload:null,onVolumeChange:null,onWaiting:null,onZoom:null,opacity:null,operator:null,order:null,orient:null,orientation:null,origin:null,overflow:null,overlay:null,overlinePosition:s,overlineThickness:s,paintOrder:null,panose1:null,path:null,pathLength:s,patternContentUnits:null,patternTransform:null,patternUnits:null,phase:null,ping:y,pitch:null,playbackOrder:null,pointerEvents:null,points:null,pointsAtX:s,pointsAtY:s,pointsAtZ:s,preserveAlpha:null,preserveAspectRatio:null,primitiveUnits:null,propagate:null,property:S,r:null,radius:null,referrerPolicy:null,refX:null,refY:null,rel:S,rev:S,renderingIntent:null,repeatCount:null,repeatDur:null,requiredExtensions:S,requiredFeatures:S,requiredFonts:S,requiredFormats:S,resource:null,restart:null,result:null,rotate:null,rx:null,ry:null,scale:null,seed:null,shapeRendering:null,side:null,slope:null,snapshotTime:null,specularConstant:s,specularExponent:s,spreadMethod:null,spacing:null,startOffset:null,stdDeviation:null,stemh:null,stemv:null,stitchTiles:null,stopColor:null,stopOpacity:null,strikethroughPosition:s,strikethroughThickness:s,string:null,stroke:null,strokeDashArray:S,strokeDashOffset:null,strokeLineCap:null,strokeLineJoin:null,strokeMiterLimit:s,strokeOpacity:s,strokeWidth:null,style:null,surfaceScale:s,syncBehavior:null,syncBehaviorDefault:null,syncMaster:null,syncTolerance:null,syncToleranceDefault:null,systemLanguage:S,tabIndex:s,tableValues:null,target:null,targetX:s,targetY:s,textAnchor:null,textDecoration:null,textRendering:null,textLength:null,timelineBegin:null,title:null,transformBehavior:null,type:null,typeOf:S,to:null,transform:null,transformOrigin:null,u1:null,u2:null,underlinePosition:s,underlineThickness:s,unicode:null,unicodeBidi:null,unicodeRange:null,unitsPerEm:s,values:null,vAlphabetic:s,vMathematical:s,vectorEffect:null,vHanging:s,vIdeographic:s,version:null,vertAdvY:s,vertOriginX:s,vertOriginY:s,viewBox:null,viewTarget:null,visibility:null,width:null,widths:null,wordSpacing:null,writingMode:null,x:null,x1:null,x2:null,xChannelSelector:null,xHeight:s,y:null,y1:null,y2:null,yChannelSelector:null,z:null,zoomAndPan:null},space:"svg",transform:tn}),un=Y({properties:{xLinkActuate:null,xLinkArcRole:null,xLinkHref:null,xLinkRole:null,xLinkShow:null,xLinkTitle:null,xLinkType:null},space:"xlink",transform(e,n){return"xlink:"+n.slice(5).toLowerCase()}}),on=Y({attributes:{xmlnsxlink:"xmlns:xlink"},properties:{xmlnsXLink:null,xmlns:null},space:"xmlns",transform:rn}),ln=Y({properties:{xmlBase:null,xmlLang:null,xmlSpace:null},space:"xml",transform(e,n){return"xml:"+n.slice(3).toLowerCase()}});var Wt=Ze([nn,tt,un,on,ln],"html"),zt=Ze([nn,rt,un,on,ln],"svg");var Ht=Vn(et()),Yt=ut("start");function ut(e){return n;function n(t){let u=t&&t.position&&t.position[e]||{};if(typeof u.line=="number"&&u.line>0&&typeof u.column=="number"&&u.column>0)return{line:u.line,column:u.column,offset:typeof u.offset=="number"&&u.offset>-1?u.offset:void 0}}}function ot(e){return!e||typeof e!="object"?"":"position"in e||"type"in e?Xe(e.position):"start"in e||"end"in e?Xe(e):"line"in e||"column"in e?ge(e):""}function ge(e){return Ve(e&&e.line)+":"+Ve(e&&e.column)}function Xe(e){return ge(e&&e.start)+"-"+ge(e&&e.end)}function Ve(e){return e&&typeof e=="number"?e:1}var P=class extends Error{constructor(e,n,t){super(),typeof n=="string"&&(t=n,n=void 0);let u="",r={},o=!1;if(n&&("line"in n&&"column"in n?r={place:n}:"start"in n&&"end"in n?r={place:n}:"type"in n?r={ancestors:[n],place:n.position}:r={...n}),typeof e=="string"?u=e:!r.cause&&e&&(o=!0,u=e.message,r.cause=e),!r.ruleId&&!r.source&&typeof t=="string"){let c=t.indexOf(":");c===-1?r.ruleId=t:(r.source=t.slice(0,c),r.ruleId=t.slice(c+1))}if(!r.place&&r.ancestors&&r.ancestors){let c=r.ancestors[r.ancestors.length-1];c&&(r.place=c.position)}let l=r.place&&"start"in r.place?r.place.start:r.place;this.ancestors=r.ancestors||void 0,this.cause=r.cause||void 0,this.column=l?l.column:void 0,this.fatal=void 0,this.file="",this.message=u,this.line=l?l.line:void 0,this.name=ot(r.place)||"1:1",this.place=r.place||void 0,this.reason=this.message,this.ruleId=r.ruleId||void 0,this.source=r.source||void 0,this.stack=o&&r.cause&&typeof r.cause.stack=="string"?r.cause.stack:"",this.actual=void 0,this.expected=void 0,this.note=void 0,this.url=void 0}};P.prototype.file="";P.prototype.name="";P.prototype.reason="";P.prototype.message="";P.prototype.stack="";P.prototype.column=void 0;P.prototype.line=void 0;P.prototype.ancestors=void 0;P.prototype.cause=void 0;P.prototype.fatal=void 0;P.prototype.place=void 0;P.prototype.ruleId=void 0;P.prototype.source=void 0;var Kt={}.hasOwnProperty;function an(e){let n=[],t="",u=0,r=()=>{t.length>0&&(n.push({kind:"text",value:t}),t="")};for(;u<e.length;){if(e.startsWith("[[",u)){let o=e.indexOf("]]",u+2);if(o===-1){t+=e.slice(u),u=e.length;break}let l=lt(e.slice(u+2,o));if(l===null){t+=e.slice(u,o+2),u=o+2;continue}r(),n.push(l),u=o+2;continue}t+=e.charAt(u),u++}return r(),n}function lt(e){let n=e.indexOf("|"),t=n===-1?e:e.slice(0,n),u=n===-1?void 0:e.slice(n+1),r=t.indexOf("#"),o=r===-1?t:t.slice(0,r),l=r===-1?void 0:t.slice(r+1),c=o.trim();if(c.length===0)return null;let f=u===void 0?void 0:u.trim(),a=l===void 0?void 0:l.trim();return{kind:"link",slug:c,...a!==void 0&&a.length>0?{anchor:a}:{},...f!==void 0&&f.length>0?{label:f}:{}}}function sn(e){let u=e.trim().replace(/^\\.\\/+/,"").replace(/\\.(md|html)$/i,"").split("/").filter(o=>o.length>0).map(o=>Qe(o)),r=u.length-1;return r>=0&&u[r]==="_index"&&(u[r]="index"),r>=1&&u[r]===u[r-1]&&(u[r]="index"),u.join("/")}function dn(e){let t=e.split("/").filter(u=>u.length>0).length-1;return t<=0?".":Array(t).fill("..").join("/")}function it(e){let n=e.trim();if(n==="index")return"/";if(n.endsWith("/index"))return`${n.slice(0,-6)}/`;let t=n.replace(/^\\/+/,"");return t===""?"/":t}function at(e,n){let t=dn(e),u=it(n);return u==="/"?t==="."?"./":`${t}/`:`${t==="."?"./":`${t}/`}${u}`}function cn(e){let n=e.split("#")[0]??e;return(n.split("/").filter(r=>r.length>0).at(-1)??n).replace(/-/g," ")}function re(e,n,t){let u=new Map;for(let r of Object.keys(e)){let o=sn(r);u.has(o)||u.set(o,r)}return{resolve(r){let o=[];for(let l of an(r)){if(l.kind==="text"){o.push({kind:"text",value:l.value});continue}let c=u.get(sn(l.slug));if(c===void 0){t?.(l.slug),o.push({kind:"text",value:l.label??cn(l.slug)});continue}let f=e[c]?.title,a=l.label??(f!==void 0&&f.length>0?f:cn(l.slug)),d=`${at(n,c)}${l.anchor?`#${l.anchor}`:""}`;o.push({kind:"link",slug:c,...l.anchor!==void 0?{anchor:l.anchor}:{},label:a,href:d})}return o}}}function fn(e,n){let t=[];for(let u of e.resolve(n))u.kind==="link"&&t.push(u.slug);return t}function st(e,n){let t=dn(e);return`${t==="."?"./":`${t}/`}static/${encodeURIComponent(n)}`}function me(e,n,t){return new URL(st(e,n),t).href}function ye(e){let n=new URL(e.toString()),t=new URL(".",n);return new URL("..",t).href}function _e(e,n){let t=new URL(e.toString()),u=new URL(n.toString()),r=u.pathname.endsWith("/")?u.pathname:`${u.pathname}/`,o=t.pathname;if(!o.startsWith(r))return"";let l=o.slice(r.length);if(l.endsWith("/index.html")&&(l=l.slice(0,-10)),l.endsWith("/")&&(l=l.slice(0,-1)),l==="")return"index";try{l=decodeURI(l)}catch{}return l.endsWith(".html")&&(l=l.slice(0,-5)),l.endsWith("/index")&&(l=`${l.slice(0,-6)}index`),l}function pn(e,n,t){let u=ye(e),r=_e(t,u)||"index";return me(r,n,t)}function ct(e){let n=typeof e=="number"?e:e.getTime();return Math.floor(n/864e5)}function Dn(e){if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(e))return;let n=Date.parse(`${e}T00:00:00.000Z`);if(!(Number.isNaN(n)||new Date(n).toISOString().slice(0,10)!==e))return Math.floor(n/864e5)}function dt(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return n>>>0}function ft(e,n){let t=dt(n);return t=Math.imul(t^e,2246822507)>>>0,t=Math.imul(t^t>>>16,3266489909)>>>0,(t^t>>>13)>>>0}function pt(e){let n=e>>>0;return()=>{n=n+1831565813>>>0;let t=n;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var Dt=(e,n,t)=>{let u=e[n],r=e[t];if(u===void 0||r===void 0)throw new Error(`Fisher-Yates index out of bounds: ${n}, ${t}`);e[n]=u,e[t]=r};function ht(e,n){let t=e.slice();for(let u=t.length-1;u>0;u--){let r=Math.floor(n()*(u+1));Dt(t,u,r)}return t}function gt(e){return[...e].sort((n,t)=>n.id<t.id?-1:n.id>t.id?1:0)}function Ft(e,n,t){return`${e}:${n}:${t}`}function mt(e,n,t,u){let r=Ft(n,e.length,t),o=u.get(r);if(o!==void 0)return o;let l=ht(e,pt(ft(n,t)));return u.set(r,l),l}function hn(e){let n=ct(e.now),t=e.sourcesLoaded??!0,u=gt(e.facts.filter(i=>!i.hidden&&(i.fromDay===void 0||n>=i.fromDay))),r=u.length;if(r===0)return{day:n,facts:[],eligibleCount:0,perDay:0,cycle:0,slot:0,daysPerCycle:0,deck:[],sourcesLoaded:t};let o=Math.min(e.factsPerDay,r),l=Math.floor(r/o),c=Math.floor(n/l),f=(n%l+l)%l,a=e.deckCache??new Map,d=mt(u,c,e.seedSalt??"",a),D=d.slice(f*o,(f+1)*o);return{day:n,facts:D,eligibleCount:r,perDay:o,cycle:c,slot:f,daysPerCycle:l,deck:d,sourcesLoaded:t}}var yt="[did-you-know]";function I(e){console.warn(`${yt} ${e}`)}function ve(e){return typeof e=="object"&&e!==null&&!Array.isArray(e)}function _t(e){return e===null?"null":Array.isArray(e)?"array":typeof e}function gn(e,n){if(!Array.isArray(e))return I(`${n}: expected a JSON array of facts, got ${_t(e)}`),{facts:[],ok:!1};let t=new Set,u=[];return e.forEach((r,o)=>{let l=`${n}#${o}`;if(!ve(r)){I(`${l}: skipping entry, expected an object`);return}let c=r.id;if(typeof c!="string"||c.trim().length===0){I(`${l}: skipping entry, "id" must be a non-empty string`);return}let f=c.trim(),a=r.text;if(typeof a!="string"||a.trim().length===0){I(`${l} (id "${f}"): skipping entry, "text" must be a non-empty string`);return}if(r.hidden!==void 0&&typeof r.hidden!="boolean"){I(`${l} (id "${f}"): skipping entry, "hidden" must be a boolean when present`);return}let d;if(r.from!==void 0){if(typeof r.from!="string"){I(`${l} (id "${f}"): skipping entry, "from" must be an ISO date string YYYY-MM-DD`);return}let D=Dn(r.from);if(D===void 0){I(`${l} (id "${f}"): skipping entry, "from" is not a valid UTC date (YYYY-MM-DD)`);return}d=D}if(t.has(f)){I(`${l} (id "${f}"): duplicate id, keeping the first occurrence`);return}t.add(f),u.push({id:f,text:a,...r.hidden===void 0?{}:{hidden:r.hidden},...d===void 0?{}:{fromDay:d}})}),{facts:u,ok:!0}}function Fn(e){let n=new Map,t=[];for(let u of e)for(let r of u.facts){let o=n.get(r.id);if(o!==void 0){I(`duplicate id "${r.id}": keeping the first entry from "${o}", ignoring "${u.source}"`);continue}n.set(r.id,u.source),t.push(r)}return t}function vt(e){return e.length>0&&e!=="."&&e!==".."&&!e.includes("/")&&!e.includes("\\\\")&&!e.includes("\\0")}function Ct(e){return e instanceof Error?e.message:String(e)}async function mn(e,n,t=fetch){let u=await Promise.all(e.map(async l=>{if(!vt(l))return console.warn(`[did-you-know] Ignoring invalid source name "${l}" (use a single file name without paths)`),{source:l,facts:[],ok:!1};try{let c=n(l),f=await t(c,{cache:"no-cache"});if(!f.ok)throw new Error(`HTTP ${f.status}${f.statusText?` ${f.statusText}`:""}`);let a=await f.json(),d=gn(a,l);return{source:l,facts:d.facts,ok:d.ok}}catch(c){return console.warn(`[did-you-know] Could not load facts from "${l}": ${Ct(c)}`),{source:l,facts:[],ok:!1}}})),r=u.some(l=>l.ok);return{facts:Fn(u.map(l=>({source:l.source,facts:l.facts}))),ok:r}}function yn(e,n){return t=>me(e,t,n)}function _n(e,n){return t=>pn(e,t,n)}var ue="index";function Et(e){if(typeof e!="object"||e===null||Array.isArray(e)||!ve(e))return!1;let{slug:n,title:t,links:u}=e;return typeof n=="string"&&typeof t=="string"&&Array.isArray(u)&&u.every(r=>typeof r=="string")}function vn(e){return typeof e!="object"||e===null||Array.isArray(e)?!1:Object.values(e).every(n=>Et(n))}function At(e){let n=new Set,t=[];for(let u of e)n.has(u)||(n.add(u),t.push(u));return t}function Cn(e,n,t,u){try{let r=e[ue];if(r===void 0)return console.warn(`[did-you-know] No "${ue}" entry in the content index; leaving graph links unchanged`),e;if(!Array.isArray(r.links))return console.warn("[did-you-know] Index entry has no links array; leaving graph links unchanged"),e;let o=re(e,ue),l=new Set,c=[];for(let D of n.facts){let i=[...new Set(fn(o,D.text))].filter(p=>p!==ue);c.push(i);for(let p of i)l.add(p)}let f=new Set([r]);if(t.linkFactsTogether)for(let D of c)for(let i of D){let p=e[i];p!==void 0&&f.add(p)}for(let D of f)u.has(D)||u.set(D,D.links);let a=new Map;for(let D of f)a.set(D,new Set);for(let D of l)a.get(r)?.add(D);if(t.linkFactsTogether)for(let D of c){let i=[...new Set(D)];for(let p of i){let _=e[p];if(_===void 0)continue;let w=a.get(_);if(w!==void 0)for(let C of i)C!==p&&w.add(C)}}let d=new Map;for(let D of f){let i=u.get(D)??[];d.set(D,At([...i,...a.get(D)??[]]))}for(let[D,i]of d)D.links=i;return e}catch(r){return console.warn(`[did-you-know] Failed to patch the content index: ${r instanceof Error?r.message:String(r)}`),e}}var En={sources:["did-you-know.json"],factsPerDay:5,seedSalt:"",linkFactsTogether:!1};function Ce(){let e=window.__didYouKnow;if(e!==void 0)return e;let n={selection:null,patchedData:null,baseLinks:new WeakMap,warnedSlugs:new Set,deckCache:new Map,factsOk:!1,interceptorInstalled:!1,patchedPromises:new WeakSet,bound:!1,onNav:null,onPrenav:null};return window.__didYouKnow=n,n}function Ee(){let e=window.__didYouKnowOptions;return e===void 0?(console.warn("[did-you-know] Embedded options missing; using defaults."),En):e}function oe(){let e=document.body?.dataset.slug;if(typeof e=="string"&&e.length>0)return e;if(typeof window.quartzStaticUrl=="string"&&window.quartzStaticUrl.length>0){let n=ye(`${window.quartzStaticUrl}contentIndex.json`),t=_e(window.location.href,n);if(t.length>0)return t}return""}function An(e,n){if(n.interceptorInstalled)return;n.interceptorInstalled=!0;let t=window.fetch.bind(window);window.fetch=((u,r)=>{let o=xt(u);return wt(o)?t(u,r).then(async l=>{if(!l.ok)return l;try{let c=await l.clone().json(),f=await xe(c,e,n,o);return f===null?l:kt(l,f)}catch(c){return console.warn(`[did-you-know] Could not patch the content index: ${Ae(c)}`),l}}):t(u,r)})}function xt(e){return typeof e=="string"?e:e instanceof URL?e.href:e.url}function wt(e){try{return new URL(e,window.location.href).pathname.endsWith("/static/contentIndex.json")}catch{return!1}}function kt(e,n){let t=new Headers(e.headers);return t.set("Content-Type","application/json"),t.delete("Content-Encoding"),t.delete("Content-Length"),new Response(JSON.stringify(n),{status:e.status,statusText:e.statusText,headers:t})}function Ae(e){return e instanceof Error?e.message:String(e)}function le(e,n,t){if(n.selection!==null)return n.selection;let u=t!==void 0?_n(t,window.location.href):yn(oe()||"index",window.location.href),r=mn(e.sources,u,fetch).then(o=>(n.factsOk=o.ok,hn({facts:o.facts,now:Date.now(),factsPerDay:e.factsPerDay,seedSalt:e.seedSalt,sourcesLoaded:o.ok,deckCache:n.deckCache})));return n.selection=r,r}async function xe(e,n,t,u){try{if(!vn(e))return console.warn("[did-you-know] contentIndex.json has an unexpected shape; leaving it untouched"),null;let r=await le(n,t,u);if(!r.sourcesLoaded)return null;let o=Cn(e,r,n,t.baseLinks);return t.patchedData=o,o}catch(r){return console.warn(`[did-you-know] Could not patch the content index: ${Ae(r)}`),null}}async function bt(){try{let e=window.fetchData??(typeof fetchData<"u"?fetchData:null);return e==null?(console.warn("[did-you-know] fetchData is not available; skipping graph patching"),null):await e}catch(e){return console.warn(`[did-you-know] Could not read the content index: ${Ae(e)}`),null}}function xn(e,n){let t=[];window.fetchData!==void 0&&t.push(window.fetchData),typeof fetchData<"u"&&t.push(fetchData);for(let u of t){if(u==null||n.patchedPromises.has(u))continue;n.patchedPromises.add(u);let r=u.then(o=>xe(o,e,n)??o);window.fetchData===u&&(window.fetchData=r)}}async function wn(e,n){if(n.patchedData!==null)return n.patchedData;if(await le(e,n),!n.factsOk)return null;let t=await bt();return t===null?null:xe(t,e,n)}function St(e){for(;e.firstChild!==null;)e.removeChild(e.firstChild)}function kn(e,n,t,u,r){if(St(e),n.length===0)return;let o=re(t,u,r),l=document.createElement("ul");for(let c of n){let f=document.createElement("li");for(let a of o.resolve(c.text)){if(a.kind==="text"){f.appendChild(document.createTextNode(a.value));continue}let d=document.createElement("a");d.setAttribute("href",a.href),d.className="internal internal-link",d.setAttribute("data-slug",a.slug),d.textContent=a.label,f.appendChild(d)}l.appendChild(f)}e.appendChild(l)}var Sn="did-you-know";function ke(e){for(;e.firstChild!==null;)e.removeChild(e.firstChild)}function Bt(){let e=document.getElementById(Sn);e!==null&&ke(e)}function Bn(){let e=Ee(),n=Ce();if(An(e,n),xn(e,n),n.bound)return;n.bound=!0;let t=()=>{bn()},u=()=>{Bt()};document.addEventListener("nav",t),document.addEventListener("prenav",u),n.onNav=t,n.onPrenav=u,bn()}var we=0;async function bn(){let e=++we,n=Ee(),t=Ce(),u=oe(),r=document.getElementById(Sn);if(u!=="index"||r===null){r!==null&&ke(r);return}let o=await wn(n,t);if(e!==we)return;if(o===null){r!==null&&ke(r);return}let l=await le(n,t);e===we&&kn(r,l.facts,o,u,c=>Pt(t,c))}function Pt(e,n){e.warnedSlugs.has(n)||(e.warnedSlugs.add(n),console.warn(`[did-you-know] Unresolved wikilink "${n}"; rendered it as plain text and omitted it from the graph.`))}Bn();\n';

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
  const slug = slugPart.trim();
  if (slug.length === 0) return null;
  const label = rawLabel === void 0 ? void 0 : rawLabel.trim();
  const anchor = rawAnchor === void 0 ? void 0 : rawAnchor.trim();
  return {
    kind: "link",
    slug,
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
function slugifyPath(s) {
  return s.split("/").map(
    (segment) => segment.replace(/\s/g, "-").replace(/&/g, "-and-").replace(/%/g, "-percent").replace(/\?/g, "").replace(/#/g, "").replace(/[<>:"|*]/g, "").toLowerCase()
  ).join("/").replace(/\/$/, "");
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
function pathToRoot(slug) {
  const segments = slug.split("/").filter((segment) => segment.length > 0);
  const parents = segments.length - 1;
  return parents <= 0 ? "." : Array(parents).fill("..").join("/");
}
function simplifySlug(slug) {
  const value = slug.trim();
  if (value === "index") return "/";
  if (value.endsWith("/index")) return `${value.slice(0, -"/index".length)}/`;
  const withoutLeading = value.replace(/^\/+/, "");
  return withoutLeading === "" ? "/" : withoutLeading;
}
function relativeUrl(currentSlug, targetSlug) {
  const root = pathToRoot(currentSlug);
  const target = simplifySlug(targetSlug);
  if (target === "/") return root === "." ? "./" : `${root}/`;
  const prefix = root === "." ? "./" : `${root}/`;
  return `${prefix}${target}`;
}
function fallbackLabel(slug) {
  const withoutAnchor = slug.split("#")[0] ?? slug;
  const segments = withoutAnchor.split("/").filter((segment) => segment.length > 0);
  const last = segments.at(-1) ?? withoutAnchor;
  return last.replace(/-/g, " ");
}
function createSlugResolver(data, currentSlug, onUnresolved) {
  const keyByNormalised = /* @__PURE__ */ new Map();
  for (const key of Object.keys(data)) {
    const normalised = normaliseSlug(key);
    if (!keyByNormalised.has(normalised)) keyByNormalised.set(normalised, key);
  }
  return {
    resolve(text) {
      const resolved = [];
      for (const segment of parseWikilinks(text)) {
        if (segment.kind === "text") {
          resolved.push({ kind: "text", value: segment.value });
          continue;
        }
        const actual = keyByNormalised.get(normaliseSlug(segment.slug));
        if (actual === void 0) {
          onUnresolved?.(segment.slug);
          resolved.push({
            kind: "text",
            value: segment.label ?? fallbackLabel(segment.slug)
          });
          continue;
        }
        const title = data[actual]?.title;
        const label = segment.label ?? (title !== void 0 && title.length > 0 ? title : fallbackLabel(segment.slug));
        const href = `${relativeUrl(currentSlug, actual)}${segment.anchor ? `#${segment.anchor}` : ""}`;
        resolved.push({
          kind: "link",
          slug: actual,
          ...segment.anchor !== void 0 ? { anchor: segment.anchor } : {},
          label,
          href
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
  const root = pathToRoot(currentSlug);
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
  const slug = slugFromUrl(currentUrl, siteRoot) || "index";
  return resolveStaticUrl(slug, source, currentUrl);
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
  const { slug, title, links } = value;
  return typeof slug === "string" && typeof title === "string" && Array.isArray(links) && links.every((link) => typeof link === "string");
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
        (slug) => slug !== INDEX_SLUG
      );
      peersByFact.push(slugs);
      for (const slug of slugs) factSlugs.add(slug);
    }
    const touched = /* @__PURE__ */ new Set([indexEntry]);
    if (options.linkFactsTogether) {
      for (const slugs of peersByFact) {
        for (const slug of slugs) {
          const entry = data[slug];
          if (entry !== void 0) touched.add(entry);
        }
      }
    }
    for (const entry of touched) {
      if (!baseLinks.has(entry)) baseLinks.set(entry, entry.links);
    }
    const synthetic = /* @__PURE__ */ new Map();
    for (const entry of touched) synthetic.set(entry, /* @__PURE__ */ new Set());
    for (const slug of factSlugs) synthetic.get(indexEntry)?.add(slug);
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
async function loadFacts(sources, urlForSource, fetchImpl = fetch) {
  const results = await Promise.all(
    sources.map(async (source) => {
      if (!isValidSourceName(source)) {
        console.warn(
          `[did-you-know] Ignoring invalid source name "${source}" (use a single file name without paths)`
        );
        return { source, facts: [], ok: false };
      }
      try {
        const url = urlForSource(source);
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

export { DidYouKnow, INDEX_SLUG, buildDeck, createSlugResolver, dayNumber, defaultDidYouKnowOptions, factsUrlForRequest, hashString32, init, isGraphData, isRecord, isValidSourceName, loadFacts, mergeFactFiles, mixSeed, mulberry32, normaliseSlug, parseFactFile, parseUtcDay, parseWikilinks, patchContentIndex, pathToRoot, relativeUrl, resolveDidYouKnowOptions, resolveStaticUrl, resolvedSlugs, selectFacts, shuffle, simplifySlug, siteRootFromContentIndexUrl, slugFromUrl, sortFactsById, staticRelativePath };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map
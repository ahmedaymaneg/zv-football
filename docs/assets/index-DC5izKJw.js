(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();function Hy(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var A_={exports:{}},Vt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wp=Symbol.for("react.transitional.element"),Gy=Symbol.for("react.portal"),Vy=Symbol.for("react.fragment"),ky=Symbol.for("react.strict_mode"),Xy=Symbol.for("react.profiler"),Wy=Symbol.for("react.consumer"),qy=Symbol.for("react.context"),Yy=Symbol.for("react.forward_ref"),Zy=Symbol.for("react.suspense"),Ky=Symbol.for("react.memo"),R_=Symbol.for("react.lazy"),Qy=Symbol.for("react.activity"),Jy=Symbol.for("react.view_transition"),C0=Symbol.iterator;function jy(e){return e===null||typeof e!="object"?null:(e=C0&&e[C0]||e["@@iterator"],typeof e=="function"?e:null)}var C_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w_=Object.assign,N_={};function mo(e,t,n){this.props=e,this.context=t,this.refs=N_,this.updater=n||C_}mo.prototype.isReactComponent={};mo.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function D_(){}D_.prototype=mo.prototype;function qp(e,t,n){this.props=e,this.context=t,this.refs=N_,this.updater=n||C_}var Yp=qp.prototype=new D_;Yp.constructor=qp;w_(Yp,mo.prototype);Yp.isPureReactComponent=!0;var w0=Array.isArray;function Hh(){}var Le={H:null,A:null,T:null,S:null},L_=Object.prototype.hasOwnProperty;function Zp(e,t,n){var i=n.ref;return{$$typeof:Wp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function $y(e,t){return Zp(e.type,t,e.props)}function Kp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Wp}function tE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var N0=/\/+/g;function Rf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?tE(""+e.key):t.toString(36)}function eE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Hh,Hh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Mr(e,t,n,i,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Wp:case Gy:r=!0;break;case R_:return r=e._init,Mr(r(e._payload),t,n,i,a)}}if(r)return a=a(e),r=i===""?"."+Rf(e,0):i,w0(a)?(n="",r!=null&&(n=r.replace(N0,"$&/")+"/"),Mr(a,t,n,"",function(u){return u})):a!=null&&(Kp(a)&&(a=$y(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(N0,"$&/")+"/")+r)),t.push(a)),1;r=0;var o=i===""?".":i+":";if(w0(e))for(var l=0;l<e.length;l++)i=e[l],s=o+Rf(i,l),r+=Mr(i,t,n,s,a);else if(l=jy(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,s=o+Rf(i,l++),r+=Mr(i,t,n,s,a);else if(s==="object"){if(typeof e.then=="function")return Mr(eE(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Jl(e,t,n){if(e==null)return e;var i=[],a=0;return Mr(e,i,"","",function(s){return t.call(n,s,a++)}),i}function nE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var D0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function U_(e){var t=Le.T,n={};n.types=t!==null?t.types:null,Le.T=n;try{var i=e(),a=Le.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Hh,D0)}catch(s){D0(s)}finally{t!==null&&n.types!==null&&(t.types=n.types),Le.T=t}}function O_(e){var t=Le.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else U_(O_.bind(null,e))}var iE={map:Jl,forEach:function(e,t,n){Jl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Jl(e,function(){t++}),t},toArray:function(e){return Jl(e,function(t){return t})||[]},only:function(e){if(!Kp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Vt.Activity=Qy;Vt.Children=iE;Vt.Component=mo;Vt.Fragment=Vy;Vt.Profiler=Xy;Vt.PureComponent=qp;Vt.StrictMode=ky;Vt.Suspense=Zy;Vt.ViewTransition=Jy;Vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Le;Vt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Le.H.useMemoCache(e)}};Vt.addTransitionType=O_;Vt.cache=function(e){return function(){return e.apply(null,arguments)}};Vt.cacheSignal=function(){return null};Vt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=w_({},e.props),a=e.key;if(t!=null)for(s in t.key!==void 0&&(a=""+t.key),t)!L_.call(t,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&t.ref===void 0||(i[s]=t[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];i.children=r}return Zp(e.type,a,i)};Vt.createContext=function(e){return e={$$typeof:qy,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Wy,_context:e},e};Vt.createElement=function(e,t,n){var i,a={},s=null;if(t!=null)for(i in t.key!==void 0&&(s=""+t.key),t)L_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return Zp(e,s,a)};Vt.createRef=function(){return{current:null}};Vt.forwardRef=function(e){return{$$typeof:Yy,render:e}};Vt.isValidElement=Kp;Vt.lazy=function(e){return{$$typeof:R_,_payload:{_status:-1,_result:e},_init:nE}};Vt.memo=function(e,t){return{$$typeof:Ky,type:e,compare:t===void 0?null:t}};Vt.startTransition=U_;Vt.unstable_useCacheRefresh=function(){return Le.H.useCacheRefresh()};Vt.use=function(e){return Le.H.use(e)};Vt.useActionState=function(e,t,n){return Le.H.useActionState(e,t,n)};Vt.useCallback=function(e,t){return Le.H.useCallback(e,t)};Vt.useContext=function(e){return Le.H.useContext(e)};Vt.useDebugValue=function(){};Vt.useDeferredValue=function(e,t){return Le.H.useDeferredValue(e,t)};Vt.useEffect=function(e,t){return Le.H.useEffect(e,t)};Vt.useEffectEvent=function(e){return Le.H.useEffectEvent(e)};Vt.useId=function(){return Le.H.useId()};Vt.useImperativeHandle=function(e,t,n){return Le.H.useImperativeHandle(e,t,n)};Vt.useInsertionEffect=function(e,t){return Le.H.useInsertionEffect(e,t)};Vt.useLayoutEffect=function(e,t){return Le.H.useLayoutEffect(e,t)};Vt.useMemo=function(e,t){return Le.H.useMemo(e,t)};Vt.useOptimistic=function(e,t){return Le.H.useOptimistic(e,t)};Vt.useReducer=function(e,t,n){return Le.H.useReducer(e,t,n)};Vt.useRef=function(e){return Le.H.useRef(e)};Vt.useState=function(e){return Le.H.useState(e)};Vt.useSyncExternalStore=function(e,t,n){return Le.H.useSyncExternalStore(e,t,n)};Vt.useTransition=function(){return Le.H.useTransition()};Vt.version="19.3.1";A_.exports=Vt;var Oe=A_.exports;const H=Hy(Oe);var z_={exports:{}},tf={},P_={exports:{}},I_={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(O,z){var Y=O.length;O.push(z);t:for(;0<Y;){var V=Y-1>>>1,K=O[V];if(0<a(K,z))O[V]=z,O[Y]=K,Y=V;else break t}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var z=O[0],Y=O.pop();if(Y!==z){O[0]=Y;t:for(var V=0,K=O.length,at=K>>>1;V<at;){var Tt=2*(V+1)-1,zt=O[Tt],Q=Tt+1,tt=O[Q];if(0>a(zt,Y))Q<K&&0>a(tt,zt)?(O[V]=tt,O[Q]=Y,V=Q):(O[V]=zt,O[Tt]=Y,V=Tt);else if(Q<K&&0>a(tt,Y))O[V]=tt,O[Q]=Y,V=Q;else break t}}return z}function a(O,z){var Y=O.sortIndex-z.sortIndex;return Y!==0?Y:O.id-z.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var r=Date,o=r.now();e.unstable_now=function(){return r.now()-o}}var l=[],u=[],h=1,p=null,f=3,d=!1,_=!1,M=!1,g=!1,c=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,S=typeof setImmediate<"u"?setImmediate:null;function x(O){for(var z=n(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=O)i(u),z.sortIndex=z.expirationTime,t(l,z);else break;z=n(u)}}function b(O){if(M=!1,x(O),!_)if(n(l)!==null)_=!0,A||(A=!0,I());else{var z=n(u);z!==null&&B(b,z.startTime-O)}}var A=!1,v=-1,T=5,L=-1;function C(){return g?!0:!(e.unstable_now()-L<T)}function D(){if(g=!1,A){var O=e.unstable_now();L=O;var z=!0;try{t:{_=!1,M&&(M=!1,m(v),v=-1),d=!0;var Y=f;try{e:{for(x(O),p=n(l);p!==null&&!(p.expirationTime>O&&C());){var V=p.callback;if(typeof V=="function"){p.callback=null,f=p.priorityLevel;var K=V(p.expirationTime<=O);if(O=e.unstable_now(),typeof K=="function"){p.callback=K,x(O),z=!0;break e}p===n(l)&&i(l),x(O)}else i(l);p=n(l)}if(p!==null)z=!0;else{var at=n(u);at!==null&&B(b,at.startTime-O),z=!1}}break t}finally{p=null,f=Y,d=!1}z=void 0}}finally{z?I():A=!1}}}var I;if(typeof S=="function")I=function(){S(D)};else if(typeof MessageChannel<"u"){var k=new MessageChannel,w=k.port2;k.port1.onmessage=D,I=function(){w.postMessage(null)}}else I=function(){c(D,0)};function B(O,z){v=c(function(){O(e.unstable_now())},z)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(O){O.callback=null},e.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<O?Math.floor(1e3/O):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(O){switch(f){case 1:case 2:case 3:var z=3;break;default:z=f}var Y=f;f=z;try{return O()}finally{f=Y}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(O,z){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var Y=f;f=O;try{return z()}finally{f=Y}},e.unstable_scheduleCallback=function(O,z,Y){var V=e.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?V+Y:V):Y=V,O){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=Y+K,O={id:h++,callback:z,priorityLevel:O,startTime:Y,expirationTime:K,sortIndex:-1},Y>V?(O.sortIndex=Y,t(u,O),n(l)===null&&O===n(u)&&(M?(m(v),v=-1):M=!0,B(b,Y-V))):(O.sortIndex=K,t(l,O),_||d||(_=!0,A||(A=!0,I()))),O},e.unstable_shouldYield=C,e.unstable_wrapCallback=function(O){var z=f;return function(){var Y=f;f=z;try{return O.apply(this,arguments)}finally{f=Y}}}})(I_);P_.exports=I_;var aE=P_.exports,B_={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sE=Oe;function F_(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Oa(){}var Bn={d:{f:Oa,r:function(){throw Error(F_(522))},D:Oa,C:Oa,L:Oa,m:Oa,X:Oa,S:Oa,M:Oa},p:0,findDOMNode:null},rE=Symbol.for("react.portal"),oE=Symbol.for("react.recoverable"),L0=Symbol.for("react.optimistic_key");function lE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:rE,key:i==null?null:i===L0?L0:""+i,children:e,containerInfo:t,implementation:n}}var Jo=sE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ef(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Bn;Ln.browser=function(e){return{$$typeof:oE,_reason:e}};Ln.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(F_(299));return lE(e,t,null,n)};Ln.flushSync=function(e){var t=Jo.T,n=Bn.p;try{if(Jo.T=null,Bn.p=2,e)return e()}finally{Jo.T=t,Bn.p=n,Bn.d.f()}};Ln.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Bn.d.C(e,t))};Ln.prefetchDNS=function(e){typeof e=="string"&&Bn.d.D(e)};Ln.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=ef(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,s=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Bn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&Bn.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ln.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=ef(t.as,t.crossOrigin);Bn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Bn.d.M(e)};Ln.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=ef(n,t.crossOrigin);Bn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ln.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=ef(t.as,t.crossOrigin);Bn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Bn.d.m(e)};Ln.requestFormReset=function(e){Bn.d.r(e)};Ln.unstable_batchedUpdates=function(e,t){return e(t)};Ln.useFormState=function(e,t,n){return Jo.H.useFormState(e,t,n)};Ln.useFormStatus=function(){return Jo.H.useHostTransitionStatus()};Ln.version="19.3.1";function H_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(H_)}catch(e){console.error(e)}}H_(),B_.exports=Ln;var uE=B_.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var en=aE,G_=Oe,cE=uE;function nt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function V_(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function zl(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function k_(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function X_(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function U0(e){if(zl(e)!==e)throw Error(nt(188))}function fE(e){var t=e.alternate;if(!t){if(t=zl(e),t===null)throw Error(nt(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return U0(a),e;if(s===i)return U0(a),t;s=s.sibling}throw Error(nt(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(nt(189))}}if(n.alternate!==i)throw Error(nt(190))}if(n.tag!==3)throw Error(nt(188));return n.stateNode.current===n?e:t}function W_(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=W_(e),t!==null)return t;e=e.sibling}return null}function Kn(e,t,n,i,a,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,a,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Kn(e.child,t,n,i,a,s))return!0;e=e.sibling}return!1}function $s(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function O0(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function q_(e){var t=[null,null],n=$s(e);return n===null||Y_(t,e,n.child,{foundSelf:!1}),t}function Y_(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Y_(e,t,n.child,i))return!0;n=n.sibling}return!1}function tn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(nt(559))}}var Ar=null,Gh=null;function hE(e,t,n){return e===n?!0:e===t?(Ar=e,!0):!1}function dE(e,t,n){return e===n?(Gh=e,!1):e===t?(Gh!==null&&(Ar=e),!0):!1}function z0(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Vh(e,t,n){for(var i=0,a=e;a;a=n(a))i++;a=0;for(var s=t;s;s=n(s))a++;for(;0<i-a;)e=n(e),i--;for(;0<a-i;)t=n(t),a--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ae=Object.assign,pE=Symbol.for("react.element"),jl=Symbol.for("react.transitional.element"),Vo=Symbol.for("react.portal"),Rr=Symbol.for("react.fragment"),Z_=Symbol.for("react.strict_mode"),kh=Symbol.for("react.profiler"),K_=Symbol.for("react.consumer"),Zi=Symbol.for("react.context"),Qp=Symbol.for("react.forward_ref"),Xh=Symbol.for("react.suspense"),Wh=Symbol.for("react.suspense_list"),Jp=Symbol.for("react.memo"),ka=Symbol.for("react.lazy"),qh=Symbol.for("react.activity"),mE=Symbol.for("react.legacy_hidden"),gE=Symbol.for("react.memo_cache_sentinel"),Yh=Symbol.for("react.view_transition"),vE=Symbol.for("react.recoverable"),P0=Symbol.iterator;function Co(e){return e===null||typeof e!="object"?null:(e=P0&&e[P0]||e["@@iterator"],typeof e=="function"?e:null)}var _E=Symbol.for("react.client.reference");function Zh(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_E?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Rr:return"Fragment";case kh:return"Profiler";case Z_:return"StrictMode";case Xh:return"Suspense";case Wh:return"SuspenseList";case qh:return"Activity";case Yh:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Vo:return"Portal";case Zi:return e.displayName||"Context";case K_:return(e._context.displayName||"Context")+".Consumer";case Qp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Jp:return t=e.displayName||null,t!==null?t:Zh(e.type)||"Memo";case ka:t=e._payload,e=e._init;try{return Zh(e(t))}catch{}}return null}var ko=Array.isArray,Bt=G_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=cE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Is={pending:!1,data:null,method:null,action:null},Kh=[],Cr=-1;function sa(e){return{current:e}}function Sn(e){0>Cr||(e.current=Kh[Cr],Kh[Cr]=null,Cr--)}function Ue(e,t){Cr++,Kh[Cr]=e.current,e.current=t}var $i=sa(null),pl=sa(null),ns=sa(null),mc=sa(null);function gc(e,t){switch(Ue(ns,t),Ue(pl,e),Ue($i,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Kg(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Kg(t),e=vM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Sn($i),Ue($i,e)}function Jr(){Sn($i),Sn(pl),Sn(ns)}function Qh(e){var t=e.memoizedState;t!==null&&(oo._currentValue=t.memoizedState,Ue(mc,e)),t=$i.current;var n=vM(t,e.type);t!==n&&(Ue(pl,e),Ue($i,n))}function vc(e){pl.current===e&&(Sn($i),Sn(pl)),mc.current===e&&(Sn(mc),oo._currentValue=Is)}var Cf,I0;function Ga(e){if(Cf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Cf=t&&t[1]||"",I0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Cf+e+I0}var wf=!1;function Nf(e,t){if(!e||wf)return"";wf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(_){var f=_}Reflect.construct(e,[],p)}else{try{p.call()}catch(_){f=_}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(_){f=_}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(_){if(_&&f&&typeof _.stack=="string")return[_.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===u.length)for(i=l.length-1,a=u.length-1;1<=i&&0<=a&&l[i]!==u[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==u[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==u[a]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=a);break}}}finally{wf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ga(n):""}function xE(e,t){switch(e.tag){case 26:case 27:case 5:return Ga(e.type);case 16:return Ga("Lazy");case 13:return e.child!==t&&t!==null?Ga("Suspense Fallback"):Ga("Suspense");case 19:return Ga("SuspenseList");case 0:case 15:return Nf(e.type,!1);case 11:return Nf(e.type.render,!1);case 1:return Nf(e.type,!0);case 31:return Ga("Activity");case 30:return Ga("ViewTransition");default:return""}}function B0(e){try{var t="",n=null;do t+=xE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Jh=Object.prototype.hasOwnProperty,jp=en.unstable_scheduleCallback,Df=en.unstable_cancelCallback,SE=en.unstable_shouldYield,ME=en.unstable_requestPaint,si=en.unstable_now,yE=en.unstable_getCurrentPriorityLevel,Q_=en.unstable_ImmediatePriority,J_=en.unstable_UserBlockingPriority,_c=en.unstable_NormalPriority,EE=en.unstable_LowPriority,j_=en.unstable_IdlePriority,TE=en.log,bE=en.unstable_setDisableYieldValue,Pl=null,ri=null;function Za(e){if(typeof TE=="function"&&bE(e),ri&&typeof ri.setStrictMode=="function")try{ri.setStrictMode(Pl,e)}catch{}}var oi=Math.clz32?Math.clz32:CE,AE=Math.log,RE=Math.LN2;function CE(e){return e>>>=0,e===0?32:31-(AE(e)/RE|0)|0}var $l=256,tu=262144,eu=4194304;function Ds(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,s=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?a=Ds(i):(r&=o,r!==0?a=Ds(r):n||(n=o&~e,n!==0&&(a=Ds(n))))):(o=i&~s,o!==0?a=Ds(o):r!==0?a=Ds(r):n||(n=i&~e,n!==0&&(a=Ds(n)))),a===0?0:t!==0&&t!==a&&!(t&s)&&(s=a&-a,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:a}function Il(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function $_(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-oi(n),a=1<<i;t|=e[i],n&=~a}return t}function wE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function tx(){var e=eu;return eu<<=1,!(eu&62914560)&&(eu=4194304),e}function Lf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Bl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function NE(e,t,n,i,a,s){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,u=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-oi(n),p=1<<h;o[h]=0,l[h]=-1;var f=u[h];if(f!==null)for(u[h]=null,h=0;h<f.length;h++){var d=f[h];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&ex(e,i,0),s!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=s&~(r&~t))}function ex(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-oi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function nx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-oi(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function ix(e,t){var n=t&-t;return n=n&42?1:$p(n),n&(e.suspendedLanes|t)?0:n}function $p(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function ax(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:BM(e.type))}function F0(e,t){var n=de.p;try{return de.p=e,t()}finally{de.p=n}}var wa=Math.random().toString(36).slice(2),vn="__reactFiber$"+wa,Qn="__reactProps$"+wa,go="__reactContainer$"+wa,H0="__reactEvents$"+wa,DE="__reactListeners$"+wa,LE="__reactHandles$"+wa,G0="__reactResources$"+wa,Fl="__reactMarker$"+wa,xc="__reactLoad$"+wa;function af(e){delete e[vn],delete e[Qn],delete e[DE],delete e[LE]}function zs(e){var t;if(t=e[vn])return t;for(var n=e.parentNode;n;){if(t=n[go]||n[vn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=iv(e);e!==null;){if(n=e[vn])return n;e=iv(e)}return t}e=n,n=e.parentNode}return null}function vo(e){if(e=e[vn]||e[go]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Xo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(nt(33))}function Br(e){var t=e[G0];return t||(t=e[G0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fn(e){e[Fl]=!0}function sx(e){e[xc]=void 0}var rx=new Set,ox={};function tr(e,t){jr(e,t),jr(e+"Capture",t)}function jr(e,t){for(ox[e]=t,e=0;e<t.length;e++)rx.add(t[e])}var UE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),V0={},k0={};function OE(e){return Jh.call(k0,e)?!0:Jh.call(V0,e)?!1:UE.test(e)?k0[e]=!0:(V0[e]=!0,!1)}var le=!1;function X0(){var e=le;return le=!1,e}function ku(e,t,n){if(OE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function nu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function la(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ti(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function lx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function zE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function jh(e){if(!e._valueTracker){var t=lx(e)?"checked":"value";e._valueTracker=zE(e,t,""+e[t])}}function ux(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=lx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var PE=/[\n"\\]/g;function _i(e){return e.replace(PE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function $h(e,t,n,i,a,s,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ti(t)):e.value!==""+ti(t)&&(e.value=""+ti(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Uf(e,ti(e.value)):Uf(e,ti(t)):n!=null?Uf(e,ti(n)):i!=null&&e.removeAttribute("value"),a==null&&s!=null&&(e.defaultChecked=!!s),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ti(o):e.removeAttribute("name")}function cx(e,t,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){jh(e);return}n=n!=null?""+ti(n):"",t=t!=null?""+ti(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),jh(e)}function Uf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Fr(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ti(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function fx(e,t,n){if(t!=null&&(t=""+ti(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ti(n):""}function hx(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(nt(92));if(ko(i)){if(1<i.length)throw Error(nt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ti(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),jh(e)}function $r(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var IE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function W0(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||IE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function dx(e,t,n){if(t!=null&&typeof t!="object")throw Error(nt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",le=!0);for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&(W0(e,a,i),le=!0)}else for(var s in t)t.hasOwnProperty(s)&&W0(e,s,t[s])}function em(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var BE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),FE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xu(e){return FE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ki(){}var td=null;function nm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wr=null,Hr=null;function q0(e){var t=vo(e);if(t&&(e=t.stateNode)){var n=e[Qn]||null;t:switch(e=t.stateNode,t.type){case"input":if($h(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+_i(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Qn]||null;if(!a)throw Error(nt(90));$h(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&ux(i)}break t;case"textarea":fx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Fr(e,!!n.multiple,t,!1)}}}var Of=!1;function px(e,t,n){if(Of)return e(t,n);Of=!0;try{var i=e(t);return i}finally{if(Of=!1,(wr!==null||Hr!==null)&&(_f(),wr&&(t=wr,e=Hr,Hr=wr=null,q0(t),e)))for(t=0;t<e.length;t++)q0(e[t])}}function ml(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Qn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(nt(231,t,typeof n));return n}var Ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ed=!1;if(Ea)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){ed=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{ed=!1}var Ka=null,im=null,Wu=null;function mx(){if(Wu)return Wu;var e,t=im,n=t.length,i,a="value"in Ka?Ka.value:Ka.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===a[s-i];i++);return Wu=a.slice(e,1<i?1-i:void 0)}function qu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function iu(){return!0}function Y0(){return!1}function Fn(e){function t(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?iu:Y0,this.isPropagationStopped=Y0,this}return Ae(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=iu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=iu)},persist:function(){},isPersistent:iu}),t}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sf=Fn(Ss),Hl=Ae({},Ss,{view:0,detail:0}),HE=Fn(Hl),zf,Pf,No,rf=Ae({},Hl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:am,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==No&&(No&&e.type==="mousemove"?(zf=e.screenX-No.screenX,Pf=e.screenY-No.screenY):Pf=zf=0,No=e),zf)},movementY:function(e){return"movementY"in e?e.movementY:Pf}}),Z0=Fn(rf),GE=Ae({},rf,{dataTransfer:0}),VE=Fn(GE),kE=Ae({},Hl,{relatedTarget:0}),If=Fn(kE),XE=Ae({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),WE=Fn(XE),qE=Ae({},Ss,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),YE=Fn(qE),ZE=Ae({},Ss,{data:0}),K0=Fn(ZE),KE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},QE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},JE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=JE[e])?!!t[e]:!1}function am(){return jE}var $E=Ae({},Hl,{key:function(e){if(e.key){var t=KE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?QE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:am,charCode:function(e){return e.type==="keypress"?qu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),tT=Fn($E),eT=Ae({},rf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Q0=Fn(eT),nT=Ae({},Ss,{submitter:0}),iT=Fn(nT),aT=Ae({},Hl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:am}),sT=Fn(aT),rT=Ae({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),oT=Fn(rT),lT=Ae({},rf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),uT=Fn(lT),cT=Ae({},Ss,{newState:0,oldState:0,source:0}),fT=Fn(cT),hT=[9,13,27,32],sm=Ea&&"CompositionEvent"in window,jo=null;Ea&&"documentMode"in document&&(jo=document.documentMode);var dT=Ea&&"TextEvent"in window&&!jo,gx=Ea&&(!sm||jo&&8<jo&&11>=jo),J0=" ",j0=!1;function vx(e,t){switch(e){case"keyup":return hT.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _x(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Nr=!1;function pT(e,t){switch(e){case"compositionend":return _x(t);case"keypress":return t.which!==32?null:(j0=!0,J0);case"textInput":return e=t.data,e===J0&&j0?null:e;default:return null}}function mT(e,t){if(Nr)return e==="compositionend"||!sm&&vx(e,t)?(e=mx(),Wu=im=Ka=null,Nr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return gx&&t.locale!=="ko"?null:t.data;default:return null}}var gT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!gT[e.type]:t==="textarea"}function xx(e,t,n,i){wr?Hr?Hr.push(i):Hr=[i]:wr=i,t=Gc(t,"onChange"),0<t.length&&(n=new sf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var $o=null,gl=null;function vT(e){pM(e,0)}function of(e){var t=Xo(e);if(ux(t))return e}function tg(e,t){if(e==="change")return t}var Sx=!1;if(Ea){var Bf;if(Ea){var Ff="oninput"in document;if(!Ff){var eg=document.createElement("div");eg.setAttribute("oninput","return;"),Ff=typeof eg.oninput=="function"}Bf=Ff}else Bf=!1;Sx=Bf&&(!document.documentMode||9<document.documentMode)}function ng(){$o&&($o.detachEvent("onpropertychange",Mx),gl=$o=null)}function Mx(e){if(e.propertyName==="value"&&of(gl)){var t=[];xx(t,gl,e,nm(e)),px(vT,t)}}function _T(e,t,n){e==="focusin"?(ng(),$o=t,gl=n,$o.attachEvent("onpropertychange",Mx)):e==="focusout"&&ng()}function xT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return of(gl)}function ST(e,t){if(e==="click")return of(t)}function MT(e,t){if(e==="input"||e==="change")return of(t)}function yT(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ui=typeof Object.is=="function"?Object.is:yT;function vl(e,t){if(ui(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!Jh.call(t,a)||!ui(e[a],t[a]))return!1}return!0}function nd(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ig(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ag(e,t){var n=ig(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=ig(n)}}function yx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?yx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ex(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=nd(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=nd(e.document)}return t}function rm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var ET=Ea&&"documentMode"in document&&11>=document.documentMode,Dr=null,id=null,tl=null,ad=!1;function sg(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ad||Dr==null||Dr!==nd(i)||(i=Dr,"selectionStart"in i&&rm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),tl&&vl(tl,i)||(tl=i,i=Gc(id,"onSelect"),0<i.length&&(t=new sf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Dr)))}function bs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Lr={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionrun:bs("Transition","TransitionRun"),transitionstart:bs("Transition","TransitionStart"),transitioncancel:bs("Transition","TransitionCancel"),transitionend:bs("Transition","TransitionEnd")},Hf={},Tx={};Ea&&(Tx=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function er(e){if(Hf[e])return Hf[e];if(!Lr[e])return e;var t=Lr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Tx)return Hf[e]=t[n];return e}var bx=er("animationend"),Ax=er("animationiteration"),Rx=er("animationstart"),TT=er("transitionrun"),bT=er("transitionstart"),AT=er("transitioncancel"),Cx=er("transitionend"),wx=new Map,sd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sd.push("scrollEnd");function Ii(e,t){wx.set(e,t),tr(t,[e])}var RT=0;function Ta(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Pi.identifierPrefix;var n=RT++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function rg(e){if(e==null||typeof e=="string")return e;var t=null,n=Yr;if(n!==null)for(var i=0;i<n.length;i++){var a=e[n[i]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Na(e,t){return e=rg(e),t=rg(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Sc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},pi=[],Ur=0,om=0;function lf(){for(var e=Ur,t=om=Ur=0;t<e;){var n=pi[t];pi[t++]=null;var i=pi[t];pi[t++]=null;var a=pi[t];pi[t++]=null;var s=pi[t];if(pi[t++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&Nx(n,a,s)}}function uf(e,t,n,i){pi[Ur++]=e,pi[Ur++]=t,pi[Ur++]=n,pi[Ur++]=i,om|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function lm(e,t,n,i){return uf(e,t,n,i),Mc(e)}function nr(e,t){return uf(e,null,null,t),Mc(e)}function Nx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=e.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(a=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,a&&t!==null&&(a=31-oi(n),e=s.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),s):null}function Mc(e){if(50<cl)throw cl=0,nc=null,Error(nt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Or={};function CT(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,t,n,i){return new CT(e,t,n,i)}function um(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _a(e,t){var n=e.alternate;return n===null?(n=Wn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Dx(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Yu(e,t,n,i,a,s){var r=0;if(i=e,typeof i=="function")um(i)&&(r=1);else if(typeof i=="string")r=nb(e,n,$i.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case qh:return e=Wn(31,n,t,a),e.elementType=qh,e.lanes=s,e;case Rr:return Bs(n.children,a,s,t);case Z_:r=8,a|=24;break;case kh:return e=Wn(12,n,t,a|2),e.elementType=kh,e.lanes=s,e;case Xh:return e=Wn(13,n,t,a),e.elementType=Xh,e.lanes=s,e;case Wh:return e=Wn(19,n,t,a),e.elementType=Wh,e.lanes=s,e;case mE:case Yh:return e=a|32,e=Wn(30,n,t,e),e.elementType=Yh,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Zi:r=10;break t;case K_:r=9;break t;case Qp:r=11;break t;case Jp:r=14;break t;case ka:r=16,i=null;break t}r=29,n=Error(nt(130,e===null?"null":typeof e,"")),i=null}return t=Wn(r,n,t,a),t.elementType=e,t.type=i,t.lanes=s,t}function Bs(e,t,n,i){return e=Wn(7,e,i,t),e.lanes=n,e}function Gf(e,t,n){return e=Wn(6,e,null,t),e.lanes=n,e}function Lx(e){var t=Wn(18,null,null,0);return t.stateNode=e,t}function Vf(e,t,n){return t=Wn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var og=new WeakMap;function xi(e,t){if(typeof e=="object"&&e!==null){var n=og.get(e);return n!==void 0?n:(t={value:e,source:t,stack:B0(t)},og.set(e,t),t)}return{value:e,source:t,stack:B0(t)}}var zr=[],Pr=0,yc=null,_l=0,mi=[],gi=0,ds=null,Qi=1,Ji="";function ma(e,t){zr[Pr++]=_l,zr[Pr++]=yc,yc=e,_l=t}function Ux(e,t,n){mi[gi++]=Qi,mi[gi++]=Ji,mi[gi++]=ds,ds=e;var i=Qi;e=Ji;var a=32-oi(i)-1;i&=~(1<<a),n+=1;var s=32-oi(t)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Qi=1<<32-oi(t)+a|n<<a|i,Ji=s+e}else Qi=1<<s|n<<a|i,Ji=e}function cf(e){e.return!==null&&(ma(e,1),Ux(e,1,0))}function cm(e){for(;e===yc;)yc=zr[--Pr],zr[Pr]=null,_l=zr[--Pr],zr[Pr]=null;for(;e===ds;)ds=mi[--gi],mi[gi]=null,Ji=mi[--gi],mi[gi]=null,Qi=mi[--gi],mi[gi]=null}function Ox(e,t){mi[gi++]=Qi,mi[gi++]=Ji,mi[gi++]=ds,Qi=t.id,Ji=t.overflow,ds=e}var hn=null,De=null,jt=!1,is=null,Si=!1,rd=Error(nt(519));function ps(e){var t=Error(nt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xl(xi(t,e)),rd}function lg(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[vn]=e,t[Qn]=i,n){case"dialog":$t("cancel",t),$t("close",t);break;case"iframe":case"object":case"embed":$t("load",t);break;case"video":case"audio":for(n=0;n<El.length;n++)$t(El[n],t);break;case"source":$t("error",t);break;case"img":case"image":case"link":$t("error",t),$t("load",t);break;case"details":$t("toggle",t);break;case"input":$t("invalid",t),cx(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":$t("invalid",t);break;case"textarea":$t("invalid",t),hx(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||gM(t.textContent,n)?(i.popover!=null&&($t("beforetoggle",t),$t("toggle",t)),i.onScroll!=null&&$t("scroll",t),i.onScrollEnd!=null&&$t("scrollend",t),i.onClick!=null&&(t.onclick=Ki),t=!0):t=!1,t||ps(e,!0)}function Ec(e){for(hn=e.return;hn;)switch(hn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:hn=hn.return}}function rr(e){if(e!==hn)return!1;if(!jt)return Ec(e),jt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Xd(e.type,e.memoizedProps)),n=!n),n&&De&&ps(e),Ec(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));De=nv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));De=nv(e)}else t===27?(t=De,Ms(e.type)?(e=Zd,Zd=null,De=e):De=t):De=hn?Mi(e.stateNode.nextSibling):null;return!0}function Vs(){De=hn=null,jt=!1}function kf(){var e=is;return e!==null&&(Vn===null?Vn=e:Vn.push.apply(Vn,e),is=null),e}function xl(e){is===null?is=[e]:is.push(e)}var od=sa(null),ir=null,ga=null;function Qa(e,t,n){Ue(od,t._currentValue),t._currentValue=n}function xa(e){e._currentValue=od.current,Sn(od)}function Zu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function ld(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;t:for(;s!==null;){var o=s;s=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Zu(s.return,n,e),i||(r=null);break t}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(nt(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),Zu(r,n,e),r=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),Zu(a.return,n,e),r=a.child,r=r!==null?r.sibling:null):r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function ks(e,t,n,i){e=null;for(var a=t,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(nt(387));if(r=r.memoizedProps,r!==null){var o=a.type;ui(a.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(a===mc.current){if(r=a.alternate,r===null)throw Error(nt(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(oo):e=[oo])}a=a.return}return e!==null&&ld(t,e,n,i),t.flags|=262144,e!==null}function Tc(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xs(e){ir=e,ga=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _n(e){return zx(ir,e)}function au(e,t){return ir===null&&Xs(e),zx(e,t)}function zx(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ga===null){if(e===null)throw Error(nt(308));ga=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ga=ga.next=t;return n}var wT=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},NT=en.unstable_scheduleCallback,DT=en.unstable_NormalPriority,Ke={$$typeof:Zi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fm(){return{controller:new wT,data:new Map,refCount:0}}function Gl(e){e.refCount--,e.refCount===0&&NT(DT,function(){e.controller.abort()})}function ug(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Wo=null;function LT(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var el=null,ud=0,Ws=0,Gr=null;function UT(e,t){if(el===null){var n=el=[];ud=0,Ws=Fm(),Gr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return ud++,t.then(cg,cg),t}function cg(){if(--ud===0&&(Wo=null,el!==null)){Gr!==null&&(Gr.status="fulfilled");var e=el;el=null,Ws=0,Gr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function OT(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var fg=Bt.S;Bt.S=function(e,t){if($S=si(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&UT(e,t),Wo!==null)for(var n=ao;n!==null;)ug(n,Wo),n=n.next;if(n=e.types,n!==null){for(var i=ao;i!==null;)ug(i,n),i=i.next;if(Ws!==0){i=Wo,i===null&&(i=Wo=[]);for(var a=0;a<n.length;a++){var s=n[a];i.indexOf(s)===-1&&i.push(s)}}}fg!==null&&fg(e,t)};var Fs=sa(null);function hm(){var e=Fs.current;return e!==null?e:be.pooledCache}function Ku(e,t){t===null?Ue(Fs,Fs.current):Ue(Fs,t.pool)}function Px(){var e=hm();return e===null?null:{parent:Ke._currentValue,pool:e}}var _o=Error(nt(460)),dm=Error(nt(474)),ff=Error(nt(542)),bc={then:function(){}};function hg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Ix(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ki,Ki),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,pg(e),e===void 0&&!("reason"in t)?Error(nt(600)):e;default:if(typeof t.status=="string")t.then(Ki,Ki);else{if(e=be,e!==null&&100<e.shellSuspendCounter)throw Error(nt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,pg(e),e}throw Hs=t,_o}}function Ls(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Hs=n,_o):n}}var Hs=null;function dg(){if(Hs===null)throw Error(nt(459));var e=Hs;return Hs=null,e}function pg(e){if(e===_o||e===ff)throw Error(nt(483))}var Vr=null,Sl=0;function su(e){var t=Sl;return Sl+=1,Vr===null&&(Vr=[]),Ix(Vr,e,t)}function za(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ru(e,t){throw t.$$typeof===pE?Error(nt(525)):(e=Object.prototype.toString.call(t),Error(nt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Bx(e){function t(c,m){if(e){var S=c.deletions;S===null?(c.deletions=[m],c.flags|=16):S.push(m)}}function n(c,m){if(!e)return null;for(;m!==null;)t(c,m),m=m.sibling;return null}function i(c){for(var m=new Map;c!==null;)c.key===null?m.set(c.index,c):m.set(c.key,c),c=c.sibling;return m}function a(c,m){return c=_a(c,m),c.index=0,c.sibling=null,c}function s(c,m,S){return c.index=S,e?(S=c.alternate,S!==null?(S=S.index,S<m?(c.flags|=2,m):S):(c.flags|=134217730,m)):(c.flags|=1048576,m)}function r(c){return e&&c.alternate===null&&(c.flags|=134217730),c}function o(c,m,S,x){return m===null||m.tag!==6?(m=Gf(S,c.mode,x),m.return=c,m):(m=a(m,S),m.return=c,m)}function l(c,m,S,x){var b=S.type;return b===Rr?(c=h(c,m,S.props.children,x,S.key),za(c,S),c):m!==null&&(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ka&&Ls(b)===m.type)?(m=a(m,S.props),za(m,S),m.return=c,m):(m=Yu(S.type,S.key,S.props,null,c.mode,x),za(m,S),m.return=c,m)}function u(c,m,S,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=Vf(S,c.mode,x),m.return=c,m):(m=a(m,S.children||[]),m.return=c,m)}function h(c,m,S,x,b){return m===null||m.tag!==7?(m=Bs(S,c.mode,x,b),m.return=c,m):(m=a(m,S),m.return=c,m)}function p(c,m,S){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Gf(""+m,c.mode,S),m.return=c,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case jl:return S=Yu(m.type,m.key,m.props,null,c.mode,S),za(S,m),S.return=c,S;case Vo:return m=Vf(m,c.mode,S),m.return=c,m;case ka:return m=Ls(m),p(c,m,S)}if(ko(m)||Co(m))return m=Bs(m,c.mode,S,null),m.return=c,m;if(typeof m.then=="function")return p(c,su(m),S);if(m.$$typeof===Zi)return p(c,au(c,m),S);ru(c,m)}return null}function f(c,m,S,x){var b=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return b!==null?null:o(c,m,""+S,x);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case jl:return S.key===b?l(c,m,S,x):null;case Vo:return S.key===b?u(c,m,S,x):null;case ka:return S=Ls(S),f(c,m,S,x)}if(ko(S)||Co(S))return b!==null?null:h(c,m,S,x,null);if(typeof S.then=="function")return f(c,m,su(S),x);if(S.$$typeof===Zi)return f(c,m,au(c,S),x);ru(c,S)}return null}function d(c,m,S,x,b){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return c=c.get(S)||null,o(m,c,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case jl:return c=c.get(x.key===null?S:x.key)||null,l(m,c,x,b);case Vo:return c=c.get(x.key===null?S:x.key)||null,u(m,c,x,b);case ka:return x=Ls(x),d(c,m,S,x,b)}if(ko(x)||Co(x))return c=c.get(S)||null,h(m,c,x,b,null);if(typeof x.then=="function")return d(c,m,S,su(x),b);if(x.$$typeof===Zi)return d(c,m,S,au(m,x),b);ru(m,x)}return null}function _(c,m,S,x){for(var b=null,A=null,v=m,T=m=0,L=null;v!==null&&T<S.length;T++){v.index>T?(L=v,v=null):L=v.sibling;var C=f(c,v,S[T],x);if(C===null){v===null&&(v=L);break}e&&v&&C.alternate===null&&t(c,v),m=s(C,m,T),A===null?b=C:A.sibling=C,A=C,v=L}if(T===S.length)return n(c,v),jt&&ma(c,T),b;if(v===null){for(;T<S.length;T++)v=p(c,S[T],x),v!==null&&(m=s(v,m,T),A===null?b=v:A.sibling=v,A=v);return jt&&ma(c,T),b}for(v=i(v);T<S.length;T++)L=d(v,c,T,S[T],x),L!==null&&(e&&(C=L.alternate,C!==null&&v.delete(C.key===null?T:C.key)),m=s(L,m,T),A===null?b=L:A.sibling=L,A=L);return e&&v.forEach(function(D){return t(c,D)}),jt&&ma(c,T),b}function M(c,m,S,x){if(S==null)throw Error(nt(151));for(var b=null,A=null,v=m,T=m=0,L=null,C=S.next();v!==null&&!C.done;T++,C=S.next()){v.index>T?(L=v,v=null):L=v.sibling;var D=f(c,v,C.value,x);if(D===null){v===null&&(v=L);break}e&&v&&D.alternate===null&&t(c,v),m=s(D,m,T),A===null?b=D:A.sibling=D,A=D,v=L}if(C.done)return n(c,v),jt&&ma(c,T),b;if(v===null){for(;!C.done;T++,C=S.next())C=p(c,C.value,x),C!==null&&(m=s(C,m,T),A===null?b=C:A.sibling=C,A=C);return jt&&ma(c,T),b}for(v=i(v);!C.done;T++,C=S.next())C=d(v,c,T,C.value,x),C!==null&&(e&&(L=C.alternate,L!==null&&v.delete(L.key===null?T:L.key)),m=s(C,m,T),A===null?b=C:A.sibling=C,A=C);return e&&v.forEach(function(I){return t(c,I)}),jt&&ma(c,T),b}function g(c,m,S,x){if(typeof S=="object"&&S!==null&&S.type===Rr&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case jl:t:{for(var b=S.key;m!==null;){if(m.key===b){if(b=S.type,b===Rr){if(m.tag===7){n(c,m.sibling),x=a(m,S.props.children),za(x,S),x.return=c,c=x;break t}}else if(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ka&&Ls(b)===m.type){n(c,m.sibling),x=a(m,S.props),za(x,S),x.return=c,c=x;break t}n(c,m);break}else t(c,m);m=m.sibling}S.type===Rr?(x=Bs(S.props.children,c.mode,x,S.key),za(x,S),x.return=c,c=x):(x=Yu(S.type,S.key,S.props,null,c.mode,x),za(x,S),x.return=c,c=x)}return r(c);case Vo:t:{for(b=S.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(c,m.sibling),x=a(m,S.children||[]),x.return=c,c=x;break t}else{n(c,m);break}else t(c,m);m=m.sibling}x=Vf(S,c.mode,x),x.return=c,c=x}return r(c);case ka:return S=Ls(S),g(c,m,S,x)}if(ko(S))return _(c,m,S,x);if(Co(S)){if(b=Co(S),typeof b!="function")throw Error(nt(150));return S=b.call(S),M(c,m,S,x)}if(typeof S.then=="function")return g(c,m,su(S),x);if(S.$$typeof===Zi)return g(c,m,au(c,S),x);ru(c,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,m!==null&&m.tag===6?(n(c,m.sibling),x=a(m,S),x.return=c,c=x):(n(c,m),x=Gf(S,c.mode,x),x.return=c,c=x),r(c)):n(c,m)}return function(c,m,S,x){try{Sl=0;var b=g(c,m,S,x);return Vr=null,b}catch(v){if(v===_o||v===ff)throw v;var A=Wn(29,v,null,c.mode);return A.lanes=x,A.return=c,A}finally{}}}var qs=Bx(!0),Fx=Bx(!1),Xa=!1;function pm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function as(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ss(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,he&2){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=Mc(e),Nx(e,null,n),t}return uf(e,i,t,n),Mc(e)}function nl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,nx(e,n)}}function Xf(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var fd=!1;function il(){if(fd){var e=Gr;if(e!==null)throw e}}function al(e,t,n,i){fd=!1;var a=e.updateQueue;Xa=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=u:o.next=u,h.lastBaseUpdate=l))}if(s!==null){var p=a.baseState;r=0,h=u=l=null,o=s;do{var f=o.lane&-536870913,d=f!==o.lane;if(d?(ie&f)===f:(i&f)===f){f!==0&&f===Ws&&(fd=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,M=o;f=t;var g=n;switch(M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(g,p,f);break t}p=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,f=typeof _=="function"?_.call(g,p,f):_,f==null)break t;p=Ae({},p,f);break t;case 2:Xa=!0}}f=o.callback,f!==null&&(e.flags|=64,d&&(e.flags|=8192),d=a.callbacks,d===null?a.callbacks=[f]:d.push(f))}else d={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(u=h=d,l=p):h=h.next=d,r|=f;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;d=o,o=d.next,d.next=null,a.lastBaseUpdate=d,a.shared.pending=null}}while(!0);h===null&&(l=p),a.baseState=l,a.firstBaseUpdate=u,a.lastBaseUpdate=h,s===null&&(a.shared.lanes=0),vs|=r,e.lanes=r,e.memoizedState=p}}function Hx(e,t){if(typeof e!="function")throw Error(nt(191,e));e.call(t)}function Gx(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Hx(n[e],t)}var ms=sa(null),Ac=sa(0);function mg(e,t){e=Ca,Ue(Ac,e),Ue(ms,t),Ca=e|t.baseLanes}function hd(){Ue(Ac,Ca),Ue(ms,ms.current)}function mm(){Ca=Ac.current,Sn(ms),Sn(Ac)}var En=sa(null),Nn=null;function rs(e){var t=e.alternate;Ue(Mn,Mn.current&1),Ue(En,e),Nn===null&&(t===null||ms.current!==null||t.memoizedState!==null)&&(Nn=e)}function dd(e){Ue(Mn,Mn.current),Ue(En,e),Nn===null&&(Nn=e)}function Vx(e){e.tag===22?(Ue(Mn,Mn.current),Ue(En,e),Nn===null&&(Nn=e)):os()}function os(){Ue(Mn,Mn.current),Ue(En,En.current)}function ei(e){Sn(En),Nn===e&&(Nn=null),Sn(Mn)}var Mn=sa(0);function Ml(e,t){Ue(En,En.current),Ue(Mn,t)}function gm(e){Sn(Mn),Sn(En),Nn===e&&(Nn=null)}function Rc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Yd(n)||km(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ba=0,Wt=null,Me=null,Ze=null,Cc=!1,kr=!1,Ys=!1,wc=0,yl=0,Xr=null,zT=0;function Ge(){throw Error(nt(321))}function vm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ui(e[n],t[n]))return!1;return!0}function _m(e,t,n,i,a,s){return ba=s,Wt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Bt.H=e===null||e.memoizedState===null?xS:SS,Ys=!1,s=n(i,a),Ys=!1,kr&&(s=Xx(t,n,i,a)),kx(e),s}function kx(e){Bt.H=Nc;var t=Me!==null&&Me.next!==null;if(ba=0,Ze=Me=Wt=null,Cc=!1,yl=0,Xr=null,t)throw Error(nt(300));e===null||Qe||(e=e.dependencies,e!==null&&Tc(e)&&(Qe=!0))}function Xx(e,t,n,i){Wt=e;var a=0;do{if(kr&&(Xr=null),yl=0,kr=!1,25<=a)throw Error(nt(301));if(a+=1,Ze=Me=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Bt.H=kT,s=t(n,i)}while(kr);return s}function PT(){var e=Bt.H,t=e.useState()[0];return t=typeof t.then=="function"?Vl(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(Wt.flags|=1024),t}function xm(){var e=wc!==0;return wc=0,e}function Sm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Mm(e){if(Cc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Cc=!1}ba=0,Ze=Me=Wt=null,kr=!1,yl=wc=0,Xr=null}function In(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?Wt.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function Xe(){if(Me===null){var e=Wt.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=Ze===null?Wt.memoizedState:Ze.next;if(t!==null)Ze=t,Me=e;else{if(e===null)throw Wt.alternate===null?Error(nt(467)):Error(nt(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Ze===null?Wt.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function hf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vl(e){var t=yl;return yl+=1,Xr===null&&(Xr=[]),e=Ix(Xr,e,t),t=Wt,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,Bt.H=t===null||t.memoizedState===null?xS:SS),e}function df(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vl(e);if(e.$$typeof===vE)return;if(e.$$typeof===Zi)return _n(e)}throw Error(nt(438,String(e)))}function ym(e){var t=null,n=Wt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Wt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=hf(),Wt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=gE;return t.index++,n}function Aa(e,t){return typeof t=="function"?t(e):t}function Qu(e){var t=Xe();return Em(t,Me,e)}function Em(e,t,n){var i=e.queue;if(i===null)throw Error(nt(311));i.lastRenderedReducer=n;var a=e.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}t.baseQueue=a=s,i.pending=null}if(s=e.baseState,a===null)e.memoizedState=s;else{t=a.next;var o=r=null,l=null,u=t,h=!1;do{var p=u.lane&-536870913;if(p!==u.lane?(ie&p)===p:(ba&p)===p){var f=u.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),p===Ws&&(h=!0);else if((ba&f)===f){u=u.next,f===Ws&&(h=!0);continue}else p={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,Wt.lanes|=f,vs|=f;p=u.action,Ys&&n(s,p),s=u.hasEagerState?u.eagerState:n(s,p)}else f={lane:p,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=f,r=s):l=l.next=f,Wt.lanes|=p,vs|=p;u=u.next}while(u!==null&&u!==t);if(l===null?r=s:l.next=o,!ui(s,e.memoizedState)&&(Qe=!0,h&&(n=Gr,n!==null)))throw n;e.memoizedState=s,e.baseState=r,e.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Wf(e){var t=Xe(),n=t.queue;if(n===null)throw Error(nt(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=e(s,r.action),r=r.next;while(r!==a);ui(s,t.memoizedState)||(Qe=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,i]}function Wx(e,t,n){var i=Wt,a=Xe(),s=jt;if(s){if(n===void 0)throw Error(nt(407));n=n()}else n=t();var r=!ui((Me||a).memoizedState,n);if(r&&(a.memoizedState=n,Qe=!0),a=a.queue,Tm(Zx.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||r||Ze!==null&&(Ze.memoizedState.tag&1)!==0,to(e?9:8,{destroy:void 0},Yx.bind(null,i,a,n,t),null),e){if(i.flags|=2048,be===null)throw Error(nt(349));s||ba&127||qx(i,t,n)}return n}function qx(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Wt.updateQueue,t===null?(t=hf(),Wt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Yx(e,t,n,i){t.value=n,t.getSnapshot=i,Kx(t)&&Qx(e)}function Zx(e,t,n){return n(function(){Kx(t)&&Qx(e)})}function Kx(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ui(e,n)}catch{return!0}}function Qx(e){var t=nr(e,2);t!==null&&Yn(t,e,2)}function pd(e){var t=In();if(typeof e=="function"){var n=e;if(e=n(),Ys){Za(!0);try{n()}finally{Za(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:e},t}function Jx(e,t,n,i){return e.baseState=n,Em(e,Me,typeof i=="function"?i:Aa)}function IT(e,t,n,i,a){if(mf(e))throw Error(nt(485));if(e=t.action,e!==null){var s={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Bt.T!==null?n(!0):s.isTransition=!1,i(s),n=t.pending,n===null?(s.next=t.pending=s,jx(t,s)):(s.next=n.next,t.pending=n.next=s)}}function jx(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var s=Bt.T,r={};r.types=s!==null?s.types:null,Bt.T=r;try{var o=n(a,i),l=Bt.S;l!==null&&l(r,o),gg(e,t,o)}catch(u){md(e,t,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Bt.T=s}}else try{s=n(a,i),gg(e,t,s)}catch(u){md(e,t,u)}}function gg(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){vg(e,t,i)},function(i){return md(e,t,i)}):vg(e,t,n)}function vg(e,t,n){t.status="fulfilled",t.value=n,$x(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,jx(e,n)))}function md(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,$x(t),t=t.next;while(t!==i)}e.action=null}function $x(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function tS(e,t){return t}function _g(e,t){if(jt){var n=be.formState;if(n!==null){t:{var i=Wt;if(jt){if(De){e:{for(var a=De,s=Si;a.nodeType!==8;){if(!s){a=null;break e}if(a=Mi(a.nextSibling),a===null){a=null;break e}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){De=Mi(a.nextSibling),i=a.data==="F!";break t}}ps(i)}i=!1}i&&(t=n[0])}}return n=In(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:tS,lastRenderedState:t},n.queue=i,n=gS.bind(null,Wt,i),i.dispatch=n,i=pd(!1),s=Cm.bind(null,Wt,!1,i.queue),i=In(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=IT.bind(null,Wt,a,s,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function xg(e){var t=Xe();return eS(t,Me,e)}function eS(e,t,n){if(t=Em(e,t,tS)[0],e=Qu(Aa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Vl(t)}catch(r){throw r===_o?ff:r}else i=t;t=Xe();var a=t.queue,s=a.dispatch;return n!==t.memoizedState&&(Wt.flags|=2048,to(9,{destroy:void 0},BT.bind(null,a,n),null)),[i,s,e]}function BT(e,t){e.action=t}function Sg(e){var t=Xe(),n=Me;if(n!==null)return eS(t,n,e);Xe(),t=t.memoizedState,n=Xe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function to(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Wt.updateQueue,t===null&&(t=hf(),Wt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function nS(){return Xe().memoizedState}function Ju(e,t,n,i){var a=In();Wt.flags|=e,a.memoizedState=to(1|t,{destroy:void 0},n,i===void 0?null:i)}function pf(e,t,n,i){var a=Xe();i=i===void 0?null:i;var s=a.memoizedState.inst;Me!==null&&i!==null&&vm(i,Me.memoizedState.deps)?a.memoizedState=to(t,s,n,i):(Wt.flags|=e,a.memoizedState=to(1|t,s,n,i))}function Mg(e,t){Ju(8390656,8,e,t)}function Tm(e,t){pf(2048,8,e,t)}function FT(e){Wt.flags|=4;var t=Wt.updateQueue;if(t===null)t=hf(),Wt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function iS(e){var t=Xe().memoizedState;return FT({ref:t,nextImpl:e}),function(){if(he&2)throw Error(nt(440));return t.impl.apply(void 0,arguments)}}function aS(e,t){return pf(4,2,e,t)}function sS(e,t){return pf(4,4,e,t)}function rS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function oS(e,t,n){n=n!=null?n.concat([e]):null,pf(4,4,rS.bind(null,t,e),n)}function bm(){}function lS(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&vm(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function uS(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&vm(t,i[1]))return i[0];if(i=e(),Ys){Za(!0);try{e()}finally{Za(!1)}}return n.memoizedState=[i,t],i}function Am(e,t,n){return n===void 0||ba&1073741824&&!(ie&261930)?e.memoizedState=t:(e.memoizedState=n,e=eM(),Wt.lanes|=e,vs|=e,n)}function cS(e,t,n,i){return ui(n,t)?n:ms.current!==null?(e=Am(e,n,i),ui(e,t)||(Qe=!0),e):!(ba&106)||ba&1073741824&&!(ie&261930)?(Qe=!0,e.memoizedState=n):(e=eM(),Wt.lanes|=e,vs|=e,t)}function fS(e,t,n,i,a){var s=de.p;de.p=s!==0&&8>s?s:8;var r=Bt.T,o={};o.types=r!==null?r.types:null,Bt.T=o,Cm(e,!1,t,n);try{var l=a(),u=Bt.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=OT(l,i);sl(e,t,h,li(e))}else sl(e,t,i,li(e))}catch(p){sl(e,t,{then:function(){},status:"rejected",reason:p},li())}finally{de.p=s,r!==null&&o.types!==null&&(r.types=o.types),Bt.T=r}}function HT(){}function gd(e,t,n,i){if(e.tag!==5)throw Error(nt(476));var a=hS(e).queue;fS(e,a,t,Is,n===null?HT:function(){return dS(e),n(i)})}function hS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Is,baseState:Is,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:Is},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function dS(e){var t=hS(e);t.next===null&&(t=e.alternate.memoizedState),sl(e,t.next.queue,{},li())}function Rm(){return _n(oo)}function pS(){return Xe().memoizedState}function mS(){return Xe().memoizedState}function GT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=li();e=as(n);var i=ss(t,e,n);i!==null&&(Yn(i,t,n),nl(i,t,n)),t={cache:fm()},e.payload=t;return}t=t.return}}function VT(e,t,n){var i=li();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mf(e)?vS(t,n):(n=lm(e,t,n,i),n!==null&&(Yn(n,e,i),_S(n,t,i)))}function gS(e,t,n){var i=li();sl(e,t,n,i)}function sl(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mf(e))vS(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var r=t.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,ui(o,r))return uf(e,t,a,0),be===null&&lf(),!1}catch{}finally{}if(n=lm(e,t,a,i),n!==null)return Yn(n,e,i),_S(n,t,i),!0}return!1}function Cm(e,t,n,i){if(i={lane:2,revertLane:Fm(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},mf(e)){if(t)throw Error(nt(479))}else t=lm(e,n,i,2),t!==null&&Yn(t,e,2)}function mf(e){var t=e.alternate;return e===Wt||t!==null&&t===Wt}function vS(e,t){kr=Cc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _S(e,t,n){if(n&4194048){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,nx(e,n)}}var Nc={readContext:_n,use:df,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge,useEffectEvent:Ge},xS={readContext:_n,use:df,useCallback:function(e,t){return In().memoizedState=[e,t===void 0?null:t],e},useContext:_n,useEffect:Mg,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ju(4194308,4,rS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ju(4194308,4,e,t)},useInsertionEffect:function(e,t){Ju(4,2,e,t)},useMemo:function(e,t){var n=In();t=t===void 0?null:t;var i=e();if(Ys){Za(!0);try{e()}finally{Za(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=In();if(n!==void 0){var a=n(t);if(Ys){Za(!0);try{n(t)}finally{Za(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=VT.bind(null,Wt,e),[i.memoizedState,e]},useRef:function(e){var t=In();return e={current:e},t.memoizedState=e},useState:function(e){e=pd(e);var t=e.queue,n=gS.bind(null,Wt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bm,useDeferredValue:function(e,t){var n=In();return Am(n,e,t)},useTransition:function(){var e=pd(!1);return e=fS.bind(null,Wt,e.queue,!0,!1),In().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Wt,a=In();if(jt){if(n===void 0)throw Error(nt(407));n=n()}else{if(n=t(),be===null)throw Error(nt(349));ie&127||qx(i,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,Mg(Zx.bind(null,i,s,e),[e]),i.flags|=2048,to(9,{destroy:void 0},Yx.bind(null,i,s,n,t),null),n},useId:function(){var e=In(),t=be.identifierPrefix;if(jt){var n=Ji,i=Qi;n=(i&~(1<<32-oi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=wc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=zT++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Rm,useFormState:_g,useActionState:_g,useOptimistic:function(e){var t=In();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Cm.bind(null,Wt,!0,n),n.dispatch=t,[e,t]},useMemoCache:ym,useCacheRefresh:function(){return In().memoizedState=GT.bind(null,Wt)},useEffectEvent:function(e){var t=In(),n={impl:e};return t.memoizedState=n,function(){if(he&2)throw Error(nt(440));return n.impl.apply(void 0,arguments)}}},SS={readContext:_n,use:df,useCallback:lS,useContext:_n,useEffect:Tm,useImperativeHandle:oS,useInsertionEffect:aS,useLayoutEffect:sS,useMemo:uS,useReducer:Qu,useRef:nS,useState:function(){return Qu(Aa)},useDebugValue:bm,useDeferredValue:function(e,t){var n=Xe();return cS(n,Me.memoizedState,e,t)},useTransition:function(){var e=Qu(Aa)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Vl(e),t]},useSyncExternalStore:Wx,useId:pS,useHostTransitionStatus:Rm,useFormState:xg,useActionState:xg,useOptimistic:function(e,t){var n=Xe();return Jx(n,Me,e,t)},useMemoCache:ym,useCacheRefresh:mS,useEffectEvent:iS},kT={readContext:_n,use:df,useCallback:lS,useContext:_n,useEffect:Tm,useImperativeHandle:oS,useInsertionEffect:aS,useLayoutEffect:sS,useMemo:uS,useReducer:Wf,useRef:nS,useState:function(){return Wf(Aa)},useDebugValue:bm,useDeferredValue:function(e,t){var n=Xe();return Me===null?Am(n,e,t):cS(n,Me.memoizedState,e,t)},useTransition:function(){var e=Wf(Aa)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Vl(e),t]},useSyncExternalStore:Wx,useId:pS,useHostTransitionStatus:Rm,useFormState:Sg,useActionState:Sg,useOptimistic:function(e,t){var n=Xe();return Me!==null?Jx(n,Me,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:ym,useCacheRefresh:mS,useEffectEvent:iS};function qf(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ae({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var vd={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=li(),a=as(i);a.payload=t,n!=null&&(a.callback=n),t=ss(e,a,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=li(),a=as(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=ss(e,a,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=li(),i=as(n);i.tag=2,t!=null&&(i.callback=t),t=ss(e,i,n),t!==null&&(Yn(t,e,n),nl(t,e,n))}};function yg(e,t,n,i,a,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,r):t.prototype&&t.prototype.isPureReactComponent?!vl(n,i)||!vl(a,s):!0}function Eg(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&vd.enqueueReplaceState(t,t.state,null)}function Zs(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ae({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function MS(e){Sc(e)}function yS(e){console.error(e)}function ES(e){Sc(e)}function Dc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Tg(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function _d(e,t,n){return n=as(n),n.tag=3,n.payload={element:null},n.callback=function(){Dc(e,t)},n}function TS(e){return e=as(e),e.tag=3,e}function bS(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;e.payload=function(){return a(s)},e.callback=function(){Tg(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Tg(t,n,i),typeof a!="function"&&(ls===null?ls=new Set([this]):ls.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function XT(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&ks(t,n,a,!0),n=En.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Nn===null?Fc():n.alternate===null&&Ve===0&&(Ve=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===bc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),$f(e,i,a)),!1;case 22:return n.flags|=65536,i===bc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),$f(e,i,a)),!1}throw Error(nt(435,n.tag))}return $f(e,i,a),Fc(),!1}if(jt)return t=En.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==rd&&(e=Error(nt(422),{cause:i}),xl(xi(e,n)))):(i!==rd&&(t=Error(nt(423),{cause:i}),xl(xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=xi(i,n),a=_d(e.stateNode,i,a),Xf(e,a),Ve!==4&&(Ve=2)),!1;var s=Error(nt(520),{cause:i});if(s=xi(s,n),ul===null?ul=[s]:ul.push(s),Ve!==4&&(Ve=2),t===null)return!0;i=xi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=_d(n.stateNode,i,e),Xf(n,e),!1;case 1:if(t=n.type,s=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(ls===null||!ls.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=TS(a),bS(a,e,n,i),Xf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var wm=Error(nt(461)),Qe=!1;function $e(e,t,n,i){t.child=e===null?Fx(t,null,n,i):qs(t,e.child,n,i)}function bg(e,t,n,i,a){n=n.render;var s=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Xs(t),i=_m(e,t,n,r,s,a),o=xm(),e!==null&&!Qe?(Sm(e,t,a),Ra(e,t,a)):(jt&&o&&cf(t),t.flags|=1,$e(e,t,i,a),t.child)}function Ag(e,t,n,i,a){if(e===null){var s=n.type;return typeof s=="function"&&!um(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,AS(e,t,s,i,a)):(e=Yu(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!Dm(e,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:vl,n(r,i)&&e.ref===t.ref)return Ra(e,t,a)}return t.flags|=1,e=_a(s,i),e.ref=t.ref,e.return=t,t.child=e}function AS(e,t,n,i,a){if(e!==null){var s=e.memoizedProps;if(vl(s,i)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=i=s,Dm(e,a))e.flags&131072&&(Qe=!0);else return t.lanes=e.lanes,Ra(e,t,a)}return xd(e,t,n,i,a)}function RS(e,t,n,i){var a=i.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(t.flags&128){if(s=s!==null?s.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,t.child=null;return Rg(e,t,s,n,i)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ku(t,s!==null?s.cachePool:null),s!==null?mg(t,s):hd(),Vx(t);else return i=t.lanes=536870912,Rg(e,t,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(Ku(t,s.cachePool),mg(t,s),os(),t.memoizedState=null):(e!==null&&Ku(t,null),hd(),os());return $e(e,t,a,n),t.child}function rl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Rg(e,t,n,i,a){var s=hm();return s=s===null?null:{parent:Ke._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Ku(t,null),hd(),Vx(t),e!==null&&ks(e,t,i,!0),t.childLanes=a,null}function ju(e,t){return t=gf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Cg(e,t,n){return qs(t,e.child,null,n),e=ju(t,t.pendingProps),e.flags|=2,ei(t),t.memoizedState=null,e}function WT(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(jt){if(i.mode==="hidden")return e=ju(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},rl(null,e);if(dd(t),(e=De)?(e=AM(e,Si),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ds!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},n=Lx(e),n.return=t,t.child=n,hn=t,De=null)):e=null,e===null)throw ps(t);return t.lanes=536870912,null}return ju(t,i)}var s=e.memoizedState;if(s!==null){var r=s.dehydrated;if(dd(t),a)if(t.flags&256)t.flags&=-257,t=Cg(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(nt(558));else if(Qe||ks(e,t,n,!1),a=(n&e.childLanes)!==0,Qe||a){if(ms.current===null){if(i=be,i!==null&&(r=ix(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,nr(e,r),Yn(i,e,r),wm;Fc()}t=Cg(e,t,n)}else e=s.treeContext,De=Mi(r.nextSibling),hn=t,jt=!0,is=null,Si=!1,e!==null&&Ox(t,e),t=ju(t,i),t.flags|=134221824;return t}return e=_a(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function yr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(nt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function xd(e,t,n,i,a){return Xs(t),n=_m(e,t,n,i,void 0,a),i=xm(),e!==null&&!Qe?(Sm(e,t,a),Ra(e,t,a)):(jt&&i&&cf(t),t.flags|=1,$e(e,t,n,a),t.child)}function wg(e,t,n,i,a,s){return Xs(t),t.updateQueue=null,n=Xx(t,i,n,a),kx(e),i=xm(),e!==null&&!Qe?(Sm(e,t,s),Ra(e,t,s)):(jt&&i&&cf(t),t.flags|=1,$e(e,t,n,s),t.child)}function Ng(e,t,n,i,a){if(Xs(t),t.stateNode===null){var s=Or,r=n.contextType;typeof r=="object"&&r!==null&&(s=_n(r)),s=new n(i,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=vd,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=i,s.state=t.memoizedState,s.refs={},pm(t),r=n.contextType,s.context=typeof r=="object"&&r!==null?_n(r):Or,s.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(qf(t,n,r,i),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&vd.enqueueReplaceState(s,s.state,null),al(t,i,s,a),il(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){s=t.stateNode;var o=t.memoizedProps,l=Zs(n,o);s.props=l;var u=s.context,h=n.contextType;r=Or,typeof h=="object"&&h!==null&&(r=_n(h));var p=n.getDerivedStateFromProps;h=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&Eg(t,s,i,r),Xa=!1;var f=t.memoizedState;s.state=f,al(t,i,s,a),il(),u=t.memoizedState,o||f!==u||Xa?(typeof p=="function"&&(qf(t,n,p,i),u=t.memoizedState),(l=Xa||yg(t,n,l,i,f,u,r))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=u),s.props=i,s.state=u,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,cd(e,t),r=t.memoizedProps,h=Zs(n,r),s.props=h,p=t.pendingProps,f=s.context,u=n.contextType,l=Or,typeof u=="object"&&u!==null&&(l=_n(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||f!==l)&&Eg(t,s,i,l),Xa=!1,f=t.memoizedState,s.state=f,al(t,i,s,a),il();var d=t.memoizedState;r!==p||f!==d||Xa||e!==null&&e.dependencies!==null&&Tc(e.dependencies)?(typeof o=="function"&&(qf(t,n,o,i),d=t.memoizedState),(h=Xa||yg(t,n,h,i,f,d,l)||e!==null&&e.dependencies!==null&&Tc(e.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,d,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,d,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),s.props=i,s.state=d,s.context=l,i=h):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return s=i,yr(e,t),i=(t.flags&128)!==0,s||i?(s=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&i?(t.child=qs(t,e.child,null,a),t.child=qs(t,null,n,a)):$e(e,t,n,a),t.memoizedState=s.state,e=t.child):e=Ra(e,t,a),e}function Dg(e,t,n,i){return Vs(),t.flags|=256,$e(e,t,n,i),t.child}var Sd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Md(e){return{baseLanes:e,cachePool:Px()}}function yd(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ai),e}function CS(e,t,n){var i=t.pendingProps,a=!1,s=(t.flags&128)!==0,r;if((r=s)||(r=e!==null&&e.memoizedState===null?!1:(Mn.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(jt){if(a?rs(t):os(),(e=De)?(e=AM(e,Si),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ds!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},n=Lx(e),n.return=t,t.child=n,hn=t,De=null)):e=null,e===null)throw ps(t);return km(e)?t.lanes=32:t.lanes=536870912,null}return s=i.children,i=i.fallback,a?(os(),a=t.mode,s=gf({mode:"hidden",children:s},a),i=Bs(i,a,n,null),s.return=t,i.return=t,s.sibling=i,t.child=s,i=t.child,i.memoizedState=Md(n),i.childLanes=yd(e,r,n),t.memoizedState=Sd,rl(null,i)):(rs(t),Nm(t,s))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return qT(e,t,s,r,i,l,o,n)}return a?(os(),a=i.fallback,s=t.mode,o=e.child,l=o.sibling,i=_a(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?a=_a(l,a):(a=Bs(a,s,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,rl(null,i),i=t.child,a=e.child.memoizedState,a===null?a=Md(n):(s=a.cachePool,s!==null?(o=Ke._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=Px(),a={baseLanes:a.baseLanes|n,cachePool:s}),i.memoizedState=a,i.childLanes=yd(e,r,n),t.memoizedState=Sd,rl(e.child,i)):(rs(t),n=e.child,e=n.sibling,n=_a(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Nm(e,t){return t=gf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function gf(e,t){return e=Wn(22,e,null,t),e.lanes=0,e}function ou(e,t,n){return qs(t,e.child,null,n),e=Nm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qT(e,t,n,i,a,s,r,o){if(n)return t.flags&256?(rs(t),t.flags&=-257,ou(e,t,o)):t.memoizedState!==null?(os(),t.child=e.child,t.flags|=128,null):(os(),s=a.fallback,r=t.mode,a=gf({mode:"visible",children:a.children},r),s=Bs(s,r,o,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,qs(t,e.child,null,o),a=t.child,a.memoizedState=Md(o),a.childLanes=yd(e,i,o),t.memoizedState=Sd,rl(null,a));if(rs(t),km(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(a=Error(nt(419)),a.stack="",a.digest=i,xl({value:a,source:null,stack:null})),ou(e,t,o)}if(Qe||ks(e,t,o,!1),i=(o&e.childLanes)!==0,Qe||i){if(ms.current!==null)return ou(e,t,o);if(i=be,i!==null&&(a=ix(i,o),a!==0&&a!==r.retryLane))throw r.retryLane=a,nr(e,a),Yn(i,e,a),wm;return Yd(s)||Fc(),ou(e,t,o)}return Yd(s)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,De=Mi(s.nextSibling),hn=t,jt=!0,is=null,Si=!1,e!==null&&Ox(t,e),t=Nm(t,a.children),t.flags|=134221824,t)}function Lg(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Zu(e.return,t,n)}function Ug(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Rc(n)===null&&(t=e),e=e.sibling}return t}function lu(e,t,n,i,a,s){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function Yf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Ed(e,t,n){var i=t.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=Mn.current;if(t.flags&128)return Ml(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Ml(t,r),a==="backwards"&&e!==null?(Yf(e),$e(e,t,i,n),Yf(e)):$e(e,t,i,n),i=jt?_l:0,!o&&e!==null&&e.flags&128)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Lg(e,n,t);else if(e.tag===19)Lg(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Ug(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Yf(t)),lu(t,!0,a,null,s,i);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Rc(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}lu(t,!0,n,null,s,i);break;case"together":lu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Ug(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),lu(t,!1,a,n,s,i)}return t.child}function Og(e,t,n){var i=t.pendingProps;return Qa(t,t.type,i.value),$e(e,t,i.children,n),t.child}function Ra(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),vs|=t.lanes,!(n&t.childLanes))if(e!==null){if(ks(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(nt(153));if(t.child!==null){for(e=t.child,n=_a(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_a(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Dm(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Tc(e)))}function YT(e,t,n){switch(t.tag){case 3:gc(t,t.stateNode.containerInfo),Qa(t,Ke,e.memoizedState.cache),Vs();break;case 27:case 5:Qh(t);break;case 4:gc(t,t.stateNode.containerInfo);break;case 10:Qa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,dd(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return rs(t),t.flags|=128,null;i=ks(e,t,n,!1);var a=t.child.childLanes;return i||n&a?CS(e,t,n):(rs(t),e=Ra(e,t,n),e!==null?e.sibling:null)}rs(t);break;case 19:if(t.flags&128)return Ed(e,t,n);if(a=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(ks(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return Ed(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ml(t,Mn.current),i)break;return null;case 22:return t.lanes=0,RS(e,t,n,t.pendingProps);case 24:Qa(t,Ke,e.memoizedState.cache)}return Ra(e,t,n)}function wS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Qe=!0;else{if(!Dm(e,n)&&!(t.flags&128))return Qe=!1,YT(e,t,n);Qe=!!(e.flags&131072)}else Qe=!1,jt&&t.flags&1048576&&Ux(t,_l,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Ls(t.elementType),t.type=e,typeof e=="function")um(e)?(i=Zs(e,i),t.tag=1,t=Ng(null,t,e,i,n)):(t.tag=0,t=xd(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===Qp){t.tag=11,t=bg(null,t,e,i,n);break t}else if(a===Jp){t.tag=14,t=Ag(null,t,e,i,n);break t}else if(a===Zi){t.tag=10,t.type=e,t=Og(null,t,n);break t}}throw t=Zh(e)||e,Error(nt(306,t,""))}}return t;case 0:return xd(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=Zs(i,t.pendingProps),Ng(e,t,i,a,n);case 3:t:{if(gc(t,t.stateNode.containerInfo),e===null)throw Error(nt(387));i=t.pendingProps;var s=t.memoizedState;a=s.element,cd(e,t),al(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Qa(t,Ke,i),i!==s.cache&&ld(t,[Ke],n,!0),il(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=Dg(e,t,i,n);break t}else if(i!==a){a=xi(Error(nt(424)),t),xl(a),t=Dg(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(De=Mi(e.firstChild),hn=t,jt=!0,is=null,Si=!0,n=Fx(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Vs(),i===a){t=Ra(e,t,n);break t}$e(e,t,i,n)}t=t.child}return t;case 26:return yr(e,t),e===null?(n=sv(t.type,null,t.pendingProps,null))?t.memoizedState=n:jt||(t.stateNode=_M(t.type,t.pendingProps,ns.current,t)):t.memoizedState=sv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Qh(t),e===null&&jt&&(i=t.stateNode=RM(t.type,t.pendingProps,ns.current),hn=t,Si=!0,a=De,Ms(t.type)?(Zd=a,De=Mi(i.firstChild)):De=a),$e(e,t,t.pendingProps.children,n),yr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&jt&&((a=i=De)&&(i=G1(i,t.type,t.pendingProps,Si),i!==null?(t.stateNode=i,hn=t,De=Mi(i.firstChild),Si=!1,a=!0):a=!1),a||ps(t)),Qh(t),a=t.type,s=t.pendingProps,r=e!==null?e.memoizedProps:null,i=s.children,Xd(a,s)?i=null:r!==null&&Xd(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=_m(e,t,PT,null,null,n),oo._currentValue=a),yr(e,t),$e(e,t,i,n),t.child;case 6:return e===null&&jt&&((e=n=De)&&(n=V1(n,t.pendingProps,Si),n!==null?(t.stateNode=n,hn=t,De=null,e=!0):e=!1),e||ps(t)),null;case 13:return CS(e,t,n);case 4:return gc(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=qs(t,null,i,n):$e(e,t,i,n),t.child;case 11:return bg(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,yr(e,t),$e(e,t,i,n),t.child;case 8:return $e(e,t,t.pendingProps.children,n),t.child;case 12:return $e(e,t,t.pendingProps.children,n),t.child;case 10:return Og(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,Xs(t),a=_n(a),i=i(a),t.flags|=1,$e(e,t,i,n),t.child;case 14:return Ag(e,t,t.type,t.pendingProps,n);case 15:return AS(e,t,t.type,t.pendingProps,n);case 19:return Ed(e,t,n);case 31:return WT(e,t,n);case 22:return RS(e,t,n,t.pendingProps);case 24:return Xs(t),i=_n(Ke),e===null?(a=hm(),a===null&&(a=be,s=fm(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),t.memoizedState={parent:i,cache:a},pm(t),Qa(t,Ke,a)):(e.lanes&n&&(cd(e,t),al(t,null,null,n),il()),a=e.memoizedState,s=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Qa(t,Ke,i)):(i=s.cache,Qa(t,Ke,i),i!==a.cache&&ld(t,[Ke],n,!0))),$e(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:jt&&cf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:yr(e,t),$e(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(nt(156,t.tag))}function ua(e){e.flags|=4}function Zf(e,t,n,i,a){var s;if((s=(e.mode&32)!==0)&&(s=n===null?lv(t,i):lv(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(aM())e.flags|=8192;else throw Hs=bc,dm}else e.flags&=-16777217}function zg(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!DM(t))if(aM())e.flags|=8192;else throw Hs=bc,dm}function uu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?tx():536870912,e.lanes|=t,eo|=t)}function Do(e,t){if(!jt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&1206910976,i|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function ZT(e,t,n){var i=t.pendingProps;switch(cm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),xa(Ke),Jr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(rr(t)?ua(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,kf())),Ne(t),null;case 26:var a=t.type,s=t.memoizedState;return e===null?(ua(t),s!==null?(Ne(t),zg(t,s)):(Ne(t),Zf(t,a,null,i,n))):s?s!==e.memoizedState?(ua(t),Ne(t),zg(t,s)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&ua(t),Ne(t),Zf(t,a,e,i,n)),null;case 27:if(vc(t),n=ns.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ua(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Ne(t),t.subtreeFlags&=-33554433,null}e=$i.current,rr(t)?lg(t):(e=RM(a,i,n),t.stateNode=e,ua(t))}return Ne(t),t.subtreeFlags&=-33554433,null;case 5:if(vc(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ua(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Ne(t),t.subtreeFlags&=-33554433,null}if(s=$i.current,rr(t))lg(t);else{var r=bl(ns.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[vn]=t,s[Qn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=s;t:switch(yn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&ua(t)}}return Ne(t),t.subtreeFlags&=-33554433,Zf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&ua(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(nt(166));if(e=ns.current,rr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=hn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[vn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||gM(e.nodeValue,n)),e||ps(t,!0)}else e=bl(e).createTextNode(i),e[vn]=t,t.stateNode=e}return Ne(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=rr(t),n!==null){if(e===null){if(!i)throw Error(nt(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(557));e[vn]=t}else Vs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else n=kf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ei(t),t):(ei(t),null);if(t.flags&128)throw Error(nt(558))}return Ne(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=rr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(nt(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(nt(317));a[vn]=t}else Vs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ne(t),a=!1}else a=kf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ei(t),t):(ei(t),null)}return ei(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),uu(t,t.updateQueue),Ne(t),null);case 4:return Jr(),e===null&&Hm(t.stateNode.containerInfo),t.flags|=67108864,Ne(t),null;case 10:return xa(t.type),Ne(t),null;case 19:if(gm(t),i=t.memoizedState,i===null)return Ne(t),null;if(a=(t.flags&128)!==0,s=i.rendering,s===null)if(a)Do(i,!1);else{if(Ve!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Rc(e),s!==null){for(t.flags|=128,Do(i,!1),e=s.updateQueue,t.updateQueue=e,uu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Dx(n,e),n=n.sibling;return Ml(t,Mn.current&1|2),jt&&ma(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&si()>Ic&&(t.flags|=128,a=!0,Do(i,!1),t.lanes=4194304)}else{if(!a)if(e=Rc(s),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,uu(t,e),Do(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!s.alternate&&!jt)return Ne(t),null}else 2*si()-i.renderingStartTime>Ic&&n!==536870912&&(t.flags|=128,a=!0,Do(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(e=i.last,e!==null?e.sibling=s:t.child=s,i.last=s)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=si(),e.sibling=null,s=Mn.current,s=a?s&1|2:s&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||jt?Ml(t,s):(n=s,Ue(En,t),Ue(Mn,n),Nn===null&&(Nn=t)),jt&&ma(t,i.treeForkCount),e}return Ne(t),null;case 22:case 23:return ei(t),mm(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),n=t.updateQueue,n!==null&&uu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Sn(Fs),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),xa(Ke),Ne(t),null;case 25:return null;case 30:return t.flags|=33554432,Ne(t),null}throw Error(nt(156,t.tag))}function KT(e,t){switch(cm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return xa(Ke),Jr(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return vc(t),null;case 31:if(t.memoizedState!==null){if(ei(t),t.alternate===null)throw Error(nt(340));Vs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ei(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(nt(340));Vs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gm(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Jr(),null;case 10:return xa(t.type),null;case 22:case 23:return ei(t),mm(),e!==null&&Sn(Fs),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return xa(Ke),null;case 25:return null;default:return null}}function NS(e,t){switch(cm(t),t.tag){case 3:xa(Ke),Jr();break;case 26:case 27:case 5:vc(t);break;case 4:Jr();break;case 31:t.memoizedState!==null&&ei(t);break;case 13:ei(t);break;case 19:gm(t);break;case 10:xa(t.type);break;case 22:case 23:ei(t),mm(),e!==null&&Sn(Fs);break;case 24:xa(Ke)}}function kl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){xe(t,t.return,o)}}function gs(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=t;var l=n,u=o;try{u()}catch(h){xe(a,l,h)}}}i=i.next}while(i!==s)}}catch(h){xe(t,t.return,h)}}function DS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Gx(t,n)}catch(i){xe(e,e.return,i)}}}function LS(e,t,n){n.props=Zs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){xe(e,t,i)}}function Xi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var a=e.stateNode,s=Ta(e.memoizedProps,a);(a.ref===null||a.ref.name!==s)&&(a.ref=MM(s)),i=a.ref;break;case 7:if(e.stateNode===null){var r=new ci(e);Kn(e.child,!1,F1,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){xe(e,t,o)}}function gn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){xe(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){xe(e,t,a)}else n.current=null}function Lc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)bM(e.stateNode,t[n])}function Pg(e){for(var t=e.return;t!==null&&(Um(t)&&bM(e.stateNode,t.stateNode),!Lm(t));)t=t.return}function ol(e){for(var t=e.return;t!==null&&(Um(t)&&H1(e.stateNode,t.stateNode),!Lm(t));)t=t.return}function Lm(e){return e.tag===5||e.tag===3||e.tag===27}function Um(e){return e&&e.tag===7&&e.stateNode!==null}function Td(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){xe(e,e.return,a)}}function Kf(e,t,n){try{var i=e.stateNode;M1(i,e.type,n,t),i[Qn]=t}catch(a){xe(e,e.return,a)}}function US(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ms(e.type)||e.tag===4}function Qf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||US(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ms(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function bd(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ki)),Lc(e,i),le=!0;else if(a!==4&&(a===27&&(Lc(e,i),i=null,Ms(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(bd(e,t,n,i),e=e.sibling;e!==null;)bd(e,t,n,i),e=e.sibling}function Uc(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Lc(e,i),le=!0;else if(a!==4&&(a===27&&(Lc(e,i),i=null,Ms(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Uc(e,t,n,i),e=e.sibling;e!==null;)Uc(e,t,n,i),e=e.sibling}function OS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);yn(t,i,n),t[vn]=e,t[Qn]=n}catch(s){xe(e,e.return,s)}}var Oc=!1,ni=null;function Ig(e){(e.tag===30||e.subtreeFlags&33554432)&&(Oc=!0)}var qi=null;function Bg(){var e=qi;return qi=null,e}var Xn=0;function xo(e,t,n,i,a){return Xn=0,zS(e.child,t,n,i,a)}function zS(e,t,n,i,a){for(var s=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=Wd(r);i.push(o),o.view&&(s=!0)}else s||Wd(r).view&&(s=!0);Oc=!0,xM(r,Xn===0?t:t+"_"+Xn,n),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||zS(e.child,t,n,i,a)&&(s=!0));e=e.sibling}return s}function na(e,t){for(;e!==null;)e.tag===5?SM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||na(e.child,t)),e=e.sibling}function $u(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&($u(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(nt(544));var n=t.name;t=Na(t.default,t.share),t!=="none"&&(xo(e,n,t,null,!1)||na(e.child,!1))}e=e.sibling}}function Ad(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,a=Ta(i,n),s=Na(i.default,n.paired?i.share:i.enter);s!=="none"?xo(e,a,s,null,!1)?($u(e),n.paired||t||no(e,i.onEnter)):na(e.child,!1):$u(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ad(e,t),e=e.sibling;else $u(e)}function Rd(e){if(ni!==null&&ni.size!==0){var t=ni;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var a=t.get(i);if(a!==void 0){var s=Na(n.default,n.share);if(s!=="none"&&(xo(e,i,s,null,!1)?(s=e.stateNode,a.paired=s,s.paired=a,no(e,n.onShare)):na(e.child,!1)),t.delete(i),t.size===0)break}}}Rd(e)}e=e.sibling}}}function Cd(e){if(e.tag===30){var t=e.memoizedProps,n=Ta(t,e.stateNode),i=ni!==null?ni.get(n):void 0,a=Na(t.default,i!==void 0?t.share:t.exit);a!=="none"&&(xo(e,n,a,null,!1)?i!==void 0?(a=e.stateNode,i.paired=a,a.paired=i,ni.delete(n),no(e,t.onShare)):no(e,t.onExit):na(e.child,!1)),ni!==null&&Rd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Cd(e),e=e.sibling;else ni!==null&&Rd(e)}function PS(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ta(t,e.stateNode);t=Na(t.default,t.update),e.flags&=-5,t!=="none"&&xo(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&PS(e);e=e.sibling}}function wd(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,na(e.child,!1))}wd(e)}e=e.sibling}}function tc(e){if(e.tag===30)e.stateNode.paired=null,na(e.child,!1),wd(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tc(e),e=e.sibling;else wd(e)}function IS(e){for(e=e.child;e!==null;)e.tag===30?na(e.child,!1):e.subtreeFlags&33554432&&IS(e),e=e.sibling}function Om(e,t,n,i,a,s,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(s!==null&&Xn<s.length){var u=s[Xn],h=Wd(l);(u.view||h.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(h.clip)p=!0;else{p=u.rect;var f=h.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),h.abs?h=!u.abs:(u=u.rect,h=h.rect,h=u.height!==h.height||u.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;e.flags&4&&xM(l,Xn===0?n:n+"_"+Xn,a),o&&e.flags&4||(qi===null&&(qi=[]),qi.push(l,Xn===0?i:i+"_"+Xn,t.memoizedProps)),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Om(e,t.child,n,i,a,s,r)&&(o=!0));t=t.sibling}return o}function BS(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,a=Ta(n,i),s=Na(n.default,n.update),r;r=e.memoizedState,e.memoizedState=null,i=e;var o=e.child;Xn=0,a=Om(i,o,a,a,s,r,!1),e.flags&4&&a&&no(e,n.onUpdate)}else e.subtreeFlags&33554432&&BS(e);e=e.sibling}}var un=!1,pe=!1,Bi=!1,Jf=!1,Fg=typeof WeakSet=="function"?WeakSet:Set,cn=null,Fi=!1,qo=!1,zc=!1,Nd=!1;function QT(e,t,n){if(e=e.containerInfo,Vd=lo,e=Ex(e),rm(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var a=i.getSelection&&i.getSelection();if(a&&a.rangeCount!==0){i=a.anchorNode;var s=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,u=-1,h=0,p=0,f=e,d=null;e:for(;;){for(var _;f!==i||s!==0&&f.nodeType!==3||(l=o+s),f!==r||a!==0&&f.nodeType!==3||(u=o+a),f.nodeType===3&&(o+=f.nodeValue.length),(_=f.firstChild)!==null;)d=f,f=_;for(;;){if(f===e)break e;if(d===i&&++h===s&&(l=o),d===r&&++p===a&&(u=o),(_=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=_}i=l===-1||u===-1?null:{start:l,end:u}}else i=null}i=i||{start:0,end:0}}else i=null;for(kd={focusedElem:e,selectionRange:i},lo=!1,n=(n&335544064)===n,cn=t,t=n?9270:1024;cn!==null;){if(e=cn,n&&(i=e.deletions,i!==null))for(s=0;s<i.length;s++)n&&Cd(i[s]);if(e.alternate===null&&e.flags&2)n&&Ig(e),cu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Cd(i),cu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Ig(e),cu(n);continue}}i=e.child,e.subtreeFlags&t&&i!==null?(i.return=e,cn=i):(n&&PS(e),cu(n))}}ni=null}function cu(e){for(;cn!==null;){var t=cn,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var s=t.stateNode;try{var r=Zs(t.type,a);n=s.getSnapshotBeforeUpdate(r,i),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){xe(t,t.return,o)}}break;case 3:if(a&1024){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)qd(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":qd(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ta(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=Na(a.default,a.update),a!=="none"&&xo(i,n,a,i.memoizedState=[],!0));break;default:if(a&1024)throw Error(nt(163))}if(i=t.sibling,i!==null){i.return=t.return,cn=i;break}cn=t.return}}function FS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Hi(e,n),i&4&&kl(5,n);break;case 1:if(Hi(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){xe(n,n.return,r)}else{var a=Zs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){xe(n,n.return,r)}}i&64&&DS(n),i&512&&Xi(n,n.return);break;case 3:if(Hi(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Gx(e,t)}catch(r){xe(n,n.return,r)}}break;case 27:t===null&&i&4&&OS(n);case 26:case 5:Hi(e,n),t===null&&i&4&&Td(n),i&512&&Xi(n,n.return);break;case 12:Hi(e,n);break;case 31:Hi(e,n),i&4&&kS(e,n);break;case 13:Hi(e,n),i&4&&XS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=l1.bind(null,n),k1(e,n))));break;case 22:if(i=n.memoizedState!==null||un,!i){var s=t!==null&&t.memoizedState!==null||pe;t=un,a=pe,un=i,(pe=s)&&!a?(i=2,n.subtreeFlags&8772&&(i|=1),wi(e,n,i)):Hi(e,n),un=t,pe=a}break;case 30:Hi(e,n),i&512&&Xi(n,n.return);break;case 7:i&512&&Xi(n,n.return);default:Hi(e,n)}}function Dd(e,t){for(e=e.child;e!==null;)HS(e,t),e=e.sibling}function HS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var a=e.stateNode,s=e.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;a.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){xe(e,e.return,l)}Ld(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,le=!0}catch(l){xe(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?$g(o,!0):$g(e.stateNode,!1)}catch(l){xe(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Dd(e,t);break;default:Dd(e,t)}}function Ld(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:HS(n,i);break t;case 22:n.memoizedState===null&&Ld(n,i);break t;default:Ld(n,i)}}e=e.sibling}}function GS(e){var t=e.alternate;t!==null&&(e.alternate=null,GS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&af(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,Gn=!1;function bi(e,t,n){for(n=n.child;n!==null;)VS(e,t,n),n=n.sibling}function VS(e,t,n){if(ri&&typeof ri.onCommitFiberUnmount=="function")try{ri.onCommitFiberUnmount(Pl,n)}catch{}switch(n.tag){case 26:pe||gn(n,t),bi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!pe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:pe||gn(n,t),ol(n);var i=ze,a=Gn;Ms(n.type)&&(ze=n.stateNode,Gn=!1),bi(e,t,n),CM(n.stateNode,n.type,n.memoizedProps),ze=i,Gn=a;break;case 5:pe||gn(n,t),ol(n);case 6:if(n.tag===6&&ol(n),i=ze,a=Gn,ze=null,bi(e,t,n),ze=i,Gn=a,ze!==null)if(Gn)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(n.stateNode),le=!0}catch(s){xe(n,t,s)}else try{ze.removeChild(n.stateNode),le=!0}catch(s){xe(n,t,s)}break;case 18:ze!==null&&(Gn?(e=ze,jg(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),uo(e)):jg(ze,n.stateNode));break;case 4:i=ze,a=Gn,ze=n.stateNode.containerInfo,Gn=!0,bi(e,t,n),ze=i,Gn=a;break;case 0:case 11:case 14:case 15:gs(2,n,t),pe||gs(4,n,t),bi(e,t,n);break;case 1:pe||(gn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&LS(n,t,i)),bi(e,t,n);break;case 21:bi(e,t,n);break;case 22:pe=(i=pe)||n.memoizedState!==null,bi(e,t,n),pe=i;break;case 30:gn(n,t),bi(e,t,n);break;case 7:pe||gn(n,t),bi(e,t,n);break;default:bi(e,t,n)}}function kS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{uo(e)}catch(n){xe(t,t.return,n)}}}function XS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{uo(e)}catch(n){xe(t,t.return,n)}}function JT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Fg),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Fg),t;default:throw Error(nt(435,e.tag))}}function fu(e,t){var n=JT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=u1.bind(null,e,i);i.then(a,a)}})}function On(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var s=i[a],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ms(l.type)){ze=l.stateNode,Gn=!1;break t}break;case 5:ze=l.stateNode,Gn=!1;break t;case 3:case 4:ze=l.stateNode.containerInfo,Gn=!0;break t}l=l.return}if(ze===null)throw Error(nt(160));VS(r,o,s),ze=null,Gn=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)WS(t,e,n),t=t.sibling}var Ni=null;function WS(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var s=0;s<i.length;s++){var r=i[s];r.ref.impl=r.nextImpl}On(t,e,n),zn(e),a&4&&(gs(3,e,e.return),kl(3,e),gs(5,e,e.return));break;case 1:On(t,e,n),zn(e),a&512&&(pe||i===null||gn(i,i.return)),a&64&&un&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=Ni,On(t,e,n),zn(e),a&512&&(pe||i===null||gn(i,i.return)),a&4)if(a=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(un)e.stateNode=_M(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,a=s.ownerDocument||s;e:switch(t){case"title":i=a.getElementsByTagName("title")[0],(!i||i[Fl]||i[vn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(t),a.head.insertBefore(i,a.querySelector("head > title"))),yn(i,t,n),i[vn]=e,fn(i),t=i;break t;case"link":if(s=ov("link","href",a).get(t+(n.href||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(r,1);break e}}i=a.createElement(t),yn(i,t,n),a.head.appendChild(i);break;case"meta":if(s=ov("meta","content",a).get(t+(n.content||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(r,1);break e}}i=a.createElement(t),yn(i,t,n),a.head.appendChild(i);break;default:throw Error(nt(468,t))}i[vn]=e,fn(i),t=i}e.stateNode=t}else un||Kd(s,e.type,e.stateNode);else e.stateNode=rv(s,n,e.memoizedProps);else a!==n?(a===null?(t=i.stateNode,t===null||pe||t.parentNode.removeChild(t)):a.count--,n===null?un||Kd(s,e.type,e.stateNode):rv(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Kf(e,e.memoizedProps,i.memoizedProps);break;case 27:On(t,e,n),zn(e),a&512&&(pe||i===null||gn(i,i.return)),i!==null&&a&4&&Kf(e,e.memoizedProps,i.memoizedProps);break;case 5:if(s=Bi,Bi=!1,On(t,e,n),Bi=s,zn(e),a&512&&(pe||i===null||gn(i,i.return)),e.flags&32){t=e.stateNode;try{$r(t,""),le=!0}catch(h){xe(e,e.return,h)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Kf(e,t,i!==null?i.memoizedProps:t)),a&1024&&(Jf=!0);break;case 6:if(On(t,e,n),zn(e),a&4){if(e.stateNode===null)throw Error(nt(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,le=!0}catch(h){xe(e,e.return,h)}}break;case 3:if(le=!1,ac=null,s=Ni,Ni=Al(t.containerInfo),On(t,e,n),Ni=s,zn(e),a&4&&i!==null&&i.memoizedState.isDehydrated)try{uo(t.containerInfo)}catch(h){xe(e,e.return,h)}Jf&&(Jf=!1,qS(e)),le=!1;break;case 4:a=Bi,Bi=un,i=X0(),s=Ni,Ni=Al(e.stateNode.containerInfo),On(t,e,n),zn(e),Ni=s,le&&qo&&(zc=!0),le=i,Bi=a;break;case 12:On(t,e,n),zn(e);break;case 31:On(t,e,n),zn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,fu(e,t)));break;case 13:On(t,e,n),zn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(vf=si()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,fu(e,t)));break;case 22:s=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=un,l=pe,u=Bi;un=o||s,Bi=u||s,pe=l||r,On(t,e,n),pe=l,Bi=u,un=o,zn(e),a&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||i===null||r||un||pe||(t=r||pe,n=un,i=pe,un=s||un,pe=t,Va(e,2),un=n,pe=i),!s&&Bi||Dd(e,s)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,fu(e,n))));break;case 19:On(t,e,n),zn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,fu(e,t)));break;case 30:a&512&&(pe||i===null||gn(i,i.return)),a=X0(),s=qo,r=(n&335544064)===n,o=e.memoizedProps,qo=r&&Na(o.default,o.update)!=="none",On(t,e,n),zn(e),r&&i!==null&&le&&(e.flags|=4),qo=s,le=a;break;case 21:break;case 7:a&512&&(pe||i===null||gn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:On(t,e,n),zn(e)}}function zn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(US(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(Um(a)){var s=a.stateNode;i===null?i=[s]:i.push(s)}if(Lm(a))break;a=a.return}var r=i;if(n==null)throw Error(nt(160));switch(n.tag){case 27:var o=n.stateNode,l=Qf(e);Uc(e,l,o,r);break;case 5:var u=n.stateNode;n.flags&32&&($r(u,""),n.flags&=-33);var h=Qf(e);Uc(e,h,u,r);break;case 3:case 4:var p=n.stateNode.containerInfo,f=Qf(e);bd(e,f,p,r);break;default:throw Error(nt(161))}}catch(d){xe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function qS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;qS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,lo=!0,t.reset(),lo=!1),e=e.sibling}}function or(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)YS(t,e),t=t.sibling;else BS(t)}function YS(e,t){var n=e.alternate;if(n===null)Ad(e,!1);else switch(e.tag){case 3:if(Nd=Fi=!1,Bg(),or(t,e),!Fi&&!zc){if(e=qi,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var a=e[i+1];SM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Nd=!0}qi=null;break;case 5:or(t,e);break;case 4:i=Fi,Fi=!1,or(t,e),Fi&&(zc=!0),Fi=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Ad(e,!1):or(t,e));break;case 30:i=Fi,a=Bg(),Fi=!1,or(t,e),Fi&&(e.flags|=4);var s=e.memoizedProps,r=e.stateNode;t=Ta(s,r),r=Ta(n.memoizedProps,r);var o=Na(s.default,s.update);o==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,Xn=0,t=Om(e,n,t,r,o,s,!0),Xn!==(s===null?0:s.length)&&(e.flags|=32)),e.flags&4&&t?(no(e,e.memoizedProps.onUpdate),qi=a):a!==null&&(a.push.apply(a,qi),qi=a),Fi=e.flags&32?!0:i;break;default:or(t,e)}}function Hi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)FS(e,t.alternate,t),t=t.sibling}function Va(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:gs(4,n,n.return),Va(n,i);break;case 1:gn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&LS(n,n.return,a),Va(n,i);break;case 27:i&2&&CM(n.stateNode,n.type,n.memoizedProps);case 5:gn(n,n.return),n.tag!==5&&n.tag!==27||ol(n),Va(n,i);break;case 6:ol(n);break;case 26:gn(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||pe||a.parentNode.removeChild(a),Va(n,i);break;case 22:n.memoizedState===null&&Va(n,i);break;case 30:gn(n,n.return),Va(n,i);break;case 7:gn(n,n.return);default:Va(n,i)}e=e.sibling}}function wi(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var i=t.alternate,a=e,s=t,r=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:wi(a,s,n),kl(4,s);break;case 1:if(wi(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(h){xe(i,i.return,h)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var u=a.shared.hiddenCallbacks;if(u!==null)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)Hx(u[a],l)}catch(h){xe(i,i.return,h)}}o&&r&64&&DS(s),Xi(s,s.return);break;case 27:n&2&&OS(s);case 5:s.tag!==5&&s.tag!==27||Pg(s),wi(a,s,n),o&&i===null&&r&4&&Td(s),Xi(s,s.return);break;case 6:Pg(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||un||Kd(Al(l.ownerDocument),s.type,l),wi(a,s,n),o&&i===null&&r&4&&Td(s),Xi(s,s.return);break;case 12:wi(a,s,n);break;case 31:wi(a,s,n),o&&r&4&&kS(a,s);break;case 13:wi(a,s,n),o&&r&4&&XS(a,s);break;case 22:s.memoizedState===null&&wi(a,s,n),Xi(s,s.return);break;case 30:wi(a,s,n),Xi(s,s.return);break;case 7:Xi(s,s.return);default:wi(a,s,n)}t=t.sibling}}function zm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Gl(n))}function Pm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Gl(e))}function fi(e,t,n,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)ZS(e,t,n,i),t=t.sibling;else a&&IS(t)}function ZS(e,t,n,i){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&tc(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:fi(e,t,n,i),s&2048&&kl(9,t);break;case 1:fi(e,t,n,i);break;case 3:fi(e,t,n,i),a&&Nd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&Gl(s)));break;case 12:if(s&2048){fi(e,t,n,i),s=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){xe(t,t.return,u)}}else fi(e,t,n,i);break;case 31:fi(e,t,n,i);break;case 13:fi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(a&&o!==null&&o.memoizedState===null&&tc(o),r._visibility&2?fi(e,t,n,i):ll(e,t)):(a&&o!==null&&o.memoizedState!==null&&tc(t),r._visibility&2?fi(e,t,n,i):(r._visibility|=2,Er(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),s&2048&&zm(o,t);break;case 24:fi(e,t,n,i),s&2048&&Pm(t.alternate,t);break;case 30:a&&(s=t.alternate,s!==null&&(na(s.child,!0),na(t.child,!0))),fi(e,t,n,i);break;default:fi(e,t,n,i)}}function Er(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,r=t,o=n,l=i,u=r.flags;switch(r.tag){case 0:case 11:case 15:Er(s,r,o,l,a),kl(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?Er(s,r,o,l,a):ll(s,r):(h._visibility|=2,Er(s,r,o,l,a)),a&&u&2048&&zm(r.alternate,r);break;case 24:Er(s,r,o,l,a),a&&u&2048&&Pm(r.alternate,r);break;default:Er(s,r,o,l,a)}t=t.sibling}}function ll(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:ll(n,i),a&2048&&zm(i.alternate,i);break;case 24:ll(n,i),a&2048&&Pm(i.alternate,i);break;default:ll(n,i)}t=t.sibling}}var Us=8192;function As(e,t,n){if(e.subtreeFlags&Us)for(e=e.child;e!==null;)KS(e,t,n),e=e.sibling}function KS(e,t,n){switch(e.tag){case 26:As(e,t,n),e.flags&Us&&(e.memoizedState!==null?ib(n,Ni,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&uv(n,e)));break;case 5:As(e,t,n),e.flags&Us&&(e=e.stateNode,(t&335544128)===t&&uv(n,e));break;case 3:case 4:var i=Ni;Ni=Al(e.stateNode.containerInfo),As(e,t,n),Ni=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Us,Us=16777216,As(e,t,n),Us=i):As(e,t,n));break;case 30:if(e.flags&Us&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var a=e.stateNode;a.paired=null,ni===null&&(ni=new Map),ni.set(i,a)}As(e,t,n);break;default:As(e,t,n)}}function QS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Lo(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];cn=i,jS(i,e)}QS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)JS(e),e=e.sibling}function JS(e){switch(e.tag){case 0:case 11:case 15:Lo(e),e.flags&2048&&gs(9,e,e.return);break;case 3:Lo(e);break;case 12:Lo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ec(e)):Lo(e);break;default:Lo(e)}}function ec(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];cn=i,jS(i,e)}QS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:gs(8,t,t.return),ec(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ec(t));break;default:ec(t)}e=e.sibling}}function jS(e,t){for(;cn!==null;){var n=cn;switch(n.tag){case 0:case 11:case 15:gs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Gl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,cn=i;else t:for(n=e;cn!==null;){i=cn;var a=i.sibling,s=i.return;if(GS(i),i===n){cn=null;break t}if(a!==null){a.return=s,cn=a;break t}cn=s}}}var jT={getCacheForType:function(e){var t=_n(Ke),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return _n(Ke).controller.signal}},$T=typeof WeakMap=="function"?WeakMap:Map,he=0,be=null,te=null,ie=0,ve=0,$n=null,Ja=!1,So=!1,Im=!1,Ca=0,Ve=0,vs=0,Gs=0,Pc=0,ai=0,eo=0,ul=null,Vn=null,Ud=!1,vf=0,$S=0,Ic=1/0,Bc=null,ls=null,Fe=0,Pi=null,Ks=null,ta=0,Od=0,zd=null,tM=null,Wr=null,qr=null,Yr=null,cl=0,nc=null;function li(){return he&2&&ie!==0?ie&-ie:Bt.T!==null?Fm():ax()}function eM(){if(ai===0)if(!(ie&536870912)||jt){var e=tu;tu<<=1,!(tu&3932160)&&(tu=262144),ai=e}else ai=536870912;return e=En.current,e!==null&&(e.flags|=32),ai}function no(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=MM(Ta(e.memoizedProps,n))),qr===null&&(qr=[]),qr.push(t.bind(null,i))}}function Yn(e,t,n){(e===be&&(ve===2||ve===9)||e.cancelPendingCommit!==null)&&(io(e,0),ja(e,ie,ai,!1)),Bl(e,n),(!(he&2)||e!==be)&&(e===be&&(!(he&2)&&(Gs|=n),Ve===4&&ja(e,ie,ai,!1)),ra(e))}function nM(e,t,n){if(he&6)throw Error(nt(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Il(e,t),a=i?n1(e,t):jf(e,t,!0),s=i;do{if(a===0){So&&!i&&ja(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!t1(n)){a=jf(e,t,!1),s=!1;continue}if(a===2){if(s=t,e.errorRecoveryDisabledLanes&s)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;a=ul;var l=o.current.memoizedState.isDehydrated;if(l&&(io(o,r).flags|=256),r=jf(o,r,!1),r!==2&&r!==6){if(Im&&!l){o.errorRecoveryDisabledLanes|=s,Gs|=s,a=4;break t}s=Vn,Vn=a,s!==null&&(Vn===null?Vn=s:Vn.push.apply(Vn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){io(e,0),ja(e,t,0,!0);break}t:{switch(i=e,s=a,s){case 0:case 1:throw Error(nt(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ja(i,t,ai,!Ja);break t;case 2:Vn=null;break;case 3:case 5:break;default:throw Error(nt(329))}if((t&62914560)===t&&(a=vf+300-si(),10<a)){if(ja(i,t,ai,!Ja),nf(i,0,!0)!==0)break t;ta=t,i.timeoutHandle=Gm(Hg.bind(null,i,n,Vn,Bc,Ud,t,ai,Gs,eo,Ja,s,"Throttled",-0,0),a);break t}Hg(i,n,Vn,Bc,Ud,t,ai,Gs,eo,Ja,s,null,-0,0)}}break}while(!0);ra(e)}function Hg(e,t,n,i,a,s,r,o,l,u,h,p,f,d){e.timeoutHandle=-1;var _=t.subtreeFlags,M=(s&335544064)===s;if(p=null,(M||_&8192||(_&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},ni=null,KS(t,s,p),M&&(_=p,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(_.count++,_.waitingForViewTransition=!0,_=Rl.bind(_),M.finished.then(_,_))),_=(s&62914560)===s?vf-si():(s&4194048)===s?$S-si():0,_=ab(p,_),_!==null)){ta=s,e.cancelPendingCommit=_(Vg.bind(null,e,t,s,n,i,a,r,o,l,u,h,p,null,f,d)),ja(e,s,r,!u);return}Vg(e,t,s,n,i,a,r,o,l,u,h,p)}function t1(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!ui(s(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ja(e,t,n,i){t=$_(e,t),t&=~Pc,t&=~Gs,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var s=31-oi(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&ex(e,n,t)}function _f(){return he&6?!0:(Xl(0),!1)}function Bm(){if(te!==null){if(ve===0)var e=te.return;else e=te,ga=ir=null,Mm(e),Vr=null,Sl=0,e=te;for(;e!==null;)NS(e.alternate,e),e=e.return;te=null}}function io(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,T1(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ta=0,Bm(),be=e,te=n=_a(e.current,null),ie=t,ve=0,$n=null,Ja=!1,So=Il(e,t),Im=!1,eo=ai=Pc=Gs=vs=Ve=0,Vn=ul=null,Ud=!1,Ca=$_(e,t),lf(),n}function iM(e,t){Wt=null,Bt.H=Nc,t===_o||t===ff?(t=dg(),ve=3):t===dm?(t=dg(),ve=4):ve=t===wm?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$n=t,te===null&&(Ve=1,Dc(e,xi(t,e.current)))}function aM(){var e=En.current;return e===null?!0:(ie&4194048)===ie?Nn===null:(ie&62914560)===ie||ie&536870912?e===Nn:!1}function sM(){var e=Bt.H;return Bt.H=Nc,e===null?Nc:e}function rM(){var e=Bt.A;return Bt.A=jT,e}function Fc(){Ve=4,Ja||(ie&4194048)!==ie&&En.current!==null||(So=!0),!(vs&134217727)&&!(Gs&134217727)||be===null||ja(be,ie,ai,!1)}function jf(e,t,n){var i=he;he|=2;var a=sM(),s=rM();(be!==e||ie!==t)&&(Bc=null,io(e,t)),t=!1;var r=Ve;t:do try{if(ve!==0&&te!==null){var o=te,l=$n;switch(ve){case 8:Bm(),r=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(t=!0);var u=ve;if(ve=0,$n=null,Ir(e,o,l,u),n&&So){r=0;break t}break;default:u=ve,ve=0,$n=null,Ir(e,o,l,u)}}e1(),r=Ve;break}catch(h){iM(e,h)}while(!0);return t&&e.shellSuspendCounter++,ga=ir=null,he=i,Bt.H=a,Bt.A=s,te===null&&(be=null,ie=0,lf()),r}function e1(){for(;te!==null;)oM(te)}function n1(e,t){var n=he;he|=2;var i=sM(),a=rM();be!==e||ie!==t?(Bc=null,Ic=si()+500,io(e,t)):So=Il(e,t);t:do try{if(ve!==0&&te!==null){t=te;var s=$n;e:switch(ve){case 1:ve=0,$n=null,Ir(e,t,s,1);break;case 2:case 9:if(hg(s)){ve=0,$n=null,Gg(t);break}t=function(){ve!==2&&ve!==9||be!==e||(ve=7),ra(e)},s.then(t,t);break t;case 3:ve=7;break t;case 4:ve=5;break t;case 7:hg(s)?(ve=0,$n=null,Gg(t)):(ve=0,$n=null,Ir(e,t,s,7));break;case 5:var r=null;switch(te.tag){case 26:r=te.memoizedState;case 5:case 27:var o=te;if(r?DM(r):o.stateNode.complete){ve=0,$n=null;var l=o.sibling;if(l!==null)te=l;else{var u=o.return;u!==null?(te=u,xf(u)):te=null}break e}}ve=0,$n=null,Ir(e,t,s,5);break;case 6:ve=0,$n=null,Ir(e,t,s,6);break;case 8:Bm(),Ve=6;break t;default:throw Error(nt(462))}}i1();break}catch(h){iM(e,h)}while(!0);return ga=ir=null,Bt.H=i,Bt.A=a,he=n,te!==null?0:(be=null,ie=0,lf(),Ve)}function i1(){for(;te!==null&&!SE();)oM(te)}function oM(e){var t=wS(e.alternate,e,Ca);e.memoizedProps=e.pendingProps,t===null?xf(e):te=t}function Gg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=wg(n,t,t.pendingProps,t.type,void 0,ie);break;case 11:t=wg(n,t,t.pendingProps,t.type.render,t.ref,ie);break;case 5:Mm(t);var i=t;i===hn&&(jt?(Ec(i),i.tag===5&&i.stateNode!=null&&(De=i.stateNode)):(Ec(i),jt=!0));default:NS(n,t),t=te=Dx(t,Ca),t=wS(n,t,Ca)}e.memoizedProps=e.pendingProps,t===null?xf(e):te=t}function Ir(e,t,n,i){ga=ir=null,Mm(t),Vr=null,Sl=0;var a=t.return;try{if(XT(e,a,t,n,ie)){Ve=1,Dc(e,xi(n,e.current)),te=null;return}}catch(s){if(a!==null)throw te=a,s;Ve=1,Dc(e,xi(n,e.current)),te=null;return}t.flags&32768?(jt||i===1?e=!0:So||ie&536870912?e=!1:(Ja=e=!0,(i===2||i===9||i===3||i===6)&&(i=En.current,i!==null&&i.tag===13&&(i.flags|=16384))),lM(t,e)):xf(t)}function xf(e){var t=e;do{if(t.flags&32768){lM(t,Ja);return}e=t.return;var n=ZT(t.alternate,t,Ca);if(n!==null){te=n;return}if(t=t.sibling,t!==null){te=t;return}te=t=e}while(t!==null);Ve===0&&(Ve=5)}function lM(e,t){do{var n=KT(e.alternate,e);if(n!==null){n.flags&=32767,te=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){te=e;return}te=e=n}while(e!==null);Ve=6,te=null}function Vg(e,t,n,i,a,s,r,o,l,u,h,p){e.cancelPendingCommit=null;do Sf();while(Fe!==0);if(he&6)throw Error(nt(327));if(t!==null){if(t===e.current)throw Error(nt(177));e===be&&(te=be=null,ie=0),Ks=t,Pi=e,ta=n,zd=a,tM=i,a1(e,t,n,r,o,l,p)}}function a1(e,t,n,i,a,s,r){var o=t.lanes|t.childLanes;if(Od=o,o|=om,NE(e,n,o,i,a,s),qr=null,(n&335544064)===n?(Yr=LT(e),i=10262):(Yr=null,i=10256),t.subtreeFlags&i||t.flags&i?(e.callbackNode=null,e.callbackPriority=0,c1(_c,function(){return Fd(),null})):(e.callbackNode=null,e.callbackPriority=0),Oc=!1,i=(t.flags&13878)!==0,t.subtreeFlags&13878||i){i=Bt.T,Bt.T=null,a=de.p,de.p=2,s=he,he|=4;try{QT(e,t,n)}finally{he=s,de.p=a,Bt.T=i}}Fe=1,Oc?Wr=N1(r,e.containerInfo,Yr,Pd,Id,r1,Bd,Fd,s1):(Pd(),Id(),Bd())}function s1(e){if(Fe!==0){var t=Pi.onRecoverableError;t(e,{componentStack:null})}}function r1(){Fe===3&&(Fe=0,YS(Ks,Pi),Fe=4)}function Pd(){if(Fe===1){Fe=0;var e=Pi,t=Ks,n=ta,i=(t.flags&13878)!==0;if(t.subtreeFlags&13878||i){i=Bt.T,Bt.T=null;var a=de.p;de.p=2;var s=he;he|=4;try{qo=zc=!1,WS(t,e,n),n=kd;var r=Ex(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&yx(o.ownerDocument.documentElement,o)){if(l!==null&&rm(o)){var u=l.start,h=l.end;if(h===void 0&&(h=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(h,o.value.length);else{var p=o.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var d=f.getSelection(),_=o.textContent.length,M=Math.min(l.start,_),g=l.end===void 0?M:Math.min(l.end,_);!d.extend&&M>g&&(r=g,g=M,M=r);var c=ag(o,M),m=ag(o,g);if(c&&m&&(d.rangeCount!==1||d.anchorNode!==c.node||d.anchorOffset!==c.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var S=p.createRange();S.setStart(c.node,c.offset),d.removeAllRanges(),M>g?(d.addRange(S),d.extend(m.node,m.offset)):(S.setEnd(m.node,m.offset),d.addRange(S))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}lo=!!Vd,kd=Vd=null}finally{he=s,de.p=a,Bt.T=i}}e.current=t,Fe=2}}function Id(){if(Fe===2){Fe=0;var e=Pi,t=Ks,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=Bt.T,Bt.T=null;var i=de.p;de.p=2;var a=he;he|=4;try{FS(e,t.alternate,t)}finally{he=a,de.p=i,Bt.T=n}}Fe=3}}function Bd(){if(Fe===4||Fe===3){Fe=0;var e=Wr;Wr=null,ME();var t=Pi,n=Ks,i=ta,a=tM,s=(i&335544064)===i?10262:10256;if(n.subtreeFlags&s||n.flags&s?Fe=5:(Fe=0,Ks=Pi=null,uM(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(ls=null),tm(i),n=n.stateNode,ri&&typeof ri.onCommitFiberRoot=="function")try{ri.onCommitFiberRoot(Pl,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Bt.T,s=de.p,de.p=2,Bt.T=null;try{for(var r=t.onRecoverableError,o=0;o<a.length;o++){var l=a[o];r(l.value,{componentStack:l.stack})}}finally{Bt.T=n,de.p=s}}if(a=qr,r=Yr,Yr=null,a!==null&&(qr=null,r===null&&(r=[]),e!==null))for(l=0;l<a.length;l++)n=(0,a[l])(r),n!==void 0&&e.finished.finally(n);ta&3&&Sf(),ra(t),s=t.pendingLanes,i&261930&&s&42?t===nc?cl++:(cl=0,nc=t):(cl=0,nc=null),Xl(0)}}function uM(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Gl(t)))}function Sf(){return Wr!==null&&(Wr.skipTransition(),Wr=null),Pd(),Id(),Bd(),Fd()}function Fd(){if(Fe!==5)return!1;var e=Pi,t=Od;Od=0;var n=tm(ta),i=Bt.T,a=de.p;try{de.p=32>n?32:n,Bt.T=null,n=zd,zd=null;var s=Pi,r=ta;if(Fe=0,Ks=Pi=null,ta=0,he&6)throw Error(nt(331));var o=he;if(he|=4,JS(s.current),ZS(s,s.current,r,n),he=o,Xl(0,!1),ri&&typeof ri.onPostCommitFiberRoot=="function")try{ri.onPostCommitFiberRoot(Pl,s)}catch{}return!0}finally{de.p=a,Bt.T=i,uM(e,t)}}function kg(e,t,n){t=xi(n,t),t=_d(e.stateNode,t,2),e=ss(e,t,2),e!==null&&(Bl(e,2),ra(e))}function xe(e,t,n){if(e.tag===3)kg(e,e,n);else for(;t!==null;){if(t.tag===3){kg(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ls===null||!ls.has(i))){e=xi(n,e),n=TS(2),i=ss(t,n,2),i!==null&&(bS(n,i,t,e),Bl(i,2),ra(i));break}}t=t.return}}function $f(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new $T;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(Im=!0,a.add(n),e=o1.bind(null,e,t,n),t.then(e,e))}function o1(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,be===e&&(ie&n)===n&&(Ve===4||Ve===3&&(ie&62914560)===ie&&300>si()-vf?he&2?Pc|=n:io(e,0):Pc|=n,eo===ie&&(eo=0)),ra(e)}function cM(e,t){t===0&&(t=tx()),e=nr(e,t),e!==null&&(Bl(e,t),ra(e))}function l1(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),cM(e,n)}function u1(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(nt(314))}i!==null&&i.delete(t),cM(e,n)}function c1(e,t){return jp(e,t)}var ao=null,Tr=null,Hd=!1,Hc=!1,th=!1,$a=0;function ra(e){e!==Tr&&e.next===null&&(Tr===null?ao=Tr=e:Tr=Tr.next=e),Hc=!0,Hd||(Hd=!0,h1())}function Xl(e,t){if(!th&&Hc){th=!0;do for(var n=!1,i=ao;i!==null;){if(e!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-oi(42|e)+1)-1,s&=a&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,Xg(i,s))}else s=ie,s=nf(i,i===be?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||Il(i,s)||(n=!0,Xg(i,s));i=i.next}while(n);th=!1}}function f1(){fM()}function fM(){Hc=Hd=!1;var e=0;$a!==0&&E1()&&(e=$a);for(var t=si(),n=null,i=ao;i!==null;){var a=i.next,s=hM(i,t);s===0?(i.next=null,n===null?ao=a:n.next=a,a===null&&(Tr=n)):(n=i,(e!==0||s&3)&&(Hc=!0)),i=a}Fe!==0&&Fe!==5||Xl(e),$a!==0&&($a=0)}function hM(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var r=31-oi(s),o=1<<r,l=a[r];l===-1?(!(o&n)||o&i)&&(a[r]=wE(o,t)):l<=t&&(e.expiredLanes|=o),s&=~o}if(t=be,n=ie,n=nf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ve===2||ve===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Df(i),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Il(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Df(i),tm(n)){case 2:case 8:n=J_;break;case 32:n=_c;break;case 268435456:n=j_;break;default:n=_c}return i=dM.bind(null,e),n=jp(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Df(i),e.callbackPriority=2,e.callbackNode=null,2}function dM(e,t){if(Fe!==0&&Fe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Sf()&&e.callbackNode!==n)return null;var i=ie;return i=nf(e,e===be?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(nM(e,i,t),hM(e,si()),e.callbackNode!=null&&e.callbackNode===n?dM.bind(null,e):null)}function Xg(e,t){if(Sf())return null;nM(e,t,!0)}function h1(){b1(function(){he&6?jp(Q_,f1):fM()})}function Fm(){if($a===0){var e=Ws;e===0&&(e=$l,$l<<=1,!($l&261888)&&($l=256)),$a=e}return $a}function Wg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Xu(e)}function d1(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var s=Wg((a[Qn]||null).action),r=i.submitter;r&&(t=(t=r[Qn]||null)?Wg(t.formAction):r.getAttribute("formAction"),t!==null&&(s=t,r=null));var o=new sf("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if($a!==0){var l=new FormData(a,r);gd(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(a,r),gd(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(var eh=0;eh<sd.length;eh++){var nh=sd[eh],p1=nh.toLowerCase(),m1=nh[0].toUpperCase()+nh.slice(1);Ii(p1,"on"+m1)}Ii(bx,"onAnimationEnd");Ii(Ax,"onAnimationIteration");Ii(Rx,"onAnimationStart");Ii("dblclick","onDoubleClick");Ii("focusin","onFocus");Ii("focusout","onBlur");Ii(TT,"onTransitionRun");Ii(bT,"onTransitionStart");Ii(AT,"onTransitionCancel");Ii(Cx,"onTransitionEnd");jr("onMouseEnter",["mouseout","mouseover"]);jr("onMouseLeave",["mouseout","mouseover"]);jr("onPointerEnter",["pointerout","pointerover"]);jr("onPointerLeave",["pointerout","pointerover"]);tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var El="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),g1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(El));function pM(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;t:{var s=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=u;try{s(a)}catch(h){Sc(h)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=u;try{s(a)}catch(h){Sc(h)}a.currentTarget=null,s=l}}}}function $t(e,t){var n=t[H0];n===void 0&&(n=t[H0]=new Set);var i=e+"__bubble";n.has(i)||(mM(t,e,2,!1),n.add(i))}function ih(e,t,n){var i=0;t&&(i|=4),mM(n,e,i,t)}var hu="_reactListening"+Math.random().toString(36).slice(2);function Hm(e){if(!e[hu]){e[hu]=!0,rx.forEach(function(n){n!=="selectionchange"&&(g1.has(n)||ih(n,!1,e),ih(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[hu]||(t[hu]=!0,ih("selectionchange",!1,t))}}function mM(e,t,n,i){switch(BM(t)){case 2:var a=lb;break;case 8:a=ub;break;default:a=Ym}n=a.bind(null,t,n,e),a=void 0,!ed||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function ah(e,t,n,i,a){var s=i;if(!(t&1)&&!(t&2)&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;o!==null;){if(r=zs(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue t}o=o.parentNode}}i=i.return}px(function(){var u=s,h=nm(n),p=[];t:{var f=wx.get(e);if(f!==void 0){var d=sf,_=e;switch(e){case"keypress":if(qu(n)===0)break t;case"keydown":case"keyup":d=tT;break;case"focusin":_="focus",d=If;break;case"focusout":_="blur",d=If;break;case"beforeblur":case"afterblur":d=If;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=Z0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=VE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=sT;break;case bx:case Ax:case Rx:d=WE;break;case Cx:d=oT;break;case"scroll":case"scrollend":d=HE;break;case"wheel":d=uT;break;case"copy":case"cut":case"paste":d=YE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Q0;break;case"submit":d=iT;break;case"toggle":case"beforetoggle":d=fT}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),c=M?f!==null?f+"Capture":null:f;M=[];for(var m=u,S;m!==null;){var x=m;if(S=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||S===null||c===null||(x=ml(m,c),x!=null&&M.push(Tl(m,x,S))),g)break;m=m.return}0<M.length&&(f=new d(f,_,null,n,h),p.push({event:f,listeners:M}))}}if(!(t&7)){t:{if(d=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",d&&n!==td&&(_=n.relatedTarget||n.fromElement)&&(zs(_)||_[go]))break t;(f||d)&&(_=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,f?(d=n.relatedTarget||n.toElement,f=u,d=d?zs(d):null,d!==null&&(g=zl(d),M=d.tag,d!==g||M!==5&&M!==27&&M!==6)&&(d=null)):(f=null,d=u),f!==d&&(M=Z0,x="onMouseLeave",c="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=Q0,x="onPointerLeave",c="onPointerEnter",m="pointer"),g=f==null?_:Xo(f),S=d==null?_:Xo(d),_=new M(x,m+"leave",f,n,h),_.target=g,_.relatedTarget=S,x=null,zs(h)===u&&(M=new M(c,m+"enter",d,n,h),M.target=S,M.relatedTarget=g,x=M),g=x,M=f&&d?Vh(f,d,v1):null,f!==null&&qg(p,_,f,M,!1),d!==null&&g!==null&&qg(p,g,d,M,!0)))}t:{if(f=u?Xo(u):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var b=tg;else if($0(f))if(Sx)b=MT;else{b=xT;var A=_T}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&em(u.elementType)&&(b=tg):b=ST;if(b&&(b=b(e,u))){xx(p,b,n,h);break t}A&&A(e,f,u)}switch(A=u?Xo(u):window,e){case"focusin":($0(A)||A.contentEditable==="true")&&(Dr=A,id=u,tl=null);break;case"focusout":tl=id=Dr=null;break;case"mousedown":ad=!0;break;case"contextmenu":case"mouseup":case"dragend":ad=!1,sg(p,n,h);break;case"selectionchange":if(ET)break;case"keydown":case"keyup":sg(p,n,h)}var v;if(sm)t:{switch(e){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else Nr?vx(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(gx&&n.locale!=="ko"&&(Nr||T!=="onCompositionStart"?T==="onCompositionEnd"&&Nr&&(v=mx()):(Ka=h,im="value"in Ka?Ka.value:Ka.textContent,Nr=!0)),A=Gc(u,T),0<A.length&&(T=new K0(T,e,null,n,h),p.push({event:T,listeners:A}),v?T.data=v:(v=_x(n),v!==null&&(T.data=v)))),(v=dT?pT(e,n):mT(e,n))&&(T=Gc(u,"onBeforeInput"),0<T.length&&(A=new K0("onBeforeInput","beforeinput",null,n,h),p.push({event:A,listeners:T}),A.data=v)),d1(p,e,u,n,h)}pM(p,t)})}function Tl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Gc(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=ml(e,n),a!=null&&i.unshift(Tl(e,a,s)),a=ml(e,t),a!=null&&i.push(Tl(e,a,s))),e.tag===3)return i;e=e.return}return[]}function v1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function qg(e,t,n,i,a){for(var s=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||u===null||(l=u,a?(u=ml(n,s),u!=null&&r.unshift(Tl(n,u,l))):a||(u=ml(n,s),u!=null&&r.push(Tl(n,u,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var _1=/\r\n?/g,x1=/\u0000|\uFFFD/g;function Yg(e){return(typeof e=="string"?e:""+e).replace(_1,`
`).replace(x1,"")}function gM(e,t){return t=Yg(t),Yg(e)===t}function _e(e,t,n,i,a,s){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||$r(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&$r(e,""+i);else return;break;case"className":nu(e,"class",i);break;case"tabIndex":nu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":nu(e,n,i);break;case"style":dx(e,i,s);return;case"data":if(t!=="object"){nu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Xu(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&_e(e,t,"name",a.name,a,null),_e(e,t,"formEncType",a.formEncType,a,null),_e(e,t,"formMethod",a.formMethod,a,null),_e(e,t,"formTarget",a.formTarget,a,null)):(_e(e,t,"encType",a.encType,a,null),_e(e,t,"method",a.method,a,null),_e(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Xu(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Ki);return;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(nt(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Xu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":$t("beforetoggle",e),$t("toggle",e),ku(e,"popover",i);break;case"xlinkActuate":la(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":la(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":la(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":la(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":la(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":la(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":la(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":la(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":la(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":ku(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=BE.get(n)||n,ku(e,n,i);else return}le=!0}function Gd(e,t,n,i,a,s){switch(n){case"style":dx(e,i,s);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(nt(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")$r(e,i);else if(typeof i=="number"||typeof i=="bigint")$r(e,""+i);else return;break;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ox.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),s=n.slice(2,a?n.length-7:void 0),t=e[Qn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,a),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,i,a);break t}le=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):ku(e,n,i)}return}le=!0}function yn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$t("error",e),$t("load",e);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:_e(e,t,s,r,n,null)}}a&&_e(e,t,"srcSet",n.srcSet,n,null),i&&_e(e,t,"src",n.src,n,null);return;case"input":$t("invalid",e);var o=s=r=a=null,l=null,u=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":u=h;break;case"value":s=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(nt(137,t));break;default:_e(e,t,i,h,n,null)}}cx(e,s,o,l,u,r,a,!1);return;case"select":$t("invalid",e),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:_e(e,t,a,o,n,null)}t=s,n=r,e.multiple=!!i,t!=null?Fr(e,!!i,t,!1):n!=null&&Fr(e,!!i,n,!0);return;case"textarea":$t("invalid",e),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(nt(91));break;default:_e(e,t,r,o,n,null)}hx(e,i,a,s);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:_e(e,t,l,i,n,null)}return;case"dialog":$t("beforetoggle",e),$t("toggle",e),$t("cancel",e),$t("close",e);break;case"iframe":case"object":$t("load",e);break;case"video":case"audio":for(i=0;i<El.length;i++)$t(El[i],e);break;case"image":$t("error",e),$t("load",e);break;case"details":$t("toggle",e);break;case"embed":case"source":case"link":$t("error",e),$t("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(i=n[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:_e(e,t,u,i,n,null)}return;default:if(em(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&Gd(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&_e(e,t,o,i,n,null))}var S1={};function M1(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,u=null,h=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||_e(e,t,d,null,i,p)}}for(var f in i){var d=i[f];if(p=n[f],i.hasOwnProperty(f)&&(d!=null||p!=null))switch(f){case"type":d!==p&&(le=!0),s=d;break;case"name":d!==p&&(le=!0),a=d;break;case"checked":d!==p&&(le=!0),u=d;break;case"defaultChecked":d!==p&&(le=!0),h=d;break;case"value":d!==p&&(le=!0),r=d;break;case"defaultValue":d!==p&&(le=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(nt(137,t));break;default:d!==p&&_e(e,t,f,d,i,p)}}$h(e,r,o,l,u,h,s,a);return;case"select":d=r=o=f=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(s)||_e(e,t,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":s!==l&&(le=!0),f=s;break;case"defaultValue":s!==l&&(le=!0),o=s;break;case"multiple":s!==l&&(le=!0),r=s;default:s!==l&&_e(e,t,a,s,i,l)}t=o,n=r,i=d,f!=null?Fr(e,!!n,f,!1):!!i!=!!n&&(t!=null?Fr(e,!!n,t,!0):Fr(e,!!n,n?[]:"",!1));return;case"textarea":d=f=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:_e(e,t,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":a!==s&&(le=!0),f=a;break;case"defaultValue":a!==s&&(le=!0),d=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(nt(91));break;default:a!==s&&_e(e,t,r,a,i,s)}fx(e,f,d);return;case"option":for(var _ in n)if(f=n[_],n.hasOwnProperty(_)&&f!=null&&!i.hasOwnProperty(_))switch(_){case"selected":e.selected=!1;break;default:_e(e,t,_,null,i,f)}for(l in i)if(f=i[l],d=n[l],i.hasOwnProperty(l)&&f!==d&&(f!=null||d!=null))switch(l){case"selected":f!==d&&(le=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:_e(e,t,l,f,i,d)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)f=n[M],n.hasOwnProperty(M)&&f!=null&&!i.hasOwnProperty(M)&&_e(e,t,M,null,i,f);for(u in i)if(f=i[u],d=n[u],i.hasOwnProperty(u)&&f!==d&&(f!=null||d!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(nt(137,t));break;default:_e(e,t,u,f,i,d)}return;default:if(em(t)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!i.hasOwnProperty(g)&&Gd(e,t,g,void 0,i,f);for(h in i)f=i[h],d=n[h],!i.hasOwnProperty(h)||f===d||f===void 0&&d===void 0||Gd(e,t,h,f,i,d);return}}for(var c in n)f=n[c],n.hasOwnProperty(c)&&f!=null&&!i.hasOwnProperty(c)&&_e(e,t,c,null,i,f);for(p in i)f=i[p],d=n[p],!i.hasOwnProperty(p)||f===d||f==null&&d==null||_e(e,t,p,f,i,d)}function Zg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function y1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,o=a.duration;if(s&&o&&Zg(r)){for(r=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],u=l.startTime;if(u>o)break;var h=l.transferSize,p=l.initiatorType;h&&Zg(p)&&(l=l.responseEnd,r+=h*(l<o?1:(o-u)/(l-u)))}if(--i,t+=8*(s+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Vd=null,kd=null;function bl(e){return e.nodeType===9?e:e.ownerDocument}function Kg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function vM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function _M(e,t,n,i){return n=bl(n).createElement(e),n[vn]=i,n[Qn]=t,yn(n,e,t),fn(n),n}function Xd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var sh=null;function E1(){var e=window.event;return e&&e.type==="popstate"?e===sh?!1:(sh=e,!0):(sh=null,!1)}var Gm=typeof setTimeout=="function"?setTimeout:void 0,T1=typeof clearTimeout=="function"?clearTimeout:void 0,Qg=typeof Promise=="function"?Promise:void 0,Jg=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gm,b1=typeof queueMicrotask=="function"?queueMicrotask:typeof Qg<"u"?function(e){return Qg.resolve(null).then(e).catch(A1)}:Gm;function A1(e){setTimeout(function(){throw e})}function Ms(e){return e==="head"}function jg(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),uo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")oh(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,oh(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Fl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&oh(e.ownerDocument.body);n=a}while(n);uo(t)}function $g(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function xM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var a=i=0;a<t.length;a++){var s=t[a];0<s.width&&0<s.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function SM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function R1(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Wd(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return R1(t,n,e)}function C1(e){return e.documentElement.clientHeight}function w1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function N1(e,t,n,i,a,s,r,o,l){var u=t.nodeType===9?t:t.ownerDocument;try{var h=u.startViewTransition({update:function(){var f=u.defaultView,d=f.navigation&&f.navigation.transition,_=u.fonts.status;i();var M=[];if(_==="loaded"&&(C1(u),u.fonts.status==="loading"&&M.push(u.fonts.ready)),_=M.length,e!==null)for(var g=e.suspenseyImages,c=0,m=0;m<g.length;m++){var S=g[m];if(!S.complete){var x=S.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<f.innerHeight&&x.left<f.innerWidth){if(c+=LM(S),c>sc){M.length=_;break}S=new Promise(w1.bind(S)),M.push(S)}}}if(0<M.length)return f=Promise.race([Promise.all(M),new Promise(function(b){return setTimeout(b,500)})]).then(a,a),(d?Promise.allSettled([d.finished,f]):f).then(s,s);if(a(),d)return d.finished.then(s,s);s()},types:n});u.__reactViewTransition=h;var p=[];return h.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),d=0;d<f.length;d++){var _=f[d],M=_.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(_),_=M.getKeyframes();for(var c=g=void 0,m=!0,S=0;S<_.length;S++){var x=_[S],b=x.width;if(g===void 0)g=b;else if(g!==b){m=!1;break}if(b=x.height,c===void 0)c=b;else if(c!==b){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&g!==void 0&&c!==void 0&&(M.setKeyframes(_),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==c)&&(m=_[0],m.width=g,m.height=c,m=_[_.length-1],m.width=g,m.height=c,M.setKeyframes(_))}}r()},function(f){u.__reactViewTransition===h&&(u.__reactViewTransition=null);try{if(typeof f=="object"&&f!==null)switch(f.name){case"InvalidStateError":(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null)}f!==null&&l(f)}finally{i(),a(),r()}}),h.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();u.__reactViewTransition===h&&(u.__reactViewTransition=null),o()}),h}catch{return i(),a(),r(),null}}function Ps(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ps.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ae({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Ps.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],a=0;a<n.length;a++){var s=n[a].effect;s!==null&&s.target===e&&s.pseudoElement===t&&i.push(n[a])}return i};Ps.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function MM(e){return{name:e,group:new Ps("group",e),imagePair:new Ps("image-pair",e),old:new Ps("old",e),new:new Ps("new",e)}}function ci(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(e,t,n){var i=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(yM(s,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(a=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",a,{once:!0}),a=i.removeEventListener.bind(i,"abort",a)),i=so(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:a}),Kn(this._fragmentFiber.child,!1,D1,e,o,i)}this._eventListeners=s}};function D1(e,t,n,i){return tn(e).addEventListener(t,n,i),!1}ci.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=yM(i,e,t,n),t!==-1)){var a=i[t];n=a.attachedListener;var s=a.cleanup;a=so(a.optionsOrUseCapture),Kn(this._fragmentFiber.child,!1,L1,e,n,a),i.splice(t,1),s!==null&&s()}};function L1(e,t,n,i){return tn(e).removeEventListener(t,n,i),!1}function so(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function tv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function yM(e,t,n,i){if(e.length===0)return-1;i=tv(i);for(var a=0;a<e.length;a++){var s=e[a];if(s.type===t&&s.listener===n&&tv(s.optionsOrUseCapture)===i)return a}return-1}ci.prototype.dispatchEvent=function(e){var t=$s(this._fragmentFiber);if(t===null)return!0;t=tn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var s=n[a];i.addEventListener(s.type,s.attachedListener,so(s.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(a=0;a<n.length;a++)s=n[a],i.removeEventListener(s.type,s.attachedListener,so(s.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ci.prototype.focus=function(e){Kn(this._fragmentFiber.child,!0,EM,e,void 0,void 0)};function EM(e,t){return e.tag===6?!1:(e=tn(e),X1(e,t))}ci.prototype.focusLast=function(e){var t=[];Kn(this._fragmentFiber.child,!0,Vm,t,void 0,void 0);for(var n=t.length-1;0<=n&&!EM(t[n],e);n--);};function Vm(e,t){return t.push(e),!1}ci.prototype.blur=function(){var e=$s(this._fragmentFiber);e!==null&&(e=tn(e),e=bl(e).activeElement,e!==null&&Kn(this._fragmentFiber.child,!1,U1,e,void 0,void 0))};function U1(e,t){return e.tag===6?!1:(e=tn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ci.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Kn(this._fragmentFiber.child,!1,O1,e,void 0,void 0)};function O1(e,t){return e.tag===6||(e=tn(e),t.observe(e)),!1}ci.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Kn(this._fragmentFiber.child,!1,z1,e,void 0,void 0);for(var n=t=0;n<Ui.length;n++){var i=Ui[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Ui[t++]=i}Ui.length=t}};function z1(e,t){return e.tag===6||(e=tn(e),t.unobserve(e)),!1}var Ui=[],rh=!1;function P1(e,t,n){Ui.push({fragmentInstance:e,observer:t,instance:n}),rh||(rh=!0,W1(function(){rh=!1;var i=Ui;Ui=[];for(var a=0;a<i.length;a++){var s=i[a];s.observer.unobserve(s.instance)}}))}ci.prototype.getClientRects=function(){var e=[];return Kn(this._fragmentFiber.child,!1,I1,e,void 0,void 0),e};function I1(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=tn(e),t.push.apply(t,e.getClientRects());return!1}ci.prototype.getRootNode=function(e){var t=$s(this._fragmentFiber);return t===null?this:tn(t).getRootNode(e)};ci.prototype.compareDocumentPosition=function(e){var t=$s(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Kn(this._fragmentFiber.child,!1,Vm,n,void 0,void 0);var i=tn(t);if(n.length===0){if(n=i,O0(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=i=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=q_(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=tn(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=tn(n[0]),a=tn(n[n.length-1]);var s=O0(this._fragmentFiber)?t.parentElement:i;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=a.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||s&&a===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!s&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||B1(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function B1(e,t,n,i,a){var s=zs(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)t:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break t}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=a.ownerDocument,a===s||a===s.documentElement||a===s.body;t:{for(s=t,t=$s(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break t}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=Vh(n,s,z0),t===null?t=!1:(Kn(t,!0,hE,s,n),s=Ar,Ar=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===i)&&(t=Vh(i,s,z0),t===null?t=!1:(Kn(t,!0,dE,s,i),s=Ar,Gh=Ar=null,t=s!==null)),t):!1}function ev(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(nt(566));var t=[];Kn(this._fragmentFiber.child,!1,Vm,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=q_(this._fragmentFiber);if(i=n?i[1]||i[0]||$s(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=tn(i),ev(e,n);return}if(i=tn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var a=t[i];a.tag===6?(a=tn(a),ev(a,n)):tn(a).scrollIntoView(e),i+=n?-1:1}};function F1(e,t){return e=tn(e),TM(e,t),!1}function TM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function bM(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.addEventListener(a.type,a.attachedListener,so(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var r=0,o=0;o<Ui.length;o++){var l=Ui[o];(l.fragmentInstance!==t||l.observer!==s||l.instance!==e)&&(Ui[r++]=l)}Ui.length=r,s.observe(e)}),TM(e,t))}function H1(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.removeEventListener(a.type,a.attachedListener,so(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?P1(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function qd(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":qd(n),af(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function G1(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Fl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Mi(e.nextSibling),e===null)break}return null}function V1(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Mi(e.nextSibling),e===null))return null;return e}function AM(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Mi(e.nextSibling),e===null))return null;return e}function Yd(e){return e.data==="$?"||e.data==="$~"}function km(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function k1(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Mi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Zd=null;function nv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Mi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function iv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function X1(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function W1(e){Jg(function(){Jg(function(t){return e(t)})})}function RM(e,t,n){switch(t=bl(n),e){case"html":if(e=t.documentElement,!e)throw Error(nt(452));return e;case"head":if(e=t.head,!e)throw Error(nt(453));return e;case"body":if(e=t.body,!e)throw Error(nt(454));return e;default:throw Error(nt(451))}}function CM(e,t,n){for(var i in n){var a=n[i];n.hasOwnProperty(i)&&a!=null&&_e(e,t,i,null,S1,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ki&&(e.onclick=null),af(e)}function oh(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);af(e)}var yi=new Map,av=new Set;function Al(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Da=de.d;de.d={f:q1,r:Y1,D:Z1,C:K1,L:Q1,m:J1,X:$1,S:j1,M:tb};function q1(){var e=Da.f(),t=_f();return e||t}function Y1(e){var t=vo(e);t!==null&&t.tag===5&&t.type==="form"?dS(t):Da.r(e)}var Mo=typeof document>"u"?null:document;function wM(e,t,n){var i=Mo;if(i&&typeof t=="string"&&t){var a=_i(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),av.has(a)||(av.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),yn(t,"link",e),fn(t),i.head.appendChild(t)))}}function Z1(e){Da.D(e),wM("dns-prefetch",e,null)}function K1(e,t){Da.C(e,t),wM("preconnect",e,t)}function Q1(e,t,n){Da.L(e,t,n);var i=Mo;if(i&&e&&t){var a='link[rel="preload"][as="'+_i(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+_i(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+_i(n.imageSizes)+'"]')):a+='[href="'+_i(e)+'"]';var s=a;switch(t){case"style":s=ro(e);break;case"script":s=yo(e)}if(!(yi.has(s)||(e=Ae({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),yi.set(s,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(Wl(s))||t==="script"&&i.querySelector(ql(s))))){var r=i.createElement("link");yn(r,"link",e),t==="style"&&(r[xc]=!0,r.onload=r.onerror=function(){sx(r)}),fn(r),i.head.appendChild(r)}}}function J1(e,t){Da.m(e,t);var n=Mo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+_i(i)+'"][href="'+_i(e)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=yo(e)}if(!yi.has(s)&&(e=Ae({rel:"modulepreload",href:e},t),yi.set(s,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ql(s)))return}i=n.createElement("link"),yn(i,"link",e),fn(i),n.head.appendChild(i)}}}function j1(e,t,n){Da.S(e,t,n);var i=Mo;if(i&&e){var a=Br(i).hoistableStyles,s=ro(e);t=t||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Wl(s)))o.loading=5;else{e=Ae({rel:"stylesheet",href:e,"data-precedence":t},n),(n=yi.get(s))&&Xm(e,n);var l=r=i.createElement("link");fn(l),yn(l,"link",e),l._p=new Promise(function(u,h){l.onload=u,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,ic(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function $1(e,t){Da.X(e,t);var n=Mo;if(n&&e){var i=Br(n).hoistableScripts,a=yo(e),s=i.get(a);s||(s=n.querySelector(ql(a)),s||(e=Ae({src:e,async:!0},t),(t=yi.get(a))&&Wm(e,t),s=n.createElement("script"),fn(s),yn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function tb(e,t){Da.M(e,t);var n=Mo;if(n&&e){var i=Br(n).hoistableScripts,a=yo(e),s=i.get(a);s||(s=n.querySelector(ql(a)),s||(e=Ae({src:e,async:!0,type:"module"},t),(t=yi.get(a))&&Wm(e,t),s=n.createElement("script"),fn(s),yn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function sv(e,t,n,i){var a=(a=ns.current)?Al(a):null;if(!a)throw Error(nt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ro(n.href),t=Br(a).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ro(n.href);var s=Br(a).hoistableStyles,r=s.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,r),(s=a.querySelector(Wl(e)))?s._p||(r.instance=s,r.state.loading=5):(s=yi.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},yi.set(e,s)),eb(a,e,s,r.state))),t&&i===null)throw Error(nt(528,""));return r}if(t&&i!==null)throw Error(nt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=yo(n),t=Br(a).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(nt(444,e))}}function ro(e){return'href="'+_i(e)+'"'}function Wl(e){return'link[rel="stylesheet"]['+e+"]"}function NM(e){return Ae({},e,{"data-precedence":e.precedence,precedence:null})}function eb(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[xc]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[xc]=!0,t.onload=t.onerror=sx.bind(null,t),yn(t,"link",n),fn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function yo(e){return'[src="'+_i(e)+'"]'}function ql(e){return"script[async]"+e}function rv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+_i(n.href)+'"]');if(i)return t.instance=i,fn(i),i;var a=Ae({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fn(i),yn(i,"style",a),ic(i,n.precedence,e),t.instance=i;case"stylesheet":a=ro(n.href);var s=e.querySelector(Wl(a));if(s)return t.state.loading|=4,t.instance=s,fn(s),s;i=NM(n),(a=yi.get(a))&&Xm(i,a),s=(e.ownerDocument||e).createElement("link"),fn(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),yn(s,"link",i),t.state.loading|=4,ic(s,n.precedence,e),t.instance=s;case"script":return s=yo(n.src),(a=e.querySelector(ql(s)))?(t.instance=a,fn(a),a):(i=n,(a=yi.get(s))&&(i=Ae({},n),Wm(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),fn(a),yn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(nt(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(i=t.instance,t.state.loading|=4,ic(i,n.precedence,e));return t.instance}function ic(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Xm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Wm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ac=null;function ov(e,t,n){if(ac===null){var i=new Map,a=ac=new Map;a.set(n,i)}else a=ac,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var s=n[a];if(!(s[Fl]||s[vn]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function Kd(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function nb(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function lv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function DM(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function LM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function uv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=LM(t),e.suspenseyImages.push(t)),e=sb.bind(e),t.decode().then(e,e))}function ib(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=ro(i.href),s=t.querySelector(Wl(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Rl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,fn(s);return}s=t.ownerDocument||t,i=NM(i),(a=yi.get(a))&&Xm(i,a),s=s.createElement("link"),fn(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),yn(s,"link",i),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Rl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var sc=0;function ab(e,t){return e.stylesheets&&e.count===0&&rc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&sc===0&&(sc=62500*y1());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>sc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function UM(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)rc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Rl(){this.count--,UM(this)}function sb(){this.imgCount--,UM(this)}var Vc=null;function rc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vc=new Map,t.forEach(rb,e),Vc=null,Rl.call(e))}function rb(e,t){if(!(t.state.loading&4)){var n=Vc.get(e);if(n)var i=n.get(null);else{n=new Map,Vc.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=t.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Rl.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var oo={$$typeof:Zi,Provider:null,Consumer:null,_currentValue:Is,_currentValue2:Is,_threadCount:0};function ob(e,t,n,i,a,s,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lf(0),this.hiddenUpdates=Lf(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function OM(e,t,n,i,a,s,r,o,l,u,h,p){return e=new ob(e,t,n,r,l,u,h,p,o),t=1,s===!0&&(t|=24),s=Wn(3,null,null,t),e.current=s,s.stateNode=e,t=fm(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:t},pm(s),e}function zM(e){return e?(e=Or,e):Or}function PM(e,t,n,i,a,s){a=zM(a),i.context===null?i.context=a:i.pendingContext=a,i=as(t),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=ss(e,i,t),n!==null&&(Yn(n,e,t),nl(n,e,t))}function cv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function qm(e,t){cv(e,t),(e=e.alternate)&&cv(e,t)}function IM(e){if(e.tag===13||e.tag===31){var t=nr(e,67108864);t!==null&&Yn(t,e,67108864),qm(e,67108864)}}function fv(e){if(e.tag===13||e.tag===31){var t=li();t=$p(t);var n=nr(e,t);n!==null&&Yn(n,e,t),qm(e,t)}}var lo=!0;function lb(e,t,n,i){var a=Bt.T;Bt.T=null;var s=de.p;try{de.p=2,Ym(e,t,n,i)}finally{de.p=s,Bt.T=a}}function ub(e,t,n,i){var a=Bt.T;Bt.T=null;var s=de.p;try{de.p=8,Ym(e,t,n,i)}finally{de.p=s,Bt.T=a}}function Ym(e,t,n,i){if(lo){var a=Qd(i);if(a===null)ah(e,t,i,kc,n),hv(e,i);else if(fb(a,e,t,n,i))i.stopPropagation();else if(hv(e,i),t&4&&-1<cb.indexOf(e)){for(;a!==null;){var s=vo(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ds(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-oi(r);o.entanglements[1]|=l,r&=~l}ra(s),!(he&6)&&(Ic=si()+500,Xl(0))}}break;case 31:case 13:o=nr(s,2),o!==null&&Yn(o,s,2),_f(),qm(s,2)}if(s=Qd(i),s===null&&ah(e,t,i,kc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else ah(e,t,i,null,n)}}function Qd(e){return e=nm(e),Zm(e)}var kc=null;function Zm(e){if(kc=null,e=zs(e),e!==null){var t=zl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=k_(t),e!==null)return e;e=null}else if(n===31){if(e=X_(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return kc=e,null}function BM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yE()){case Q_:return 2;case J_:return 8;case _c:case EE:return 32;case j_:return 268435456;default:return 32}default:return 32}}var Jd=!1,us=null,cs=null,fs=null,Cl=new Map,wl=new Map,qa=[],cb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function hv(e,t){switch(e){case"focusin":case"focusout":us=null;break;case"dragenter":case"dragleave":cs=null;break;case"mouseover":case"mouseout":fs=null;break;case"pointerover":case"pointerout":Cl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":wl.delete(t.pointerId)}}function Uo(e,t,n,i,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},t!==null&&(t=vo(t),t!==null&&IM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function fb(e,t,n,i,a){switch(t){case"focusin":return us=Uo(us,e,t,n,i,a),!0;case"dragenter":return cs=Uo(cs,e,t,n,i,a),!0;case"mouseover":return fs=Uo(fs,e,t,n,i,a),!0;case"pointerover":var s=a.pointerId;return Cl.set(s,Uo(Cl.get(s)||null,e,t,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,wl.set(s,Uo(wl.get(s)||null,e,t,n,i,a)),!0}return!1}function FM(e){var t=zs(e.target);if(t!==null){var n=zl(t);if(n!==null){if(t=n.tag,t===13){if(t=k_(n),t!==null){e.blockedOn=t,F0(e.priority,function(){fv(n)});return}}else if(t===31){if(t=X_(n),t!==null){e.blockedOn=t,F0(e.priority,function(){fv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function oc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Qd(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);td=i,n.target.dispatchEvent(i),td=null}else return t=vo(n),t!==null&&IM(t),e.blockedOn=n,!1;t.shift()}return!0}function dv(e,t,n){oc(e)&&n.delete(t)}function hb(){Jd=!1,us!==null&&oc(us)&&(us=null),cs!==null&&oc(cs)&&(cs=null),fs!==null&&oc(fs)&&(fs=null),Cl.forEach(dv),wl.forEach(dv)}function du(e,t){e.blockedOn===t&&(e.blockedOn=null,Jd||(Jd=!0,en.unstable_scheduleCallback(en.unstable_NormalPriority,hb)))}var pu=null;function pv(e){pu!==e&&(pu=e,en.unstable_scheduleCallback(en.unstable_NormalPriority,function(){pu===e&&(pu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(Zm(i||n)===null)continue;break}var s=vo(n);s!==null&&(e.splice(t,3),t-=3,gd(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function uo(e){function t(l){return du(l,e)}us!==null&&du(us,e),cs!==null&&du(cs,e),fs!==null&&du(fs,e),Cl.forEach(t),wl.forEach(t);for(var n=0;n<qa.length;n++){var i=qa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<qa.length&&(n=qa[0],n.blockedOn===null);)FM(n),n.blockedOn===null&&qa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Qn]||null;if(typeof s=="function")r||pv(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Qn]||null)o=r.formAction;else if(Zm(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),pv(n)}}}function HM(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Km(e){this._internalRoot=e}Mf.prototype.render=Km.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(nt(409));var n=t.current,i=li();PM(n,i,e,t,null,null)};Mf.prototype.unmount=Km.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;PM(e.current,2,null,e,null,null),_f(),t[go]=null}};function Mf(e){this._internalRoot=e}Mf.prototype.unstable_scheduleHydration=function(e){if(e){var t=ax();e={blockedOn:null,target:e,priority:t};for(var n=0;n<qa.length&&t!==0&&t<qa[n].priority;n++);qa.splice(n,0,e),n===0&&FM(e)}};var mv=G_.version;if(mv!=="19.3.1")throw Error(nt(527,mv,"19.3.1"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(nt(188)):(e=Object.keys(e).join(","),Error(nt(268,e)));return e=fE(t),e=e!==null?W_(e):null,e=e===null?null:e.stateNode,e};var db={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var mu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!mu.isDisabled&&mu.supportsFiber)try{Pl=mu.inject(db),ri=mu}catch{}}tf.createRoot=function(e,t){if(!V_(e))throw Error(nt(299));var n=!1,i="",a=MS,s=yS,r=ES;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=OM(e,1,!1,null,null,n,i,null,a,s,r,HM),e[go]=t.current,Hm(e),new Km(t)};tf.hydrateRoot=function(e,t,n){if(!V_(e))throw Error(nt(299));var i=!1,a="",s=MS,r=yS,o=ES,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=OM(e,1,!0,t,n??null,i,a,l,s,r,o,HM),t.context=zM(null),n=t.current,i=li(),i=$p(i),a=as(i),a.callback=null,ss(n,a,i),n=i,t.current.lanes=n,Bl(t,n),ra(t),e[go]=t.current,Hm(e),new Mf(t)};tf.version="19.3.1";function GM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(GM)}catch(e){console.error(e)}}GM(),z_.exports=tf;var pb=z_.exports;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qm="187",mb=0,gv=1,gb=2,lc=1,VM=2,Yo=3,Qs=0,Zn=1,Yi=2,Zr=0,fl=1,vv=2,_v=3,xv=4,vb=5,br=100,_b=101,xb=102,Sb=103,Mb=104,yb=200,Eb=201,Tb=202,bb=203,kM=204,XM=205,Ab=206,Rb=207,Cb=208,wb=209,Nb=210,Db=211,Lb=212,Ub=213,Ob=214,jd=0,$d=1,tp=2,Nl=3,ep=4,np=5,ip=6,ap=7,WM=0,zb=1,Pb=2,Sa=0,qM=1,YM=2,ZM=3,Jm=4,KM=5,QM=6,JM=7,jM=300,co=301,Dl=302,lh=303,uh=304,Xc=1e3,va=1001,sp=1002,xn=1003,Ib=1004,gu=1005,qn=1006,ch=1007,ts=1008,ii=1009,$M=1010,ty=1011,Ll=1012,jm=1013,ia=1014,Oi=1015,aa=1016,$m=1017,t0=1018,fo=1020,ey=35902,ny=35899,iy=1021,ay=1022,ji=1023,_s=1026,es=1027,e0=1028,n0=1029,Js=1030,i0=1031,a0=1033,uc=33776,cc=33777,fc=33778,hc=33779,rp=35840,op=35841,lp=35842,up=35843,cp=36196,fp=37492,hp=37496,dp=37488,pp=37489,Wc=37490,mp=37491,gp=37808,vp=37809,_p=37810,xp=37811,Sp=37812,Mp=37813,yp=37814,Ep=37815,Tp=37816,bp=37817,Ap=37818,Rp=37819,Cp=37820,wp=37821,Np=36492,Dp=36494,Lp=36495,Up=36283,Op=36284,qc=36285,zp=36286,Bb=3200,Pp=0,Fb=1,Ya="",wn="srgb",Yc="srgb-linear",Zc="linear",ge="srgb",fh=7680,Hb=519,Gb=512,Vb=513,kb=514,sy=515,Xb=516,Wb=517,ry=518,oy=519,qb=35044,Sv="300 es",zi=2e3,Ul=2001;function Yb(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Kc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Zb(){const e=Kc("canvas");return e.style.display="block",e}const Mv={};function yv(...e){const t="THREE."+e.shift();console.log(t,...e)}function ly(e){const t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function It(...e){e=ly(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function fe(...e){e=ly(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dc(...e){const t=e.join(" ");t in Mv||(Mv[t]=!0,It(...e))}function Kb(e,t,n){return new Promise(function(i,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Qb={[jd]:jd,[tp]:ip,[ep]:ep,[Nl]:np,[$d]:$d,[ip]:tp,[ap]:ap,[np]:Nl};class ar{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const a=i[t];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hh=Math.PI/180,Ip=180/Math.PI;function Yl(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[e&255]+An[e>>8&255]+An[e>>16&255]+An[e>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[n&63|128]+An[n>>8&255]+"-"+An[n>>16&255]+An[n>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function Jb(e,t){return(e%t+t)%t}function dh(e,t,n){return(1-n)*e+n*t}function jb(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function s0(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $b(e,t){if(t.constructor===Float32Array)return e;const n=s0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function tA(e,t){if(t.constructor===Float32Array)return e;const n=s0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}const d0=class d0{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};d0.prototype.isVector2=!0;let ae=d0;class Eo{constructor(t=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=a}static slerpFlat(t,n,i,a,s,r,o){let l=i[a+0],u=i[a+1],h=i[a+2],p=i[a+3],f=s[r+0],d=s[r+1],_=s[r+2],M=s[r+3];if(p!==M||l!==f||u!==d||h!==_){let g=l*f+u*d+h*_+p*M;g<0&&(f=-f,d=-d,_=-_,M=-M,g=-g);let c=1-o;if(g<.9995){const m=Math.acos(g),S=Math.sin(m);c=Math.sin(c*m)/S,o=Math.sin(o*m)/S,l=l*c+f*o,u=u*c+d*o,h=h*c+_*o,p=p*c+M*o}else{l=l*c+f*o,u=u*c+d*o,h=h*c+_*o,p=p*c+M*o;const m=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=m,u*=m,h*=m,p*=m}}t[n]=l,t[n+1]=u,t[n+2]=h,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,a,s,r){const o=i[a],l=i[a+1],u=i[a+2],h=i[a+3],p=s[r],f=s[r+1],d=s[r+2],_=s[r+3];return t[n]=o*_+h*p+l*d-u*f,t[n+1]=l*_+h*f+u*p-o*d,t[n+2]=u*_+h*d+o*f-l*p,t[n+3]=h*_-o*p-l*f-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,a){return this._x=t,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(a/2),p=o(s/2),f=l(i/2),d=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=f*h*p+u*d*_,this._y=u*d*p-f*h*_,this._z=u*h*_+f*d*p,this._w=u*h*p-f*d*_;break;case"YXZ":this._x=f*h*p+u*d*_,this._y=u*d*p-f*h*_,this._z=u*h*_-f*d*p,this._w=u*h*p+f*d*_;break;case"ZXY":this._x=f*h*p-u*d*_,this._y=u*d*p+f*h*_,this._z=u*h*_+f*d*p,this._w=u*h*p-f*d*_;break;case"ZYX":this._x=f*h*p-u*d*_,this._y=u*d*p+f*h*_,this._z=u*h*_-f*d*p,this._w=u*h*p+f*d*_;break;case"YZX":this._x=f*h*p+u*d*_,this._y=u*d*p+f*h*_,this._z=u*h*_-f*d*p,this._w=u*h*p-f*d*_;break;case"XZY":this._x=f*h*p-u*d*_,this._y=u*d*p-f*h*_,this._z=u*h*_+f*d*p,this._w=u*h*p+f*d*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],u=n[2],h=n[6],p=n[10],f=i+o+p;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-u)*d,this._z=(r-a)*d}else if(i>o&&i>p){const d=2*Math.sqrt(1+i-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(a+r)/d,this._z=(s+u)/d}else if(o>p){const d=2*Math.sqrt(1+o-i-p);this._w=(s-u)/d,this._x=(a+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+p-i-o);this._w=(r-a)/d,this._x=(s+u)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,a=t._y,s=t._z,r=t._w,o=n._x,l=n._y,u=n._z,h=n._w;return this._x=i*h+r*o+a*u-s*l,this._y=a*h+r*l+s*o-i*u,this._z=s*h+r*u+i*l-a*o,this._w=r*h-i*o-a*l-s*u,this._onChangeCallback(),this}slerp(t,n){let i=t._x,a=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-n;if(o<.9995){const u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,n=Math.sin(n*u)/h,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const p0=class p0{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ev.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ev.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const n=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,u=2*(r*a-o*i),h=2*(o*n-s*a),p=2*(s*i-r*n);return this.x=n+l*u+r*p-o*h,this.y=i+l*h+o*u-s*p,this.z=a+l*p+s*h-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,a=t.y,s=t.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ph.copy(this).projectOnVector(t),this.sub(ph)}reflect(t){return this.sub(ph.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};p0.prototype.isVector3=!0;let q=p0;const ph=new q,Ev=new Eo,m0=class m0{constructor(t,n,i,a,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,u)}set(t,n,i,a,s,r,o,l,u){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],u=i[1],h=i[4],p=i[7],f=i[2],d=i[5],_=i[8],M=a[0],g=a[3],c=a[6],m=a[1],S=a[4],x=a[7],b=a[2],A=a[5],v=a[8];return s[0]=r*M+o*m+l*b,s[3]=r*g+o*S+l*A,s[6]=r*c+o*x+l*v,s[1]=u*M+h*m+p*b,s[4]=u*g+h*S+p*A,s[7]=u*c+h*x+p*v,s[2]=f*M+d*m+_*b,s[5]=f*g+d*S+_*A,s[8]=f*c+d*x+_*v,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],u=t[7],h=t[8];return n*r*h-n*o*u-i*s*h+i*o*l+a*s*u-a*r*l}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],u=t[7],h=t[8],p=h*r-o*u,f=o*l-h*s,d=u*s-r*l,_=n*p+i*f+a*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=p*M,t[1]=(a*u-h*i)*M,t[2]=(o*i-a*r)*M,t[3]=f*M,t[4]=(h*n-a*l)*M,t[5]=(a*s-o*n)*M,t[6]=d*M,t[7]=(i*l-u*n)*M,t[8]=(r*n-i*s)*M,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,s,r,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*r+u*o)+r+t,-a*u,a*l,-a*(-u*r+l*o)+o+n,0,0,1),this}scale(t,n){return dc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mh.makeScale(t,n)),this}rotate(t){return dc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mh.makeRotation(-t)),this}translate(t,n){return dc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};m0.prototype.isMatrix3=!0;let Gt=m0;const mh=new Gt,Tv=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bv=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eA(){const e={enabled:!0,workingColorSpace:Yc,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ge&&(a.r=Ma(a.r),a.g=Ma(a.g),a.b=Ma(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(a.r=Kr(a.r),a.g=Kr(a.g),a.b=Kr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ya?Zc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Yc]:{primaries:t,whitePoint:i,transfer:Zc,toXYZ:Tv,fromXYZ:bv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Tv,fromXYZ:bv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),e}const se=eA();function Ma(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Kr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let lr;class nA{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=Kc("canvas")),lr.width=t.width,lr.height=t.height;const a=lr.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=lr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Kc("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Ma(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ma(n[i]/255)*255):n[i]=Ma(n[i]);return{data:n,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let iA=0;class r0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iA++}),this.uuid=Yl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(gh(a[r].image)):s.push(gh(a[r]))}else s=gh(a);i.url=s}return n||(t.images[this.uuid]=i),i}}function gh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?nA.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}let aA=0;const vh=new q;class Dn extends ar{constructor(t=Dn.DEFAULT_IMAGE,n=Dn.DEFAULT_MAPPING,i=va,a=va,s=qn,r=ts,o=ji,l=ii,u=Dn.DEFAULT_ANISOTROPY,h=Ya){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aA++}),this.uuid=Yl(),this.name="",this.source=new r0(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){It(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){It(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jM)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xc:t.x=t.x-Math.floor(t.x);break;case va:t.x=t.x<0?0:1;break;case sp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xc:t.y=t.y-Math.floor(t.y);break;case va:t.y=t.y<0?0:1;break;case sp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=jM;Dn.DEFAULT_ANISOTROPY=1;const g0=class g0{constructor(t=0,n=0,i=0,a=1){this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,s;const l=t.elements,u=l[0],h=l[4],p=l[8],f=l[1],d=l[5],_=l[9],M=l[2],g=l[6],c=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+M)<.1&&Math.abs(_+g)<.1&&Math.abs(u+d+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(u+1)/2,x=(d+1)/2,b=(c+1)/2,A=(h+f)/4,v=(p+M)/4,T=(_+g)/4;return S>x&&S>b?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=A/i,s=v/i):x>b?x<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),i=A/a,s=T/a):b<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(b),i=v/s,a=T/s),this.set(i,a,s,n),this}let m=Math.sqrt((g-_)*(g-_)+(p-M)*(p-M)+(f-h)*(f-h));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(p-M)/m,this.z=(f-h)/m,this.w=Math.acos((u+d+c-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};g0.prototype.isVector4=!0;let He=g0;class sA extends ar{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new He(0,0,t,n),this.scissorTest=!1,this.viewport=new He(0,0,t,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Dn({width:t,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},t.textures[n].image);this.textures[n].source=new r0(a)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ea extends sA{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class uy extends Dn{constructor(t=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=xn,this.minFilter=xn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rA extends Dn{constructor(t=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=xn,this.minFilter=xn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const $c=class $c{constructor(t,n,i,a,s,r,o,l,u,h,p,f,d,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,u,h,p,f,d,_,M,g)}set(t,n,i,a,s,r,o,l,u,h,p,f,d,_,M,g){const c=this.elements;return c[0]=t,c[4]=n,c[8]=i,c[12]=a,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=h,c[10]=p,c[14]=f,c[3]=d,c[7]=_,c[11]=M,c[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $c().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,i=t.elements,a=1/ur.setFromMatrixColumn(t,0).length(),s=1/ur.setFromMatrixColumn(t,1).length(),r=1/ur.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),u=Math.sin(a),h=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){const f=r*h,d=r*p,_=o*h,M=o*p;n[0]=l*h,n[4]=-l*p,n[8]=u,n[1]=d+_*u,n[5]=f-M*u,n[9]=-o*l,n[2]=M-f*u,n[6]=_+d*u,n[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*p,_=u*h,M=u*p;n[0]=f+M*o,n[4]=_*o-d,n[8]=r*u,n[1]=r*p,n[5]=r*h,n[9]=-o,n[2]=d*o-_,n[6]=M+f*o,n[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*p,_=u*h,M=u*p;n[0]=f-M*o,n[4]=-r*p,n[8]=_+d*o,n[1]=d+_*o,n[5]=r*h,n[9]=M-f*o,n[2]=-r*u,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*p,_=o*h,M=o*p;n[0]=l*h,n[4]=_*u-d,n[8]=f*u+M,n[1]=l*p,n[5]=M*u+f,n[9]=d*u-_,n[2]=-u,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*u,_=o*l,M=o*u;n[0]=l*h,n[4]=M-f*p,n[8]=_*p+d,n[1]=p,n[5]=r*h,n[9]=-o*h,n[2]=-u*h,n[6]=d*p+_,n[10]=f-M*p}else if(t.order==="XZY"){const f=r*l,d=r*u,_=o*l,M=o*u;n[0]=l*h,n[4]=-p,n[8]=u*h,n[1]=f*p+M,n[5]=r*h,n[9]=d*p-_,n[2]=_*p-d,n[6]=o*h,n[10]=M*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(oA,t,lA)}lookAt(t,n,i){const a=this.elements;return Jn.subVectors(t,n),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Pa.crossVectors(i,Jn),Pa.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Pa.crossVectors(i,Jn)),Pa.normalize(),vu.crossVectors(Jn,Pa),a[0]=Pa.x,a[4]=vu.x,a[8]=Jn.x,a[1]=Pa.y,a[5]=vu.y,a[9]=Jn.y,a[2]=Pa.z,a[6]=vu.z,a[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],u=i[12],h=i[1],p=i[5],f=i[9],d=i[13],_=i[2],M=i[6],g=i[10],c=i[14],m=i[3],S=i[7],x=i[11],b=i[15],A=a[0],v=a[4],T=a[8],L=a[12],C=a[1],D=a[5],I=a[9],k=a[13],w=a[2],B=a[6],O=a[10],z=a[14],Y=a[3],V=a[7],K=a[11],at=a[15];return s[0]=r*A+o*C+l*w+u*Y,s[4]=r*v+o*D+l*B+u*V,s[8]=r*T+o*I+l*O+u*K,s[12]=r*L+o*k+l*z+u*at,s[1]=h*A+p*C+f*w+d*Y,s[5]=h*v+p*D+f*B+d*V,s[9]=h*T+p*I+f*O+d*K,s[13]=h*L+p*k+f*z+d*at,s[2]=_*A+M*C+g*w+c*Y,s[6]=_*v+M*D+g*B+c*V,s[10]=_*T+M*I+g*O+c*K,s[14]=_*L+M*k+g*z+c*at,s[3]=m*A+S*C+x*w+b*Y,s[7]=m*v+S*D+x*B+b*V,s[11]=m*T+S*I+x*O+b*K,s[15]=m*L+S*k+x*z+b*at,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],u=t[13],h=t[2],p=t[6],f=t[10],d=t[14],_=t[3],M=t[7],g=t[11],c=t[15],m=l*d-u*f,S=o*d-u*p,x=o*f-l*p,b=r*d-u*h,A=r*f-l*h,v=r*p-o*h;return n*(M*m-g*S+c*x)-i*(_*m-g*b+c*A)+a*(_*S-M*b+c*v)-s*(_*x-M*A+g*v)}determinantAffine(){const t=this.elements,n=t[0],i=t[4],a=t[8],s=t[1],r=t[5],o=t[9],l=t[2],u=t[6],h=t[10];return n*(r*h-o*u)-i*(s*h-o*l)+a*(s*u-r*l)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],u=t[7],h=t[8],p=t[9],f=t[10],d=t[11],_=t[12],M=t[13],g=t[14],c=t[15],m=n*o-i*r,S=n*l-a*r,x=n*u-s*r,b=i*l-a*o,A=i*u-s*o,v=a*u-s*l,T=h*M-p*_,L=h*g-f*_,C=h*c-d*_,D=p*g-f*M,I=p*c-d*M,k=f*c-d*g,w=m*k-S*I+x*D+b*C-A*L+v*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/w;return t[0]=(o*k-l*I+u*D)*B,t[1]=(a*I-i*k-s*D)*B,t[2]=(M*v-g*A+c*b)*B,t[3]=(f*A-p*v-d*b)*B,t[4]=(l*C-r*k-u*L)*B,t[5]=(n*k-a*C+s*L)*B,t[6]=(g*x-_*v-c*S)*B,t[7]=(h*v-f*x+d*S)*B,t[8]=(r*I-o*C+u*T)*B,t[9]=(i*C-n*I-s*T)*B,t[10]=(_*A-M*x+c*m)*B,t[11]=(p*x-h*A-d*m)*B,t[12]=(o*L-r*D-l*T)*B,t[13]=(n*D-i*L+a*T)*B,t[14]=(M*S-_*b-g*m)*B,t[15]=(h*b-p*S+f*m)*B,this}scale(t){const n=this.elements,i=t.x,a=t.y,s=t.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=t.x,o=t.y,l=t.z,u=s*r,h=s*o;return this.set(u*r+i,u*o-a*l,u*l+a*o,0,u*o+a*l,h*o+i,h*l-a*r,0,u*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){const a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,u=s+s,h=r+r,p=o+o,f=s*u,d=s*h,_=s*p,M=r*h,g=r*p,c=o*p,m=l*u,S=l*h,x=l*p,b=i.x,A=i.y,v=i.z;return a[0]=(1-(M+c))*b,a[1]=(d+x)*b,a[2]=(_-S)*b,a[3]=0,a[4]=(d-x)*A,a[5]=(1-(f+c))*A,a[6]=(g+m)*A,a[7]=0,a[8]=(_+S)*v,a[9]=(g-m)*v,a[10]=(1-(f+M))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){const a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=ur.set(a[0],a[1],a[2]).length();const o=ur.set(a[4],a[5],a[6]).length(),l=ur.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Ai.copy(this);const u=1/r,h=1/o,p=1/l;return Ai.elements[0]*=u,Ai.elements[1]*=u,Ai.elements[2]*=u,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=p,Ai.elements[9]*=p,Ai.elements[10]*=p,n.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,a,s,r,o=zi,l=!1){const u=this.elements,h=2*s/(n-t),p=2*s/(i-a),f=(n+t)/(n-t),d=(i+a)/(i-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===zi)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===Ul)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,a,s,r,o=zi,l=!1){const u=this.elements,h=2/(n-t),p=2/(i-a),f=-(n+t)/(n-t),d=-(i+a)/(i-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===zi)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===Ul)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};$c.prototype.isMatrix4=!0;let ye=$c;const ur=new q,Ai=new ye,oA=new q(0,0,0),lA=new q(1,1,1),Pa=new q,vu=new q,Jn=new q,Av=new ye,Rv=new Eo;class xs{constructor(t=0,n=0,i=0,a=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],u=a[5],h=a[9],p=a[2],f=a[6],d=a[10];switch(n){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Av.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Av,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Rv.setFromEuler(this),this.setFromQuaternion(Rv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class cy{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uA=0;const Cv=new q,cr=new Eo,ca=new ye,_u=new q,Oo=new q,cA=new q,fA=new Eo,wv=new q(1,0,0),Nv=new q(0,1,0),Dv=new q(0,0,1),Lv={type:"added"},hA={type:"removed"},fr={type:"childadded",child:null},_h={type:"childremoved",child:null};class Te extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uA++}),this.uuid=Yl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new q,n=new xs,i=new Eo,a=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ye},normalMatrix:{value:new Gt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return cr.setFromAxisAngle(t,n),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,n){return cr.setFromAxisAngle(t,n),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(wv,t)}rotateY(t){return this.rotateOnAxis(Nv,t)}rotateZ(t){return this.rotateOnAxis(Dv,t)}translateOnAxis(t,n){return Cv.copy(t).applyQuaternion(this.quaternion),this.position.add(Cv.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(wv,t)}translateY(t){return this.translateOnAxis(Nv,t)}translateZ(t){return this.translateOnAxis(Dv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ca.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?_u.copy(t):_u.set(t,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ca.lookAt(Oo,_u,this.up):ca.lookAt(_u,Oo,this.up),this.quaternion.setFromRotationMatrix(ca),a&&(ca.extractRotation(a.matrixWorld),cr.setFromRotationMatrix(ca),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lv),fr.child=t,this.dispatchEvent(fr),fr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(hA),_h.child=t,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lv),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,cA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,fA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,i=t.y,a=t.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const p=l[u];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(n){const o=r(t.geometries),l=r(t.materials),u=r(t.textures),h=r(t.images),p=r(t.shapes),f=r(t.skeletons),d=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=a,i;function r(o){const l=[];for(const u in o){const h=o[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Te.DEFAULT_UP=new q(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Zo extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dA={type:"move"};class xh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const M of t.hand.values()){const g=n.getJointPose(M,i),c=this._getHandJoint(u,M);g!==null&&(c.matrix.fromArray(g.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=g.radius),c.visible=g!==null}const h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,_=.005;u.inputState.pinching&&f>d+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=d-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=n.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dA)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Zo;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const fy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ia={h:0,s:0,l:0},xu={h:0,s:0,l:0};function Sh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Xt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,n),this}setRGB(t,n,i,a=se.workingColorSpace){return this.r=t,this.g=n,this.b=i,se.colorSpaceToWorking(this,a),this}setHSL(t,n,i,a=se.workingColorSpace){if(t=Jb(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Sh(r,s,t+1/3),this.g=Sh(r,s,t),this.b=Sh(r,s,t-1/3)}return se.colorSpaceToWorking(this,a),this}setStyle(t,n=wn){function i(s){s!==void 0&&parseFloat(s)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:It("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=wn){const i=fy[t.toLowerCase()];return i!==void 0?this.setHex(i,n):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return se.workingToColorSpace(Rn.copy(this),t),Math.round(re(Rn.r*255,0,255))*65536+Math.round(re(Rn.g*255,0,255))*256+Math.round(re(Rn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=se.workingColorSpace){se.workingToColorSpace(Rn.copy(this),n);const i=Rn.r,a=Rn.g,s=Rn.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,u;const h=(o+r)/2;if(o===r)l=0,u=0;else{const p=r-o;switch(u=h<=.5?p/(r+o):p/(2-r-o),r){case i:l=(a-s)/p+(a<s?6:0);break;case a:l=(s-i)/p+2;break;case s:l=(i-a)/p+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,n=se.workingColorSpace){return se.workingToColorSpace(Rn.copy(this),n),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=wn){se.workingToColorSpace(Rn.copy(this),t);const n=Rn.r,i=Rn.g,a=Rn.b;return t!==wn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,n,i){return this.getHSL(Ia),this.setHSL(Ia.h+t,Ia.s+n,Ia.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ia),t.getHSL(xu);const i=dh(Ia.h,xu.h,n),a=dh(Ia.s,xu.s,n),s=dh(Ia.l,xu.l,n);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Xt;Xt.NAMES=fy;class o0{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=n,this.far=i}clone(){return new o0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class pA extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ri=new q,fa=new q,Mh=new q,ha=new q,hr=new q,dr=new q,Uv=new q,yh=new q,Eh=new q,Th=new q,bh=new He,Ah=new He,Rh=new He;class Li{constructor(t=new q,n=new q,i=new q){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),Ri.subVectors(t,n),a.cross(Ri);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,n,i,a,s){Ri.subVectors(a,n),fa.subVectors(i,n),Mh.subVectors(t,n);const r=Ri.dot(Ri),o=Ri.dot(fa),l=Ri.dot(Mh),u=fa.dot(fa),h=fa.dot(Mh),p=r*u-o*o;if(p===0)return s.set(0,0,0),null;const f=1/p,d=(u*l-o*h)*f,_=(r*h-o*l)*f;return s.set(1-d-_,_,d)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,ha)===null?!1:ha.x>=0&&ha.y>=0&&ha.x+ha.y<=1}static getInterpolation(t,n,i,a,s,r,o,l){return this.getBarycoord(t,n,i,a,ha)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ha.x),l.addScaledVector(r,ha.y),l.addScaledVector(o,ha.z),l)}static getInterpolatedAttribute(t,n,i,a,s,r){return bh.setScalar(0),Ah.setScalar(0),Rh.setScalar(0),bh.fromBufferAttribute(t,n),Ah.fromBufferAttribute(t,i),Rh.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(bh,s.x),r.addScaledVector(Ah,s.y),r.addScaledVector(Rh,s.z),r}static isFrontFacing(t,n,i,a){return Ri.subVectors(i,n),fa.subVectors(t,n),Ri.cross(fa).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),Ri.cross(fa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Li.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,s){return Li.getInterpolation(t,this.a,this.b,this.c,n,i,a,s)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,a=this.b,s=this.c;let r,o;hr.subVectors(a,i),dr.subVectors(s,i),yh.subVectors(t,i);const l=hr.dot(yh),u=dr.dot(yh);if(l<=0&&u<=0)return n.copy(i);Eh.subVectors(t,a);const h=hr.dot(Eh),p=dr.dot(Eh);if(h>=0&&p<=h)return n.copy(a);const f=l*p-h*u;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),n.copy(i).addScaledVector(hr,r);Th.subVectors(t,s);const d=hr.dot(Th),_=dr.dot(Th);if(_>=0&&d<=_)return n.copy(s);const M=d*u-l*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),n.copy(i).addScaledVector(dr,o);const g=h*_-d*p;if(g<=0&&p-h>=0&&d-_>=0)return Uv.subVectors(s,a),o=(p-h)/(p-h+(d-_)),n.copy(a).addScaledVector(Uv,o);const c=1/(g+M+f);return r=M*c,o=f*c,n.copy(i).addScaledVector(hr,r).addScaledVector(dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class sr{constructor(t=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ci.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ci.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Ci.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ci):Ci.fromBufferAttribute(s,r),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Su.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Su.copy(i.boundingBox)),Su.applyMatrix4(t.matrixWorld),this.union(Su)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zo),Mu.subVectors(this.max,zo),pr.subVectors(t.a,zo),mr.subVectors(t.b,zo),gr.subVectors(t.c,zo),Ba.subVectors(mr,pr),Fa.subVectors(gr,mr),Rs.subVectors(pr,gr);let n=[0,-Ba.z,Ba.y,0,-Fa.z,Fa.y,0,-Rs.z,Rs.y,Ba.z,0,-Ba.x,Fa.z,0,-Fa.x,Rs.z,0,-Rs.x,-Ba.y,Ba.x,0,-Fa.y,Fa.x,0,-Rs.y,Rs.x,0];return!Ch(n,pr,mr,gr,Mu)||(n=[1,0,0,0,1,0,0,0,1],!Ch(n,pr,mr,gr,Mu))?!1:(yu.crossVectors(Ba,Fa),n=[yu.x,yu.y,yu.z],Ch(n,pr,mr,gr,Mu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const da=[new q,new q,new q,new q,new q,new q,new q,new q],Ci=new q,Su=new sr,pr=new q,mr=new q,gr=new q,Ba=new q,Fa=new q,Rs=new q,zo=new q,Mu=new q,yu=new q,Cs=new q;function Ch(e,t,n,i,a){for(let s=0,r=e.length-3;s<=r;s+=3){Cs.fromArray(e,s);const o=a.x*Math.abs(Cs.x)+a.y*Math.abs(Cs.y)+a.z*Math.abs(Cs.z),l=t.dot(Cs),u=n.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}const Ye=new q,Eu=new ae;let mA=0;class hs extends ar{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mA++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=qb,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?s0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=n.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Eu.fromBufferAttribute(this,n),Eu.applyMatrix3(t),this.setXY(n,Eu.x,Eu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.applyMatrix3(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.applyMatrix4(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.applyNormalMatrix(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ye.fromBufferAttribute(this,n),Ye.transformDirection(t),this.setXYZ(n,Ye.x,Ye.y,Ye.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,n,i,a,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):$b(t,this.array)}_normalize(t){const n=this._normalizationScale;return n!==void 0?Math.round(t*n):tA(t,this.array)}}class hy extends hs{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class dy extends hs{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class We extends hs{constructor(t,n,i){super(new Float32Array(t),n,i)}}const gA=new sr,Po=new q,wh=new q;class To{constructor(t=new q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):gA.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);const n=Po.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Po,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(wh)),this.expandByPoint(Po.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let vA=0;const hi=new ye,Nh=new Te,vr=new q,jn=new sr,Io=new sr,on=new q;class Ei extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vA++}),this.uuid=Yl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yb(t)?dy:hy)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Gt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,n,i){return hi.makeTranslation(t,n,i),this.applyMatrix4(hi),this}scale(t,n,i){return hi.makeScale(t,n,i),this.applyMatrix4(hi),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new We(i,3))}else{const i=Math.min(t.length,n.count);for(let a=0;a<i;a++){const s=t[a];n.setXYZ(a,s.x,s.y,s.z||0)}t.length>n.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){const o=n[s];Io.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(jn.min,Io.min),jn.expandByPoint(on),on.addVectors(jn.max,Io.max),jn.expandByPoint(on)):(jn.expandByPoint(Io.min),jn.expandByPoint(Io.max))}jn.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)on.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared(on));if(n)for(let s=0,r=n.length;s<r;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)on.fromBufferAttribute(o,u),l&&(vr.fromBufferAttribute(t,u),on.add(vr)),a=Math.max(a,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new hs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],u=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new q,l[L]=new q;const h=new q,p=new q,f=new q,d=new ae,_=new ae,M=new ae,g=new q,c=new q;function m(L,C,D){u[L]=u[C]=u[D]=1,h.fromBufferAttribute(i,L),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,D),d.fromBufferAttribute(s,L),_.fromBufferAttribute(s,C),M.fromBufferAttribute(s,D),p.sub(h),f.sub(h),_.sub(d),M.sub(d);const I=1/(_.x*M.y-M.x*_.y);isFinite(I)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(I),c.copy(f).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(I),o[L].add(g),o[C].add(g),o[D].add(g),l[L].add(c),l[C].add(c),l[D].add(c))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,C=S.length;L<C;++L){const D=S[L],I=D.start,k=D.count;for(let w=I,B=I+k;w<B;w+=3)m(t.getX(w+0),t.getX(w+1),t.getX(w+2))}const x=new q,b=new q,A=new q,v=new q;function T(L){A.fromBufferAttribute(a,L),v.copy(A);const C=o[L];x.copy(C),x.sub(A.multiplyScalar(A.dot(C))).normalize(),b.crossVectors(v,C);const I=b.dot(l[L])<0?-1:1;r.setXYZW(L,x.x,x.y,x.z,I)}for(let L=0,C=i.count;L<C;++L)u[L]&&T(L);this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new hs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const a=new q,s=new q,r=new q,o=new q,l=new q,u=new q,h=new q,p=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);a.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,g),o.add(h),l.add(h),u.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,d=n.count;f<d;f+=3)a.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){const u=o.array,h=o.itemSize,p=o.normalized,f=new u.constructor(l.length*h);let d=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let c=0;c<h;c++)f[_++]=u[d++]}return new hs(f,h,p)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ei,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],u=t(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let h=0,p=u.length;h<p;h++){const f=u[h],d=t(f,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const u=r[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let p=0,f=u.length;p<f;p++){const d=u[p];h.push(d.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const a=t.attributes;for(const u in a){const h=a[u];this.setAttribute(u,h.clone(n))}const s=t.morphAttributes;for(const u in s){const h=[],p=s[u];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,h=r.length;u<h;u++){const p=r[u];this.addGroup(p.start,p.count,p.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dh=new q,_A=new q,xA=new Gt;class Wa{constructor(t=new q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,a){return this.normal.set(t,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const a=Dh.subVectors(i,n).cross(_A.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){const a=t.delta(Dh),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(a,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||xA.getNormalMatrix(t),a=this.coplanarPoint(Dh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let SA=0;class bo extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SA++}),this.uuid=Yl(),this.name="",this.type="Material",this.blending=fl,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kM,this.blendDst=XM,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Nl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fh,this.stencilZFail=fh,this.stencilZPass=fh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){It(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){It(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(n){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wa().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const pa=new q,Lh=new q,Tu=new q,bu=new q;class py{constructor(t=new q,n=new q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pa)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=pa.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(pa.copy(this.origin).addScaledVector(this.direction,n),pa.distanceToSquared(t))}distanceSqToSegment(t,n,i,a){Lh.copy(t).add(n).multiplyScalar(.5),Tu.copy(n).sub(t).normalize(),bu.copy(this.origin).sub(Lh);const s=t.distanceTo(n)*.5,r=-this.direction.dot(Tu),o=bu.dot(this.direction),l=-bu.dot(Tu),u=bu.lengthSq(),h=Math.abs(1-r*r);let p,f,d,_;if(h>0)if(p=r*l-o,f=r*o-l,_=s*h,p>=0)if(f>=-_)if(f<=_){const M=1/h;p*=M,f*=M,d=p*(p+r*f+2*o)+f*(r*p+f+2*l)+u}else f=s,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+u;else f=-s,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+u;else f<=-_?(p=Math.max(0,-(-r*s+o)),f=p>0?-s:Math.min(Math.max(-s,-l),s),d=-p*p+f*(f+2*l)+u):f<=_?(p=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+u):(p=Math.max(0,-(r*s+o)),f=p>0?s:Math.min(Math.max(-s,-l),s),d=-p*p+f*(f+2*l)+u);else f=r>0?-s:s,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(Lh).addScaledVector(Tu,f),d}intersectSphere(t,n){if(t.radius<0)return null;pa.subVectors(t.center,this.origin);const i=pa.dot(this.direction),a=pa.dot(pa)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,a,s,r,o,l;const u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(i=(t.min.x-f.x)*u,a=(t.max.x-f.x)*u):(i=(t.max.x-f.x)*u,a=(t.min.x-f.x)*u),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(t){return this.intersectBox(t,pa)!==null}intersectTriangle(t,n,i,a,s){const r=this.origin,o=this.direction,l=o.x,u=o.y,h=o.z,p=t.x-r.x,f=t.y-r.y,d=t.z-r.z,_=n.x-r.x,M=n.y-r.y,g=n.z-r.z,c=i.x-r.x,m=i.y-r.y,S=i.z-r.z,x=Math.abs(l),b=Math.abs(u),A=Math.abs(h);let v,T,L,C,D,I,k,w,B,O,z,Y;if(x>=b&&x>=A?(L=l,I=p,B=_,Y=c,l>=0?(v=u,T=h,C=f,D=d,k=M,w=g,O=m,z=S):(v=h,T=u,C=d,D=f,k=g,w=M,O=S,z=m)):b>=A?(L=u,I=f,B=M,Y=m,u>=0?(v=h,T=l,C=d,D=p,k=g,w=_,O=S,z=c):(v=l,T=h,C=p,D=d,k=_,w=g,O=c,z=S)):(L=h,I=d,B=g,Y=S,h>=0?(v=l,T=u,C=p,D=f,k=_,w=M,O=c,z=m):(v=u,T=l,C=f,D=p,k=M,w=_,O=m,z=c)),L===0)return null;const V=v/L,K=T/L,at=1/L,Tt=C-V*I,zt=D-K*I,Q=k-V*B,tt=w-K*B,st=O-V*Y,bt=z-K*Y,rt=st*tt-bt*Q,At=Tt*bt-zt*st,Ht=Q*zt-tt*Tt;if(a){if(rt<0||At<0||Ht<0)return null}else if((rt<0||At<0||Ht<0)&&(rt>0||At>0||Ht>0))return null;const F=rt+At+Ht;if(F===0)return null;const ut=at*(rt*I+At*B+Ht*Y);return(F>0?ut<0:ut>0)?null:this.at(ut/F,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bp extends bo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=WM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ov=new ye,ws=new py,Au=new To,zv=new q,Ru=new q,Cu=new q,wu=new q,Uh=new q,Nu=new q,Pv=new q,Du=new q;class Be extends Te{constructor(t=new Ei,n=new Bp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){Nu.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const h=o[l],p=s[l];h!==0&&(Uh.fromBufferAttribute(p,t),r?Nu.addScaledVector(Uh,h):Nu.addScaledVector(Uh.sub(n),h))}n.add(Nu)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Au.copy(i.boundingSphere),Au.applyMatrix4(s),ws.copy(t.ray).recast(t.near),!(Au.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Au,zv)===null||ws.origin.distanceToSquared(zv)>(t.far-t.near)**2))&&(Ov.copy(s).invert(),ws.copy(t.ray).applyMatrix4(Ov),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ws)))}_computeIntersections(t,n,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=f.length;_<M;_++){const g=f[_],c=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,b=S;x<b;x+=3){const A=o.getX(x),v=o.getX(x+1),T=o.getX(x+2);a=Lu(this,c,t,i,u,h,p,A,v,T),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=_,c=M;g<c;g+=3){const m=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);a=Lu(this,r,t,i,u,h,p,m,S,x),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=f.length;_<M;_++){const g=f[_],c=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,b=S;x<b;x+=3){const A=x,v=x+1,T=x+2;a=Lu(this,c,t,i,u,h,p,A,v,T),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=_,c=M;g<c;g+=3){const m=g,S=g+1,x=g+2;a=Lu(this,r,t,i,u,h,p,m,S,x),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}}}function MA(e,t,n,i,a,s,r,o){let l;if(t.side===Zn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===Qs,o),l===null)return null;Du.copy(o),Du.applyMatrix4(e.matrixWorld);const u=n.ray.origin.distanceTo(Du);return u<n.near||u>n.far?null:{distance:u,point:Du.clone(),object:e}}function Lu(e,t,n,i,a,s,r,o,l,u){e.getVertexPosition(o,Ru),e.getVertexPosition(l,Cu),e.getVertexPosition(u,wu);const h=MA(e,t,n,i,Ru,Cu,wu,Pv);if(h){const p=new q;Li.getBarycoord(Pv,Ru,Cu,wu,p),a&&(h.uv=Li.getInterpolatedAttribute(a,o,l,u,p,new ae)),s&&(h.uv1=Li.getInterpolatedAttribute(s,o,l,u,p,new ae)),r&&(h.normal=Li.getInterpolatedAttribute(r,o,l,u,p,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c:u,normal:new q,materialIndex:0};Li.getNormal(Ru,Cu,wu,f.normal),h.face=f,h.barycoord=p}return h}class my extends Dn{constructor(t=null,n=1,i=1,a,s,r,o,l,u=xn,h=xn,p,f){super(null,r,o,l,u,h,a,s,p,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Iv extends hs{constructor(t,n,i,a=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _r=new ye,Bv=new ye,Uu=[],Fv=new sr,yA=new ye,Bo=new Be,Fo=new To;class Hv extends Be{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Iv(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,yA)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new sr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_r),Fv.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Fv)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_r),Fo.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Fo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const i=n.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(t,n){const i=this.matrixWorld,a=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),t.ray.intersectsSphere(Fo)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,_r),Bv.multiplyMatrices(i,_r),Bo.matrixWorld=Bv,Bo.raycast(t,Uu);for(let r=0,o=Uu.length;r<o;r++){const l=Uu[r];l.instanceId=s,l.object=this,n.push(l)}Uu.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Iv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){const i=n.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new my(new Float32Array(a*this.count),a,this.count,e0,Oi));const s=this.morphTexture.source.data.data;let r=0;for(let u=0;u<i.length;u++)r+=i[u];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ns=new To,EA=new ae(.5,.5),Ou=new q;class Ol{constructor(t=new Wa,n=new Wa,i=new Wa,a=new Wa,s=new Wa,r=new Wa){this.planes=[t,n,i,a,s,r]}set(t,n,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=zi,i=!1){const a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],u=s[3],h=s[4],p=s[5],f=s[6],d=s[7],_=s[8],M=s[9],g=s[10],c=s[11],m=s[12],S=s[13],x=s[14],b=s[15];if(a[0].setComponents(u-r,d-h,c-_,b-m).normalize(),a[1].setComponents(u+r,d+h,c+_,b+m).normalize(),a[2].setComponents(u+o,d+p,c+M,b+S).normalize(),a[3].setComponents(u-o,d-p,c-M,b-S).normalize(),i)a[4].setComponents(l,f,g,x).normalize(),a[5].setComponents(u-l,d-f,c-g,b-x).normalize();else if(a[4].setComponents(u-l,d-f,c-g,b-x).normalize(),n===zi)a[5].setComponents(u+l,d+f,c+g,b+x).normalize();else if(n===Ul)a[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);const n=EA.distanceTo(t.center);return Ns.radius=.7071067811865476+n,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){const n=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(Ou.x=a.normal.x>0?t.max.x:t.min.x,Ou.y=a.normal.y>0?t.max.y:t.min.y,Ou.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Ou)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Gv=new ye;class l0{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){const n=t.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];Gv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new Ol),i[a].setFromProjectionMatrix(Gv,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const n=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)n[a]===void 0&&(n[a]=new Ol),n[a].copy(i[a]);return this._count=t._count,this}clone(){return new l0().copy(this)}}class gy extends bo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qc=new q,Jc=new q,Vv=new ye,Ho=new py,zu=new To,Oh=new q,kv=new q;class TA extends Te{constructor(t=new Ei,n=new gy){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)Qc.fromBufferAttribute(n,a-1),Jc.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=Qc.distanceTo(Jc);t.setAttribute("lineDistance",new We(i,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const i=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zu.copy(i.boundingSphere),zu.applyMatrix4(a),zu.radius+=s,t.ray.intersectsSphere(zu)===!1)return;Vv.copy(a).invert(),Ho.copy(t.ray).applyMatrix4(Vv);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let M=d,g=_-1;M<g;M+=u){const c=h.getX(M),m=h.getX(M+1),S=Pu(this,t,Ho,l,c,m,M);S&&n.push(S)}if(this.isLineLoop){const M=h.getX(_-1),g=h.getX(d),c=Pu(this,t,Ho,l,M,g,_-1);c&&n.push(c)}}else{const d=Math.max(0,r.start),_=Math.min(f.count,r.start+r.count);for(let M=d,g=_-1;M<g;M+=u){const c=Pu(this,t,Ho,l,M,M+1,M);c&&n.push(c)}if(this.isLineLoop){const M=Pu(this,t,Ho,l,_-1,d,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Pu(e,t,n,i,a,s,r){const o=e.geometry.attributes.position;if(Qc.fromBufferAttribute(o,a),Jc.fromBufferAttribute(o,s),n.distanceSqToSegment(Qc,Jc,Oh,kv)>i)return;Oh.applyMatrix4(e.matrixWorld);const u=t.ray.origin.distanceTo(Oh);if(!(u<t.near||u>t.far))return{distance:u,point:kv.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}const Xv=new q,Wv=new q;class bA extends TA{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)Xv.fromBufferAttribute(n,a),Wv.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+Xv.distanceTo(Wv);t.setAttribute("lineDistance",new We(i,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vy extends Dn{constructor(t=[],n=co,i,a,s,r,o,l,u,h){super(t,n,i,a,s,r,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class u0 extends Dn{constructor(t,n,i,a,s,r,o,l,u){super(t,n,i,a,s,r,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ho extends Dn{constructor(t,n,i=ia,a,s,r,o=xn,l=xn,u,h=_s,p=1){if(h!==_s&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:p};super(f,a,s,r,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new r0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}}class _y extends ho{constructor(t,n=ia,i=co,a,s,r=xn,o=xn,l,u=_s){const h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,n,i,a,s,r,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class xy extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vi extends Ei{constructor(t=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],u=[],h=[],p=[];let f=0,d=0;_("z","y","x",-1,-1,i,n,t,r,s,0),_("z","y","x",1,-1,i,n,-t,r,s,1),_("x","z","y",1,1,t,i,n,a,r,2),_("x","z","y",1,-1,t,i,-n,a,r,3),_("x","y","z",1,-1,t,n,i,a,s,4),_("x","y","z",-1,-1,t,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(p,2));function _(M,g,c,m,S,x,b,A,v,T,L){const C=x/v,D=b/T,I=x/2,k=b/2,w=A/2,B=v+1,O=T+1;let z=0,Y=0;const V=new q;for(let K=0;K<O;K++){const at=K*D-k;for(let Tt=0;Tt<B;Tt++){const zt=Tt*C-I;V[M]=zt*m,V[g]=at*S,V[c]=w,u.push(V.x,V.y,V.z),V[M]=0,V[g]=0,V[c]=A>0?1:-1,h.push(V.x,V.y,V.z),p.push(Tt/v),p.push(1-K/T),z+=1}}for(let K=0;K<T;K++)for(let at=0;at<v;at++){const Tt=f+at+B*K,zt=f+at+B*(K+1),Q=f+(at+1)+B*(K+1),tt=f+(at+1)+B*K;l.push(Tt,zt,tt),l.push(zt,Q,tt),Y+=6}o.addGroup(d,Y,L),d+=Y,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qr extends Ei{constructor(t=1,n=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const u=this;a=Math.floor(a),s=Math.floor(s);const h=[],p=[],f=[],d=[];let _=0;const M=[],g=i/2;let c=0;m(),r===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function m(){const x=new q,b=new q;let A=0;const v=(n-t)/i;for(let T=0;T<=s;T++){const L=[],C=T/s,D=C*(n-t)+t;for(let I=0;I<=a;I++){const k=I/a,w=k*l+o,B=Math.sin(w),O=Math.cos(w);b.x=D*B,b.y=-C*i+g,b.z=D*O,p.push(b.x,b.y,b.z),x.set(B,v,O).normalize(),f.push(x.x,x.y,x.z),d.push(k,1-C),L.push(_++)}M.push(L)}for(let T=0;T<a;T++)for(let L=0;L<s;L++){const C=M[L][T],D=M[L+1][T],I=M[L+1][T+1],k=M[L][T+1];(t>0||L!==0)&&(h.push(C,D,k),A+=3),(n>0||L!==s-1)&&(h.push(D,I,k),A+=3)}u.addGroup(c,A,0),c+=A}function S(x){const b=_,A=new ae,v=new q;let T=0;const L=x===!0?t:n,C=x===!0?1:-1;for(let I=1;I<=a;I++)p.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),_++;const D=_;for(let I=0;I<=a;I++){const w=I/a*l+o,B=Math.cos(w),O=Math.sin(w);v.x=L*O,v.y=g*C,v.z=L*B,p.push(v.x,v.y,v.z),f.push(0,C,0),A.x=B*.5+.5,A.y=O*.5*C+.5,d.push(A.x,A.y),_++}for(let I=0;I<a;I++){const k=b+I,w=D+I;x===!0?h.push(w,w+1,k):h.push(w+1,w,k),T+=3}u.addGroup(c,T,x===!0?1:2),c+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ya extends Ei{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};const s=t/2,r=n/2,o=Math.floor(i),l=Math.floor(a),u=o+1,h=l+1,p=t/o,f=n/l,d=[],_=[],M=[],g=[];for(let c=0;c<h;c++){const m=c*f-r;for(let S=0;S<u;S++){const x=S*p-s;_.push(x,-m,0),M.push(0,0,1),g.push(S/o),g.push(1-c/l)}}for(let c=0;c<l;c++)for(let m=0;m<o;m++){const S=m+u*c,x=m+u*(c+1),b=m+1+u*(c+1),A=m+1+u*c;d.push(S,x,A),d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.width,t.height,t.widthSegments,t.heightSegments)}}class c0 extends Ei{constructor(t=.5,n=1,i=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:a,thetaStart:s,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);const o=[],l=[],u=[],h=[];let p=t;const f=(n-t)/a,d=new q,_=new ae;for(let M=0;M<=a;M++){for(let g=0;g<=i;g++){const c=s+g/i*r;d.x=p*Math.cos(c),d.y=p*Math.sin(c),l.push(d.x,d.y,d.z),u.push(0,0,1),_.x=(d.x/n+1)/2,_.y=(d.y/n+1)/2,h.push(_.x,_.y)}p+=f}for(let M=0;M<a;M++){const g=M*(i+1);for(let c=0;c<i;c++){const m=c+g,S=m,x=m+i+1,b=m+i+2,A=m+1;o.push(S,x,A),o.push(x,b,A)}}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new c0(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yf extends Ei{constructor(t=1,n=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let u=0;const h=[],p=new q,f=new q,d=[],_=[],M=[],g=[];for(let c=0;c<=i;c++){const m=[],S=c/i,x=r+S*o,b=t*Math.cos(x),A=Math.sqrt(t*t-b*b);let v=0;c===0&&r===0?v=.5/n:c===i&&l===Math.PI&&(v=-.5/n);for(let T=0;T<=n;T++){const L=T/n,C=a+L*s;p.x=-A*Math.cos(C),p.y=b,p.z=A*Math.sin(C),_.push(p.x,p.y,p.z),f.copy(p).normalize(),M.push(f.x,f.y,f.z),g.push(L+v,1-S),m.push(u++)}h.push(m)}for(let c=0;c<i;c++)for(let m=0;m<n;m++){const S=h[c][m+1],x=h[c][m],b=h[c+1][m],A=h[c+1][m+1];(c!==0||r>0)&&d.push(S,x,A),(c!==i-1||l<Math.PI)&&d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new We(_,3)),this.setAttribute("normal",new We(M,3)),this.setAttribute("uv",new We(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yf(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function po(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const a=e[n][i];if(qv(a))a.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone();else if(Array.isArray(a))if(qv(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();t[n][i]=s}else t[n][i]=a.slice();else t[n][i]=a}}return t}function Pn(e){const t={};for(let n=0;n<e.length;n++){const i=po(e[n]);for(const a in i)t[a]=i[a]}return t}function qv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function AA(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Sy(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const RA={clone:po,merge:Pn};var CA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class js extends bo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=CA,this.fragmentShader=wA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=AA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const i in t.uniforms){const a=t.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(a.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(a.value);break;case"v3":this.uniforms[i].value=new q().fromArray(a.value);break;case"v4":this.uniforms[i].value=new He().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class NA extends js{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class je extends bo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pp,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class DA extends bo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class LA extends bo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class f0 extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class UA extends f0{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){const n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}}const zh=new ye,Yv=new q,Zv=new q;class OA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera;Yv.setFromMatrixPosition(t.matrixWorld),n.position.copy(Yv),Zv.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Zv),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,a){zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(zh,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,u=a?a.y/s.y:0;t.coordinateSystem===Ul||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Iu=new q,Bu=new Eo,Gi=new q;class My extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Iu,Bu,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Iu,Bu,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Iu,Bu,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Iu,Bu,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ha=new q,Kv=new ae,Qv=new ae;class Di extends My{constructor(t=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Ip*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ip*2*Math.atan(Math.tan(hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z)}getViewSize(t,n){return this.getViewBounds(t,Kv,Qv),n.subVectors(Qv,Kv)}setViewOffset(t,n,i,a,s,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(hh*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/u,a*=r.width/l,i*=r.height/u}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class yy extends My{constructor(t=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class zA extends OA{constructor(){super(new yy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jv extends f0{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new zA}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class PA extends f0{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const xr=-90,Sr=1;class Fp extends Te{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Di(xr,Sr,t,n);a.layers=this.layers,this.add(a);const s=new Di(xr,Sr,t,n);s.layers=this.layers,this.add(s);const r=new Di(xr,Sr,t,n);r.layers=this.layers,this.add(r);const o=new Di(xr,Sr,t,n);o.layers=this.layers,this.add(o);const l=new Di(xr,Sr,t,n);l.layers=this.layers,this.add(l);const u=new Di(xr,Sr,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,o,l]=n;for(const u of n)this.remove(u);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,u,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(i,1,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(p,f,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class IA extends Di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function jv(e,t,n,i){const a=BA(i);switch(n){case iy:return e*t;case e0:return e*t/a.components*a.byteLength;case n0:return e*t/a.components*a.byteLength;case Js:return e*t*2/a.components*a.byteLength;case i0:return e*t*2/a.components*a.byteLength;case ay:return e*t*3/a.components*a.byteLength;case ji:return e*t*4/a.components*a.byteLength;case a0:return e*t*4/a.components*a.byteLength;case uc:case cc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fc:case hc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case op:case up:return Math.max(e,16)*Math.max(t,8)/4;case rp:case lp:return Math.max(e,8)*Math.max(t,8)/2;case cp:case fp:case dp:case pp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case hp:case Wc:case mp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _p:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Sp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Mp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ep:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Tp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case bp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ap:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Rp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Cp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case wp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Np:case Dp:case Lp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Up:case Op:return Math.ceil(e/4)*Math.ceil(t/4)*8;case qc:case zp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function BA(e){switch(e){case ii:case $M:return{byteLength:1,components:1};case Ll:case ty:case aa:return{byteLength:2,components:1};case $m:case t0:return{byteLength:2,components:4};case ia:case jm:case Oi:return{byteLength:4,components:1};case ey:case ny:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qm}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ey(){let e=null,t=!1,n=null,i=null;function a(s,r){i=e.requestAnimationFrame(a),n(s,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function FA(e){const t=new WeakMap;function n(o,l){const u=o.array,h=o.usage,p=u.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,u,h),o.onUploadCallback();let d;if(u instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=e.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=e.SHORT;else if(u instanceof Uint32Array)d=e.UNSIGNED_INT;else if(u instanceof Int32Array)d=e.INT;else if(u instanceof Int8Array)d=e.BYTE;else if(u instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,u){const h=l.array,p=l.updateRanges;if(e.bindBuffer(u,o),p.length===0)e.bufferSubData(u,0,h);else{p.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<p.length;d++){const _=p[f],M=p[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,p[f]=M)}p.length=f+1;for(let d=0,_=p.length;d<_;d++){const M=p[d];e.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=t.get(o);if(u===void 0)t.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:a,remove:s,update:r}}var HA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GA=`#ifdef USE_ALPHAHASH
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
#endif`,VA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,WA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qA=`#ifdef USE_AOMAP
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
#endif`,YA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZA=`#ifdef USE_BATCHING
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
#endif`,KA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,JA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$A=`#ifdef USE_IRIDESCENCE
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
#endif`,tR=`#ifdef USE_BUMPMAP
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
#endif`,eR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,oR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,uR=`#define PI 3.141592653589793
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
} // validated`,cR=`vec3 transformedNormal = objectNormal;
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
#endif`,fR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mR="gl_FragColor = linearToOutputTexel( gl_FragColor );",gR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vR=`#ifdef USE_ENVMAP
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
#endif`,_R=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xR=`#ifdef USE_ENVMAP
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
#endif`,SR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MR=`#ifdef USE_ENVMAP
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
#endif`,yR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ER=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,AR=`#ifdef USE_GRADIENTMAP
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
}`,RR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,CR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,NR=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,DR=`#ifdef USE_ENVMAP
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
#endif`,LR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,OR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PR=`PhysicalMaterial material;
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
#endif`,IR=`uniform sampler2D dfgLUT;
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
}`,BR=`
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
#endif`,FR=`#if defined( RE_IndirectDiffuse )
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
#endif`,HR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,GR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,VR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,WR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KR=`#if defined( USE_POINTS_UV )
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
#endif`,QR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$R=`#if defined( USE_MORPHCOLORS )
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
#endif`,t3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e3=`#ifdef USE_MORPHTARGETS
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
#endif`,n3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l3=`#ifdef USE_NORMALMAP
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
#endif`,u3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T3=`float getShadowMask() {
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
}`,b3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A3=`#ifdef USE_SKINNING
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
#endif`,R3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C3=`#ifdef USE_SKINNING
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
#endif`,w3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U3=`#ifdef USE_TRANSMISSION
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
#endif`,O3=`#ifdef USE_TRANSMISSION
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H3=`uniform sampler2D t2D;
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
}`,G3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V3=`uniform float backgroundBlurriness;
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
}`,k3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W3=`#include <common>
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
}`,q3=`#if DEPTH_PACKING == 3200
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
}`,Y3=`#define DISTANCE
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
}`,Z3=`#define DISTANCE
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J3=`uniform float scale;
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
}`,j3=`uniform vec3 diffuse;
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
}`,$3=`#include <common>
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#define LAMBERT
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
}`,n2=`#define LAMBERT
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
}`,i2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,s2=`#define NORMAL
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
}`,r2=`#define NORMAL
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
}`,o2=`#define PHONG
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
}`,l2=`#define PHONG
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
}`,u2=`#define STANDARD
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
}`,c2=`#define STANDARD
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
}`,f2=`#define TOON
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
}`,h2=`#define TOON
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
}`,d2=`uniform float size;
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
}`,p2=`uniform vec3 diffuse;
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
}`,m2=`#include <common>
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
}`,g2=`uniform vec3 color;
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
}`,v2=`uniform float rotation;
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
}`,_2=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:HA,alphahash_pars_fragment:GA,alphamap_fragment:VA,alphamap_pars_fragment:kA,alphatest_fragment:XA,alphatest_pars_fragment:WA,aomap_fragment:qA,aomap_pars_fragment:YA,batching_pars_vertex:ZA,batching_vertex:KA,begin_vertex:QA,beginnormal_vertex:JA,bsdfs:jA,iridescence_fragment:$A,bumpmap_pars_fragment:tR,clipping_planes_fragment:eR,clipping_planes_pars_fragment:nR,clipping_planes_pars_vertex:iR,clipping_planes_vertex:aR,color_fragment:sR,color_pars_fragment:rR,color_pars_vertex:oR,color_vertex:lR,common:uR,defaultnormal_vertex:cR,displacementmap_pars_vertex:fR,displacementmap_vertex:hR,emissivemap_fragment:dR,emissivemap_pars_fragment:pR,colorspace_fragment:mR,colorspace_pars_fragment:gR,envmap_fragment:vR,envmap_common_pars_fragment:_R,envmap_pars_fragment:xR,envmap_pars_vertex:SR,envmap_physical_pars_fragment:DR,envmap_vertex:MR,fog_vertex:yR,fog_pars_vertex:ER,fog_fragment:TR,fog_pars_fragment:bR,gradientmap_pars_fragment:AR,lightmap_pars_fragment:RR,lights_lambert_fragment:CR,lights_lambert_pars_fragment:wR,lights_pars_begin:NR,lights_toon_fragment:LR,lights_toon_pars_fragment:UR,lights_phong_fragment:OR,lights_phong_pars_fragment:zR,lights_physical_fragment:PR,lights_physical_pars_fragment:IR,lights_fragment_begin:BR,lights_fragment_maps:FR,lights_fragment_end:HR,lightprobes_pars_fragment:GR,logdepthbuf_fragment:VR,logdepthbuf_pars_fragment:kR,logdepthbuf_pars_vertex:XR,logdepthbuf_vertex:WR,map_fragment:qR,map_pars_fragment:YR,map_particle_fragment:ZR,map_particle_pars_fragment:KR,metalnessmap_fragment:QR,metalnessmap_pars_fragment:JR,morphinstance_vertex:jR,morphcolor_vertex:$R,morphnormal_vertex:t3,morphtarget_pars_vertex:e3,morphtarget_vertex:n3,normal_fragment_begin:i3,normal_fragment_maps:a3,normal_pars_fragment:s3,normal_pars_vertex:r3,normal_vertex:o3,normalmap_pars_fragment:l3,clearcoat_normal_fragment_begin:u3,clearcoat_normal_fragment_maps:c3,clearcoat_pars_fragment:f3,iridescence_pars_fragment:h3,opaque_fragment:d3,packing:p3,premultiplied_alpha_fragment:m3,project_vertex:g3,dithering_fragment:v3,dithering_pars_fragment:_3,roughnessmap_fragment:x3,roughnessmap_pars_fragment:S3,shadowmap_pars_fragment:M3,shadowmap_pars_vertex:y3,shadowmap_vertex:E3,shadowmask_pars_fragment:T3,skinbase_vertex:b3,skinning_pars_vertex:A3,skinning_vertex:R3,skinnormal_vertex:C3,specularmap_fragment:w3,specularmap_pars_fragment:N3,tonemapping_fragment:D3,tonemapping_pars_fragment:L3,transmission_fragment:U3,transmission_pars_fragment:O3,uv_pars_fragment:z3,uv_pars_vertex:P3,uv_vertex:I3,worldpos_vertex:B3,background_vert:F3,background_frag:H3,backgroundCube_vert:G3,backgroundCube_frag:V3,cube_vert:k3,cube_frag:X3,depth_vert:W3,depth_frag:q3,distance_vert:Y3,distance_frag:Z3,equirect_vert:K3,equirect_frag:Q3,linedashed_vert:J3,linedashed_frag:j3,meshbasic_vert:$3,meshbasic_frag:t2,meshlambert_vert:e2,meshlambert_frag:n2,meshmatcap_vert:i2,meshmatcap_frag:a2,meshnormal_vert:s2,meshnormal_frag:r2,meshphong_vert:o2,meshphong_frag:l2,meshphysical_vert:u2,meshphysical_frag:c2,meshtoon_vert:f2,meshtoon_frag:h2,points_vert:d2,points_frag:p2,shadow_vert:m2,shadow_frag:g2,sprite_vert:v2,sprite_frag:_2},yt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Wi={basic:{uniforms:Pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Pn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Pn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Pn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Pn([yt.points,yt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Pn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Pn([yt.common,yt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Pn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Pn([yt.sprite,yt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Pn([yt.common,yt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Pn([yt.lights,yt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Wi.physical={uniforms:Pn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Fu={r:0,b:0,g:0},x2=new ye,Ty=new Gt;Ty.set(-1,0,0,0,1,0,0,0,1);function S2(e,t,n,i,a,s){const r=new Xt(0);let o=a===!0?0:1,l,u,h=null,p=0,f=null;function d(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const x=m.backgroundBlurriness>0;S=t.get(S,x)}return S}function _(m){let S=!1;const x=d(m);x===null?g(r,o):x&&x.isColor&&(g(x,1),S=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,S){const x=d(S);x&&x.isCubeTexture?(u===void 0&&(u=new Be(new vi(1,1,1),new js({name:"BackgroundCubeMaterial",uniforms:po(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ty),u.material.toneMapped=se.getTransfer(x.colorSpace)!==ge,(h!==x||p!==x.version||f!==e.toneMapping)&&(u.material.needsUpdate=!0,h=x,p=x.version,f=e.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Be(new ya(2,2),new js({name:"BackgroundMaterial",uniforms:po(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,S){m.getRGB(Fu,Sy(e)),n.buffers.color.setClear(Fu.r,Fu.g,Fu.b,S,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,S=1){r.set(m),o=S,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:_,addToRenderList:M,dispose:c}}function M2(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=f(null);let s=a,r=!1;function o(D,I,k,w,B){let O=!1;const z=p(D,w,k,I);s!==z&&(s=z,u(s.object)),O=d(D,w,k,B),O&&_(D,w,k,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,x(D,I,k,w),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function u(D){return e.bindVertexArray(D)}function h(D){return e.deleteVertexArray(D)}function p(D,I,k,w){const B=w.wireframe===!0;let O=i[I.id];O===void 0&&(O={},i[I.id]=O);const z=D.isInstancedMesh===!0?D.id:0;let Y=O[z];Y===void 0&&(Y={},O[z]=Y);let V=Y[k.id];V===void 0&&(V={},Y[k.id]=V);let K=V[B];return K===void 0&&(K=f(l()),V[B]=K),K}function f(D){const I=[],k=[],w=[];for(let B=0;B<n;B++)I[B]=0,k[B]=0,w[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:w,object:D,attributes:{},index:null}}function d(D,I,k,w){const B=s.attributes,O=I.attributes;let z=0;const Y=k.getAttributes();for(const V in Y)if(Y[V].location>=0){const at=B[V];let Tt=O[V];if(Tt===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Tt=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Tt=D.instanceColor)),at===void 0||at.attribute!==Tt||Tt&&at.data!==Tt.data)return!0;z++}return s.attributesNum!==z||s.index!==w}function _(D,I,k,w){const B={},O=I.attributes;let z=0;const Y=k.getAttributes();for(const V in Y)if(Y[V].location>=0){let at=O[V];at===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));const Tt={};Tt.attribute=at,at&&at.data&&(Tt.data=at.data),B[V]=Tt,z++}s.attributes=B,s.attributesNum=z,s.index=w}function M(){const D=s.newAttributes;for(let I=0,k=D.length;I<k;I++)D[I]=0}function g(D){c(D,0)}function c(D,I){const k=s.newAttributes,w=s.enabledAttributes,B=s.attributeDivisors;k[D]=1,w[D]===0&&(e.enableVertexAttribArray(D),w[D]=1),B[D]!==I&&(e.vertexAttribDivisor(D,I),B[D]=I)}function m(){const D=s.newAttributes,I=s.enabledAttributes;for(let k=0,w=I.length;k<w;k++)I[k]!==D[k]&&(e.disableVertexAttribArray(k),I[k]=0)}function S(D,I,k,w,B,O,z){z===!0?e.vertexAttribIPointer(D,I,k,B,O):e.vertexAttribPointer(D,I,k,w,B,O)}function x(D,I,k,w){M();const B=w.attributes,O=k.getAttributes(),z=I.defaultAttributeValues;for(const Y in O){const V=O[Y];if(V.location>=0){let K=B[Y];if(K===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){const at=K.normalized,Tt=K.itemSize,zt=t.get(K);if(zt===void 0)continue;const Q=zt.buffer,tt=zt.type,st=zt.bytesPerElement,bt=tt===e.INT||tt===e.UNSIGNED_INT||K.gpuType===jm;if(K.isInterleavedBufferAttribute){const rt=K.data,At=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Ht=K.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let F=0;F<V.locationSize;F++)c(V.location+F,rt.meshPerAttribute);D.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let F=0;F<V.locationSize;F++)g(V.location+F);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let F=0;F<V.locationSize;F++)S(V.location+F,Tt/V.locationSize,tt,at,At*st,(Ht+Tt/V.locationSize*F)*st,bt)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)c(V.location+rt,K.meshPerAttribute);D.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<V.locationSize;rt++)g(V.location+rt);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let rt=0;rt<V.locationSize;rt++)S(V.location+rt,Tt/V.locationSize,tt,at,Tt*st,Tt/V.locationSize*rt*st,bt)}}else if(z!==void 0){const at=z[Y];if(at!==void 0)switch(at.length){case 2:e.vertexAttrib2fv(V.location,at);break;case 3:e.vertexAttrib3fv(V.location,at);break;case 4:e.vertexAttrib4fv(V.location,at);break;default:e.vertexAttrib1fv(V.location,at)}}}}m()}function b(){L();for(const D in i){const I=i[D];for(const k in I){const w=I[k];for(const B in w){const O=w[B];for(const z in O)h(O[z].object),delete O[z];delete w[B]}}delete i[D]}}function A(D){if(i[D.id]===void 0)return;const I=i[D.id];for(const k in I){const w=I[k];for(const B in w){const O=w[B];for(const z in O)h(O[z].object),delete O[z];delete w[B]}}delete i[D.id]}function v(D){for(const I in i){const k=i[I];for(const w in k){const B=k[w];if(B[D.id]===void 0)continue;const O=B[D.id];for(const z in O)h(O[z].object),delete O[z];delete B[D.id]}}}function T(D){for(const I in i){const k=i[I],w=D.isInstancedMesh===!0?D.id:0,B=k[w];if(B!==void 0){for(const O in B){const z=B[O];for(const Y in z)h(z[Y].object),delete z[Y];delete B[O]}delete k[w],Object.keys(k).length===0&&delete i[I]}}}function L(){C(),r=!0,s!==a&&(s=a,u(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function y2(e,t,n){let i;function a(l){i=l}function s(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function r(l,u,h){h!==0&&(e.drawArraysInstanced(i,l,u,h),n.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let f=0;for(let d=0;d<h;d++)f+=u[d];n.update(f,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function E2(e,t,n,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(v){return!(v!==ji&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const T=v===aa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Oi&&!T&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=l(u);h!==u&&(It("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),c=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:c,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:x,maxSamples:b,samples:A}}function T2(e){const t=this;let n=null,i=0,a=!1,s=!1;const r=new Wa,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const d=p.length!==0||f||i!==0||a;return a=f,i=p.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=h(p,f,0)},this.setState=function(p,f,d){const _=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,c=e.get(p);if(!a||_===null||_.length===0||s&&!g)s?h(null):u();else{const m=s?0:i,S=m*4;let x=c.clippingState||null;l.value=x,x=h(_,f,S,d);for(let b=0;b!==S;++b)x[b]=n[b];c.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,d,_){const M=p!==null?p.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const c=d+M*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<c)&&(g=new Float32Array(c));for(let S=0,x=d;S!==M;++S,x+=4)r.copy(p[S]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}class h0 extends ea{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new vy(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new vi(5,5,5),s=new js({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Zr});s.uniforms.tEquirect.value=n;const r=new Be(a,s),o=n.minFilter;return n.minFilter===ts&&(n.minFilter=qn),new Fp(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,a);t.setRenderTarget(s)}}const $v=256,b2=3,A2=20,by=256,Ay=16,R2=3,C2=new q,w2=new Xt;class jc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fp(1,10,null),this._boxMesh=new Be(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,a=100,s={}){const{size:r=256,position:o=C2}=s,l=this._renderer;this._setSize(r);const u=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(w2));const g=new Fp(i,a,h);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=M,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=n_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max($v,jb(t))}_fromTexture(t,n){t.mapping===co||t.mapping===Dl?this._setSize(t.image.length===0?$v:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,n=t_(t,!1,!1),i=Math.log2(t)-b2;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:t>>a,height:t>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=t_(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=t,s.activeMipmapLevel=n;const r=t.width>>n;t.viewport.set(0,0,r,r),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===co||t.mapping===Dl?(this._cubemapMaterial===null&&(this._cubemapMaterial=n_()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e_()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=N2(),this._integrationMaterial=D2());const n=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Ay);for(let r=0;r<=i;r++){const o=jc.lodToRoughness(r,i);if(r>i-R2)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(by*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=L2());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,i),a.envMap.value=t.texture,this._renderCube(s,0,i)}}function t_(e,t,n){return new h0(e,{minFilter:ts,generateMipmaps:t,type:aa,colorSpace:Yc,depthBuffer:n})}function Zl(e,t,n){return new js({name:e,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:n,side:Zn,blending:Zr,depthTest:!1,depthWrite:!1})}function N2(){return Zl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${by}u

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
	`)}function D2(){return Zl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ay}},`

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
	`)}function L2(){return Zl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${A2}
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
	`)}function e_(){return Zl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function n_(){return Zl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function U2(e){let t=new WeakMap,n=new WeakMap,i=null;function a(f,d=!1){return f==null?null:d?r(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===lh||d===uh)if(t.has(f)){const _=t.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new h0(_.height);return M.fromEquirectangularTexture(e,f),t.set(f,M),f.addEventListener("dispose",u),o(M.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===lh||d===uh,M=d===co||d===Dl;if(_||M){let g=n.get(f);const c=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==c)return i===null&&(i=new jc(e)),g=_?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{const m=f.image;return _&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new jc(e)),g=_?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===lh?f.mapping=co:d===uh&&(f.mapping=Dl),f}function l(f){let d=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&d++;return d===_}function u(f){const d=f.target;d.removeEventListener("dispose",u);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function O2(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&dc("WebGLRenderer: "+i+" extension not supported."),a}}}function z2(e,t,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete a[_.id],r.unregister(_);const M=s.get(_);M&&(t.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,M){return a[M.id]!==void 0||(M.addEventListener("dispose",o),a[M.id]=new WeakRef(M),r.register(M,M.id,M),n.memory.geometries++),M}function h(_){const M=_.attributes;for(const g in M)t.update(M[g],e.ARRAY_BUFFER)}function p(_){const M=_.index,g=_.attributes.position;let c=0;if(g===void 0)return;const m=M!==null?M.array.length:g.array.length/3-1,S=g.count>=65535?dy:hy,x=new S(Math.ceil(m/3)*6,1),b=x.array;if(M!==null){const v=M.array;c=M.version;for(let T=0,L=0;T<m;T+=3){const C=v[T+0],D=v[T+1],I=v[T+2];b[L++]=C,b[L++]=D,b[L++]=D,b[L++]=I,b[L++]=I,b[L++]=C}}else{c=g.version;for(let v=0,T=0;v<m;v+=3){const L=v+0,C=v+1,D=v+2;b[T++]=L,b[T++]=C,b[T++]=C,b[T++]=D,b[T++]=D,b[T++]=L}}x.version=c;const A=s.get(_);A&&t.remove(A),s.set(_,x)}function f(_){const M=s.get(_);if(M){const g=_.index;g!==null&&M.version<g.version&&p(_)}else p(_);return s.get(_)}function d(){for(const _ in a){const M=a[_].deref();M!==void 0&&l(M)}}return{get:u,update:h,getWireframeAttribute:f,dispose:d}}function P2(e,t,n){let i;function a(p){i=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,f){e.drawElements(i,f,s,p*r),n.update(f,i,1)}function u(p,f,d){d!==0&&(e.drawElementsInstanced(i,f,s,p*r,d),n.update(f,i,d))}function h(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,d);let M=0;for(let g=0;g<d;g++)M+=f[g];n.update(M,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function I2(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(s/3);break;case e.LINES:n.lines+=o*(s/2);break;case e.LINE_STRIP:n.lines+=o*(s-1);break;case e.LINE_LOOP:n.lines+=o*s;break;case e.POINTS:n.points+=o*s;break;default:fe("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function B2(e,t,n){const i=new WeakMap,a=new He;function s(r,o,l){const u=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==p){let C=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var d=C;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,c=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),M===!0&&(x=2),g===!0&&(x=3);let b=o.attributes.position.count*x,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const v=new Float32Array(b*A*4*p),T=new uy(v,b,A,p);T.type=Oi,T.needsUpdate=!0;const L=x*4;for(let D=0;D<p;D++){const I=c[D],k=m[D],w=S[D],B=b*A*4*D;for(let O=0;O<I.count;O++){const z=O*L;_===!0&&(a.fromBufferAttribute(I,O),v[B+z+0]=a.x,v[B+z+1]=a.y,v[B+z+2]=a.z,v[B+z+3]=0),M===!0&&(a.fromBufferAttribute(k,O),v[B+z+4]=a.x,v[B+z+5]=a.y,v[B+z+6]=a.z,v[B+z+7]=0),g===!0&&(a.fromBufferAttribute(w,O),v[B+z+8]=a.x,v[B+z+9]=a.y,v[B+z+10]=a.z,v[B+z+11]=w.itemSize===4?a.w:1)}}f={count:p,texture:T,size:new ae(b,A)},i.set(o,f),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let _=0;for(let g=0;g<u.length;g++)_+=u[g];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",M),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function F2(e,t,n,i,a){let s=new WeakMap;function r(u){const h=a.render.frame,p=u.geometry,f=t.get(u,p);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==h&&(n.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,e.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const d=u.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}const H2={[qM]:"LINEAR_TONE_MAPPING",[YM]:"REINHARD_TONE_MAPPING",[ZM]:"CINEON_TONE_MAPPING",[Jm]:"ACES_FILMIC_TONE_MAPPING",[QM]:"AGX_TONE_MAPPING",[JM]:"NEUTRAL_TONE_MAPPING",[KM]:"CUSTOM_TONE_MAPPING"};function G2(e,t,n,i,a,s){const r=new ea(t,n,{type:e,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,u=null;const h=new Ei;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));const p=new NA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Be(h,p),d=new yy(-1,1,1,-1,0,1);let _=null,M=null,g=!1,c,m=null,S=[],x=!1;this.setSize=function(b,A){r.setSize(b,A),o!==null&&o.setSize(b,A),l!==null&&l.setSize(b,A);for(let v=0;v<S.length;v++){const T=S[v];T.setSize&&T.setSize(b,A)}},this.setEffects=function(b){S=b,x=S.length>0&&S[0].isRenderPass===!0;const A=r.width,v=r.height;S.length>0&&o===null&&(o=new ea(A,v,{type:aa,depthBuffer:!1,stencilBuffer:!1}),l=new ea(A,v,{type:aa,depthBuffer:!1,stencilBuffer:!1}));const T=a===!0&&S.some(L=>L.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&u===null&&(u=new ho(A,v),s===!0&&(u.format=es,u.type=fo)),r.dispose(),r.depthTexture=T?u:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let L=0;L<S.length;L++){const C=S[L];C.setSize&&C.setSize(A,v),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(b,A){if(g||b.toneMapping===Sa&&S.length===0)return!1;if(m=A,A!==null){const v=A.width,T=A.height;(r.width!==v||r.height!==T)&&this.setSize(v,T)}return x===!1&&b.setRenderTarget(r),c=b.toneMapping,b.toneMapping=Sa,!0},this.hasRenderPass=function(){return x},this.end=function(b,A){b.toneMapping=c,g=!0;let v=r,T=o;for(let L=0;L<S.length;L++){const C=S[L];C.enabled!==!1&&(C.render(b,T,v,A),C.needsSwap!==!1&&(v=T,T=T===o?l:o))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,p.defines={},se.getTransfer(_)===ge&&(p.defines.SRGB_TRANSFER="");const L=H2[M];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(m),b.render(f,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}const Ry=new Dn,Cy=new ho(1,1),wy=new _y(1),Ny=new uy,Dy=new rA,Ly=new vy,i_=[],a_=[],s_=new Float32Array(16),r_=new Float32Array(9),o_=new Float32Array(4);function Ao(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let s=i_[a];if(s===void 0&&(s=new Float32Array(a),i_[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(s,o)}return s}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ef(e,t){let n=a_[t];n===void 0&&(n=new Int32Array(t),a_[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function V2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function k2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function X2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nn(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function W2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function q2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(nn(n,i))return;o_.set(i),e.uniformMatrix2fv(this.addr,!1,o_),an(n,i)}}function Y2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(nn(n,i))return;r_.set(i),e.uniformMatrix3fv(this.addr,!1,r_),an(n,i)}}function Z2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(nn(n,i))return;s_.set(i),e.uniformMatrix4fv(this.addr,!1,s_),an(n,i)}}function K2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Q2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function J2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function j2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function $2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function tC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function eC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function nC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function Tf(e){return e.version===0&&(e.compareFunction=oy,e.needsUpdate=!0),e}function iC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=Tf(Cy):s=Ry,n.setTexture2D(t||s,a)}function aC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||Dy,a)}function sC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Tf(wy):s=Ly,n.setTextureCube(t||s,a)}function rC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||Ny,a)}function oC(e){switch(e){case 5126:return V2;case 35664:return k2;case 35665:return X2;case 35666:return W2;case 35674:return q2;case 35675:return Y2;case 35676:return Z2;case 5124:case 35670:return K2;case 35667:case 35671:return Q2;case 35668:case 35672:return J2;case 35669:case 35673:return j2;case 5125:return $2;case 36294:return tC;case 36295:return eC;case 36296:return nC;case 35678:case 36198:case 36298:case 36306:case 35682:return iC;case 35679:case 36299:case 36307:return aC;case 35680:case 36300:case 36308:case 36293:return sC;case 36289:case 36303:case 36311:case 36292:return rC}}function lC(e,t){e.uniform1fv(this.addr,t)}function uC(e,t){const n=Ao(t,this.size,2);e.uniform2fv(this.addr,n)}function cC(e,t){const n=Ao(t,this.size,3);e.uniform3fv(this.addr,n)}function fC(e,t){const n=Ao(t,this.size,4);e.uniform4fv(this.addr,n)}function hC(e,t){const n=Ao(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dC(e,t){const n=Ao(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function pC(e,t){const n=Ao(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mC(e,t){e.uniform1iv(this.addr,t)}function gC(e,t){e.uniform2iv(this.addr,t)}function vC(e,t){e.uniform3iv(this.addr,t)}function _C(e,t){e.uniform4iv(this.addr,t)}function xC(e,t){e.uniform1uiv(this.addr,t)}function SC(e,t){e.uniform2uiv(this.addr,t)}function MC(e,t){e.uniform3uiv(this.addr,t)}function yC(e,t){e.uniform4uiv(this.addr,t)}function EC(e,t,n){const i=this.cache,a=t.length,s=Ef(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));let r;this.type===e.SAMPLER_2D_SHADOW?r=Tf(Cy):r=Ry;for(let o=0;o!==a;++o)n.setTexture2D(t[o]||r,s[o])}function TC(e,t,n){const i=this.cache,a=t.length,s=Ef(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||Dy,s[r])}function bC(e,t,n){const i=this.cache,a=t.length,s=Ef(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Tf(wy):r=Ly;for(let o=0;o!==a;++o)n.setTextureCube(t[o]||r,s[o])}function AC(e,t,n){const i=this.cache,a=t.length,s=Ef(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||Ny,s[r])}function RC(e){switch(e){case 5126:return lC;case 35664:return uC;case 35665:return cC;case 35666:return fC;case 35674:return hC;case 35675:return dC;case 35676:return pC;case 5124:case 35670:return mC;case 35667:case 35671:return gC;case 35668:case 35672:return vC;case 35669:case 35673:return _C;case 5125:return xC;case 36294:return SC;case 36295:return MC;case 36296:return yC;case 35678:case 36198:case 36298:case 36306:case 35682:return EC;case 35679:case 36299:case 36307:return TC;case 35680:case 36300:case 36308:case 36293:return bC;case 36289:case 36303:case 36311:case 36292:return AC}}class CC{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=oC(n.type)}}class wC{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=RC(n.type)}}class NC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,n[o.id],i)}}}const Ph=/(\w+)(\])?(\[|\.)?/g;function l_(e,t){e.seq.push(t),e.map[t.id]=t}function DC(e,t,n){const i=e.name,a=i.length;for(Ph.lastIndex=0;;){const s=Ph.exec(i),r=Ph.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===a){l_(n,u===void 0?new CC(o,e,t):new wC(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new NC(o),l_(n,p)),n=p}}}class pc{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);DC(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(t,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let s=0,r=n.length;s!==r;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in n&&i.push(r)}return i}}function u_(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const LC=37297;let UC=0;function OC(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}const c_=new Gt;function zC(e){se._getMatrix(c_,se.workingColorSpace,e);const t=`mat3( ${c_.elements.map(n=>n.toFixed(4))} )`;switch(se.getTransfer(e)){case Zc:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function f_(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+OC(e.getShaderSource(t),o)}else return s}function PC(e,t){const n=zC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const IC={[qM]:"Linear",[YM]:"Reinhard",[ZM]:"Cineon",[Jm]:"ACESFilmic",[QM]:"AgX",[JM]:"Neutral",[KM]:"Custom"};function BC(e,t){const n=IC[t];return n===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Hu=new q;function FC(){se.getLuminanceCoefficients(Hu);const e=Hu.x.toFixed(4),t=Hu.y.toFixed(4),n=Hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function GC(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function VC(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=e.getActiveAttrib(t,a),r=s.name;let o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Ko(e){return e!==""}function h_(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hp(e){return e.replace(kC,XC)}function XC(e,t){const n=Jt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hp(n)}const WC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function p_(e){return e.replace(WC,qC)}function qC(e,t,n,i){let a="";for(let s=parseInt(t);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function m_(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const YC={[lc]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};function ZC(e){return YC[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const KC={[Dl]:"ENVMAP_MODE_REFRACTION"};function QC(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":KC[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const JC={[WM]:"ENVMAP_BLENDING_MULTIPLY",[zb]:"ENVMAP_BLENDING_MIX",[Pb]:"ENVMAP_BLENDING_ADD"};function jC(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":JC[e.combine]||"ENVMAP_BLENDING_NONE"}function $C(e,t,n,i){const a=e.getContext(),s=n.defines;let r=n.vertexShader,o=n.fragmentShader;const l=ZC(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=QC(n),p=jC(n),f=HC(n),d=GC(s),_=a.createProgram();let M,g,c=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Ko).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Ko).join(`
`),g.length>0&&(g+=`
`)):(M=[m_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),g=[m_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Sa?"#define TONE_MAPPING":"",n.toneMapping!==Sa?Jt.tonemapping_pars_fragment:"",n.toneMapping!==Sa?BC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,PC("linearToOutputTexel",n.outputColorSpace),FC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ko).join(`
`)),r=Hp(r),r=h_(r,n),r=d_(r,n),o=Hp(o),o=h_(o,n),o=d_(o,n),r=p_(r),o=p_(o),n.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",n.glslVersion===Sv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Sv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const m=c+M+r,S=c+g+o,x=u_(a,a.VERTEX_SHADER,m),b=u_(a,a.FRAGMENT_SHADER,S);a.attachShader(_,x),a.attachShader(_,b),n.index0AttributeName!==void 0?a.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function A(C){if(e.debug.checkShaderErrors){const D=a.getProgramInfoLog(_)||"",I=a.getShaderInfoLog(x)||"",k=a.getShaderInfoLog(b)||"",w=D.trim(),B=I.trim(),O=k.trim();let z=!0,Y=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,x,b);else{const V=f_(a,x,"vertex"),K=f_(a,b,"fragment");fe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+w+`
`+V+`
`+K)}else w!==""?It("WebGLProgram: Program Info Log:",w):(B===""||O==="")&&(Y=!1);Y&&(C.diagnostics={runnable:z,programLog:w,vertexShader:{log:B,prefix:M},fragmentShader:{log:O,prefix:g}})}a.deleteShader(x),a.deleteShader(b),v=new pc(a,_),T=VC(a,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=a.getProgramParameter(_,LC)),L},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=UC++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=b,this}let tw=0;class ew{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){const a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new nw(t),n.set(t,i)),i}}class nw{constructor(t){this.id=tw++,this.code=t,this.usedTimes=0}}function iw(e){return e===Js||e===Wc||e===qc}function aw(e,t,n,i,a,s){const r=new cy,o=new ew,l=new Set,u=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,L,C,D,I){const k=C.fog,w=D.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||B,O),Y=f[v.type];let V=i.precision;v.precision!==null&&(V=i.getMaxPrecision(v.precision),V!==v.precision&&It("WebGLProgram.getParameters:",v.precision,"not supported, using",V,"instead."));const K=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,at=K!==void 0?K.length:0;let Tt=0;w.morphAttributes.position!==void 0&&(Tt=1),w.morphAttributes.normal!==void 0&&(Tt=2),w.morphAttributes.color!==void 0&&(Tt=3);let zt,Q,tt,st;if(Y){const Mt=Wi[Y];zt=Mt.vertexShader,Q=Mt.fragmentShader}else{zt=v.vertexShader,Q=v.fragmentShader;const Mt=o.getVertexShaderStage(v),me=o.getFragmentShaderStage(v);o.update(v,Mt,me),tt=Mt.id,st=me.id}const bt=e.getRenderTarget(),rt=e.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,F=!!v.map,ut=!!v.matcap,ct=!!z,_t=ct&&z.isPMREMTexture===!0,Pt=!!v.aoMap,Ut=!!v.lightMap,Zt=!!v.bumpMap&&v.wireframe===!1,Kt=!!v.normalMap,Pe=!!v.displacementMap,Se=!!v.emissiveMap,ke=!!v.metalnessMap,Je=!!v.roughnessMap,dn=v.anisotropy>0,P=v.clearcoat>0,Hn=v.diffuseRoughness>0,Re=v.dispersion>0,Ce=v.retroreflectivity>0,ht=v.iridescence>0,qt=v.sheen>0,Lt=v.transmission>0,Ft=dn&&!!v.anisotropyMap,R=P&&!!v.clearcoatMap,y=P&&!!v.clearcoatNormalMap,X=P&&!!v.clearcoatRoughnessMap,ot=Hn&&!!v.diffuseRoughnessMap,it=ht&&!!v.iridescenceMap,dt=ht&&!!v.iridescenceThicknessMap,xt=qt&&!!v.sheenColorMap,j=qt&&!!v.sheenRoughnessMap,$=!!v.specularMap,mt=!!v.specularColorMap,N=!!v.specularIntensityMap,et=Lt&&!!v.transmissionMap,J=Lt&&!!v.thicknessMap,gt=!!v.gradientMap,ft=!!v.alphaMap,pt=v.alphaTest>0,Dt=!!v.alphaHash,Qt=!!v.extensions;let lt=Sa;v.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(lt=e.toneMapping);const Ot=_t?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Yt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:zt,fragmentShader:Q,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:V,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,outputColorSpace:bt===null?e.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:F,matcap:ut,envMap:ct,envMapMode:ct&&z.mapping,envMapPMREM:_t,envMapMaxLod:_t?Ot.length-1:null,envMapSize:_t?Ot[0].width:null,aoMap:Pt,lightMap:Ut,bumpMap:Zt,normalMap:Kt,displacementMap:Pe,emissiveMap:Se,normalMapObjectSpace:Kt&&v.normalMapType===Fb,normalMapTangentSpace:Kt&&v.normalMapType===Pp,packedNormalMap:Kt&&v.normalMapType===Pp&&iw(v.normalMap.format),metalnessMap:ke,roughnessMap:Je,anisotropy:dn,anisotropyMap:Ft,clearcoat:P,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:Hn,diffuseRoughnessMap:ot,dispersion:Re,retroreflection:Ce,iridescence:ht,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:qt,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:$,specularColorMap:mt,specularIntensityMap:N,transmission:Lt,transmissionMap:et,thicknessMap:J,gradientMap:gt,opaque:v.transparent===!1&&v.blending===fl&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:Dt,combine:v.combine,mapUv:F&&d(v.map.channel),aoMapUv:Pt&&d(v.aoMap.channel),lightMapUv:Ut&&d(v.lightMap.channel),bumpMapUv:Zt&&d(v.bumpMap.channel),normalMapUv:Kt&&d(v.normalMap.channel),displacementMapUv:Pe&&d(v.displacementMap.channel),emissiveMapUv:Se&&d(v.emissiveMap.channel),metalnessMapUv:ke&&d(v.metalnessMap.channel),roughnessMapUv:Je&&d(v.roughnessMap.channel),anisotropyMapUv:Ft&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:$&&d(v.specularMap.channel),specularColorMapUv:mt&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:et&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Kt||dn),vertexNormals:!!w.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!w.attributes.uv&&(F||ft),fog:!!k,useFog:v.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||w.attributes.normal===void 0&&Kt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Tt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:I.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:F&&v.map.isVideoTexture===!0&&se.getTransfer(v.map.colorSpace)===ge,decodeVideoTextureEmissive:Se&&v.emissiveMap.isVideoTexture===!0&&se.getTransfer(v.emissiveMap.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yi,flipSided:v.side===Zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function M(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(g(T,v),c(T,v),T.push(e.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function c(v,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){const T=f[v.type];let L;if(T){const C=Wi[T];L=RA.clone(C.uniforms)}else L=v.uniforms;return L}function S(v,T){let L=h.get(T);return L!==void 0?++L.usedTimes:(L=new $C(e,T,v,a),u.push(L),h.set(T,L)),L}function x(v){if(--v.usedTimes===0){const T=u.indexOf(v);u[T]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:m,acquireProgram:S,releaseProgram:x,releaseShaderCache:b,programs:u,dispose:A}}function sw(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function a(r,o,l){e.get(r)[o]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:s}}function rw(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function g_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function v_(){const e=[];let t=0;const n=[],i=[],a=[];function s(){t=0,n.length=0,i.length=0,a.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,M,g,c){let m=e[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:_,materialVariant:r(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:c},e[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=_,m.materialVariant=r(f),m.groupOrder=M,m.renderOrder=f.renderOrder,m.z=g,m.group=c),t++,m}function l(f,d,_,M,g,c,m){m.reversedDepth===!0&&(g=-g);const S=o(f,d,_,M,g,c);_.transmission>0?i.push(S):_.transparent===!0?a.push(S):n.push(S)}function u(f,d,_,M,g,c){const m=o(f,d,_,M,g,c);_.transmission>0?i.unshift(m):_.transparent===!0?a.unshift(m):n.unshift(m)}function h(f,d){n.length>1&&n.sort(f||rw),i.length>1&&i.sort(d||g_),a.length>1&&a.sort(d||g_)}function p(){for(let f=t,d=e.length;f<d;f++){const _=e[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:l,unshift:u,finish:p,sort:h}}function ow(){let e=new WeakMap;function t(i,a){const s=e.get(i);let r;return s===void 0?(r=new v_,e.set(i,[r])):a>=s.length?(r=new v_,s.push(r)):r=s[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function lw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new Xt};break;case"SpotLight":n={position:new q,direction:new q,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":n={color:new Xt,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=n,n}}}function uw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let cw=0;function fw(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function hw(e){const t=new lw,n=uw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new q);const a=new q,s=new ye,r=new ye;function o(u){let h=0,p=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,_=0,M=0,g=0,c=0,m=0,S=0,x=0,b=0,A=0,v=0,T=0,L=0,C=0;u.sort(fw);for(let I=0,k=u.length;I<k;I++){const w=u[I],B=w.color,O=w.intensity,z=w.distance;let Y=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Js?Y=w.shadow.map.texture:Y=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=B.r*O,p+=B.g*O,f+=B.b*O;else if(w.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(w.sh.coefficients[V],O);C++}else if(w.isSunLight){const V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const K=w.shadow,at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[_]=at,i.sunShadowMap[_]=Y;const Tt=K.getViewportCount();for(let zt=0;zt<Tt;zt++)i.sunShadowMatrix[M+zt]=K.getMatrix(zt),i.sunShadowCascade[M+zt]=K._cascadeData[zt];M+=Tt,_++}i.sun[d]=V,d++}else if(w.isDirectionalLight){const V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const K=w.shadow,at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize=K.mapSize,i.directionalShadow[g]=at,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=w.shadow.matrix,b++}i.directional[g]=V,g++}else if(w.isSpotLight){const V=t.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(B).multiplyScalar(O),V.distance=z,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,i.spot[m]=V;const K=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,K.updateMatrices(w),w.castShadow&&L++),i.spotLightMatrix[m]=K.matrix,w.castShadow){const at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize=K.mapSize,i.spotShadow[m]=at,i.spotShadowMap[m]=Y,v++}m++}else if(w.isRectAreaLight){const V=t.get(w);V.color.copy(B).multiplyScalar(O),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),i.rectArea[S]=V,S++}else if(w.isPointLight){const V=t.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){const K=w.shadow,at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize=K.mapSize,at.shadowCameraNear=K.camera.near,at.shadowCameraFar=K.camera.far,i.pointShadow[c]=at,i.pointShadowMap[c]=Y,i.pointShadowMatrix[c]=w.shadow.matrix,A++}i.point[c]=V,c++}else if(w.isHemisphereLight){const V=t.get(w);V.skyColor.copy(w.color).multiplyScalar(O),V.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[x]=V,x++}}S>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;const D=i.hash;(D.sunLength!==d||D.directionalLength!==g||D.pointLength!==c||D.spotLength!==m||D.rectAreaLength!==S||D.hemiLength!==x||D.numSunShadows!==_||D.numDirectionalShadows!==b||D.numPointShadows!==A||D.numSpotShadows!==v||D.numSpotMaps!==T||D.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=S,i.point.length=c,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,D.sunLength=d,D.directionalLength=g,D.pointLength=c,D.spotLength=m,D.rectAreaLength=S,D.hemiLength=x,D.numSunShadows=_,D.numDirectionalShadows=b,D.numPointShadows=A,D.numSpotShadows=v,D.numSpotMaps=T,D.numLightProbes=C,i.version=cw++)}function l(u,h){let p=0,f=0,d=0,_=0,M=0,g=0;const c=h.matrixWorldInverse;for(let m=0,S=u.length;m<S;m++){const x=u[m];if(x.isSunLight){const b=i.sun[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(c),p++}else if(x.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(c),f++}else if(x.isSpotLight){const b=i.spot[_];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(c),b.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(c),_++}else if(x.isRectAreaLight){const b=i.rectArea[M];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(c),r.identity(),s.copy(x.matrixWorld),s.premultiply(c),r.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),M++}else if(x.isPointLight){const b=i.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(c),d++}else if(x.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(c),g++}}}return{setup:o,setupView:l,state:i}}function __(e){const t=new hw(e),n=[],i=[],a=[];function s(p){h.camera=p,n.length=0,i.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),a.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){t.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function dw(e){let t=new WeakMap;function n(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new __(e),t.set(a,[o])):s>=r.length?(o=new __(e),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:n,dispose:i}}const pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mw=`uniform sampler2D shadow_pass;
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
}`,gw=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],vw=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],x_=new ye,Go=new q,Ih=new q;function _w(e,t,n){let i=new Ol;const a=new ae,s=new ae,r=new He,o=new DA,l=new LA,u={},h=n.maxTextureSize,p={[Qs]:Zn,[Zn]:Qs,[Yi]:Yi},f=new js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new Ei;_.setAttribute("position",new hs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Be(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let c=this.type;this.render=function(A,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===VM&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lc);const L=e.getRenderTarget(),C=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),I=e.state;I.setBlending(Zr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const k=c!==this.type;k&&v.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(B=>B.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,B=A.length;w<B;w++){const O=A[w],z=O.shadow;if(z===void 0){It("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);const Y=z.getFrameExtents();a.multiply(Y),s.copy(z.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/Y.x),a.x=s.x*Y.x,z.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/Y.y),a.y=s.y*Y.y,z.mapSize.y=s.y));const V=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=V,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Yo){if(O.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ea(a.x,a.y,{format:Js,type:aa,minFilter:qn,magFilter:qn,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new ho(a.x,a.y,Oi),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=_s,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn}else O.isPointLight?(z.map=new h0(a.x),z.map.depthTexture=new _y(a.x,ia)):(z.map=new ea(a.x,a.y),z.map.depthTexture=new ho(a.x,a.y,ia)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=_s,this.type===lc?(z.map.depthTexture.compareFunction=V?ry:sy,z.map.depthTexture.minFilter=qn,z.map.depthTexture.magFilter=qn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=xn,z.map.depthTexture.magFilter=xn);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==a.x||z.map.height!==a.y)&&z.map.setSize(a.x,a.y);const K=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,T);const at=z.camera.layers.mask&4294967294?z.camera.layers:T.layers;for(let Tt=0;Tt<K;Tt++){const zt=z.getCamera(Tt);if(O.isPointLight){const Q=z.camera,tt=z.matrix,st=O.distance||Q.far;st!==Q.far&&(Q.far=st,Q.updateProjectionMatrix()),Go.setFromMatrixPosition(O.matrixWorld),Q.position.copy(Go),Ih.copy(Q.position),Ih.add(gw[Tt]),Q.up.copy(vw[Tt]),Q.lookAt(Ih),Q.updateMatrixWorld(),tt.makeTranslation(-Go.x,-Go.y,-Go.z),x_.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(x_,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Tt),e.clear();else{Tt===0&&(e.setRenderTarget(z.map),e.clear());const Q=z.getViewport(Tt);r.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),I.viewport(r)}i=z.getFrustum(Tt),x(v,T,zt,O,at,this.type)}z.isPointLightShadow!==!0&&this.type===Yo&&m(z,T),z.needsUpdate=!1}c=this.type,g.needsUpdate=!1,e.setRenderTarget(L,C,D)};function m(A,v){const T=t.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new ea(a.x,a.y,{format:Js,type:aa}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,T,f,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,T,d,M,null)}function S(A,v,T,L){let C=null;const D=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=C.uuid,k=v.uuid;let w=u[I];w===void 0&&(w={},u[I]=w);let B=w[k];B===void 0&&(B=C.clone(),w[k]=B,v.addEventListener("dispose",b)),C=B}if(C.visible=v.visible,C.wireframe=v.wireframe,L===Yo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=e.properties.get(C);I.light=T}return C}function x(A,v,T,L,C,D){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Yo)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const w=t.update(A),B=A.material;if(Array.isArray(B)){const O=w.groups;for(let z=0,Y=O.length;z<Y;z++){const V=O[z],K=B[V.materialIndex];if(K&&K.visible){const at=S(A,K,L,D);A.onBeforeShadow(e,A,v,T,w,at,V),e.renderBufferDirect(T,null,w,at,A,V),A.onAfterShadow(e,A,v,T,w,at,V)}}}else if(B.visible){const O=S(A,B,L,D);A.onBeforeShadow(e,A,v,T,w,O,null),e.renderBufferDirect(T,null,w,O,A,null),A.onAfterShadow(e,A,v,T,w,O,null)}}const k=A.children;for(let w=0,B=k.length;w<B;w++)x(k[w],v,T,L,C,D)}function b(A){A.target.removeEventListener("dispose",b);for(const T in u){const L=u[T],C=A.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function xw(e,t){function n(){let N=!1;const et=new He;let J=null;const gt=new He(0,0,0,0);return{setMask:function(ft){J!==ft&&!N&&(e.colorMask(ft,ft,ft,ft),J=ft)},setLocked:function(ft){N=ft},setClear:function(ft,pt,Dt,Qt,lt){lt===!0&&(ft*=Qt,pt*=Qt,Dt*=Qt),et.set(ft,pt,Dt,Qt),gt.equals(et)===!1&&(e.clearColor(ft,pt,Dt,Qt),gt.copy(et))},reset:function(){N=!1,J=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,J=null,gt=null,ft=null;return{setReversed:function(pt){if(et!==pt){const Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),et=pt;const Qt=ft;ft=null,this.setClear(Qt)}},getReversed:function(){return et},setTest:function(pt){pt?rt(e.DEPTH_TEST):At(e.DEPTH_TEST)},setMask:function(pt){J!==pt&&!N&&(e.depthMask(pt),J=pt)},setFunc:function(pt){if(et&&(pt=Qb[pt]),gt!==pt){switch(pt){case jd:e.depthFunc(e.NEVER);break;case $d:e.depthFunc(e.ALWAYS);break;case tp:e.depthFunc(e.LESS);break;case Nl:e.depthFunc(e.LEQUAL);break;case ep:e.depthFunc(e.EQUAL);break;case np:e.depthFunc(e.GEQUAL);break;case ip:e.depthFunc(e.GREATER);break;case ap:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}gt=pt}},setLocked:function(pt){N=pt},setClear:function(pt){ft!==pt&&(ft=pt,et&&(pt=1-pt),e.clearDepth(pt))},reset:function(){N=!1,J=null,gt=null,ft=null,et=!1}}}function a(){let N=!1,et=null,J=null,gt=null,ft=null,pt=null,Dt=null,Qt=null,lt=null;return{setTest:function(Ot){N||(Ot?rt(e.STENCIL_TEST):At(e.STENCIL_TEST))},setMask:function(Ot){et!==Ot&&!N&&(e.stencilMask(Ot),et=Ot)},setFunc:function(Ot,Yt,Mt){(J!==Ot||gt!==Yt||ft!==Mt)&&(e.stencilFunc(Ot,Yt,Mt),J=Ot,gt=Yt,ft=Mt)},setOp:function(Ot,Yt,Mt){(pt!==Ot||Dt!==Yt||Qt!==Mt)&&(e.stencilOp(Ot,Yt,Mt),pt=Ot,Dt=Yt,Qt=Mt)},setLocked:function(Ot){N=Ot},setClear:function(Ot){lt!==Ot&&(e.clearStencil(Ot),lt=Ot)},reset:function(){N=!1,et=null,J=null,gt=null,ft=null,pt=null,Dt=null,Qt=null,lt=null}}}const s=new n,r=new i,o=new a;let l={};const u=new WeakMap;let h={},p={},f={},d=new WeakMap,_=[],M=null,g=!1,c=null,m=null,S=null,x=null,b=null,A=null,v=null,T=new Xt(0,0,0),L=0,C=!1,D=null,I=null,k=null,w=null,B=null;const O=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Y=0;const V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),z=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),z=Y>=2);let K=null,at={};const Tt=e.getParameter(e.SCISSOR_BOX),zt=e.getParameter(e.VIEWPORT),Q=new He().fromArray(Tt),tt=new He().fromArray(zt);function st(N,et,J,gt){const ft=new Uint8Array(4),pt=e.createTexture();e.bindTexture(N,pt),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<J;Dt++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(et,0,e.RGBA,1,1,gt,0,e.RGBA,e.UNSIGNED_BYTE,ft):e.texImage2D(et+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ft);return pt}const bt={};bt[e.TEXTURE_2D]=st(e.TEXTURE_2D,e.TEXTURE_2D,1),bt[e.TEXTURE_CUBE_MAP]=st(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[e.TEXTURE_2D_ARRAY]=st(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),bt[e.TEXTURE_3D]=st(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(e.DEPTH_TEST),r.setFunc(Nl),Zt(!1),Kt(gv),rt(e.CULL_FACE),Pt(Zr);function rt(N){h[N]!==!0&&(e.enable(N),h[N]=!0)}function At(N){h[N]!==!1&&(e.disable(N),h[N]=!1)}function Ht(N,et){return f[N]!==et?(e.bindFramebuffer(N,et),f[N]=et,N===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=et),N===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=et),!0):!1}function F(N,et){let J=_,gt=!1;if(N){J=d.get(et),J===void 0&&(J=[],d.set(et,J));const ft=N.textures;if(J.length!==ft.length||J[0]!==e.COLOR_ATTACHMENT0){for(let pt=0,Dt=ft.length;pt<Dt;pt++)J[pt]=e.COLOR_ATTACHMENT0+pt;J.length=ft.length,gt=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,gt=!0);gt&&e.drawBuffers(J)}function ut(N){return M!==N?(e.useProgram(N),M=N,!0):!1}const ct={[br]:e.FUNC_ADD,[_b]:e.FUNC_SUBTRACT,[xb]:e.FUNC_REVERSE_SUBTRACT};ct[Sb]=e.MIN,ct[Mb]=e.MAX;const _t={[yb]:e.ZERO,[Eb]:e.ONE,[Tb]:e.SRC_COLOR,[kM]:e.SRC_ALPHA,[Nb]:e.SRC_ALPHA_SATURATE,[Cb]:e.DST_COLOR,[Ab]:e.DST_ALPHA,[bb]:e.ONE_MINUS_SRC_COLOR,[XM]:e.ONE_MINUS_SRC_ALPHA,[wb]:e.ONE_MINUS_DST_COLOR,[Rb]:e.ONE_MINUS_DST_ALPHA,[Db]:e.CONSTANT_COLOR,[Lb]:e.ONE_MINUS_CONSTANT_COLOR,[Ub]:e.CONSTANT_ALPHA,[Ob]:e.ONE_MINUS_CONSTANT_ALPHA};function Pt(N,et,J,gt,ft,pt,Dt,Qt,lt,Ot){if(N===Zr){g===!0&&(At(e.BLEND),g=!1);return}if(g===!1&&(rt(e.BLEND),g=!0),N!==vb){if(N!==c||Ot!==C){if((m!==br||b!==br)&&(e.blendEquation(e.FUNC_ADD),m=br,b=br),Ot)switch(N){case fl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case vv:e.blendFunc(e.ONE,e.ONE);break;case _v:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xv:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:fe("WebGLState: Invalid blending: ",N);break}else switch(N){case fl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case vv:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case _v:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xv:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",N);break}S=null,x=null,A=null,v=null,T.set(0,0,0),L=0,c=N,C=Ot}return}ft=ft||et,pt=pt||J,Dt=Dt||gt,(et!==m||ft!==b)&&(e.blendEquationSeparate(ct[et],ct[ft]),m=et,b=ft),(J!==S||gt!==x||pt!==A||Dt!==v)&&(e.blendFuncSeparate(_t[J],_t[gt],_t[pt],_t[Dt]),S=J,x=gt,A=pt,v=Dt),(Qt.equals(T)===!1||lt!==L)&&(e.blendColor(Qt.r,Qt.g,Qt.b,lt),T.copy(Qt),L=lt),c=N,C=!1}function Ut(N,et){N.side===Yi?At(e.CULL_FACE):rt(e.CULL_FACE);let J=N.side===Zn;et&&(J=!J),Zt(J),N.blending===fl&&N.transparent===!1?Pt(Zr):Pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(e.SAMPLE_ALPHA_TO_COVERAGE):At(e.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(N){D!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),D=N)}function Kt(N){N!==mb?(rt(e.CULL_FACE),N!==I&&(N===gv?e.cullFace(e.BACK):N===gb?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):At(e.CULL_FACE),I=N}function Pe(N){N!==k&&(z&&e.lineWidth(N),k=N)}function Se(N,et,J){N?(rt(e.POLYGON_OFFSET_FILL),(w!==et||B!==J)&&(w=et,B=J,r.getReversed()&&(et=-et,J=-J),e.polygonOffset(et,J))):At(e.POLYGON_OFFSET_FILL)}function ke(N){N?rt(e.SCISSOR_TEST):At(e.SCISSOR_TEST)}function Je(N){N===void 0&&(N=e.TEXTURE0+O-1),K!==N&&(e.activeTexture(N),K=N)}function dn(N,et,J){J===void 0&&(K===null?J=e.TEXTURE0+O-1:J=K);let gt=at[J];gt===void 0&&(gt={type:void 0,texture:void 0},at[J]=gt),(gt.type!==N||gt.texture!==et)&&(K!==J&&(e.activeTexture(J),K=J),e.bindTexture(N,et||bt[N]),gt.type=N,gt.texture=et)}function P(){const N=at[K];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Hn(){try{e.compressedTexImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function Re(){try{e.compressedTexImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function ht(){try{e.texSubImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function qt(){try{e.compressedTexSubImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function Ft(){try{e.texStorage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function R(){try{e.texStorage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function y(){try{e.texImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function X(){try{e.texImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function ot(N){return p[N]!==void 0?p[N]:e.getParameter(N)}function it(N,et){p[N]!==et&&(e.pixelStorei(N,et),p[N]=et)}function dt(N){Q.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function xt(N){tt.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),tt.copy(N))}function j(N,et){let J=u.get(et);J===void 0&&(J=new WeakMap,u.set(et,J));let gt=J.get(N);gt===void 0&&(gt=e.getUniformBlockIndex(et,N.name),e.uniformBlockBinding(et,gt,gt),J.set(N,gt))}function $(N,et,J){const ft=u.get(et).get(N);l[ft]!==J&&(e.bindBufferBase(e.UNIFORM_BUFFER,ft,J),l[ft]=J)}function mt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},p={},K=null,at={},f={},l={},d=new WeakMap,_=[],M=null,g=!1,c=null,m=null,S=null,x=null,b=null,A=null,v=null,T=new Xt(0,0,0),L=0,C=!1,D=null,I=null,k=null,w=null,B=null,Q.set(0,0,e.canvas.width,e.canvas.height),tt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:At,bindFramebuffer:Ht,drawBuffers:F,useProgram:ut,setBlending:Pt,setMaterial:Ut,setFlipSided:Zt,setCullFace:Kt,setLineWidth:Pe,setPolygonOffset:Se,setScissorTest:ke,activeTexture:Je,bindTexture:dn,unbindTexture:P,compressedTexImage2D:Hn,compressedTexImage3D:Re,texImage2D:y,texImage3D:X,pixelStorei:it,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:$,texStorage2D:Ft,texStorage3D:R,texSubImage2D:Ce,texSubImage3D:ht,compressedTexSubImage2D:qt,compressedTexSubImage3D:Lt,scissor:dt,viewport:xt,reset:mt}}function Sw(e,t,n,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ae,h=new WeakMap,p=new Set;let f;const d=new WeakMap,_=new Set,M=new FinalizationRegistry(R=>_.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,y){return g?new OffscreenCanvas(R,y):Kc("canvas")}function m(R,y,X){let ot=1;const it=Ft(R);if((it.width>X||it.height>X)&&(ot=X/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const dt=Math.floor(ot*it.width),xt=Math.floor(ot*it.height);f===void 0&&(f=c(dt,xt));const j=y?c(dt,xt):f;return j.width=dt,j.height=xt,j.getContext("2d").drawImage(R,0,0,dt,xt),It("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+xt+")."),j}else return"data"in R&&It("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function S(R){return R.generateMipmaps}function x(R){e.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(R,y,X,ot,it,dt=!1){if(R!==null){if(e[R]!==void 0)return e[R];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===e.RED&&(X===e.FLOAT&&(j=e.R32F),X===e.HALF_FLOAT&&(j=e.R16F),X===e.UNSIGNED_BYTE&&(j=e.R8),X===e.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),X===e.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),y===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.R8UI),X===e.UNSIGNED_SHORT&&(j=e.R16UI),X===e.UNSIGNED_INT&&(j=e.R32UI),X===e.BYTE&&(j=e.R8I),X===e.SHORT&&(j=e.R16I),X===e.INT&&(j=e.R32I)),y===e.RG&&(X===e.FLOAT&&(j=e.RG32F),X===e.HALF_FLOAT&&(j=e.RG16F),X===e.UNSIGNED_BYTE&&(j=e.RG8),X===e.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),X===e.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.RG8UI),X===e.UNSIGNED_SHORT&&(j=e.RG16UI),X===e.UNSIGNED_INT&&(j=e.RG32UI),X===e.BYTE&&(j=e.RG8I),X===e.SHORT&&(j=e.RG16I),X===e.INT&&(j=e.RG32I)),y===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.RGB8UI),X===e.UNSIGNED_SHORT&&(j=e.RGB16UI),X===e.UNSIGNED_INT&&(j=e.RGB32UI),X===e.BYTE&&(j=e.RGB8I),X===e.SHORT&&(j=e.RGB16I),X===e.INT&&(j=e.RGB32I)),y===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),X===e.UNSIGNED_INT&&(j=e.RGBA32UI),X===e.BYTE&&(j=e.RGBA8I),X===e.SHORT&&(j=e.RGBA16I),X===e.INT&&(j=e.RGBA32I)),y===e.RGB&&(X===e.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),X===e.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),X===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),y===e.RGBA){const $=dt?Zc:se.getTransfer(it);X===e.FLOAT&&(j=e.RGBA32F),X===e.HALF_FLOAT&&(j=e.RGBA16F),X===e.UNSIGNED_BYTE&&(j=$===ge?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),X===e.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),X===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,y){let X;return R?y===null||y===ia||y===fo?X=e.DEPTH24_STENCIL8:y===Oi?X=e.DEPTH32F_STENCIL8:y===Ll&&(X=e.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ia||y===fo?X=e.DEPTH_COMPONENT24:y===Oi?X=e.DEPTH_COMPONENT32F:y===Ll&&(X=e.DEPTH_COMPONENT16),X}function T(R,y){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==qn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function L(R){const y=new WeakRef(R);i.get(R).__ref=y,_.add(y),M.register(R,y,y)}function C(R){const y=i.get(R).__ref;y!==void 0&&(_.delete(y),M.unregister(y))}function D(R){k(R.target)}function I(R){w(R.target)}function k(R){R.removeEventListener("dispose",D),C(R),O(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function w(R){R.removeEventListener("dispose",I),C(R),Y(R)}function B(){for(const R of _){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?w(y):k(y))}_.clear(),p.clear()}function O(R){const y=i.get(R);if(y.__webglInit===void 0)return;const X=R.source,ot=d.get(X);if(ot){const it=ot[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&z(R),Object.keys(ot).length===0&&d.delete(X)}i.remove(R)}function z(R){const y=i.get(R);e.deleteTexture(y.__webglTexture);const X=R.source,ot=d.get(X);delete ot[y.__cacheKey],r.memory.textures--}function Y(R){const y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&k(X),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let dt=0;dt<y.__webglFramebuffer[it].length;dt++)e.deleteFramebuffer(y.__webglFramebuffer[it][dt]);else e.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)e.deleteFramebuffer(y.__webglFramebuffer[it]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ot=R.textures;for(let it=0,dt=ot.length;it<dt;it++){const xt=i.get(ot[it]);xt.__webglTexture&&(e.deleteTexture(xt.__webglTexture),r.memory.textures--),i.remove(ot[it])}i.remove(R)}let V=0;function K(){V=0}function at(){return V}function Tt(R){V=R}function zt(){const R=V;return R>=a.maxTextures&&It("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),V+=1,R}function Q(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function tt(R,y){const X=i.get(R);if(R.isVideoTexture&&qt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const ot=R.image;if(ot===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(X,R,y);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+y)}function st(R,y){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Ut(X,R,y);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+y)}function bt(R,y){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){Ut(X,R,y);return}n.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+y)}function rt(R,y){const X=i.get(R);if(R.version>0&&X.__version!==R.version){Zt(X,R,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+y)}const At={[Xc]:e.REPEAT,[va]:e.CLAMP_TO_EDGE,[sp]:e.MIRRORED_REPEAT},Ht={[xn]:e.NEAREST,[Ib]:e.NEAREST_MIPMAP_NEAREST,[gu]:e.NEAREST_MIPMAP_LINEAR,[qn]:e.LINEAR,[ch]:e.LINEAR_MIPMAP_NEAREST,[ts]:e.LINEAR_MIPMAP_LINEAR},F={[Gb]:e.NEVER,[oy]:e.ALWAYS,[Vb]:e.LESS,[sy]:e.LEQUAL,[kb]:e.EQUAL,[ry]:e.GEQUAL,[Xb]:e.GREATER,[Wb]:e.NOTEQUAL};function ut(R,y){if(y.type===Oi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===qn||y.magFilter===ch||y.magFilter===gu||y.magFilter===ts||y.minFilter===qn||y.minFilter===ch||y.minFilter===gu||y.minFilter===ts)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,At[y.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,At[y.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,At[y.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Ht[y.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Ht[y.minFilter]),y.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,F[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===xn||y.minFilter!==gu&&y.minFilter!==ts||y.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ct(R,y){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",D),L(y));const ot=y.source;let it=d.get(ot);it===void 0&&(it={},d.set(ot,it));const dt=Q(y);if(dt!==R.__cacheKey){it[dt]===void 0&&(it[dt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,X=!0),it[dt].usedTimes++;const xt=it[R.__cacheKey];xt!==void 0&&(it[R.__cacheKey].usedTimes--,xt.usedTimes===0&&z(y)),R.__cacheKey=dt,R.__webglTexture=it[dt].texture}return X}function _t(R,y,X){return Math.floor(Math.floor(R/X)/y)}function Pt(R,y,X,ot){const dt=R.updateRanges;if(dt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,X,ot,y.data);else{dt.sort((N,et)=>N.start-et.start);let xt=0;for(let N=1;N<dt.length;N++){const et=dt[xt],J=dt[N],gt=et.start+et.count,ft=_t(J.start,y.width,4),pt=_t(et.start,y.width,4);J.start<=gt+1&&ft===pt&&_t(J.start+J.count-1,y.width,4)===ft?et.count=Math.max(et.count,J.start+J.count-et.start):(++xt,dt[xt]=J)}dt.length=xt+1;const j=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),mt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let N=0,et=dt.length;N<et;N++){const J=dt[N],gt=Math.floor(J.start/4),ft=Math.ceil(J.count/4),pt=gt%y.width,Dt=Math.floor(gt/y.width),Qt=ft,lt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,pt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Dt),n.texSubImage2D(e.TEXTURE_2D,0,pt,Dt,Qt,lt,X,ot,y.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,mt)}}function Ut(R,y,X){let ot=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ot=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ot=e.TEXTURE_3D);const it=ct(R,y),dt=y.source;n.bindTexture(ot,R.__webglTexture,e.TEXTURE0+X);const xt=i.get(dt);if(dt.version!==xt.__version||it===!0){if(n.activeTexture(e.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const lt=se.getPrimaries(se.workingColorSpace),Ot=y.colorSpace===Ya?null:se.getPrimaries(y.colorSpace),Yt=y.colorSpace===Ya||lt===Ot?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let $=m(y.image,!1,a.maxTextureSize);$=Lt(y,$);const mt=s.convert(y.format,y.colorSpace),N=s.convert(y.type);let et=A(y.internalFormat,mt,N,y.normalized,y.colorSpace,y.isVideoTexture);ut(ot,y);let J;const gt=y.mipmaps,ft=y.isVideoTexture!==!0,pt=xt.__version===void 0||it===!0,Dt=dt.dataReady,Qt=T(y,$);if(y.isDepthTexture)et=v(y.format===es,y.type),pt&&(ft?n.texStorage2D(e.TEXTURE_2D,1,et,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,et,$.width,$.height,0,mt,N,null));else if(y.isDataTexture)if(gt.length>0){ft&&pt&&n.texStorage2D(e.TEXTURE_2D,Qt,et,gt[0].width,gt[0].height);for(let lt=0,Ot=gt.length;lt<Ot;lt++)J=gt[lt],ft?Dt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,J.width,J.height,mt,N,J.data):n.texImage2D(e.TEXTURE_2D,lt,et,J.width,J.height,0,mt,N,J.data);y.generateMipmaps=!1}else ft?(pt&&n.texStorage2D(e.TEXTURE_2D,Qt,et,$.width,$.height),Dt&&Pt(y,$,mt,N)):n.texImage2D(e.TEXTURE_2D,0,et,$.width,$.height,0,mt,N,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ft&&pt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,et,gt[0].width,gt[0].height,$.depth);for(let lt=0,Ot=gt.length;lt<Ot;lt++)if(J=gt[lt],y.format!==ji)if(mt!==null)if(ft){if(Dt)if(y.layerUpdates.size>0){const Yt=jv(J.width,J.height,y.format,y.type);for(const Mt of y.layerUpdates){const me=J.data.subarray(Mt*Yt/J.data.BYTES_PER_ELEMENT,(Mt+1)*Yt/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,Mt,J.width,J.height,1,mt,me)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,$.depth,mt,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,lt,et,J.width,J.height,$.depth,0,J.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Dt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,$.depth,mt,N,J.data):n.texImage3D(e.TEXTURE_2D_ARRAY,lt,et,J.width,J.height,$.depth,0,mt,N,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ft&&pt&&n.texStorage2D(e.TEXTURE_2D,Qt,et,gt[0].width,gt[0].height);for(let lt=0,Ot=gt.length;lt<Ot;lt++)J=gt[lt],y.format!==ji?mt!==null?ft?Dt&&n.compressedTexSubImage2D(e.TEXTURE_2D,lt,0,0,J.width,J.height,mt,J.data):n.compressedTexImage2D(e.TEXTURE_2D,lt,et,J.width,J.height,0,J.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Dt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,J.width,J.height,mt,N,J.data):n.texImage2D(e.TEXTURE_2D,lt,et,J.width,J.height,0,mt,N,J.data)}else if(y.isDataArrayTexture)if(ft){if(pt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,et,$.width,$.height,$.depth),Dt)if(y.layerUpdates.size>0){const lt=jv($.width,$.height,y.format,y.type);for(const Ot of y.layerUpdates){const Yt=$.data.subarray(Ot*lt/$.data.BYTES_PER_ELEMENT,(Ot+1)*lt/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ot,$.width,$.height,1,mt,N,Yt)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,N,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,et,$.width,$.height,$.depth,0,mt,N,$.data);else if(y.isData3DTexture)ft?(pt&&n.texStorage3D(e.TEXTURE_3D,Qt,et,$.width,$.height,$.depth),Dt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,N,$.data)):n.texImage3D(e.TEXTURE_3D,0,et,$.width,$.height,$.depth,0,mt,N,$.data);else if(y.isFramebufferTexture){if(pt)if(ft)n.texStorage2D(e.TEXTURE_2D,Qt,et,$.width,$.height);else{let lt=$.width,Ot=$.height;for(let Yt=0;Yt<Qt;Yt++)n.texImage2D(e.TEXTURE_2D,Yt,et,lt,Ot,0,mt,N,null),lt>>=1,Ot>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in e){const lt=e.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),$.parentNode!==lt){lt.appendChild($),p.add(y),lt.onpaint=Ot=>{const Yt=Ot.changedElements;for(const Mt of p)Yt.includes(Mt.image)&&(Mt.needsUpdate=!0)},lt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,$);else{const Yt=e.RGBA,Mt=e.RGBA,me=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Yt,Mt,me,$)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ft&&pt){const lt=Ft(gt[0]);n.texStorage2D(e.TEXTURE_2D,Qt,et,lt.width,lt.height)}for(let lt=0,Ot=gt.length;lt<Ot;lt++)J=gt[lt],ft?Dt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,mt,N,J):n.texImage2D(e.TEXTURE_2D,lt,et,mt,N,J);y.generateMipmaps=!1}else if(ft){if(pt){const lt=Ft($);n.texStorage2D(e.TEXTURE_2D,Qt,et,lt.width,lt.height)}Dt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,N,$)}else n.texImage2D(e.TEXTURE_2D,0,et,mt,N,$);S(y)&&y.mipmapsAutoUpdate===!0&&x(ot),xt.__version=dt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Zt(R,y,X){if(y.image.length!==6)return;const ot=ct(R,y),it=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+X);const dt=i.get(it);if(it.version!==dt.__version||ot===!0){n.activeTexture(e.TEXTURE0+X);const xt=se.getPrimaries(se.workingColorSpace),j=y.colorSpace===Ya?null:se.getPrimaries(y.colorSpace),$=y.colorSpace===Ya||xt===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const mt=y.isCompressedTexture||y.image[0].isCompressedTexture,N=y.image[0]&&y.image[0].isDataTexture,et=[];for(let Mt=0;Mt<6;Mt++)!mt&&!N?et[Mt]=m(y.image[Mt],!0,a.maxCubemapSize):et[Mt]=N?y.image[Mt].image:y.image[Mt],et[Mt]=Lt(y,et[Mt]);const J=et[0],gt=s.convert(y.format,y.colorSpace),ft=s.convert(y.type);let pt=A(y.internalFormat,gt,ft,y.normalized,y.colorSpace);const Dt=y.isVideoTexture!==!0,Qt=dt.__version===void 0||ot===!0,lt=it.dataReady;let Ot=T(y,J);ut(e.TEXTURE_CUBE_MAP,y);let Yt;if(y.isDepthTexture){if(pt=v(y.format===es,y.type),Qt)if(Dt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let Mt=0;Mt<6;Mt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,J.width,J.height,0,gt,ft,null)}else if(mt){Dt&&Qt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ot,pt,J.width,J.height);for(let Mt=0;Mt<6;Mt++){Yt=et[Mt].mipmaps;for(let me=0;me<Yt.length;me++){const sn=Yt[me];y.format!==ji?gt!==null?Dt?lt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me,0,0,sn.width,sn.height,gt,sn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me,pt,sn.width,sn.height,0,sn.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me,0,0,sn.width,sn.height,gt,ft,sn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me,pt,sn.width,sn.height,0,gt,ft,sn.data)}}}else{if(Yt=y.mipmaps,Dt&&Qt){Yt.length>0&&Ot++;const Mt=Ft(et[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ot,pt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(N){Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,et[Mt].width,et[Mt].height,gt,ft,et[Mt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,et[Mt].width,et[Mt].height,0,gt,ft,et[Mt].data);for(let me=0;me<Yt.length;me++){const La=Yt[me].image[Mt].image;Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me+1,0,0,La.width,La.height,gt,ft,La.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me+1,pt,La.width,La.height,0,gt,ft,La.data)}}else{Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,gt,ft,et[Mt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,pt,gt,ft,et[Mt]);for(let me=0;me<Yt.length;me++){const sn=Yt[me];Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me+1,0,0,gt,ft,sn.image[Mt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,me+1,pt,gt,ft,sn.image[Mt])}}}S(y)&&y.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),dt.__version=it.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Kt(R,y,X,ot,it,dt){const xt=s.convert(X.format,X.colorSpace),j=s.convert(X.type),$=A(X.internalFormat,xt,j,X.normalized,X.colorSpace),mt=i.get(y),N=i.get(X);if(N.__renderTarget=y,!mt.__hasExternalTextures){const et=Math.max(1,y.width>>dt),J=Math.max(1,y.height>>dt);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,dt,$,et,J,y.depth,0,xt,j,null):n.texImage2D(it,dt,$,et,J,0,xt,j,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),ht(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ot,it,N.__webglTexture,0,Ce(y)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ot,it,N.__webglTexture,dt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pe(R,y,X){if(e.bindRenderbuffer(e.RENDERBUFFER,R),y.depthBuffer){const ot=y.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,dt=v(y.stencilBuffer,it),xt=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ht(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(y),dt,y.width,y.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(y),dt,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,dt,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,R)}else{const ot=y.textures;for(let it=0;it<ot.length;it++){const dt=ot[it],xt=s.convert(dt.format,dt.colorSpace),j=s.convert(dt.type),$=A(dt.internalFormat,xt,j,dt.normalized,dt.colorSpace);ht(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(y),$,y.width,y.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(y),$,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,$,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(R,y,X){const ot=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=i.get(y.depthTexture);it.__renderTarget=y;const dt=ot?y.depthTexture.image[0]:y.depthTexture.image;(!it.__webglTexture||dt.width!==y.width||dt.height!==y.height)&&(dt.width=y.width,dt.height=y.height,y.depthTexture.needsUpdate=!0),ot?rt(y.depthTexture,0):tt(y.depthTexture,0);const xt=it.__webglTexture,j=Ce(y),$=ot?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,mt=y.depthTexture.format===es?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===_s)ht(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,mt,$,xt,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,mt,$,xt,0);else if(y.depthTexture.format===es)ht(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,mt,$,xt,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,mt,$,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(R){const y=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ot){const it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=ot}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let ot=0;ot<6;ot++)Se(y.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Se(y.__webglFramebuffer[0],R,0):Se(y.__webglFramebuffer,R,0);else if(X){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]===void 0)y.__webglDepthbuffer[ot]=e.createRenderbuffer(),Pe(y.__webglDepthbuffer[ot],R,!1);else{const it=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer[ot];e.bindRenderbuffer(e.RENDERBUFFER,dt),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Pe(y.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,dt),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,dt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Je(R,y,X){const ot=i.get(R);y!==void 0&&Kt(ot.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&ke(R)}function dn(R){const y=R.texture,X=i.get(R),ot=i.get(y);R.addEventListener("dispose",I),L(R);const it=R.textures,dt=R.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=e.createTexture()),ot.__version=y.version,r.memory.textures++),dt){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let $=0;$<y.mipmaps.length;$++)X.__webglFramebuffer[j][$]=e.createFramebuffer()}else X.__webglFramebuffer[j]=e.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)X.__webglFramebuffer[j]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(xt)for(let j=0,$=it.length;j<$;j++){const mt=i.get(it[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&ht(R)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){const $=it[j];X.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[j]);const mt=s.convert($.format,$.colorSpace),N=s.convert($.type),et=A($.internalFormat,mt,N,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),J=Ce(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,et,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,X.__webglColorRenderbuffer[j])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),Pe(X.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(dt){n.bindTexture(e.TEXTURE_CUBE_MAP,ot.__webglTexture),ut(e.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Kt(X.__webglFramebuffer[j][$],R,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else Kt(X.__webglFramebuffer[j],R,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(y)?x(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}else if(xt){for(let j=0,$=it.length;j<$;j++){const mt=it[j],N=i.get(mt);let et=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(et,N.__webglTexture),ut(et,mt),Kt(X.__webglFramebuffer,R,mt,e.COLOR_ATTACHMENT0+j,et,0),S(mt)&&x(et)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(j,ot.__webglTexture),ut(j,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Kt(X.__webglFramebuffer[$],R,y,e.COLOR_ATTACHMENT0,j,$);else Kt(X.__webglFramebuffer,R,y,e.COLOR_ATTACHMENT0,j,0);S(y)?x(j):y.mipmaps.length>0&&e.texParameteri(j,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&ke(R)}function P(R){const y=R.textures;for(let X=0,ot=y.length;X<ot;X++){const it=y[X];if(S(it)&&it.mipmapsAutoUpdate===!0){const dt=b(R),xt=i.get(it).__webglTexture;n.bindTexture(dt,xt),x(dt),n.unbindTexture()}}}const Hn=[];function Re(R){if(R.samples>0){if(ht(R)===!1){const y=R.textures,X=R.width,ot=R.height;let it=e.COLOR_BUFFER_BIT;const dt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=i.get(R),j=y.length>1;if(j)for(let mt=0;mt<y.length;mt++)n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);const N=i.get(y[mt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}e.blitFramebuffer(0,0,X,ot,0,0,X,ot,it,e.NEAREST),l===!0&&(Hn.length=0,Hn.push(e.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Hn.push(dt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Hn))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<y.length;mt++){n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);const N=i.get(y[mt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Ce(R){return Math.min(a.maxSamples,R.samples)}function ht(R){const y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function qt(R){const y=r.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Lt(R,y){const X=R.colorSpace,ot=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Yc&&X!==Ya&&(se.getTransfer(X)===ge?(ot!==ji||it!==ii)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",X)),y}function Ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=zt,this.resetTextureUnits=K,this.getTextureUnits=at,this.setTextureUnits=Tt,this.setTexture2D=tt,this.setTexture2DArray=st,this.setTexture3D=bt,this.setTextureCube=rt,this.rebindTextures=Je,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=ht,this.dispose=B}function Mw(e,t){function n(i,a=Ya){let s;const r=se.getTransfer(a);if(i===ii)return e.UNSIGNED_BYTE;if(i===$m)return e.UNSIGNED_SHORT_4_4_4_4;if(i===t0)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ey)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ny)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===$M)return e.BYTE;if(i===ty)return e.SHORT;if(i===Ll)return e.UNSIGNED_SHORT;if(i===jm)return e.INT;if(i===ia)return e.UNSIGNED_INT;if(i===Oi)return e.FLOAT;if(i===aa)return e.HALF_FLOAT;if(i===iy)return e.ALPHA;if(i===ay)return e.RGB;if(i===ji)return e.RGBA;if(i===_s)return e.DEPTH_COMPONENT;if(i===es)return e.DEPTH_STENCIL;if(i===e0)return e.RED;if(i===n0)return e.RED_INTEGER;if(i===Js)return e.RG;if(i===i0)return e.RG_INTEGER;if(i===a0)return e.RGBA_INTEGER;if(i===uc||i===cc||i===fc||i===hc)if(r===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===uc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===uc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rp||i===op||i===lp||i===up)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===op)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===up)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cp||i===fp||i===hp||i===dp||i===pp||i===Wc||i===mp)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cp||i===fp)return r===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===dp)return s.COMPRESSED_R11_EAC;if(i===pp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wc)return s.COMPRESSED_RG11_EAC;if(i===mp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gp||i===vp||i===_p||i===xp||i===Sp||i===Mp||i===yp||i===Ep||i===Tp||i===bp||i===Ap||i===Rp||i===Cp||i===wp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===gp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_p)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ep)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Tp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ap)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Np||i===Dp||i===Lp)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Np)return r===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Up||i===Op||i===qc||i===zp)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Up)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Op)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const yw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ew=`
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

}`;class Tw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new xy(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new js({vertexShader:yw,fragmentShader:Ew,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Be(new ya(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bw extends ar{constructor(t,n){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,u=null,h=null,p=null,f=null,d=null,_=null;const M=typeof XRWebGLBinding<"u",g=new Tw,c={},m=n.getContextAttributes();let S=null,x=null;const b=[],A=[],v=new ae;let T=null,L=null;const C=new Di;C.viewport=new He;const D=new Di;D.viewport=new He;const I=[C,D],k=new IA;let w=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let tt=b[Q];return tt===void 0&&(tt=new xh,b[Q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Q){let tt=b[Q];return tt===void 0&&(tt=new xh,b[Q]=tt),tt.getGripSpace()},this.getHand=function(Q){let tt=b[Q];return tt===void 0&&(tt=new xh,b[Q]=tt),tt.getHandSpace()};function O(Q){const tt=A.indexOf(Q.inputSource);if(tt===-1)return;const st=b[tt];st!==void 0&&(st.update(Q.inputSource,Q.frame,u||r),st.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){a.removeEventListener("select",O),a.removeEventListener("selectstart",O),a.removeEventListener("selectend",O),a.removeEventListener("squeeze",O),a.removeEventListener("squeezestart",O),a.removeEventListener("squeezeend",O),a.removeEventListener("end",z),a.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<b.length;Q++){const tt=A[Q];tt!==null&&(A[Q]=null,b[Q].disconnect(tt))}w=null,B=null,g.reset();for(const Q in c)delete c[Q];if(t.setRenderTarget(S),d=null,f=null,p=null,a=null,x=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),L!==null){const Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(Q){if(a=Q,a!==null){if(S=t.getRenderTarget(),a.addEventListener("select",O),a.addEventListener("selectstart",O),a.addEventListener("selectend",O),a.addEventListener("squeeze",O),a.addEventListener("squeezestart",O),a.addEventListener("squeezeend",O),a.addEventListener("end",z),a.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,bt=null,rt=null;m.depth&&(rt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,st=m.stencil?es:_s,bt=m.stencil?fo:ia);const At={colorFormat:n.RGBA8,depthFormat:rt,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(At),a.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ea(f.textureWidth,f.textureHeight,{format:ji,type:ii,depthTexture:new ho(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(a,n,st),a.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ea(d.framebufferWidth,d.framebufferHeight,{format:ji,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await a.requestReferenceSpace(o),zt.setContext(a),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Q){for(let tt=0;tt<Q.removed.length;tt++){const st=Q.removed[tt],bt=A.indexOf(st);bt>=0&&(A[bt]=null,b[bt].disconnect(st))}for(let tt=0;tt<Q.added.length;tt++){const st=Q.added[tt];let bt=A.indexOf(st);if(bt===-1){for(let At=0;At<b.length;At++)if(At>=A.length){A.push(st),bt=At;break}else if(A[At]===null){A[At]=st,bt=At;break}if(bt===-1)break}const rt=b[bt];rt&&rt.connect(st)}}function V(Q,tt){tt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(tt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(a===null)return;let tt=Q.near,st=Q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(st=g.depthFar)),k.near=D.near=C.near=tt,k.far=D.far=C.far=st,(w!==k.near||B!==k.far)&&(a.updateRenderState({depthNear:k.near,depthFar:k.far}),w=k.near,B=k.far),k.layers.mask=Q.layers.mask|6,C.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;const bt=Q.parent,rt=k.cameras;V(k,bt);for(let At=0;At<rt.length;At++)V(rt[At],bt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,k,bt)};function K(Q,tt,st){st===null?Q.matrix.copy(tt.matrixWorld):(Q.matrix.copy(st.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(tt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(tt.projectionMatrix),Q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ip*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Q){return c[Q]};let at=null;function Tt(Q,tt){if(h=tt.getViewerPose(u||r),_=tt,h!==null){const st=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let bt=!1;st.length!==k.cameras.length&&(k.cameras.length=0,bt=!0);for(let F=0;F<st.length;F++){const ut=st[F];let ct=null;if(d!==null)ct=d.getViewport(ut);else{const Pt=p.getViewSubImage(f,ut);ct=Pt.viewport,F===0&&(t.setRenderTargetTextures(x,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(x))}let _t=I[F];_t===void 0&&(_t=new Di,_t.layers.enable(F),_t.viewport=new He,I[F]=_t),_t.matrix.fromArray(ut.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(ut.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(ct.x,ct.y,ct.width,ct.height),F===0&&(k.matrix.copy(_t.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),bt===!0&&k.cameras.push(_t)}const rt=a.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const F=p.getDepthInformation(st[0]);F&&F.isValid&&F.texture&&g.init(F,a.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),p=i.getBinding();for(let F=0;F<st.length;F++){const ut=st[F].camera;if(ut){let ct=c[ut];ct||(ct=new xy,c[ut]=ct);const _t=p.getCameraImage(ut);ct.sourceTexture=_t}}}}for(let st=0;st<b.length;st++){const bt=A[st],rt=b[st];bt!==null&&rt!==void 0&&rt.update(bt,tt,u||r)}at&&at(Q,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),_=null}const zt=new Ey;zt.setAnimationLoop(Tt),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}}const Aw=new ye,Uy=new Gt;Uy.set(-1,0,0,0,1,0,0,0,1);function Rw(e,t){function n(g,c){g.matrixAutoUpdate===!0&&g.updateMatrix(),c.value.copy(g.matrix)}function i(g,c){c.color.getRGB(g.fogColor.value,Sy(e)),c.isFog?(g.fogNear.value=c.near,g.fogFar.value=c.far):c.isFogExp2&&(g.fogDensity.value=c.density)}function a(g,c,m,S,x){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(g,c):c.isMeshLambertMaterial?(s(g,c),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(g,c),p(g,c)):c.isMeshPhongMaterial?(s(g,c),h(g,c),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(g,c),f(g,c),c.isMeshPhysicalMaterial&&d(g,c,x)):c.isMeshMatcapMaterial?(s(g,c),_(g,c)):c.isMeshDepthMaterial?s(g,c):c.isMeshDistanceMaterial?(s(g,c),M(g,c)):c.isMeshNormalMaterial?s(g,c):c.isLineBasicMaterial?(r(g,c),c.isLineDashedMaterial&&o(g,c)):c.isPointsMaterial?l(g,c,m,S):c.isSpriteMaterial?u(g,c):c.isShadowMaterial?(g.color.value.copy(c.color),g.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(g,c){g.opacity.value=c.opacity,c.color&&g.diffuse.value.copy(c.color),c.emissive&&g.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(g.map.value=c.map,n(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,n(c.alphaMap,g.alphaMapTransform)),c.bumpMap&&(g.bumpMap.value=c.bumpMap,n(c.bumpMap,g.bumpMapTransform),g.bumpScale.value=c.bumpScale,c.side===Zn&&(g.bumpScale.value*=-1)),c.normalMap&&(g.normalMap.value=c.normalMap,n(c.normalMap,g.normalMapTransform),g.normalScale.value.copy(c.normalScale),c.side===Zn&&g.normalScale.value.negate()),c.displacementMap&&(g.displacementMap.value=c.displacementMap,n(c.displacementMap,g.displacementMapTransform),g.displacementScale.value=c.displacementScale,g.displacementBias.value=c.displacementBias),c.emissiveMap&&(g.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,g.emissiveMapTransform)),c.specularMap&&(g.specularMap.value=c.specularMap,n(c.specularMap,g.specularMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest);const m=t.get(c),S=m.envMap,x=m.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Aw.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uy),g.reflectivity.value=c.reflectivity,g.ior.value=c.ior,g.refractionRatio.value=c.refractionRatio),c.lightMap&&(g.lightMap.value=c.lightMap,g.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,g.lightMapTransform)),c.aoMap&&(g.aoMap.value=c.aoMap,g.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,g.aoMapTransform))}function r(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,c.map&&(g.map.value=c.map,n(c.map,g.mapTransform))}function o(g,c){g.dashSize.value=c.dashSize,g.totalSize.value=c.dashSize+c.gapSize,g.scale.value=c.scale}function l(g,c,m,S){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.size.value=c.size*m,g.scale.value=S*.5,c.map&&(g.map.value=c.map,n(c.map,g.uvTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,n(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function u(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.rotation.value=c.rotation,c.map&&(g.map.value=c.map,n(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,n(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function h(g,c){g.specular.value.copy(c.specular),g.shininess.value=Math.max(c.shininess,1e-4)}function p(g,c){c.gradientMap&&(g.gradientMap.value=c.gradientMap)}function f(g,c){g.metalness.value=c.metalness,c.metalnessMap&&(g.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,g.metalnessMapTransform)),g.roughness.value=c.roughness,c.roughnessMap&&(g.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,g.roughnessMapTransform)),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)}function d(g,c,m){g.ior.value=c.ior,c.diffuseRoughness>0&&(g.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=c.diffuseRoughnessMap,n(c.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),c.sheen>0&&(g.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),g.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(g.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,g.sheenColorMapTransform)),c.sheenRoughnessMap&&(g.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,g.sheenRoughnessMapTransform))),c.clearcoat>0&&(g.clearcoat.value=c.clearcoat,g.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(g.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,g.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(g.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Zn&&g.clearcoatNormalScale.value.negate())),c.dispersion>0&&(g.dispersion.value=c.dispersion),c.retroreflectivity>0&&(g.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(g.iridescence.value=c.iridescence,g.iridescenceIOR.value=c.iridescenceIOR,g.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(g.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,g.iridescenceMapTransform)),c.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),c.transmission>0&&(g.transmission.value=c.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),c.transmissionMap&&(g.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,g.transmissionMapTransform)),g.thickness.value=c.thickness,c.thicknessMap&&(g.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=c.attenuationDistance,g.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(g.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(g.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=c.specularIntensity,g.specularColor.value.copy(c.specularColor),c.specularColorMap&&(g.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,g.specularColorMapTransform)),c.specularIntensityMap&&(g.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,c){c.matcap&&(g.matcap.value=c.matcap)}function M(g,c){const m=t.get(c).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Cw(e,t,n,i){let a={},s={};function r(m,S){const x=S.program;i.uniformBlockBinding(m,x,a[m.id])}function o(m,S){let x=a[m.id];x===void 0&&(_(m),x=l(m),a[m.id]=x,m.addEventListener("dispose",g));const b=S.program;i.updateUBOMapping(m,b);const A=t.render.frame;s[m.id]!==A&&(u(m),s[m.id]=A)}function l(m){const S=e.createBuffer(),x=m.__size,b=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,x,b),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function u(m){const S=a[m.id],x=m.uniforms,b=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let A=0,v=x.length;A<v;A++){const T=x[A];if(Array.isArray(T))for(let L=0,C=T.length;L<C;L++)h(T[L],A,L,b);else h(T,A,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(m,S,x,b){if(f(m,S,x,b)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let T=0;for(let L=0;L<v.length;L++){const C=v[L],D=M(C,!0);p(C,m.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,S,x){typeof m=="number"||typeof m=="boolean"?S[x]=m:m.isMatrix3?(S[x]=m.elements[0],S[x+1]=m.elements[1],S[x+2]=m.elements[2],S[x+3]=0,S[x+4]=m.elements[3],S[x+5]=m.elements[4],S[x+6]=m.elements[5],S[x+7]=0,S[x+8]=m.elements[6],S[x+9]=m.elements[7],S[x+10]=m.elements[8],S[x+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-x),x):m.toArray(S,x)}function f(m,S,x,b){const A=m.value,v=S+"_"+x;if(Array.isArray(A)){b[v]===void 0&&(b[v]=[]);const T=b[v];let L=!1;for(let C=0;C<A.length;C++)d(A[C],T,C)===!0&&(L=!0);return L}return d(A,b,v)}function d(m,S,x){if(S[x]===void 0)return typeof m=="number"||typeof m=="boolean"?S[x]=m:ArrayBuffer.isView(m)?S[x]=m.slice():S[x]=m.clone(),!0;{const b=S[x];if(typeof m=="number"||typeof m=="boolean"){if(b!==m)return S[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(b.equals(m)===!1)return b.copy(m),!0}}return!1}function _(m){const S=m.uniforms;let x=0;const b=16;for(let v=0,T=S.length;v<T;v++){const L=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,D=L.length;C<D;C++){const I=L[C],k=Array.isArray(I.value)?I.value:[I.value],w=Array.isArray(S[v])||Array.isArray(I.value);let B=x;for(let z=0,Y=k.length;z<Y;z++){const V=k[z],K=M(V,w),at=x%b,Tt=at%K.boundary,zt=at+Tt;x+=Tt,zt!==0&&b-zt<K.storage&&(x+=b-zt),z===0&&(B=x),x+=K.storage}const O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((x-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}const A=x%b;return A>0&&(x+=b-A),m.__size=x,m.__cache={},this}function M(m,S){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):It("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(m){const S=m.target;S.removeEventListener("dispose",g),e.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function c(){for(const m in a)e.deleteBuffer(a[m]);a={},s={}}return{bind:r,update:o,dispose:c}}const ww=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function Nw(){return Vi===null&&(Vi=new my(ww,16,16,Js,aa),Vi.name="DFG_LUT",Vi.minFilter=qn,Vi.magFilter=qn,Vi.wrapS=va,Vi.wrapT=va,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class Dw{constructor(t={}){const{canvas:n=Zb(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const M=d,g=new Set([a0,i0,n0]),c=new Set([ii,ia,Ll,fo,$m,t0]),m=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let b=null,A=null;const v=[],T=[];let L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,I=null,k=null,w=null,B=null;this._outputColorSpace=wn;let O=0,z=0,Y=null,V=-1,K=null;const at=new He,Tt=new He;let zt=null;const Q=new Xt(0);let tt=0,st=n.width,bt=n.height,rt=1,At=null,Ht=null;const F=new He(0,0,st,bt),ut=new He(0,0,st,bt);let ct=!1;const _t=new Ol,Pt=new l0;let Ut=!1,Zt=!1;const Kt=new ye,Pe=new q,Se=new He,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function dn(){return Y===null?rt:1}let P=i;function Hn(E,U){return n.getContext(E,U)}let Re,Ce,ht,qt,Lt,Ft,R,y,X,ot,it,dt,xt,j,$,mt,N,et,J,gt,ft,pt,Dt;try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Qm}`),n.addEventListener("webglcontextlost",Ot,!1),n.addEventListener("webglcontextrestored",Yt,!1),n.addEventListener("webglcontextcreationerror",Mt,!1),P===null){const U="webgl2";if(P=Hn(U,E),P===null)throw Hn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw n.removeEventListener("webglcontextlost",Ot,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",Mt,!1),fe("WebGLRenderer: "+E.message),E}function Qt(){Re=new O2(P),Re.init(),ft=new Mw(P,Re),Ce=new E2(P,Re,t,ft),ht=new xw(P,Re),Ce.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),k=P.createFramebuffer(),w=P.createFramebuffer(),B=P.createFramebuffer(),qt=new I2(P),Lt=new sw,Ft=new Sw(P,Re,ht,Lt,Ce,ft,qt),R=new U2(C),y=new FA(P),pt=new M2(P,y),X=new z2(P,y,qt,pt),ot=new F2(P,X,y,pt,qt),et=new B2(P,Ce,Ft),$=new T2(Lt),it=new aw(C,R,Re,Ce,pt,$),dt=new Rw(C,Lt),xt=new ow,j=new dw(Re),N=new S2(C,R,ht,ot,_,l),mt=new _w(C,ot,Ce),Dt=new Cw(P,qt,Ce,ht),J=new y2(P,Re,qt),gt=new P2(P,Re,qt),qt.programs=it.programs,C.capabilities=Ce,C.extensions=Re,C.properties=Lt,C.renderLists=xt,C.shadowMap=mt,C.state=ht,C.info=qt}M!==ii&&(L=new G2(M,n.width,n.height,o,a,s));const lt=new bw(C,P);this.xr=lt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(E){E!==void 0&&(rt=E,this.setSize(st,bt,!1))},this.getSize=function(E){return E.set(st,bt)},this.setSize=function(E,U,Z=!0){if(lt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,bt=U,n.width=Math.floor(E*rt),n.height=Math.floor(U*rt),Z===!0&&(n.style.width=E+"px",n.style.height=U+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(st*rt,bt*rt).floor()},this.setDrawingBufferSize=function(E,U,Z){st=E,bt=U,rt=Z,n.width=Math.floor(E*Z),n.height=Math.floor(U*Z),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(M===ii){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(F)},this.setViewport=function(E,U,Z,G){E.isVector4?F.set(E.x,E.y,E.z,E.w):F.set(E,U,Z,G),ht.viewport(at.copy(F).multiplyScalar(dn()).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,U,Z,G){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,U,Z,G),ht.scissor(Tt.copy(ut).multiplyScalar(dn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(E){ht.setScissorTest(ct=E)},this.setOpaqueSort=function(E){At=E},this.setTransparentSort=function(E){Ht=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Z=!0){let G=0;if(E){let W=!1;if(Y!==null){const St=Y.texture.format;W=g.has(St)}if(W){const St=Y.texture.type,Rt=c.has(St),vt=N.getClearColor(),Et=N.getClearAlpha(),Nt=vt.r,kt=vt.g,ee=vt.b;Rt?(m[0]=Nt,m[1]=kt,m[2]=ee,m[3]=Et,P.clearBufferuiv(P.COLOR,0,m)):(S[0]=Nt,S[1]=kt,S[2]=ee,S[3]=Et,P.clearBufferiv(P.COLOR,0,S))}else G|=P.COLOR_BUFFER_BIT}U&&(G|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){n.removeEventListener("webglcontextlost",Ot,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",Mt,!1),N.dispose(),xt.dispose(),j.dispose(),Ft.dispose(),Lt.dispose(),R.dispose(),ot.dispose(),X.dispose(),pt.dispose(),Dt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",_0),lt.removeEventListener("sessionend",x0),ys.stop()};function Ot(E){E.preventDefault(),yv("WebGLRenderer: Context Lost."),D=!0}function Yt(){yv("WebGLRenderer: Context Restored."),D=!1;const E=qt.autoReset,U=mt.enabled,Z=mt.autoUpdate,G=mt.needsUpdate,W=mt.type;Qt(),qt.autoReset=E,mt.enabled=U,mt.autoUpdate=Z,mt.needsUpdate=G,mt.type=W}function Mt(E){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){const U=E.target;U.removeEventListener("dispose",me),sn(U)}function sn(E){La(E),Lt.remove(E)}function La(E){const U=Lt.get(E).programs;U!==void 0&&(U.forEach(function(Z){it.releaseProgram(Z)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Z,G,W,St){U===null&&(U=ke);const Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,vt=Iy(E,U,Z,G,W);ht.setMaterial(G,Rt);let Et=Z.index,Nt=1;if(G.wireframe===!0){if(Et=X.getWireframeAttribute(Z),Et===void 0)return;Nt=2}const kt=Z.drawRange,ee=Z.attributes.position;let Ct=kt.start*Nt,ne=(kt.start+kt.count)*Nt;St!==null&&(Ct=Math.max(Ct,St.start*Nt),ne=Math.min(ne,(St.start+St.count)*Nt)),Et!==null?(Ct=Math.max(Ct,0),ne=Math.min(ne,Et.count)):ee!=null&&(Ct=Math.max(Ct,0),ne=Math.min(ne,ee.count));const qe=ne-Ct;if(qe<0||qe===1/0)return;pt.setup(W,G,vt,Z,Et);let we,Ee=J;if(Et!==null&&(we=y.get(Et),Ee=gt,Ee.setIndex(we)),W.isMesh)G.wireframe===!0?(ht.setLineWidth(G.wireframeLinewidth*dn()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(W.isLine){let Tn=G.linewidth;Tn===void 0&&(Tn=1),ht.setLineWidth(Tn*dn()),W.isLineSegments?Ee.setMode(P.LINES):W.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else W.isPoints?Ee.setMode(P.POINTS):W.isSprite&&Ee.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Tn=W._multiDrawStarts,wt=W._multiDrawCounts,Un=W._multiDrawCount,ue=Et?y.get(Et).bytesPerElement:1,Es=Lt.get(G).currentProgram.getUniforms();for(let bn=0;bn<Un;bn++)Es.setValue(P,"_gl_DrawID",bn),Ee.render(Tn[bn]/ue,wt[bn])}else if(W.isInstancedMesh)Ee.renderInstances(Ct,qe,W.count);else if(Z.isInstancedBufferGeometry){const Tn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,Tn);Ee.renderInstances(Ct,qe,wt)}else Ee.render(Ct,qe)};function v0(E,U,Z,G){I!==null&&E.isNodeMaterial&&I.setObject(G,E),Ut===!0&&$.setState(E,Z,!1),E.transparent===!0&&E.side===Yi&&E.forceSinglePass===!1?(E.side=Zn,E.needsUpdate=!0,Ro(E,U,G),E.side=Qs,E.needsUpdate=!0,Ro(E,U,G),E.side=Yi):Ro(E,U,G)}this.compile=function(E,U,Z=null){Z===null&&(Z=E),I!==null&&I.renderStart(E,U,Z),A=j.get(Z),A.init(U),T.push(A),Z.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Zt=this.localClippingEnabled,Ut=$.init(this.clippingPlanes,Zt),Ut===!0&&$.setGlobalState(this.clippingPlanes,U),I!==null&&mt.render(A.state.shadowsArray,Z,U);const G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const St=W.material;if(St)if(Array.isArray(St))for(let Rt=0;Rt<St.length;Rt++){const vt=St[Rt];v0(vt,Z,U,W),G.add(vt)}else v0(St,Z,U,W),G.add(St)}),A=T.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(E,U,Z=null){const G=this.compile(E,U,Z);return new Promise(W=>{function St(){if(G.forEach(function(Rt){const Et=Lt.get(Rt).currentProgram;(Et===void 0||Et.isReady())&&G.delete(Rt)}),G.size===0){W(E);return}setTimeout(St,10)}Re.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let bf=null;function zy(E){bf&&bf(E)}function _0(){ys.stop()}function x0(){ys.start()}const ys=new Ey;ys.setAnimationLoop(zy),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(E){bf=E,lt.setAnimationLoop(E),E===null?ys.stop():ys.start()},lt.addEventListener("sessionstart",_0),lt.addEventListener("sessionend",x0),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(E,U);const Z=lt.enabled===!0&&lt.isPresenting===!0,G=L!==null&&(Y===null||Z)&&L.begin(C,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(U),U=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,Y),A=j.get(E,T.length),A.init(U),A.state.textureUnits=Ft.getTextureUnits(),T.push(A),Kt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Pt.setFromArrayCamera(U):_t.setFromProjectionMatrix(Kt,zi,U.reversedDepth),Zt=this.localClippingEnabled,Ut=$.init(this.clippingPlanes,Zt),b=xt.get(E,v.length),b.init(),v.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Rt=C.xr.getDepthSensingMesh();Rt!==null&&Af(Rt,U,-1/0,C.sortObjects)}Af(E,U,0,C.sortObjects),b.finish(),I!==null&&I.updateLights(A.state.lightsArray),C.sortObjects===!0&&b.sort(At,Ht),Je=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Je&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&$.beginShadows();const W=A.state.shadowsArray;if(mt.render(W,E,U),Ut===!0&&$.endShadows(),(G&&L.hasRenderPass())===!1){const Rt=b.opaque,vt=b.transmissive;if(A.setupLights(),U.isArrayCamera){const Et=U.cameras;if(vt.length>0)for(let Nt=0,kt=Et.length;Nt<kt;Nt++){const ee=Et[Nt];M0(Rt,vt,E,ee)}Je&&N.render(E);for(let Nt=0,kt=Et.length;Nt<kt;Nt++){const ee=Et[Nt];S0(b,E,ee,ee.viewport)}}else vt.length>0&&M0(Rt,vt,E,U),Je&&N.render(E),S0(b,E,U)}Y!==null&&z===0&&(Ft.updateMultisampleRenderTarget(Y),Ft.updateRenderTargetMipmap(Y)),G&&L.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),pt.resetDefaultState(),V=-1,K=null,T.pop(),T.length>0?(A=T[T.length-1],Ft.setTextureUnits(A.state.textureUnits),Ut===!0&&$.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,I!==null&&I.renderEnd()};function Af(E,U,Z,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const Rt=U.isArrayCamera?Pt:_t;if(!E.frustumCulled||E.intersectsFrustum(Rt)){G&&Se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Kt);const vt=ot.update(E),Et=E.material;Et.visible&&b.push(E,vt,Et,Z,Se.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){const Rt=U.isArrayCamera?Pt:_t;if(!E.frustumCulled||E.intersectsFrustum(Rt)){const vt=ot.update(E),Et=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Se.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Se.copy(vt.boundingSphere.center)),Se.applyMatrix4(E.matrixWorld).applyMatrix4(Kt)),Array.isArray(Et)){const Nt=vt.groups;for(let kt=0,ee=Nt.length;kt<ee;kt++){const Ct=Nt[kt],ne=Et[Ct.materialIndex];ne&&ne.visible&&b.push(E,vt,ne,Z,Se.z,Ct,U)}}else Et.visible&&b.push(E,vt,Et,Z,Se.z,null,U)}}}const St=E.children;for(let Rt=0,vt=St.length;Rt<vt;Rt++)Af(St[Rt],U,Z,G)}function S0(E,U,Z,G){const{opaque:W,transmissive:St,transparent:Rt}=E;A.setupLightsView(Z),Ut===!0&&$.setGlobalState(C.clippingPlanes,Z),G&&ht.viewport(at.copy(G)),W.length>0&&Kl(W,U,Z),St.length>0&&Kl(St,U,Z),Rt.length>0&&Kl(Rt,U,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function M0(E,U,Z,G){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[G.id]===void 0){const Ct=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[G.id]=new ea(1,1,{generateMipmaps:!0,type:Ct?aa:ii,minFilter:ts,samples:Math.max(4,Ce.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}const St=A.state.transmissionRenderTarget[G.id],Rt=G.viewport||at;St.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);const vt=C.getRenderTarget(),Et=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(St),C.getClearColor(Q),tt=C.getClearAlpha(),tt<1&&C.setClearColor(16777215,.5),C.clear(),Je&&N.render(Z);const kt=C.toneMapping;C.toneMapping=Sa;const ee=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),A.setupLightsView(G),Ut===!0&&$.setGlobalState(C.clippingPlanes,G),Kl(E,Z,G),Ft.updateMultisampleRenderTarget(St),Ft.updateRenderTargetMipmap(St),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ne=0,qe=U.length;ne<qe;ne++){const we=U[ne],{object:Ee,geometry:Tn,material:wt,group:Un}=we;if(wt.side===Yi&&Ee.layers.test(G.layers)){const ue=wt.side;wt.side=Zn,wt.needsUpdate=!0,y0(Ee,Z,G,Tn,wt,Un),wt.side=ue,wt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Ft.updateMultisampleRenderTarget(St),Ft.updateRenderTargetMipmap(St))}C.setRenderTarget(vt,Et,Nt),C.setClearColor(Q,tt),ee!==void 0&&(G.viewport=ee),C.toneMapping=kt}function Kl(E,U,Z){const G=U.isScene===!0?U.overrideMaterial:null;for(let W=0,St=E.length;W<St;W++){const Rt=E[W],{object:vt,geometry:Et,group:Nt}=Rt;let kt=Rt.material;kt.allowOverride===!0&&G!==null&&(kt=G),vt.layers.test(Z.layers)&&y0(vt,U,Z,Et,kt,Nt)}}function y0(E,U,Z,G,W,St){I!==null&&W.isNodeMaterial&&I.setObject(E,W),E.onBeforeRender(C,U,Z,G,W,St),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(C,U,Z,G,E,St),W.transparent===!0&&W.side===Yi&&W.forceSinglePass===!1?(W.side=Zn,W.needsUpdate=!0,C.renderBufferDirect(Z,U,G,W,E,St),W.side=Qs,W.needsUpdate=!0,C.renderBufferDirect(Z,U,G,W,E,St),W.side=Yi):C.renderBufferDirect(Z,U,G,W,E,St),E.onAfterRender(C,U,Z,G,W,St)}function E0(E){let U=0;for(const Z of E)Z.texture!==null&&U++;return U}function Ro(E,U,Z){U.isScene!==!0&&(U=ke);const G=Lt.get(E),W=A.state.lights,St=A.state.shadowsArray,Rt=W.state.version,vt=it.getParameters(E,W.state,St,U,Z,A.state.lightProbeGridArray),Et=it.getProgramCacheKey(vt);let Nt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;const kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,kt),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",me),Nt=new Map,G.programs=Nt,G.programVariants=new Map);let ee=Nt.get(Et);if(ee!==void 0){if(G.currentProgram===ee&&G.lightsStateVersion===Rt)return b0(E,vt),ee}else vt.uniforms=it.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Z,vt),E.onBeforeCompile(vt,C),ee=it.acquireProgram(vt,Et),Nt.set(Et,ee),G.uniforms=vt.uniforms;const Ct=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=$.uniform),b0(E,vt),G.needsLights=Fy(E),G.lightsStateVersion=Rt,G.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.lightProbe.value=W.state.probe,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=E0(A.state.lightProbeGridArray),G.currentProgram=ee,G.uniformsList=null,ee}function Py(E,U,Z,G,W){const St=Lt.get(E),Rt=St.currentProgram.id+","+G+","+W;let vt=St.programVariants.get(Rt);return vt===void 0?(vt=Ro(E,U,Z),St.programVariants.set(Rt,vt)):(St.currentProgram=vt,St.uniformsList=null,St.outputColorSpace=G,St.toneMapping=W),vt}function T0(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=pc.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function b0(E,U){const Z=Lt.get(E);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Iy(E,U,Z,G,W){U.isScene!==!0&&(U=ke),Ft.resetTextureUnits();const St=U.fog,Rt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,vt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:se.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Nt=R.get(G.envMap||Rt,Et),kt=G.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ee=!!Z.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!Z.morphAttributes.position,ne=!!Z.morphAttributes.normal,qe=!!Z.morphAttributes.color;let we=Sa;G.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(we=C.toneMapping);const Ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tn=Ee!==void 0?Ee.length:0,wt=Lt.get(G),Un=A.state.lights;if(Ut===!0&&(Zt===!0||E!==K)){const Ie=E===K&&G.id===V;$.setState(G,E,Ie)}let ue=!1,Es=!1;G.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Un.state.version||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==Nt||G.fog===!0&&wt.fog!==St||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==$.numPlanes||wt.numIntersection!==$.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==ee||wt.morphTargets!==Ct||wt.morphNormals!==ne||wt.morphColors!==qe||wt.morphTargetsCount!==Tn||wt.numLightProbeGrids!==E0(A.state.lightProbeGridArray)?ue=!0:(wt.outputColorSpace!==vt||wt.toneMapping!==we)&&(Es=!0):(ue=!0,wt.__version=G.version);let bn=wt.currentProgram;(ue===!0||Es===!0)&&(bn=Es===!0?Py(G,U,W,vt,we):Ro(G,U,W),I&&G.isNodeMaterial&&I.onUpdateProgram(G,bn,wt));let Ql=!1,Ua=!1,Ts=!1;const oe=bn.getUniforms(),pn=wt.uniforms;if(ht.useProgram(bn.program)&&(Ql=!0,Ua=!0,Ts=!0),G.id!==V&&(V=G.id,Ua=!0),Ql||K!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(P,"projectionMatrix",E.projectionMatrix),oe.setValue(P,"viewMatrix",E.matrixWorldInverse);const rn=oe.map.cameraPosition;rn!==void 0&&rn.setValue(P,Pe.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&oe.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&oe.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,Ua=!0,Ts=!0)}if(wt.needsLights&&(Un.state.sunShadowMap.length>0&&oe.setValue(P,"sunShadowMap",Un.state.sunShadowMap,Ft),Un.state.directionalShadowMap.length>0&&oe.setValue(P,"directionalShadowMap",Un.state.directionalShadowMap,Ft),Un.state.spotShadowMap.length>0&&oe.setValue(P,"spotShadowMap",Un.state.spotShadowMap,Ft),Un.state.pointShadowMap.length>0&&oe.setValue(P,"pointShadowMap",Un.state.pointShadowMap,Ft)),W.isSkinnedMesh){oe.setOptional(P,W,"bindMatrix"),oe.setOptional(P,W,"bindMatrixInverse");const Ie=W.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),oe.setValue(P,"boneTexture",Ie.boneTexture,Ft))}W.isBatchedMesh&&(oe.setOptional(P,W,"batchingTexture"),oe.setValue(P,"batchingTexture",W._matricesTexture,Ft),oe.setOptional(P,W,"batchingIdTexture"),oe.setValue(P,"batchingIdTexture",W._indirectTexture,Ft),oe.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&oe.setValue(P,"batchingColorTexture",W._colorsTexture,Ft));const Ti=Z.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&et.update(W,Z,bn),(Ua||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,oe.setValue(P,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(pn.envMapIntensity.value=U.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Nw()),Ua){if(oe.setValue(P,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&By(pn,Ts),St&&G.fog===!0&&dt.refreshFogUniforms(pn,St),dt.refreshMaterialUniforms(pn,G,rt,bt,A.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){const Ie=x;let rn=0;for(const oa of A.state.lightProbeGridArray)oa.texture!==null&&(Ie.textures[rn]=oa.texture,Ie.min[rn]=oa.boundingBox.min,Ie.max[rn]=oa.boundingBox.max,Ie.resolution[rn]=oa.resolution,rn++);for(const oa in Ie)Ie[oa].length=rn;pn.probesSH.value=Ie.textures,pn.probesMin.value=Ie.min,pn.probesMax.value=Ie.max,pn.probesResolution.value=Ie.resolution}pc.upload(P,T0(wt),pn,Ft)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(pc.upload(P,T0(wt),pn,Ft),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&oe.setValue(P,"center",W.center),oe.setValue(P,"modelViewMatrix",W.modelViewMatrix),oe.setValue(P,"normalMatrix",W.normalMatrix),oe.setValue(P,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){const Ie=G.uniformsGroups;for(let rn=0,oa=Ie.length;rn<oa;rn++){const R0=Ie[rn];Dt.update(R0,bn),Dt.bind(R0,bn)}}return bn}function By(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function Fy(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,U,Z){const G=Lt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=U,Lt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Z,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){const Z=Lt.get(E);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Z=0){Y=E,O=U,z=Z;let G=null,W=!1,St=!1;if(E){const vt=Lt.get(E);if(vt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(P.FRAMEBUFFER,vt.__webglFramebuffer),at.copy(E.viewport),Tt.copy(E.scissor),zt=E.scissorTest,ht.viewport(at),ht.scissor(Tt),ht.setScissorTest(zt),V=-1;return}else if(vt.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(vt.__hasExternalTextures)Ft.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const kt=E.depthTexture;if(vt.__boundDepthTexture!==kt){if(kt!==null&&Lt.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}const Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(St=!0);const Nt=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?G=Nt[U][Z]:G=Nt[U],W=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?G=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?G=Nt[Z]:G=Nt,at.copy(E.viewport),Tt.copy(E.scissor),zt=E.scissorTest}else at.copy(F).multiplyScalar(rt).floor(),Tt.copy(ut).multiplyScalar(rt).floor(),zt=ct;if(Z!==0&&(G=k),ht.bindFramebuffer(P.FRAMEBUFFER,G)&&ht.drawBuffers(E,G),ht.viewport(at),ht.scissor(Tt),ht.setScissorTest(zt),W){const vt=Lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,Z)}else if(St){const vt=U;for(let Et=0;Et<E.textures.length;Et++){const Nt=Lt.get(E.textures[Et]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Et,Nt.__webglTexture,Z,vt)}}else if(E!==null&&Z!==0){const vt=Lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vt.__webglTexture,Z)}V=-1};function A0(E){const U=Lt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Ce.textureFormatReadable(E.format),U.__typeReadable=Ce.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Z,G,W,St,Rt,vt=0){if(!(E&&E.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et){ht.bindFramebuffer(P.FRAMEBUFFER,Et);try{const Nt=E.textures[vt],kt=Nt.format,ee=Nt.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt);const Ct=A0(Nt);if(Ct.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&Z>=0&&Z<=E.height-W&&P.readPixels(U,Z,G,W,ft.convert(kt),ft.convert(ee),St)}finally{const Nt=Y!==null?Lt.get(Y).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,U,Z,G,W,St,Rt,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Et=Et[Rt],Array.isArray(Et)&&(Et=Et[0])),Et)if(U>=0&&U<=E.width-G&&Z>=0&&Z<=E.height-W){ht.bindFramebuffer(P.FRAMEBUFFER,Et);const Nt=E.textures[vt],kt=Nt.format,ee=Nt.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt);const Ct=A0(Nt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.bufferData(P.PIXEL_PACK_BUFFER,St.byteLength,P.STREAM_READ),P.readPixels(U,Z,G,W,ft.convert(kt),ft.convert(ee),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const qe=Y!==null?Lt.get(Y).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,qe);const we=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Kb(P,we,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,St),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ne),P.deleteSync(we),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Z=0){const G=Math.pow(2,-Z),W=Math.floor(E.image.width*G),St=Math.floor(E.image.height*G),Rt=U!==null?U.x:0,vt=U!==null?U.y:0;Ft.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Rt,vt,W,St),ht.unbindTexture()},this.copyTextureToTexture=function(E,U,Z=null,G=null,W=0,St=0){let Rt,vt,Et,Nt,kt,ee,Ct,ne,qe;const we=E.isCompressedTexture?E.mipmaps[St]:E.image;if(Z!==null)Rt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,kt=Z.min.y,ee=Z.isBox3?Z.min.z:0;else{const oe=Math.pow(2,-W);Rt=Math.floor(we.width*oe),vt=Math.floor(we.height*oe),E.isDataArrayTexture?Et=we.depth:E.isData3DTexture?Et=Math.floor(we.depth*oe):Et=1,Nt=0,kt=0,ee=0}G!==null?(Ct=G.x,ne=G.y,qe=G.z):(Ct=0,ne=0,qe=0);const Ee=ft.convert(U.format),Tn=ft.convert(U.type);let wt;U.isData3DTexture?(Ft.setTexture3D(U,0),wt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ft.setTexture2DArray(U,0),wt=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(U,0),wt=P.TEXTURE_2D),ht.activeTexture(P.TEXTURE0),ht.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),ht.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ht.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const Un=ht.getParameter(P.UNPACK_ROW_LENGTH),ue=ht.getParameter(P.UNPACK_IMAGE_HEIGHT),Es=ht.getParameter(P.UNPACK_SKIP_PIXELS),bn=ht.getParameter(P.UNPACK_SKIP_ROWS),Ql=ht.getParameter(P.UNPACK_SKIP_IMAGES);ht.pixelStorei(P.UNPACK_ROW_LENGTH,we.width),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,we.height),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),ht.pixelStorei(P.UNPACK_SKIP_ROWS,kt),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,ee);const Ua=E.isDataArrayTexture||E.isData3DTexture,Ts=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const oe=Lt.get(E),pn=Lt.get(U),Ti=Lt.get(oe.__renderTarget),Ie=Lt.get(pn.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,Ti.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let rn=0;rn<Et;rn++)Ua&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,W,ee+rn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(U).__webglTexture,St,qe+rn)),P.blitFramebuffer(Nt,kt,Nt+Rt,kt+vt,Ct,ne,Ct+Rt,ne+vt,P.DEPTH_BUFFER_BIT,P.NEAREST);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Lt.has(E)){const oe=Lt.get(E),pn=Lt.get(U);ht.bindFramebuffer(P.READ_FRAMEBUFFER,w),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,B);for(let Ti=0;Ti<Et;Ti++)Ua?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.__webglTexture,W,ee+Ti):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,oe.__webglTexture,W),Ts?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,St,qe+Ti):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,St),W!==0?P.blitFramebuffer(Nt,kt,Nt+Rt,kt+vt,Ct,ne,Ct+Rt,ne+vt,P.COLOR_BUFFER_BIT,P.NEAREST):Ts?P.copyTexSubImage3D(wt,St,Ct,ne,qe+Ti,Nt,kt,Rt,vt):P.copyTexSubImage2D(wt,St,Ct,ne,Nt,kt,Rt,vt);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ts?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(wt,St,Ct,ne,qe,Rt,vt,Et,Ee,Tn,we.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(wt,St,Ct,ne,qe,Rt,vt,Et,Ee,we.data):P.texSubImage3D(wt,St,Ct,ne,qe,Rt,vt,Et,Ee,Tn,we):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,St,Ct,ne,Rt,vt,Ee,Tn,we.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,St,Ct,ne,we.width,we.height,Ee,we.data):P.texSubImage2D(P.TEXTURE_2D,St,Ct,ne,Rt,vt,Ee,Tn,we);ht.pixelStorei(P.UNPACK_ROW_LENGTH,Un),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,Es),ht.pixelStorei(P.UNPACK_SKIP_ROWS,bn),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,Ql),St===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&P.generateMipmap(wt),ht.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){O=0,z=0,Y=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),n.unpackColorSpace=se._getUnpackColorSpace()}}const Cn=(e,t,n)=>e<t?t:e>n?n:e,Gp=(e,t,n)=>e+(t-e)*n,ln=(e,t,n,i)=>Gp(e,t,1-Math.exp(-n*i));(()=>{const e=new Float32Array(16);return e[0]=1,e[5]=1,e[10]=1,e[15]=1,e})();const ce=26,mn=17,kn=3.66,ki=2.44,S_=()=>({y:0,pitch:0,roll:0,pelvis:.04,head:0,thigh:[0,0],thighRoll:[.06,-.06],knee:[.1,.1],foot:[0,0],arm:[.1,-.1],armRoll:[.12,-.12],elbow:[.35,.35]}),Vp=ce*2,kp=mn*2;function Lw(){const n=document.createElement("canvas");n.width=2048,n.height=1340;const i=n.getContext("2d");i.fillStyle="#2f7d43",i.fillRect(0,0,2048,1340);const a=16;for(let p=0;p<a;p++){const f=p*2048/a;i.fillStyle=p%2?"#2a723d":"#33854a",i.fillRect(f,0,2048/a,1340)}for(let p=0;p<26e3;p++){const f=Math.random()*2048,d=Math.random()*1340;i.fillStyle=`rgba(${Math.random()>.5?255:0},${Math.random()>.5?255:0},${Math.random()>.5?255:0},0.035)`,i.fillRect(f,d,3,3)}const s=2048/(Vp+8),r=1340/(kp+6),o=p=>(p+Vp/2+4)*s,l=p=>(p+kp/2+3)*r;i.strokeStyle="rgba(255,255,255,0.92)",i.lineWidth=Math.max(3,s*.14);const u=(p,f,d,_)=>{i.strokeRect(o(p),l(f),(d-p)*s,(_-f)*r)};u(-ce,-mn,ce,mn),i.beginPath(),i.moveTo(o(0),l(-mn)),i.lineTo(o(0),l(mn)),i.stroke(),i.beginPath(),i.arc(o(0),l(0),7*s,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(o(0),l(0),s*.25,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.92)",i.fill();for(const p of[-1,1]){u(p>0?ce-9:-ce,-11,p>0?ce:-ce+9,11),u(p>0?ce-3.4:-ce,-6,p>0?ce:-ce+3.4,6),i.beginPath(),i.arc(o(p*(ce-6.6)),l(0),s*.22,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.92)",i.fill(),i.beginPath(),i.arc(o(p*(ce-6.6)),l(0),6.2*s,p>0?Math.PI*.62:-Math.PI*.38,p>0?Math.PI*1.38:Math.PI*.38),i.stroke();for(const f of[-1,1])i.beginPath(),i.arc(o(p*ce),l(f*mn),s*.9,0,Math.PI*2),i.stroke()}const h=new u0(n);return h.colorSpace=wn,h.anisotropy=8,h}function Uw(){const n=document.createElement("canvas");n.width=2048,n.height=128;const i=n.getContext("2d"),a=i.createLinearGradient(0,0,0,128);a.addColorStop(0,"#16203a"),a.addColorStop(1,"#0a1020"),i.fillStyle=a,i.fillRect(0,0,2048,128),i.fillStyle="#e9c46a",i.font="bold 62px system-ui, sans-serif",i.textBaseline="middle";const s=["ZV FOOTBALL","ZV  •  كرة القدم","PLAY ZV","ZV FOOTBALL","ZV  •  كرة القدم","PLAY ZV"];s.forEach((o,l)=>{i.fillStyle=l%2?"#f4f7ff":"#e9c46a",i.fillText(o,40+l*(2048/s.length),128/2),i.fillStyle="rgba(255,255,255,.14)",i.fillRect(l*(2048/s.length),0,4,128)});const r=new u0(n);return r.colorSpace=wn,r.wrapS=Xc,r}function Ow(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.clearRect(0,0,512,512),t.fillStyle="#ffffff",t.font="bold 150px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle";for(let i=0;i<10;i++)t.fillText(String(i),i%5*102+51,Math.floor(i/5)*200+130);const n=new u0(e);return n.colorSpace=wn,n}function zw(e){const t=new Dw({canvas:e,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.shadowMap.enabled=!0,t.shadowMap.type=VM,t.outputColorSpace=wn,t.toneMapping=Jm,t.toneMappingExposure=1.28;const n=new pA;n.background=new Xt("#0a1120"),n.fog=new o0("#0d1526",70,190);const i=new Di(38,2.4,.3,400),a=new UA("#9fc4ff","#22422a",.75);n.add(a);const s=new PA("#ffffff",.35);n.add(s);const r=new Jv("#fff6e0",2.1);r.position.set(28,46,20),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);const o=r.shadow.camera;o.left=-42,o.right=42,o.top=32,o.bottom=-32,o.near=1,o.far=140,r.shadow.bias=-7e-4,r.shadow.normalBias=.02,n.add(r);const l=new Jv("#7fa8ff",.5);l.position.set(-30,26,-22),n.add(l);const u=new ya(Vp+8,kp+6),h=new je({map:Lw(),roughness:.95,metalness:0}),p=new Be(u,h);p.rotation.x=-Math.PI/2,p.receiveShadow=!0,n.add(p);const f=new je({color:"#12202c",roughness:1}),d=new Be(new ya(300,300),f);d.rotation.x=-Math.PI/2,d.position.y=-.02,d.receiveShadow=!0,n.add(d);const _=Uw(),M=1.15,g=mn+2.6,c=ce+2.8,m=new je({map:_,emissive:"#ffffff",emissiveMap:_,emissiveIntensity:.35,roughness:.6}),S=(tt,st,bt,rt)=>{const At=new Be(new ya(tt,M),m);At.position.set(st,M/2,bt),At.rotation.y=rt,n.add(At);const Ht=new Be(new vi(tt,M,.25),new je({color:"#0b1420",roughness:.9}));Ht.position.set(st,M/2,bt-Math.sign(Math.cos(rt))*.14*Math.cos(rt)*0),Ht.rotation.y=rt,n.add(Ht)};S(c*2,0,-g,0),S(c*2,0,g,Math.PI),S(g*2,c,0,-Math.PI/2),S(g*2,-c,0,Math.PI/2);const x=new je({color:"#f7f9ff",roughness:.35,metalness:.1}),b=new gy({color:"#c9d8ea",transparent:!0,opacity:.5});for(const tt of[-1,1]){const st=tt*ce,bt=new Qr(.07,.07,ki,8);for(const ut of[-1,1]){const ct=new Be(bt,x);ct.position.set(st,ki/2,ut*kn),ct.castShadow=!0,n.add(ct)}const rt=new Be(new Qr(.07,.07,kn*2,8),x);rt.rotation.x=Math.PI/2,rt.position.set(st,ki,0),rt.castShadow=!0,n.add(rt);const At=[],Ht=1.9;for(let ut=0;ut<=10;ut++){const ct=-kn+ut*kn*2/10;At.push(st,0,ct,st+tt*Ht,0,ct*.55,st+tt*Ht,ki*.98,ct*.55,st,ki,ct),At.push(st,0,ct,st,ki,ct),At.push(st,ki,ct,st+tt*Ht,ki*.98,ct*.55)}for(let ut=0;ut<=6;ut++){const ct=ut*ki/6;At.push(st,ct,-kn,st+tt*Ht,ct*.98,-kn*.55,st+tt*Ht,ct*.98,kn*.55,st,ct,kn)}const F=new Ei;F.setAttribute("position",new We(At,3)),n.add(new bA(F,b))}const A=new je({color:"#1b2230",roughness:.95}),v=new vi(.5,.62,.5),T=new vi(.3,.28,.3),L=["#2b3a55","#3c4a63","#5b2b2b","#4a4a52","#2b4a3a","#6b5320","#233046"],C=L.map(tt=>new je({color:tt,roughness:.9})),D=new je({color:"#c9a07a",roughness:.85}),I=9,k=1.75,w=1,B=1.6,O=[],z=[],Y=(tt,st)=>{const bt=(tt==="z"?g:c)+1.4,rt=(tt==="z"?c:g)+3;for(let ct=0;ct<I;ct++){const _t=B+ct*w,Pt=bt+ct*k,Ut=k,Zt=new vi(tt==="z"?rt*2:Ut,w+.6,tt==="z"?Ut:rt*2),Kt=new Be(Zt,A);Kt.position.set(tt==="z"?0:st*(Pt+Ut/2),_t-w/2+.3,tt==="z"?st*(Pt+Ut/2):0),Kt.receiveShadow=!0,n.add(Kt);const Pe=tt==="z"?74:48;for(let Se=0;Se<Pe;Se++){if(Math.random()<.12)continue;const ke=-rt+(Se+.5)*rt*2/Pe,Je=tt==="z"?ke:st*(Pt+Ut*.55),dn=tt==="z"?st*(Pt+Ut*.55):ke;O.push(new q(Je,_t+.42,dn)),z.push(Math.random()*L.length|0)}}const At=bt+I*k+2,Ht=bt-2.2,F=B+I*w+3.2,ut=new Be(new vi(tt==="z"?(c+5)*2:At-Ht,.5,tt==="z"?At-Ht:(g+5)*2),new je({color:"#121824",roughness:1}));ut.position.set(tt==="z"?0:st*(Ht+At)/2,F,tt==="z"?st*(Ht+At)/2:0),n.add(ut)};Y("z",1),Y("z",-1),Y("x",1),Y("x",-1);const V=L.map(()=>[]);z.forEach((tt,st)=>V[tt].push(st));const K=new ye;V.forEach((tt,st)=>{if(!tt.length)return;const bt=new Hv(v,C[st],tt.length);tt.forEach((rt,At)=>{const Ht=O[rt];K.makeTranslation(Ht.x,Ht.y+.3,Ht.z),bt.setMatrixAt(At,K)}),bt.instanceMatrix.needsUpdate=!0,n.add(bt)});const at=new Hv(T,D,O.length);O.forEach((tt,st)=>{K.makeTranslation(tt.x,tt.y+.78,tt.z),at.setMatrixAt(st,K)}),at.instanceMatrix.needsUpdate=!0,n.add(at);const Tt=new je({color:"#2a3242",roughness:.7,metalness:.4}),zt=new je({color:"#ffffff",emissive:"#fff6d8",emissiveIntensity:2.4});for(const tt of[-1,1])for(const st of[-1,1]){const bt=tt*(c+6),rt=st*(g+6),At=new Be(new Qr(.35,.45,26,10),Tt);At.position.set(bt,13,rt),At.castShadow=!0,n.add(At);const Ht=new Be(new vi(5.2,1.6,.5),zt);Ht.position.set(bt,26.4,rt),Ht.lookAt(0,0,0),n.add(Ht)}const Q=Ow();return{renderer:t,scene:n,camera:i,digitTex:Q,render:()=>t.render(n,i),resize:(tt,st)=>{t.setSize(tt,st,!1),i.aspect=tt/st,i.updateProjectionMatrix()},dispose:()=>{t.dispose()}}}const di={box:new vi(1,1,1),sphere:new yf(1,14,10),cyl:new Qr(1,1,1,10),plane:new ya(1,1)};function Pw(e,t,n,i,a){const s=new je({color:new Xt(e.shirt[0],e.shirt[1],e.shirt[2]),roughness:.75}),r=new je({color:new Xt(e.shirt[0]*.8,e.shirt[1]*.8,e.shirt[2]*.8),roughness:.8}),o=new je({color:new Xt(e.shorts[0],e.shorts[1],e.shorts[2]),roughness:.8}),l=new je({color:new Xt(e.sock[0],e.sock[1],e.sock[2]),roughness:.8}),u=new je({color:new Xt(n),roughness:.65}),h=new je({color:new Xt(i),roughness:.9}),p=new je({color:"#101010",roughness:.5,metalness:.2}),f=new Bp({map:a,transparent:!0}),d=(D,I,k,w,B,O,z=0,Y=0,V=0)=>{const K=new Be(D,I);return K.scale.set(w,B,O),K.position.set(z,Y,V),K.castShadow=!0,k.add(K),K},_=new Zo,M=new Te;M.position.y=.92,_.add(M),d(di.box,o,M,.4,.26,.27,0,-.05,0);const g=new Te;g.position.y=0,M.add(g),d(di.box,s,g,.42,.55,.25,0,.28,0),d(di.box,r,g,.44,.1,.26,0,.52,0),d(di.cyl,u,g,.07,.1,.07,0,.57,0);const c=String(Math.abs(Math.round(t))||1),m=[];for(let D=0;D<c.length;D++){const I=parseInt(c[D],10),k=new ya(.19,.24),w=k.attributes.uv,B=I%5*.2,O=1-Math.floor(I/5)*.5,z=O-.5;w.setXY(0,B,z),w.setXY(1,B+.2,z),w.setXY(2,B,O),w.setXY(3,B+.2,O),w.needsUpdate=!0;const Y=new Be(k,f);Y.position.set(c.length===1?0:D===0?.105:-.105,.3,-.132),Y.rotation.y=Math.PI,g.add(Y),m.push(Y)}const S=new Te;S.position.y=.68,g.add(S),d(di.sphere,u,S,.145,.165,.15,0,.02,0);const x=d(di.sphere,h,S,.152,.12,.157,0,.075,-.005),b=[],A=[];for(let D=0;D<2;D++){const I=D===0?1:-1,k=new Te;k.position.set(I*.255,.47,0),g.add(k),d(di.box,r,k,.115,.15,.13,0,-.07,0);const w=new Te;k.add(w),d(di.cyl,u,w,.055,.26,.055,0,-.28,0);const B=new Te;B.position.y=-.28,w.add(B),d(di.cyl,u,B,.05,.24,.05,0,-.12,0),b.push(w),A.push(B)}const v=[],T=[],L=[];for(let D=0;D<2;D++){const I=D===0?1:-1,k=new Te;k.position.set(I*.115,-.1,0),M.add(k),d(di.cyl,u,k,.078,.4,.078,0,-.2,0);const w=new Te;w.position.y=-.4,k.add(w),d(di.cyl,l,w,.068,.4,.068,0,-.2,0);const B=new Te;B.position.y=-.4,w.add(B),d(di.box,p,B,.13,.075,.26,0,-.02,.05),v.push(k),T.push(w),L.push(B)}const C=new Be(new c0(.52,.66,24),new Bp({color:"#ffd447",transparent:!0,opacity:.9,side:Yi}));return C.rotation.x=-Math.PI/2,C.position.y=.02,C.visible=!1,_.add(C),{group:_,pelvis:M,torso:g,head:S,hair:x,arms:b,fores:A,thighs:v,shins:T,feet:L,numMeshes:m,marker:C}}const M_={id:"x",name:"لاعب",pos:"CM",rating:80,pace:80,shot:80,pass:80,drib:80,def:80,phys:80,nation:"مصر",num:8,skin:"#e3b389",hair:"#171008"};class y_{constructor(t,n,i,a,s){this.ents=[],this.ball={x:0,y:.11,z:0,vx:0,vy:0,vz:0,spin:0,rot:0},this.owner=-1,this.controlled=5,this.manualT=0,this.score=[0,0],this.clock=0,this.duration=180,this.state="kickoff",this.stateT=0,this.msg="",this.kickoffTeam=0,this.input={ix:0,iz:0,sprint:!1,pass:!1,shoot:!1,sw:!1},this.cam={x:-16,y:12,z:0,tx:0,ty:0,tz:0,shake:0},this.running=!1,this.raf=0,this.last=0,this.hudT=0,this.onHud=()=>{},this.idm=m4new(),this.goalFlash=0,this.paused=!1,this.lastW=0,this.lastH=0,this.s3=t,this.canvas=n,this.sound=i,this.home=a,this.away=s,this.ballMesh=new Be(new yf(.115,18,14),new je({color:"#f7f9ff",roughness:.45})),this.ballMesh.castShadow=!0,t.scene.add(this.ballMesh),this.buildEnts(),this.resetKickoff(0)}buildEnts(){this.ents=[];const t=[{role:"GK",x:-24,z:0},{role:"DEF",x:-15,z:-7},{role:"DEF",x:-15,z:7},{role:"MID",x:-5,z:-6},{role:"MID",x:-5,z:6},{role:"ATT",x:7,z:-5},{role:"ATT",x:7,z:5}];for(let n=0;n<2;n++){const i=n===0?this.home:this.away,a=n===0?1:-1;t.forEach((s,r)=>{const o=i.players&&(i.players[r]||i.players[i.players.length-1])||M_,l=Pw(i.kits,o&&o.num||r+1,o&&o.skin||"#e3b389",o&&o.hair||"#171008",this.s3.digitTex);this.s3.scene.add(l.group),this.ents.push({obj:l,team:n,role:s.role,p:o,x:s.x*a,z:s.z*a,vx:0,vz:0,yaw:n===0?Math.PI/2:-Math.PI/2,bx:s.x*a,bz:s.z*a,gait:Math.random()*6,anim:"run",animT:0,pose:S_(),cool:0,aiT:0,isGK:s.role==="GK"})})}}resetKickoff(t){this.ents.forEach(n=>{n.x=n.bx,n.z=n.bz,n.vx=0,n.vz=0,n.anim="run",n.animT=0,n.pose=S_(),n.yaw=n.team===0?Math.PI/2:-Math.PI/2}),this.ball.x=0,this.ball.z=0,this.ball.y=.11,this.ball.vx=0,this.ball.vy=0,this.ball.vz=0,this.owner=-1,this.kickoffTeam=t,this.state="kickoff",this.stateT=0,this.msg="",this.controlled=5,this.cam.x=-42,this.cam.y=24,this.cam.z=26,this.sound.setCrowd(.05)}start(){if(this.running)return;this.running=!0,this.last=performance.now(),this.sound.setCrowd(.06);const t=n=>{if(!this.running)return;const i=Math.min(.05,Math.max(.001,(n-this.last)/1e3));this.last=n,this.paused||this.update(i),this.render(),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.sound.setCrowd(0)}setInput(t){Object.assign(this.input,t)}maxSpeed(t){return 6+(t.p||M_).pace/99*3.1}update(t){if(this.state==="end"){this.camUpdate(t);return}if(this.stateT+=t,this.state==="kickoff"){if(this.camUpdate(t),this.stateT>.9){this.state="play";const n=this.kickoffTeam*7+5;this.owner=n,this.ents[n].yaw=this.kickoffTeam===0?Math.PI/2:-Math.PI/2}this.animAll(t),this.updateHud(t);return}if(this.state==="goal"){this.goalFlash=Math.max(0,this.goalFlash-t),this.animAll(t),this.camGoal(t),this.stateT>3.2&&this.resetKickoff(1-this.kickoffTeam),this.updateHud(t);return}if(this.state==="restart"){this.animAll(t),this.camUpdate(t),this.stateT>.85&&(this.state="play",this.stateT=0),this.updateHud(t);return}if(this.clock+=t,this.clock>=this.duration){this.state="end",this.sound.whistle(),this.sound.setCrowd(.1),this.onHud({type:"end",score:this.score,clock:this.clock});return}this.ents.forEach(n=>{n.cool=Math.max(0,n.cool-t)}),this.humanInput(t),this.ai(t),this.physics(t),this.animAll(t),this.camUpdate(t),this.updateHud(t)}humanInput(t){const n=this.ents[this.controlled];if(!n)return;const i=this.input.ix,a=this.input.iz,s=Math.hypot(i,a),r=this.input.sprint;if(s>.14){const o=a/Math.max(1,s),l=i/Math.max(1,s),u=this.maxSpeed(n)*(r?1.1:.86)*(this.owner===this.controlled?.94:1);n.vx=ln(n.vx,o*u*s,9,t),n.vz=ln(n.vz,l*u*s,9,t),Math.hypot(n.vx,n.vz)>.4&&(n.yaw=Math.atan2(n.vx,n.vz))}else n.vx=ln(n.vx,0,11,t),n.vz=ln(n.vz,0,11,t);n.x+=n.vx*t,n.z+=n.vz*t,this.clampEnt(n),this.input.pass&&(this.input.pass=!1,this.doPass(this.controlled)),this.input.shoot&&(this.input.shoot=!1,this.doShoot(this.controlled)),this.input.sw&&(this.input.sw=!1,this.switchPlayer())}switchPlayer(){let t=-1,n=1e9;for(let i=0;i<this.ents.length;i++){const a=this.ents[i];if(a.team!==0||a.isGK||i===this.controlled)continue;const s=Math.hypot(a.x-this.ball.x,a.z-this.ball.z);s<n&&(n=s,t=i)}t>=0&&(this.controlled=t,this.manualT=1.6)}nearestOfTeam(t,n,i,a=!0){let s=-1,r=1e9;return this.ents.forEach((o,l)=>{if(o.team!==t||a&&o.isGK)return;const u=Math.hypot(o.x-n,o.z-i);u<r&&(r=u,s=l)}),s}ai(t){const n=this.ball;if(this.owner>=0&&this.ents[this.owner].team===0)this.controlled=this.owner,this.manualT=0;else if(this.manualT>0)this.manualT-=t;else if(this.owner<0||this.ents[this.owner].team===1){const a=this.nearestOfTeam(0,n.x,n.z);a>=0&&(this.controlled=a)}const i=[this.nearestOfTeam(0,n.x,n.z),this.nearestOfTeam(1,n.x,n.z)];this.ents.forEach((a,s)=>{if(s===this.controlled&&a.team===0)return;const r=a.team===0?1:-1,o=this.owner>=0&&this.ents[this.owner].team===a.team;let l=a.bx,u=a.bz,h=1;if(a.isGK){const p=-r*(ce-1.4);l=p,u=Cn(n.z*.5,-kn+.8,kn-.8),Math.hypot(n.x-p,n.z-u)<7&&!o&&(l=p+r*2.2),h=1.1,this.moveEnt(a,l,u,h,t);return}if(this.owner===s){const p=r*ce;let f=0,d=1e9,_=0;this.ents.forEach(c=>{if(c.team===a.team)return;const m=Math.hypot(c.x-a.x,c.z-a.z);m<d&&(d=m,_=c.z)});const M=a.z>_?1:-1;f=Cn(a.z+M*(d<4?3.2:.6),-mn+2,mn-2);const g=p+(Math.abs(a.z)>10?(0-a.z)*.3:0);this.moveEnt(a,g,f,.92,t),this.aiOwner(a,t);return}if(i[a.team]===s&&!o){this.moveEnt(a,n.x+n.vx*.18,n.z+n.vz*.18,1,t);return}l=a.bx+r*(o?4.5:-1.5),u=a.bz+(n.z-a.bz)*.24,l+=(n.x-a.bx)*.16,u=Cn(u,-mn+1.5,mn-1.5),o&&a.role==="ATT"&&(l+=r*3),this.moveEnt(a,l,u,.82,t)})}aiOwner(t,n){if(t.aiT-=n,t.aiT>0)return;t.aiT=.14;const a=(t.team===0?1:-1)*ce,s=Math.hypot(a-t.x,t.z);let r=99;this.ents.forEach(l=>{l.team!==t.team&&(r=Math.min(r,Math.hypot(l.x-t.x,l.z-t.z)))});const o=s<17?.55:s<24?.18:0;if(Math.random()<o){this.doShoot(this.ents.indexOf(t));return}(r<3||Math.random()<.02)&&this.doPass(this.ents.indexOf(t))}moveEnt(t,n,i,a,s){const r=n-t.x,o=i-t.z,l=Math.hypot(r,o),u=this.maxSpeed(t)*a;let h=0,p=0;if(l>.2){const d=Math.min(u,l*3);h=r/l*d,p=o/l*d}t.vx=ln(t.vx,h,8,s),t.vz=ln(t.vz,p,8,s),t.x+=t.vx*s,t.z+=t.vz*s,Math.hypot(t.vx,t.vz)>.5&&(t.yaw=Math.atan2(t.vx,t.vz)),this.clampEnt(t)}clampEnt(t){t.x=Cn(t.x,-ce-2,ce+2),t.z=Cn(t.z,-mn-2,mn+2)}doPass(t){const n=this.ents[t];if(!n)return;const i=n.team===0?1:-1,a=this.input.ix,s=this.input.iz;let r=-1,o=-1e9,l=0,u=0;if(this.ents.forEach((_,M)=>{if(_.team!==n.team||M===t||_.isGK)return;const g=_.x-n.x,c=_.z-n.z,m=Math.hypot(g,c);if(m<2.2||m>32)return;let S=99;this.ents.forEach(v=>{v.team!==n.team&&(S=Math.min(S,Math.hypot(v.x-_.x,v.z-_.z)))});const x=Math.hypot(a,s)>.2?(g*s+c*a)/m:.2,b=g*i/30,A=x*5+b*4+Math.min(S,9)*.55-m*.1;A>o&&(o=A,r=M,l=_.x+_.vx*.25,u=_.z+_.vz*.25)}),r<0)return;const h=l-n.x,p=u-n.z,f=Math.hypot(h,p)||1,d=Cn(f*1.35,10,26);this.ball.vx=h/f*d,this.ball.vz=p/f*d,this.ball.vy=.4,this.ball.y=.14,n.cool=.3,this.owner=-1,this.sound.pass(),n.anim="kick",n.animT=0}doShoot(t){const n=this.ents[t];if(!n)return;const a=(n.team===0?1:-1)*ce,s=Cn((Math.random()-.5)*kn*1.5,-kn+.5,kn-.5),r=a-n.x,o=s-n.z,l=Math.hypot(r,o)||1,u=.86+n.p.shot/99*.2,h=Cn(19+n.p.shot/99*13,19,33)*(.94+Math.random()*.12);this.ball.vx=r/l*h*u,this.ball.vz=o/l*h*u,this.ball.vy=Cn(l*.06,.8,3.6)*(.8+Math.random()*.4),this.ball.y=.18,n.cool=.35,this.owner=-1,n.anim="kick",n.animT=0,this.sound.kick(1),n.team===0&&this.sound.speak("تسديدة!")}physics(t){const n=this.ball;if(this.owner>=0){const i=this.ents[this.owner],a=Math.hypot(n.x-i.x,n.z-i.z);if(i.cool>0||a>2)this.owner=-1;else{const s=Math.sin(i.yaw),r=Math.cos(i.yaw);n.x=i.x+s*.46,n.z=i.z+r*.46,n.y=.11,n.vx=i.vx,n.vz=i.vz,n.vy=0,n.rot+=Math.hypot(i.vx,i.vz)*t*2;return}}if(n.vy-=15*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.11){n.y=.11,Math.abs(n.vy)>1.4?(n.vy=-n.vy*.52,this.sound.burst(300,1.2,.08,.07)):n.vy=0;const i=Math.exp(-1.35*t);n.vx*=i,n.vz*=i,Math.hypot(n.vx,n.vz)<.25&&(n.vx=0,n.vz=0)}if(n.rot+=Math.hypot(n.vx,n.vz)*t*2.4,this.ents.forEach((i,a)=>{if(!i.isGK)return;Math.hypot(n.x-i.x,n.z-i.z)<1.35&&n.y<2.3&&Math.hypot(n.vx,n.vz)<34&&(this.owner=a,i.cool=0,this.sound.save(),i.team===1&&this.sound.speak("إنقاذ من الحارس"),setTimeout(()=>{if(this.owner===a){i.aiT=0,this.owner=-1;const r=i.team===0?1:-1;n.vx=r*14,n.vz=(Math.random()-.5)*10,n.vy=3,n.y=.5,i.cool=.4}},900))}),this.owner<0&&Math.hypot(n.vx,n.vz)<20){let i=-1,a=.95;this.ents.forEach((s,r)=>{if(s.cool>0||s.isGK)return;const o=Math.hypot(n.x-s.x,n.z-s.z);o<a&&(a=o,i=r)}),i>=0&&n.y<1.6&&(this.owner=i)}if(n.x>ce||n.x<-ce){const i=n.x>0?0:1;Math.abs(n.z)<kn&&n.y<ki&&Math.abs(n.x)<ce+2.4?this.scoreGoal(i):Math.abs(n.x)>ce+2.2&&this.throwIn(-Math.sign(n.x)*(ce-.6),Cn(n.z,-mn+.5,mn-.5),i===0?1:0)}else Math.abs(n.z)>mn+1.4&&this.throwIn(Cn(n.x,-ce+1,ce-1),Math.sign(n.z)*(mn-.6),this.owner>=0?1-this.ents[this.owner].team:0)}scoreGoal(t){this.score[t]++,this.state="goal",this.stateT=0,this.goalFlash=1,this.sound.cheer(),this.sound.speak("جوووووول!",!0),this.onHud({type:"goal",side:t,score:this.score});const n=this.owner>=0?this.ents[this.owner]:null;n&&(n.anim="celebrate",n.animT=0),this.kickoffTeam=1-t}throwIn(t,n,i){this.state="restart",this.stateT=0,this.ball.x=t,this.ball.z=n,this.ball.y=.11,this.ball.vx=0,this.ball.vy=0,this.ball.vz=0,this.owner=-1,this.msg=i===0?"الكرة لك":"الكرة للخصم";const a=this.nearestOfTeam(i,t,n,!1);if(a>=0){const s=this.ents[a];s.x=t-(i===0?1:-1)*.8,s.z=n,this.owner=a}this.sound.whistle()}animAll(t){this.ents.forEach(n=>{const i=Math.hypot(n.vx,n.vz);n.gait+=t*(2.2+i*.9),n.anim==="kick"?(n.animT+=t,n.animT>.42&&(n.anim="run")):n.anim==="celebrate"&&(n.animT+=t,n.animT>2.4&&(n.anim="run")),this.poseFor(n,i)})}poseFor(t,n){const i=t.pose,a=Cn(n/7.2,0,1.25);if(t.anim==="kick"){const r=t.animT/.42,o=r<.35?Gp(0,-.9,r/.35):Gp(-.9,1.15,(r-.35)/.65);i.thigh[1]=o,i.knee[1]=r<.35?1.5:.25,i.thigh[0]=-o*.25,i.knee[0]=.35,i.arm[0]=-.9,i.arm[1]=.7,i.armRoll[0]=.5,i.armRoll[1]=-.5,i.pelvis=.1,i.y=0,i.roll=0,i.pitch=0;return}if(t.anim==="celebrate"){const r=t.animT;i.arm[0]=-2.5,i.arm[1]=-2.5,i.armRoll[0]=.5,i.armRoll[1]=-.5,i.elbow[0]=.3,i.elbow[1]=.3,i.y=Math.abs(Math.sin(r*6))*.35,i.thigh[0]=.2,i.thigh[1]=-.2,i.knee[0]=.3,i.knee[1]=.3,i.pelvis=-.1,i.pitch=0,i.roll=0;return}const s=t.gait;i.thigh[0]=.8*Math.sin(s)*a,i.thigh[1]=.8*Math.sin(s+Math.PI)*a,i.knee[0]=Cn(.25+1*Math.max(0,Math.sin(s+2.3))*a,0,1.9),i.knee[1]=Cn(.25+1*Math.max(0,Math.sin(s+Math.PI+2.3))*a,0,1.9),i.foot[0]=-.2*a,i.foot[1]=-.2*a,i.arm[0]=-.75*Math.sin(s)*a-.1,i.arm[1]=-.75*Math.sin(s+Math.PI)*a-.1,i.armRoll[0]=.16+.1*a,i.armRoll[1]=-.16-.1*a,i.elbow[0]=.55+.3*a,i.elbow[1]=.55+.3*a,i.pelvis=.05+.2*a,i.y=.035*Math.abs(Math.sin(s))*a,i.head=-.05*a,i.pitch=0,i.roll=0}camUpdate(t){const n=this.ball,i=n.x+5,a=Cn(n.x-17,-ce-5,ce-9),s=11.5+Math.min(4,Math.hypot(n.vx,n.vz)*.05),r=Cn(n.z*.6,-11,11);this.cam.x=ln(this.cam.x,a,3.4,t),this.cam.y=ln(this.cam.y,s,3,t),this.cam.z=ln(this.cam.z,r,3.2,t),this.cam.tx=ln(this.cam.tx,i,4.2,t),this.cam.ty=ln(this.cam.ty,1.2,4,t),this.cam.tz=ln(this.cam.tz,n.z*.85,4.2,t)}camGoal(t){const n=this.ball,i=this.stateT,a=n.x>0?1:-1,s=Math.sin(i*.9)*.7,r=n.x-a*10,o=n.z+Math.sin(s)*7;this.cam.x=ln(this.cam.x,r,2.2,t),this.cam.y=ln(this.cam.y,4.6,2.2,t),this.cam.z=ln(this.cam.z,o,2.2,t),this.cam.tx=ln(this.cam.tx,n.x,5,t),this.cam.ty=ln(this.cam.ty,1.2,5,t),this.cam.tz=ln(this.cam.tz,n.z,5,t)}updateHud(t){if(this.hudT-=t,this.hudT>0)return;this.hudT=.12;const n=this.owner>=0?this.ents[this.owner]:null;this.onHud({type:"tick",clock:this.clock,duration:this.duration,score:this.score,state:this.state,msg:this.msg,ownerName:n&&n.p?n.p.name:"",ownerTeam:n?n.team:-1,controlledName:this.ents[this.controlled]&&this.ents[this.controlled].p?this.ents[this.controlled].p.name:""})}render(){const t=this.s3,n=this.canvas,i=n.clientWidth||640,a=n.clientHeight||360;if((i!==this.lastW||a!==this.lastH)&&(t.resize(i,a),this.lastW=i,this.lastH=a),this.idle){const o=performance.now()/1e3,l=Math.sin(o*.12)*4;this.cam.x=-26+l,this.cam.y=17.5,this.cam.z=24-l*.5,this.cam.tx=2,this.cam.ty=.8,this.cam.tz=-2}const s=t.camera;s.position.set(this.cam.x,this.cam.y,this.cam.z),s.lookAt(this.cam.tx,this.cam.ty,this.cam.tz);const r=i/a;s.fov=r>2.3?30:r>1.7?34:r>1.15?42:52,s.updateProjectionMatrix(),this.ents.forEach((o,l)=>{const u=o.obj;if(u){u.group.position.set(o.x,0,o.z),u.group.rotation.set(o.pose.pitch,o.yaw,o.pose.roll),u.pelvis.position.y=.92+o.pose.y,u.pelvis.rotation.x=o.pose.pelvis,u.head.rotation.x=o.pose.head;for(let h=0;h<2;h++){const p=h===0?1:-1;u.arms[h].rotation.set(o.pose.arm[h],0,p*o.pose.armRoll[h]),u.fores[h].rotation.x=o.pose.elbow[h],u.thighs[h].rotation.set(o.pose.thigh[h],0,p*o.pose.thighRoll[h]),u.shins[h].rotation.x=o.pose.knee[h],u.feet[h].rotation.x=o.pose.foot[h]}u.marker.visible=l===this.controlled&&!this.idle}}),this.ballMesh.position.set(this.ball.x,this.ball.y,this.ball.z),this.ballMesh.rotation.x=this.ball.rot,t.render()}}class Iw{constructor(){this.ctx=null,this.master=null,this.crowdGain=null,this.noise=null,this.enabled=!0,this.voiceOn=!0,this.lastSpeak=0}init(){if(!this.ctx)try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.9,this.master.connect(this.ctx.destination);const n=Math.floor(this.ctx.sampleRate*2),i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=i.getChannelData(0);for(let o=0;o<n;o++)a[o]=Math.random()*2-1;this.noise=i;const s=this.ctx.createBufferSource();s.buffer=i,s.loop=!0;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=700,r.Q.value=.6,this.crowdGain=this.ctx.createGain(),this.crowdGain.gain.value=0,s.connect(r),r.connect(this.crowdGain),this.crowdGain.connect(this.master),s.start(),this.setCrowd(.05)}catch{}}resume(){try{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}catch{}}setCrowd(t){if(!(!this.crowdGain||!this.ctx))try{this.crowdGain.gain.setTargetAtTime(this.enabled?t:0,this.ctx.currentTime,.4)}catch{}}burst(t,n,i,a,s){if(!(!this.ctx||!this.enabled))try{const r=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noise;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=n,s&&l.frequency.exponentialRampToValueAtTime(s,r+a);const u=this.ctx.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.exponentialRampToValueAtTime(i,r+.01),u.gain.exponentialRampToValueAtTime(1e-4,r+a),o.connect(l),l.connect(u),u.connect(this.master),o.start(r),o.stop(r+a+.05)}catch{}}tone(t,n,i,a="sine",s){if(!(!this.ctx||!this.enabled))try{const r=this.ctx.currentTime,o=this.ctx.createOscillator();o.type=a,o.frequency.value=t,s&&o.frequency.exponentialRampToValueAtTime(s,r+i);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(n,r+.01),l.gain.exponentialRampToValueAtTime(1e-4,r+i),o.connect(l),l.connect(this.master),o.start(r),o.stop(r+i+.05)}catch{}}kick(t=1){this.burst(260+t*240,1.1,.26*t,.13),this.tone(120,.14*t,.1,"sine",60)}pass(){this.burst(420,1.4,.13,.08)}save(){this.burst(900,.8,.18,.12),this.tone(220,.09,.1,"triangle")}post(){this.tone(900,.2,.35,"triangle",500)}whistle(){this.tone(2350,.12,.35,"square",2100),this.tone(2600,.08,.35,"square",2400)}cheer(){this.burst(700,.5,.4,1.9,1300),this.burst(1800,.7,.16,1.6,2600),this.tone(180,.09,1.2,"sine",240)}speak(t,n=!1){if(this.voiceOn)try{const i=window.speechSynthesis;if(!i)return;const a=Date.now();if(!n&&a-this.lastSpeak<3200)return;const r=(i.getVoices?i.getVoices():[]).find(l=>(l.lang||"").toLowerCase().startsWith("ar"));if(!r)return;this.lastSpeak=a,i.cancel();const o=new SpeechSynthesisUtterance(t);o.voice=r,o.lang=r.lang,o.rate=1.06,o.pitch=1,o.volume=.95,i.speak(o)}catch{}}setEnabled(t){this.enabled=t;try{this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}catch{}}}const E_=["#f2cba4","#e3b389","#cf9765","#a9713f","#7d4a2b"],T_=["#171008","#2c1a0d","#5c3a1e","#c8a35b","#0b0b0b"],Bw=[["messi","Messi","RW",93,86,93,94,96,38,66,"الأرجنتين",10,0,1],["ronaldo","Ronaldo","ST",92,88,95,82,88,35,78,"البرتغال",7,1,0],["mbappe","Mbappé","ST",92,97,90,80,92,36,76,"فرنسا",9,3,0],["haaland","Haaland","ST",91,89,94,66,78,45,92,"النرويج",9,0,2],["salah","Salah","RW",90,92,88,85,91,45,74,"مصر",11,2,0],["vinicius","Vinícius Jr","LW",90,96,86,80,94,34,70,"البرازيل",7,3,0],["debruyne","De Bruyne","AM",90,76,88,96,86,62,78,"بلجيكا",17,0,2],["bellingham","Bellingham","CM",89,84,85,86,88,76,86,"إنجلترا",5,2,1],["rodri","Rodri","DM",89,74,78,89,84,90,88,"إسبانيا",16,1,1],["vandijk","Van Dijk","CB",88,78,62,76,72,93,94,"هولندا",4,2,1],["courtois","Courtois","GK",89,60,40,66,52,92,88,"بلجيكا",1,0,2],["alisson","Alisson","GK",88,62,38,72,54,91,86,"البرازيل",1,0,2],["kane","Kane","ST",89,72,93,86,82,48,86,"إنجلترا",9,0,2],["lewa","Lewandowski","ST",88,76,92,80,84,42,84,"بولندا",9,0,2],["kimmich","Kimmich","DM",87,78,76,90,82,84,76,"ألمانيا",6,0,1],["modric","Modrić","CM",87,72,78,92,88,68,66,"كرواتيا",10,0,2],["valverde","Valverde","CM",87,88,84,84,82,78,88,"أوروغواي",15,1,1],["saka","Saka","RW",87,90,84,84,88,48,68,"إنجلترا",7,4,0],["wirtz","Wirtz","AM",87,84,82,89,90,52,66,"ألمانيا",10,0,1],["musiala","Musiala","AM",87,90,80,82,92,44,62,"ألمانيا",42,4,0],["yamal","Lamine Yamal","RW",86,92,82,84,91,40,60,"إسبانيا",19,2,0],["foden","Foden","LW",86,88,84,85,89,50,62,"إنجلترا",47,0,3],["osimhen","Osimhen","ST",86,94,88,64,78,38,88,"نيجيريا",9,4,0],["hakimi","Hakimi","RB",86,94,74,82,84,76,76,"المغرب",2,3,1],["diaz","Luis Díaz","LW",86,92,84,76,90,44,70,"كولومبيا",7,4,0],["marquinhos","Marquinhos","CB",86,82,58,78,74,89,84,"البرازيل",5,3,1],["rudiger","Rüdiger","CB",86,84,54,72,70,90,92,"ألمانيا",22,4,0],["alaba","Alaba","CB",85,82,70,84,78,85,78,"النمسا",4,3,0],["neuer","Neuer","GK",87,66,44,76,60,89,84,"ألمانيا",1,0,2],["oblak","Oblak","GK",88,58,36,64,50,92,84,"سلوفينيا",13,0,1],["son","Son Heung-min","LW",86,88,87,82,86,46,70,"كوريا",7,0,0],["kvaratskhelia","Kvaratskhelia","LW",86,90,80,80,92,42,68,"جورجيا",77,1,1],["pedri","Pedri","CM",86,80,76,90,89,66,62,"إسبانيا",8,1,1],["gavi","Gavi","CM",84,82,74,84,84,74,76,"إسبانيا",6,1,1],["tchouameni","Tchouaméni","DM",85,78,70,82,76,88,88,"فرنسا",8,4,0],["camavinga","Camavinga","CM",84,86,72,82,84,80,80,"فرنسا",25,4,0],["trent","Alexander-Arnold","RB",85,82,76,92,82,74,72,"إنجلترا",66,2,1],["robertson","Robertson","LB",84,88,70,86,78,82,80,"اسكتلندا",26,0,2],["cancelo","Cancelo","LB",84,86,74,86,84,76,72,"البرتغال",20,2,1],["zidane","Zidane","AM",92,78,86,94,95,56,82,"فرنسا",5,0,2],["vanbasten","Van Basten","ST",91,80,94,80,86,40,86,"هولندا",9,0,3],["delpiero","Del Piero","AM",90,82,90,88,90,44,70,"إيطاليا",10,0,1],["maldini","Maldini","CB",90,82,50,78,76,95,90,"إيطاليا",3,0,1],["gerrard","Gerrard","CM",89,80,88,90,84,82,86,"إنجلترا",8,0,2],["drogba","Drogba","ST",88,86,90,74,80,42,92,"كوت ديفوار",11,4,0],["sneijder","Sneijder","AM",87,76,84,90,86,60,70,"هولندا",10,0,3],["buffon","Buffon","GK",89,56,34,68,52,93,86,"إيطاليا",1,0,1],["etoo","Eto'o","ST",89,92,90,74,84,40,84,"الكاميرون",9,4,0]],hl=Bw.map(e=>({id:e[0],name:e[1],pos:e[2],rating:e[3],pace:e[4],shot:e[5],pass:e[6],drib:e[7],def:e[8],phys:e[9],nation:e[10],num:e[11],skin:E_[e[12]%E_.length],hair:T_[e[13]%T_.length]})),Os=e=>hl.find(t=>t.id===e),Fw=[{id:"starter",name:"باقة البداية",sub:"٣ لاعبين للانطلاق",price:500,count:3,minR:78,maxR:87,star:1,c1:"#1d4ed8",c2:"#0b1a3a",badge:"★"},{id:"potw",name:"لاعب الأسبوع",sub:"لاعب واحد قوي",price:2500,count:1,minR:86,maxR:92,star:3,c1:"#0f766e",c2:"#05201d",badge:"POTW"},{id:"gold",name:"باقة النجوم",sub:"٥ لاعبين ٨٥+",price:4e3,count:5,minR:85,maxR:89,star:2,c1:"#b8860b",c2:"#2a1c05",badge:"★★"},{id:"black",name:"باقة النخبة",sub:"لاعب ٨٨+ مضمون",price:12e3,count:3,minR:87,maxR:91,star:3,c1:"#4b5563",c2:"#0d1117",badge:"★★★"},{id:"legends",name:"باقة الأساطير",sub:"أسطورة ٩٠+ مضمونة",price:25e3,count:2,minR:89,maxR:93,star:4,c1:"#7c3aed",c2:"#1a0b33",badge:"★★★★"},{id:"icon",name:"باقة الأيقونات",sub:"أفضل ما في اللعبة",price:6e4,count:3,minR:90,maxR:93,star:5,c1:"#c2410c",c2:"#2a0d02",badge:"★★★★★"}],Qo=[{id:"433",name:"٤-٣-٣",slots:[{pos:"GK",x:-.94,z:0},{pos:"LB",x:-.56,z:-.76},{pos:"CB",x:-.64,z:-.26},{pos:"CB",x:-.64,z:.26},{pos:"RB",x:-.56,z:.76},{pos:"DM",x:-.26,z:0},{pos:"CM",x:-.14,z:-.44},{pos:"CM",x:-.14,z:.44},{pos:"LW",x:.34,z:-.78},{pos:"ST",x:.46,z:0},{pos:"RW",x:.34,z:.78}]},{id:"4231",name:"٤-٢-٣-١",slots:[{pos:"GK",x:-.94,z:0},{pos:"LB",x:-.56,z:-.76},{pos:"CB",x:-.64,z:-.26},{pos:"CB",x:-.64,z:.26},{pos:"RB",x:-.56,z:.76},{pos:"DM",x:-.3,z:-.22},{pos:"DM",x:-.3,z:.22},{pos:"LW",x:.16,z:-.74},{pos:"AM",x:.14,z:0},{pos:"RW",x:.16,z:.74},{pos:"ST",x:.46,z:0}]},{id:"352",name:"٣-٥-٢",slots:[{pos:"GK",x:-.94,z:0},{pos:"CB",x:-.62,z:-.46},{pos:"CB",x:-.68,z:0},{pos:"CB",x:-.62,z:.46},{pos:"LB",x:-.2,z:-.86},{pos:"CM",x:-.16,z:-.3},{pos:"DM",x:-.12,z:0},{pos:"CM",x:-.16,z:.3},{pos:"RB",x:-.2,z:.86},{pos:"ST",x:.44,z:-.24},{pos:"ST",x:.44,z:.24}]},{id:"442",name:"٤-٤-٢",slots:[{pos:"GK",x:-.94,z:0},{pos:"LB",x:-.56,z:-.78},{pos:"CB",x:-.64,z:-.26},{pos:"CB",x:-.64,z:.26},{pos:"RB",x:-.56,z:.78},{pos:"LW",x:0,z:-.82},{pos:"CM",x:-.12,z:-.26},{pos:"CM",x:-.12,z:.26},{pos:"RW",x:0,z:.82},{pos:"ST",x:.42,z:-.2},{pos:"ST",x:.42,z:.2}]}],Hw={GK:["GK"],CB:["CB","LB","RB","DM"],LB:["LB","CB","LW","DM"],RB:["RB","CB","RW","DM"],DM:["DM","CM","CB"],CM:["CM","DM","AM"],AM:["AM","CM","LW","RW","ST"],LW:["LW","RW","AM","ST"],RW:["RW","LW","AM","ST"],ST:["ST","AM","LW","RW"]};function dl(e,t){return e===t?1:(Hw[t]||[]).includes(e)?.72:t==="GK"||e==="GK"?.1:.4}const Gw=e=>Math.max(0,Math.min(1,e));function Vw(e,t){const n=e.filter(Boolean);if(!n.length)return{chem:0,rating:0};let i=0,a=0,s=0;const r={};n.forEach((h,p)=>{i+=dl(h.pos,t.slots[p]?.pos||h.pos),a+=h.rating,r[h.nation]=(r[h.nation]||0)+1,s++});const o=Object.values(r).reduce((h,p)=>h+Math.max(0,p-1),0),l=Gw(o/4),u=i/s;return{chem:Math.round((u*.68+l*.32)*100),rating:Math.round(a/s)}}const b_=[{name:"النادي الأزرق",shirt:"#1d4ed8",shorts:"#0b1533",sock:"#1d4ed8"},{name:"النسور السوداء",shirt:"#111827",shorts:"#0b0f17",sock:"#111827"},{name:"أسود القاهرة",shirt:"#b91c1c",shorts:"#111111",sock:"#b91c1c"},{name:"نادي الصحراء",shirt:"#c2410c",shorts:"#2a1205",sock:"#c2410c"},{name:"الاتحاد الأخضر",shirt:"#15803d",shorts:"#08240f",sock:"#15803d"}];function Bh(e,t,n){const i=hl.filter(r=>r.rating>=e&&r.rating<=t),a=[],s=new Set;for(;a.length<n&&i.length;){const r=i[Math.random()*i.length|0];s.has(r.id)&&i.length>n||(s.add(r.id),a.push(r))}return a}function kw(e,t){const n=[],i=new Set;for(let a=0;a<e.count;a++){const r=a===0?Math.max(e.minR,e.maxR-3):e.minR;let o=hl.filter(u=>u.rating>=r&&u.rating<=e.maxR&&!i.has(u.id)&&!t.has(u.id));o.length||(o=hl.filter(u=>u.rating>=r&&u.rating<=e.maxR&&!i.has(u.id))),o.length||(o=hl.filter(u=>u.rating>=e.minR&&u.rating<=e.maxR));const l=o[Math.random()*o.length|0];l&&(i.add(l.id),n.push(l))}return n}const Oy=["messi","ronaldo","salah","debruyne","vandijk","courtois","hakimi","pedri","kane","kvaratskhelia","marquinhos"];function Xw(e){const t=e.slots.map(()=>null),n=[...Oy];return e.slots.forEach((i,a)=>{let s=-1,r=-1;n.forEach((o,l)=>{const u=Os(o);if(!u)return;const h=dl(u.pos,i.pos)*100+u.rating;h>r&&(r=h,s=l)}),s>=0&&(t[a]=n[s],n.splice(s,1))}),t}const Gu={v:1,coins:5e5,owned:[...Oy],squad:Xw(Qo[0]),formation:"433",wins:0,played:0,goals:0},Xp=e=>e>=91?"legend":e>=88?"black":e>=85?"gold":e>=82?"silver":"bronze",Ww=e=>e>=91?"أسطوري":e>=88?"نخبة":e>=85?"ذهبي":e>=82?"فضي":"برونزي";function qw({id:e,big:t}){const n=Os(e);if(!n)return null;const i=Xp(n.rating);return H.createElement("div",{className:`zv-card zv-card-${i} ${t?"zv-card-big":""}`},H.createElement("div",{className:"zv-card-shine"}),H.createElement("div",{className:"zv-card-num"},n.num),H.createElement("div",{className:"zv-card-top"},H.createElement("div",{className:"zv-card-rating"},n.rating),H.createElement("div",{className:"zv-card-pos"},n.pos)),H.createElement("div",{className:"zv-card-name"},n.name),H.createElement("div",{className:"zv-card-nation"},n.nation),t&&H.createElement("div",{className:"zv-card-stats"},[["سرعة",n.pace],["تسديد",n.shot],["تمرير",n.pass],["مهارة",n.drib],["دفاع",n.def],["قوة",n.phys]].map(([a,s])=>H.createElement("div",{key:a,className:"zv-stat"},H.createElement("span",null,a),H.createElement("b",null,s)))))}function Yw(e,t){const[n,i]=H.useState(()=>{try{const o=window.localStorage.getItem(e);if(o)return{...t,...JSON.parse(o)}}catch{}return t}),[a,s]=H.useState(!1),r=H.useCallback(o=>{i(l=>{const u=typeof o=="function"?o(l):o;try{window.localStorage.setItem(e,JSON.stringify(u)),s(!0)}catch{s(!1)}return u})},[e]);return[n,r,{ready:!0,message:a?"تقدمك محفوظ على المتصفح ده":"التقدم بيفضل ما دام الصفحة مفتوحة"}]}function Vu({n:e}){return H.createElement("span",{className:"zv-coin"},H.createElement("i",null,"◈"),Number(e||0).toLocaleString("en-US"))}function Zw(){const[e,t,n]=Yw("zv-football.v1",Gu),[i,a]=Oe.useState("home"),[s,r]=Oe.useState({clock:0,score:[0,0],state:"idle"}),[o,l]=Oe.useState(null),[u,h]=Oe.useState(null),[p,f]=Oe.useState(null),[d,_]=Oe.useState(null),[M,g]=Oe.useState(""),[c,m]=Oe.useState(!0),[S,x]=Oe.useState({x:0,y:0,on:!1}),[b,A]=Oe.useState(""),v=Oe.useRef(null),T=Oe.useRef(null),L=Oe.useRef(null),C=Oe.useRef(null),D=Oe.useRef(null),I=Oe.useRef(!1),k=Oe.useRef(e);k.current=e;const w=e||Gu,B=Qo.find(F=>F.id===w.formation)||Qo[0],O=(w.squad||[]).map(F=>F?Os(F):null),{chem:z,rating:Y}=Vw(O,B);Oe.useEffect(()=>{if(!v.current)return;let F="scene";try{const ut=zw(v.current);T.current=ut,F="sound";const ct=new Iw;L.current=ct,F="match";const _t=new y_(ut,v.current,ct,{name:"ZV FC",kits:{shirt:[.85,.13,.16],shorts:[.95,.95,.97],sock:[.85,.13,.16],number:[1,1,1]},players:Bh(84,90,7)},{name:"الخصم",kits:{shirt:[.12,.3,.75],shorts:[.1,.12,.25],sock:[.12,.3,.75],number:[1,1,1]},players:Bh(84,90,7)});_t.idle=!0,C.current=_t,F="start",_t.start(),window.__zv=_t}catch(ut){try{console.error("ZV boot failed at",F,ut&&ut.stack)}catch{}g("الرسم 3D مش شغال هنا ("+F+"): "+String(ut&&(ut.message||ut)||""))}return()=>{try{C.current?.stop()}catch{}}},[]),Oe.useEffect(()=>{const F={},ut=()=>{const Pt=(F.arrowright||F.d?1:0)-(F.arrowleft||F.a?1:0),Ut=(F.arrowup||F.w?1:0)-(F.arrowdown||F.s?1:0);C.current?.setInput({ix:Pt,iz:Ut,sprint:!!F.shift})},ct=Pt=>{const Ut=Pt.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(Ut)&&Pt.preventDefault(),F[Ut]=!0,Ut==="j"&&C.current?.setInput({pass:!0}),Ut==="k"&&C.current?.setInput({shoot:!0}),Ut===" "&&C.current?.setInput({sw:!0}),ut()},_t=Pt=>{F[Pt.key.toLowerCase()]=!1,ut()};return window.addEventListener("keydown",ct),window.addEventListener("keyup",_t),()=>{window.removeEventListener("keydown",ct),window.removeEventListener("keyup",_t)}},[]);const V=Oe.useCallback(F=>{const ut=F.score[0],ct=F.score[1],_t=ut>ct,Pt=ut===ct,Ut=_t?9e3:Pt?5e3:3e3;h({myScore:ut,opp:ct,win:_t,draw:Pt,reward:Ut}),t(Zt=>({...Zt,coins:Zt.coins+Ut,played:Zt.played+1,wins:Zt.wins+(_t?1:0),goals:Zt.goals+ut}));try{C.current?.stop()}catch{}C.current=null},[t]),K=Oe.useCallback(F=>{if(F.type==="end"){V(F);return}if(F.type==="goal"){f({side:F.side}),setTimeout(()=>f(null),2600);return}r(F)},[V]),at=()=>{const F=T.current;if(!F)return;L.current?.init(),L.current?.resume();const ut=b_[Math.random()*b_.length|0],ct=(k.current?.squad||Gu.squad).map(qt=>qt?Os(qt):null).filter(Boolean),_t=(k.current?.owned||Gu.owned).map(qt=>Os(qt)).filter(Boolean),Pt=ct.length>=7?ct:_t,Ut=qt=>Pt.filter(qt),Zt=qt=>[...qt].sort((Lt,Ft)=>Ft.rating-Lt.rating),Kt=Ut(qt=>qt.pos==="GK"),Pe=Ut(qt=>["CB","LB","RB"].includes(qt.pos)),Se=Ut(qt=>["DM","CM","AM"].includes(qt.pos)),ke=Ut(qt=>["ST","LW","RW"].includes(qt.pos)),Je=[Zt(Kt)[0],Zt(Pe)[0],Zt(Pe)[1],Zt(Se)[0],Zt(Se)[1],Zt(ke)[0],Zt(ke)[1]].filter(Boolean),dn=Zt(Pt).filter(qt=>!Je.includes(qt));for(;Je.length<7&&dn.length;)Je.push(dn.shift());const P=Math.round(Pt.reduce((qt,Lt)=>qt+Lt.rating,0)/Math.max(1,Pt.length)),Hn=Bh(P-5,P+5,7),Re={name:"ZV FC",kits:{shirt:[.82,.11,.15],shorts:[.96,.96,.98],sock:[.82,.11,.15],number:[1,1,1]},players:Je},Ce={name:ut.name,kits:{shirt:Fh(ut.shirt),shorts:Fh(ut.shorts),sock:Fh(ut.sock),number:[1,1,1]},players:Hn};try{C.current?.stop()}catch{}const ht=new y_(F,v.current,L.current,Re,Ce);ht.onHud=K,ht.idle=!1,C.current=ht,h(null),r({clock:0,score:[0,0],state:"kickoff"}),a("match"),A(""),ht.start(),window.__zv=ht,L.current?.whistle()},Tt=F=>{const ct=F.currentTarget.getBoundingClientRect(),_t=ct.left+ct.width/2,Pt=ct.top+ct.height/2;let Ut=F.clientX-_t,Zt=F.clientY-Pt;const Kt=ct.width*.42,Pe=Math.hypot(Ut,Zt);Pe>Kt&&(Ut=Ut/Pe*Kt,Zt=Zt/Pe*Kt);const Se=Ut/Kt,ke=Zt/Kt;x({x:Se,y:ke,on:!0}),C.current?.setInput({ix:Se,iz:-ke,sprint:I.current})},zt=F=>{try{F.currentTarget.setPointerCapture(F.pointerId)}catch{}Tt(F)},Q=()=>{x({x:0,y:0,on:!1}),C.current?.setInput({ix:0,iz:0})},tt=F=>{if(w.coins<F.price){A("الكوينز مش كافية"),setTimeout(()=>A(""),1800);return}L.current?.init();const ut=new Set(w.owned),ct=kw(F,ut);t(_t=>({..._t,coins:_t.coins-F.price,owned:[..._t.owned,...ct.map(Pt=>Pt.id)]})),l({pack:F,list:ct,i:0,stage:0}),L.current?.cheer(),setTimeout(()=>l(_t=>_t&&{..._t,stage:1}),700),setTimeout(()=>l(_t=>_t&&{..._t,stage:2}),1250)},st=(F,ut)=>{t(ct=>{const _t=[...ct.squad||[]],Pt=_t.indexOf(ut);return Pt>=0&&Pt!==F&&(_t[Pt]=_t[F]||null),_t[F]=ut,{...ct,squad:_t}}),_(null)},bt=()=>{const F=(w.owned||[]).map(_t=>Os(_t)).filter(Boolean),ut=B.slots.map(()=>null),ct=new Set;B.slots.forEach((_t,Pt)=>{let Ut=null,Zt=-1e9;F.forEach(Kt=>{if(ct.has(Kt.id))return;const Pe=dl(Kt.pos,_t.pos)*200+Kt.rating;Pe>Zt&&(Zt=Pe,Ut=Kt)}),Ut&&(ut[Pt]=Ut.id,ct.add(Ut.id))}),t(_t=>({..._t,squad:ut}))},rt=F=>{t(ut=>{const ct=ut.squad||[],_t=Qo.find(Pt=>Pt.id===F).slots.map((Pt,Ut)=>ct[Ut]||null);return{...ut,formation:F,squad:_t}})},At=(w.owned||[]).map(F=>Os(F)).filter(Boolean),Ht=Oe.useMemo(()=>{const F=Math.min(s.clock||0,180),ut=Math.floor(F/180*90),ct=Math.floor(F/180*90%1*60);return`${String(ut).padStart(2,"0")}:${String(ct).padStart(2,"0")}`},[s.clock]);return H.createElement("div",{className:"zv-wrap"},H.createElement("div",{className:"zv-stage",ref:D,dir:"rtl"},H.createElement("canvas",{ref:v,className:"zv-canvas"}),H.createElement("div",{className:"zv-vig"}),M&&H.createElement("div",{className:"zv-err"},M),i==="home"&&!o&&!u&&H.createElement("div",{className:"zv-layer zv-home"},H.createElement("div",{className:"zv-topbar"},H.createElement("div",{className:"zv-logo"},"ZV",H.createElement("span",null,"FOOTBALL")),H.createElement("div",{className:"zv-topright"},H.createElement(Vu,{n:w.coins}),H.createElement("button",{className:`zv-icon ${c?"":"off"}`,onClick:()=>{m(!c),L.current?.setEnabled(!c)}},c?"🔊":"🔇"))),H.createElement("div",{className:"zv-hero"},H.createElement("div",{className:"zv-hero-badge"},"الدوري العالمي"),H.createElement("h1",null,"ZV ",H.createElement("b",null,"FOOTBALL")),H.createElement("p",null,"اجمع النجوم، ابني تشكيلتك، والعب ماتشات 3D."),H.createElement("div",{className:"zv-actions"},H.createElement("button",{className:"zv-btn zv-btn-gold",onClick:()=>{L.current?.init(),at()}},"العب ماتش"),H.createElement("button",{className:"zv-btn",onClick:()=>a("store")},"افتح بكج"),H.createElement("button",{className:"zv-btn",onClick:()=>a("squad")},"التشكيلة"))),H.createElement("div",{className:"zv-home-stats"},H.createElement("div",null,H.createElement("b",null,Y),H.createElement("span",null,"تقييم الفريق")),H.createElement("div",null,H.createElement("b",null,z),H.createElement("span",null,"الانسجام")),H.createElement("div",null,H.createElement("b",null,w.wins,"/",w.played),H.createElement("span",null,"فوز/ماتش")),H.createElement("div",null,H.createElement("b",null,At.length),H.createElement("span",null,"لاعب"))),H.createElement("div",{className:"zv-nav"},H.createElement("button",{className:"on",onClick:()=>a("home")},"الرئيسية"),H.createElement("button",{onClick:()=>a("store")},"البكجات"),H.createElement("button",{onClick:()=>a("squad")},"التشكيلة"),H.createElement("button",{onClick:()=>{L.current?.init(),at()}},"ماتش"))),i==="store"&&!o&&!u&&H.createElement("div",{className:"zv-layer zv-panel"},H.createElement("div",{className:"zv-topbar"},H.createElement("button",{className:"zv-back",onClick:()=>a("home")},"‹"),H.createElement("div",{className:"zv-title"},"متجر البكجات"),H.createElement(Vu,{n:w.coins})),b&&H.createElement("div",{className:"zv-hint"},b),H.createElement("div",{className:"zv-packs"},Fw.map(F=>H.createElement("div",{key:F.id,className:"zv-pack",style:{background:`linear-gradient(160deg, ${F.c1}, ${F.c2})`}},H.createElement("div",{className:"zv-pack-badge"},F.badge),H.createElement("div",{className:"zv-pack-name"},F.name),H.createElement("div",{className:"zv-pack-sub"},F.sub),H.createElement("div",{className:"zv-pack-stars"},"★".repeat(F.star)),H.createElement("button",{className:"zv-pack-open",onClick:()=>tt(F),disabled:w.coins<F.price},H.createElement(Vu,{n:F.price}))))),H.createElement("div",{className:"zv-nav"},H.createElement("button",{onClick:()=>a("home")},"الرئيسية"),H.createElement("button",{className:"on",onClick:()=>a("store")},"البكجات"),H.createElement("button",{onClick:()=>a("squad")},"التشكيلة"),H.createElement("button",{onClick:()=>{L.current?.init(),at()}},"ماتش"))),i==="squad"&&!o&&!u&&H.createElement("div",{className:"zv-layer zv-panel"},H.createElement("div",{className:"zv-topbar"},H.createElement("button",{className:"zv-back",onClick:()=>a("home")},"‹"),H.createElement("div",{className:"zv-title"},"التشكيلة والخطط"),H.createElement("div",{className:"zv-squadmeta"},H.createElement("span",null,"تقييم ",H.createElement("b",null,Y)),H.createElement("span",null,"انسجام ",H.createElement("b",null,z)))),H.createElement("div",{className:"zv-squad"},H.createElement("div",{className:"zv-pitch"},H.createElement("div",{className:"zv-pitch-lines"}),B.slots.map((F,ut)=>{const ct=O[ut];return H.createElement("button",{key:ut,className:`zv-slot ${ct?"filled":""}`,style:{left:`${(F.z+1)/2*100}%`,top:`${(1-(F.x+1)/2)*100}%`},onClick:()=>_(ut)},ct?H.createElement(H.Fragment,null,H.createElement("b",null,ct.rating),H.createElement("span",null,ct.name.split(" ")[0])):H.createElement(H.Fragment,null,H.createElement("b",null,"+"),H.createElement("span",null,F.pos)))})),H.createElement("div",{className:"zv-squadside"},H.createElement("div",{className:"zv-formations"},Qo.map(F=>H.createElement("button",{key:F.id,className:F.id===B.id?"on":"",onClick:()=>rt(F.id)},F.name))),H.createElement("button",{className:"zv-btn zv-btn-small",onClick:bt},"تشكيلة تلقائية"),H.createElement("div",{className:"zv-owned"},At.map(F=>H.createElement("div",{key:F.id,className:`zv-owner zv-t-${Xp(F.rating)}`},H.createElement("b",null,F.rating),H.createElement("span",null,F.name),H.createElement("i",null,F.pos)))))),H.createElement("div",{className:"zv-nav"},H.createElement("button",{onClick:()=>a("home")},"الرئيسية"),H.createElement("button",{onClick:()=>a("store")},"البكجات"),H.createElement("button",{className:"on",onClick:()=>a("squad")},"التشكيلة"),H.createElement("button",{onClick:()=>{L.current?.init(),at()}},"ماتش"))),i==="match"&&H.createElement("div",{className:"zv-layer zv-match"},H.createElement("div",{className:"zv-score"},H.createElement("div",{className:"zv-score-team"},H.createElement("span",null,"ZV FC"),H.createElement("b",null,s.score?s.score[0]:0)),H.createElement("div",{className:"zv-score-clock"},Ht),H.createElement("div",{className:"zv-score-team"},H.createElement("b",null,s.score?s.score[1]:0),H.createElement("span",null,"الخصم"))),H.createElement("div",{className:"zv-ticker"},s.msg||s.ownerName||""),H.createElement("button",{className:"zv-pause",onClick:()=>{const F=s.score||[0,0];try{C.current?.stop()}catch{}C.current=null,h({myScore:F[0],opp:F[1],win:F[0]>F[1],draw:F[0]===F[1],reward:0,quit:!0})}},"إيقاف"),p&&H.createElement("div",{className:"zv-goal"},"GOAL",H.createElement("small",null,p.side===0?"ZV FC":"الخصم")),H.createElement("div",{className:"zv-controls"},H.createElement("div",{className:"zv-joy",onPointerDown:zt,onPointerMove:F=>{(F.buttons||F.pressure)&&Tt(F)},onPointerUp:Q,onPointerCancel:Q},H.createElement("div",{className:"zv-joy-ring"}),H.createElement("div",{className:"zv-joy-dot",style:{transform:`translate(${S.x*46}%, ${S.y*46}%)`}})),H.createElement("div",{className:"zv-buttons"},H.createElement("button",{className:"zv-b zv-b-pass",onPointerDown:()=>C.current?.setInput({pass:!0})},"تمرير"),H.createElement("button",{className:"zv-b zv-b-shoot",onPointerDown:()=>C.current?.setInput({shoot:!0})},"تسديد"),H.createElement("button",{className:"zv-b zv-b-sprint",onPointerDown:()=>{I.current=!0,C.current?.setInput({sprint:!0})},onPointerUp:()=>{I.current=!1,C.current?.setInput({sprint:!1})}},"سرعة"),H.createElement("button",{className:"zv-b zv-b-sw",onPointerDown:()=>C.current?.setInput({sw:!0})},"تبديل")))),o&&H.createElement("div",{className:"zv-walkout"},H.createElement("div",{className:"zv-rays"}),H.createElement("div",{className:`zv-walkcard ${o.stage>=1?"in":""} ${o.stage>=2?"full":""}`},H.createElement(qw,{id:o.list[o.i]?.id,big:!0}),H.createElement("div",{className:"zv-walktier"},Ww(o.list[o.i]?.rating||80))),H.createElement("div",{className:"zv-walkfoot"},H.createElement("span",null,o.i+1," / ",o.list.length),H.createElement("button",{className:"zv-btn zv-btn-gold",onClick:()=>{o.i+1<o.list.length?l({...o,i:o.i+1,stage:2}):l(null)}},o.i+1<o.list.length?"التالي":"تم"))),u&&H.createElement("div",{className:"zv-result"},H.createElement("div",{className:"zv-result-card"},H.createElement("div",{className:"zv-result-title"},u.quit?"خرجت من الماتش":u.win?"فوز!":u.draw?"تعادل":"خسارة"),H.createElement("div",{className:"zv-result-score"},H.createElement("b",null,u.myScore),H.createElement("span",null,"-"),H.createElement("b",null,u.opp)),!u.quit&&H.createElement("div",{className:"zv-result-reward"},"+",H.createElement(Vu,{n:u.reward})),H.createElement("div",{className:"zv-result-btns"},H.createElement("button",{className:"zv-btn zv-btn-gold",onClick:()=>{h(null),at()}},"ماتش تاني"),H.createElement("button",{className:"zv-btn",onClick:()=>{h(null),a("home")}},"الرئيسية")))),d!==null&&H.createElement("div",{className:"zv-picker",onClick:()=>_(null)},H.createElement("div",{className:"zv-picker-inner",onClick:F=>F.stopPropagation()},H.createElement("div",{className:"zv-picker-head"},"اختار لاعب لمركز ",B.slots[d]?.pos),H.createElement("div",{className:"zv-picker-list"},[...At].sort((F,ut)=>dl(ut.pos,B.slots[d].pos)*200+ut.rating-(dl(F.pos,B.slots[d].pos)*200+F.rating)).map(F=>H.createElement("button",{key:F.id,className:`zv-owner zv-t-${Xp(F.rating)}`,onClick:()=>st(d,F.id)},H.createElement("b",null,F.rating),H.createElement("span",null,F.name),H.createElement("i",null,F.pos))))))),H.createElement("div",{className:"zv-status"},n&&n.ready?n.message||"تقدمك محفوظ على الجهاز":"جاري تجهيز الحفظ…"))}function Fh(e){const t=e.replace("#","");return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255]}function Kw(){return H.createElement("div",{className:"zv-page"},H.createElement(Zw,null))}pb.createRoot(document.getElementById("root")).render(H.createElement(Kw,null));

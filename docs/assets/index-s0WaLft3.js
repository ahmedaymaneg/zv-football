(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();function Wy(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var C_={exports:{}},Vt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yp=Symbol.for("react.transitional.element"),qy=Symbol.for("react.portal"),Yy=Symbol.for("react.fragment"),Zy=Symbol.for("react.strict_mode"),Ky=Symbol.for("react.profiler"),Qy=Symbol.for("react.consumer"),Jy=Symbol.for("react.context"),jy=Symbol.for("react.forward_ref"),$y=Symbol.for("react.suspense"),tE=Symbol.for("react.memo"),w_=Symbol.for("react.lazy"),eE=Symbol.for("react.activity"),nE=Symbol.for("react.view_transition"),w0=Symbol.iterator;function iE(e){return e===null||typeof e!="object"?null:(e=w0&&e[w0]||e["@@iterator"],typeof e=="function"?e:null)}var N_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},D_=Object.assign,L_={};function mo(e,t,n){this.props=e,this.context=t,this.refs=L_,this.updater=n||N_}mo.prototype.isReactComponent={};mo.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};mo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function U_(){}U_.prototype=mo.prototype;function Zp(e,t,n){this.props=e,this.context=t,this.refs=L_,this.updater=n||N_}var Kp=Zp.prototype=new U_;Kp.constructor=Zp;D_(Kp,mo.prototype);Kp.isPureReactComponent=!0;var N0=Array.isArray;function Vh(){}var Le={H:null,A:null,T:null,S:null},O_=Object.prototype.hasOwnProperty;function Qp(e,t,n){var i=n.ref;return{$$typeof:Yp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function aE(e,t){return Qp(e.type,t,e.props)}function Jp(e){return typeof e=="object"&&e!==null&&e.$$typeof===Yp}function sE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var D0=/\/+/g;function Cf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?sE(""+e.key):t.toString(36)}function rE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Vh,Vh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Mr(e,t,n,i,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Yp:case qy:r=!0;break;case w_:return r=e._init,Mr(r(e._payload),t,n,i,a)}}if(r)return a=a(e),r=i===""?"."+Cf(e,0):i,N0(a)?(n="",r!=null&&(n=r.replace(D0,"$&/")+"/"),Mr(a,t,n,"",function(c){return c})):a!=null&&(Jp(a)&&(a=aE(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(D0,"$&/")+"/")+r)),t.push(a)),1;r=0;var o=i===""?".":i+":";if(N0(e))for(var l=0;l<e.length;l++)i=e[l],s=o+Cf(i,l),r+=Mr(i,t,n,s,a);else if(l=iE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,s=o+Cf(i,l++),r+=Mr(i,t,n,s,a);else if(s==="object"){if(typeof e.then=="function")return Mr(rE(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function jl(e,t,n){if(e==null)return e;var i=[],a=0;return Mr(e,i,"","",function(s){return t.call(n,s,a++)}),i}function oE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var L0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function z_(e){var t=Le.T,n={};n.types=t!==null?t.types:null,Le.T=n;try{var i=e(),a=Le.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Vh,L0)}catch(s){L0(s)}finally{t!==null&&n.types!==null&&(t.types=n.types),Le.T=t}}function P_(e){var t=Le.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else z_(P_.bind(null,e))}var lE={map:jl,forEach:function(e,t,n){jl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return jl(e,function(){t++}),t},toArray:function(e){return jl(e,function(t){return t})||[]},only:function(e){if(!Jp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Vt.Activity=eE;Vt.Children=lE;Vt.Component=mo;Vt.Fragment=Yy;Vt.Profiler=Ky;Vt.PureComponent=Zp;Vt.StrictMode=Zy;Vt.Suspense=$y;Vt.ViewTransition=nE;Vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Le;Vt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Le.H.useMemoCache(e)}};Vt.addTransitionType=P_;Vt.cache=function(e){return function(){return e.apply(null,arguments)}};Vt.cacheSignal=function(){return null};Vt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=D_({},e.props),a=e.key;if(t!=null)for(s in t.key!==void 0&&(a=""+t.key),t)!O_.call(t,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&t.ref===void 0||(i[s]=t[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];i.children=r}return Qp(e.type,a,i)};Vt.createContext=function(e){return e={$$typeof:Jy,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Qy,_context:e},e};Vt.createElement=function(e,t,n){var i,a={},s=null;if(t!=null)for(i in t.key!==void 0&&(s=""+t.key),t)O_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return Qp(e,s,a)};Vt.createRef=function(){return{current:null}};Vt.forwardRef=function(e){return{$$typeof:jy,render:e}};Vt.isValidElement=Jp;Vt.lazy=function(e){return{$$typeof:w_,_payload:{_status:-1,_result:e},_init:oE}};Vt.memo=function(e,t){return{$$typeof:tE,type:e,compare:t===void 0?null:t}};Vt.startTransition=z_;Vt.unstable_useCacheRefresh=function(){return Le.H.useCacheRefresh()};Vt.use=function(e){return Le.H.use(e)};Vt.useActionState=function(e,t,n){return Le.H.useActionState(e,t,n)};Vt.useCallback=function(e,t){return Le.H.useCallback(e,t)};Vt.useContext=function(e){return Le.H.useContext(e)};Vt.useDebugValue=function(){};Vt.useDeferredValue=function(e,t){return Le.H.useDeferredValue(e,t)};Vt.useEffect=function(e,t){return Le.H.useEffect(e,t)};Vt.useEffectEvent=function(e){return Le.H.useEffectEvent(e)};Vt.useId=function(){return Le.H.useId()};Vt.useImperativeHandle=function(e,t,n){return Le.H.useImperativeHandle(e,t,n)};Vt.useInsertionEffect=function(e,t){return Le.H.useInsertionEffect(e,t)};Vt.useLayoutEffect=function(e,t){return Le.H.useLayoutEffect(e,t)};Vt.useMemo=function(e,t){return Le.H.useMemo(e,t)};Vt.useOptimistic=function(e,t){return Le.H.useOptimistic(e,t)};Vt.useReducer=function(e,t,n){return Le.H.useReducer(e,t,n)};Vt.useRef=function(e){return Le.H.useRef(e)};Vt.useState=function(e){return Le.H.useState(e)};Vt.useSyncExternalStore=function(e,t,n){return Le.H.useSyncExternalStore(e,t,n)};Vt.useTransition=function(){return Le.H.useTransition()};Vt.version="19.3.1";C_.exports=Vt;var Oe=C_.exports;const H=Wy(Oe);var I_={exports:{}},tf={},B_={exports:{}},F_={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(L,U){var Y=L.length;L.push(U);t:for(;0<Y;){var G=Y-1>>>1,K=L[G];if(0<a(K,U))L[G]=U,L[Y]=K,Y=G;else break t}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var U=L[0],Y=L.pop();if(Y!==U){L[0]=Y;t:for(var G=0,K=L.length,at=K>>>1;G<at;){var Mt=2*(G+1)-1,zt=L[Mt],Q=Mt+1,tt=L[Q];if(0>a(zt,Y))Q<K&&0>a(tt,zt)?(L[G]=tt,L[Q]=Y,G=Q):(L[G]=zt,L[Mt]=Y,G=Mt);else if(Q<K&&0>a(tt,Y))L[G]=tt,L[Q]=Y,G=Q;else break t}}return U}function a(L,U){var Y=L.sortIndex-U.sortIndex;return Y!==0?Y:L.id-U.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var r=Date,o=r.now();e.unstable_now=function(){return r.now()-o}}var l=[],c=[],h=1,p=null,f=3,d=!1,_=!1,M=!1,g=!1,u=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,S=typeof setImmediate<"u"?setImmediate:null;function x(L){for(var U=n(c);U!==null;){if(U.callback===null)i(c);else if(U.startTime<=L)i(c),U.sortIndex=U.expirationTime,t(l,U);else break;U=n(c)}}function b(L){if(M=!1,x(L),!_)if(n(l)!==null)_=!0,A||(A=!0,I());else{var U=n(c);U!==null&&B(b,U.startTime-L)}}var A=!1,v=-1,T=5,D=-1;function C(){return g?!0:!(e.unstable_now()-D<T)}function z(){if(g=!1,A){var L=e.unstable_now();D=L;var U=!0;try{t:{_=!1,M&&(M=!1,m(v),v=-1),d=!0;var Y=f;try{e:{for(x(L),p=n(l);p!==null&&!(p.expirationTime>L&&C());){var G=p.callback;if(typeof G=="function"){p.callback=null,f=p.priorityLevel;var K=G(p.expirationTime<=L);if(L=e.unstable_now(),typeof K=="function"){p.callback=K,x(L),U=!0;break e}p===n(l)&&i(l),x(L)}else i(l);p=n(l)}if(p!==null)U=!0;else{var at=n(c);at!==null&&B(b,at.startTime-L),U=!1}}break t}finally{p=null,f=Y,d=!1}U=void 0}}finally{U?I():A=!1}}}var I;if(typeof S=="function")I=function(){S(z)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,w=X.port2;X.port1.onmessage=z,I=function(){w.postMessage(null)}}else I=function(){u(z,0)};function B(L,U){v=u(function(){L(e.unstable_now())},U)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(L){L.callback=null},e.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<L?Math.floor(1e3/L):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(L){switch(f){case 1:case 2:case 3:var U=3;break;default:U=f}var Y=f;f=U;try{return L()}finally{f=Y}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(L,U){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var Y=f;f=L;try{return U()}finally{f=Y}},e.unstable_scheduleCallback=function(L,U,Y){var G=e.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?G+Y:G):Y=G,L){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=Y+K,L={id:h++,callback:U,priorityLevel:L,startTime:Y,expirationTime:K,sortIndex:-1},Y>G?(L.sortIndex=Y,t(c,L),n(l)===null&&L===n(c)&&(M?(m(v),v=-1):M=!0,B(b,Y-G))):(L.sortIndex=K,t(l,L),_||d||(_=!0,A||(A=!0,I()))),L},e.unstable_shouldYield=C,e.unstable_wrapCallback=function(L){var U=f;return function(){var Y=f;f=U;try{return L.apply(this,arguments)}finally{f=Y}}}})(F_);B_.exports=F_;var cE=B_.exports,H_={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var uE=Oe;function G_(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Oa(){}var Fn={d:{f:Oa,r:function(){throw Error(G_(522))},D:Oa,C:Oa,L:Oa,m:Oa,X:Oa,S:Oa,M:Oa},p:0,findDOMNode:null},fE=Symbol.for("react.portal"),hE=Symbol.for("react.recoverable"),U0=Symbol.for("react.optimistic_key");function dE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fE,key:i==null?null:i===U0?U0:""+i,children:e,containerInfo:t,implementation:n}}var Jo=uE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ef(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Fn;Ln.browser=function(e){return{$$typeof:hE,_reason:e}};Ln.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(G_(299));return dE(e,t,null,n)};Ln.flushSync=function(e){var t=Jo.T,n=Fn.p;try{if(Jo.T=null,Fn.p=2,e)return e()}finally{Jo.T=t,Fn.p=n,Fn.d.f()}};Ln.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Fn.d.C(e,t))};Ln.prefetchDNS=function(e){typeof e=="string"&&Fn.d.D(e)};Ln.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=ef(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,s=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Fn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&Fn.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ln.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=ef(t.as,t.crossOrigin);Fn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Fn.d.M(e)};Ln.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=ef(n,t.crossOrigin);Fn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ln.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=ef(t.as,t.crossOrigin);Fn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Fn.d.m(e)};Ln.requestFormReset=function(e){Fn.d.r(e)};Ln.unstable_batchedUpdates=function(e,t){return e(t)};Ln.useFormState=function(e,t,n){return Jo.H.useFormState(e,t,n)};Ln.useFormStatus=function(){return Jo.H.useHostTransitionStatus()};Ln.version="19.3.1";function V_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(V_)}catch(e){console.error(e)}}V_(),H_.exports=Ln;var pE=H_.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var en=cE,k_=Oe,mE=pE;function nt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function X_(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Pl(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function W_(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function q_(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function O0(e){if(Pl(e)!==e)throw Error(nt(188))}function gE(e){var t=e.alternate;if(!t){if(t=Pl(e),t===null)throw Error(nt(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return O0(a),e;if(s===i)return O0(a),t;s=s.sibling}throw Error(nt(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(nt(189))}}if(n.alternate!==i)throw Error(nt(190))}if(n.tag!==3)throw Error(nt(188));return n.stateNode.current===n?e:t}function Y_(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Y_(e),t!==null)return t;e=e.sibling}return null}function Kn(e,t,n,i,a,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,a,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Kn(e.child,t,n,i,a,s))return!0;e=e.sibling}return!1}function $s(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function z0(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Z_(e){var t=[null,null],n=$s(e);return n===null||K_(t,e,n.child,{foundSelf:!1}),t}function K_(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&K_(e,t,n.child,i))return!0;n=n.sibling}return!1}function tn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(nt(559))}}var Ar=null,kh=null;function vE(e,t,n){return e===n?!0:e===t?(Ar=e,!0):!1}function _E(e,t,n){return e===n?(kh=e,!1):e===t?(kh!==null&&(Ar=e),!0):!1}function P0(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Xh(e,t,n){for(var i=0,a=e;a;a=n(a))i++;a=0;for(var s=t;s;s=n(s))a++;for(;0<i-a;)e=n(e),i--;for(;0<a-i;)t=n(t),a--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ae=Object.assign,xE=Symbol.for("react.element"),$l=Symbol.for("react.transitional.element"),Vo=Symbol.for("react.portal"),Rr=Symbol.for("react.fragment"),Q_=Symbol.for("react.strict_mode"),Wh=Symbol.for("react.profiler"),J_=Symbol.for("react.consumer"),Zi=Symbol.for("react.context"),jp=Symbol.for("react.forward_ref"),qh=Symbol.for("react.suspense"),Yh=Symbol.for("react.suspense_list"),$p=Symbol.for("react.memo"),ka=Symbol.for("react.lazy"),Zh=Symbol.for("react.activity"),SE=Symbol.for("react.legacy_hidden"),ME=Symbol.for("react.memo_cache_sentinel"),Kh=Symbol.for("react.view_transition"),yE=Symbol.for("react.recoverable"),I0=Symbol.iterator;function Co(e){return e===null||typeof e!="object"?null:(e=I0&&e[I0]||e["@@iterator"],typeof e=="function"?e:null)}var EE=Symbol.for("react.client.reference");function Qh(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===EE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Rr:return"Fragment";case Wh:return"Profiler";case Q_:return"StrictMode";case qh:return"Suspense";case Yh:return"SuspenseList";case Zh:return"Activity";case Kh:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Vo:return"Portal";case Zi:return e.displayName||"Context";case J_:return(e._context.displayName||"Context")+".Consumer";case jp:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case $p:return t=e.displayName||null,t!==null?t:Qh(e.type)||"Memo";case ka:t=e._payload,e=e._init;try{return Qh(e(t))}catch{}}return null}var ko=Array.isArray,Bt=k_.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=mE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Is={pending:!1,data:null,method:null,action:null},Jh=[],Cr=-1;function sa(e){return{current:e}}function yn(e){0>Cr||(e.current=Jh[Cr],Jh[Cr]=null,Cr--)}function Ue(e,t){Cr++,Jh[Cr]=e.current,e.current=t}var $i=sa(null),ml=sa(null),ns=sa(null),mu=sa(null);function gu(e,t){switch(Ue(ns,t),Ue(ml,e),Ue($i,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Qg(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Qg(t),e=xM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}yn($i),Ue($i,e)}function Jr(){yn($i),yn(ml),yn(ns)}function jh(e){var t=e.memoizedState;t!==null&&(oo._currentValue=t.memoizedState,Ue(mu,e)),t=$i.current;var n=xM(t,e.type);t!==n&&(Ue(ml,e),Ue($i,n))}function vu(e){ml.current===e&&(yn($i),yn(ml)),mu.current===e&&(yn(mu),oo._currentValue=Is)}var wf,B0;function Ga(e){if(wf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);wf=t&&t[1]||"",B0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+wf+e+B0}var Nf=!1;function Df(e,t){if(!e||Nf)return"";Nf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(_){var f=_}Reflect.construct(e,[],p)}else{try{p.call()}catch(_){f=_}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(_){f=_}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(_){if(_&&f&&typeof _.stack=="string")return[_.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=a);break}}}finally{Nf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ga(n):""}function TE(e,t){switch(e.tag){case 26:case 27:case 5:return Ga(e.type);case 16:return Ga("Lazy");case 13:return e.child!==t&&t!==null?Ga("Suspense Fallback"):Ga("Suspense");case 19:return Ga("SuspenseList");case 0:case 15:return Df(e.type,!1);case 11:return Df(e.type.render,!1);case 1:return Df(e.type,!0);case 31:return Ga("Activity");case 30:return Ga("ViewTransition");default:return""}}function F0(e){try{var t="",n=null;do t+=TE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var $h=Object.prototype.hasOwnProperty,tm=en.unstable_scheduleCallback,Lf=en.unstable_cancelCallback,bE=en.unstable_shouldYield,AE=en.unstable_requestPaint,si=en.unstable_now,RE=en.unstable_getCurrentPriorityLevel,j_=en.unstable_ImmediatePriority,$_=en.unstable_UserBlockingPriority,_u=en.unstable_NormalPriority,CE=en.unstable_LowPriority,tx=en.unstable_IdlePriority,wE=en.log,NE=en.unstable_setDisableYieldValue,Il=null,ri=null;function Za(e){if(typeof wE=="function"&&NE(e),ri&&typeof ri.setStrictMode=="function")try{ri.setStrictMode(Il,e)}catch{}}var oi=Math.clz32?Math.clz32:UE,DE=Math.log,LE=Math.LN2;function UE(e){return e>>>=0,e===0?32:31-(DE(e)/LE|0)|0}var tc=256,ec=262144,nc=4194304;function Ds(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function nf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,s=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?a=Ds(i):(r&=o,r!==0?a=Ds(r):n||(n=o&~e,n!==0&&(a=Ds(n))))):(o=i&~s,o!==0?a=Ds(o):r!==0?a=Ds(r):n||(n=i&~e,n!==0&&(a=Ds(n)))),a===0?0:t!==0&&t!==a&&!(t&s)&&(s=a&-a,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:a}function Bl(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ex(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-oi(n),a=1<<i;t|=e[i],n&=~a}return t}function OE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function nx(){var e=nc;return nc<<=1,!(nc&62914560)&&(nc=4194304),e}function Uf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Fl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function zE(e,t,n,i,a,s){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-oi(n),p=1<<h;o[h]=0,l[h]=-1;var f=c[h];if(f!==null)for(c[h]=null,h=0;h<f.length;h++){var d=f[h];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&ix(e,i,0),s!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=s&~(r&~t))}function ix(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-oi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function ax(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-oi(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function sx(e,t){var n=t&-t;return n=n&42?1:em(n),n&(e.suspendedLanes|t)?0:n}function em(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function nm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function rx(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:HM(e.type))}function H0(e,t){var n=de.p;try{return de.p=e,t()}finally{de.p=n}}var wa=Math.random().toString(36).slice(2),xn="__reactFiber$"+wa,Qn="__reactProps$"+wa,go="__reactContainer$"+wa,G0="__reactEvents$"+wa,PE="__reactListeners$"+wa,IE="__reactHandles$"+wa,V0="__reactResources$"+wa,Hl="__reactMarker$"+wa,xu="__reactLoad$"+wa;function af(e){delete e[xn],delete e[Qn],delete e[PE],delete e[IE]}function zs(e){var t;if(t=e[xn])return t;for(var n=e.parentNode;n;){if(t=n[go]||n[xn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=av(e);e!==null;){if(n=e[xn])return n;e=av(e)}return t}e=n,n=e.parentNode}return null}function vo(e){if(e=e[xn]||e[go]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Xo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(nt(33))}function Br(e){var t=e[V0];return t||(t=e[V0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fn(e){e[Hl]=!0}function ox(e){e[xu]=void 0}var lx=new Set,cx={};function tr(e,t){jr(e,t),jr(e+"Capture",t)}function jr(e,t){for(cx[e]=t,e=0;e<t.length;e++)lx.add(t[e])}var BE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),k0={},X0={};function FE(e){return $h.call(X0,e)?!0:$h.call(k0,e)?!1:BE.test(e)?X0[e]=!0:(k0[e]=!0,!1)}var ce=!1;function W0(){var e=ce;return ce=!1,e}function Xc(e,t,n){if(FE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ic(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function la(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ti(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ux(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function HE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function td(e){if(!e._valueTracker){var t=ux(e)?"checked":"value";e._valueTracker=HE(e,t,""+e[t])}}function fx(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=ux(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var GE=/[\n"\\]/g;function _i(e){return e.replace(GE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ed(e,t,n,i,a,s,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ti(t)):e.value!==""+ti(t)&&(e.value=""+ti(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Of(e,ti(e.value)):Of(e,ti(t)):n!=null?Of(e,ti(n)):i!=null&&e.removeAttribute("value"),a==null&&s!=null&&(e.defaultChecked=!!s),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ti(o):e.removeAttribute("name")}function hx(e,t,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){td(e);return}n=n!=null?""+ti(n):"",t=t!=null?""+ti(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),td(e)}function Of(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Fr(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ti(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function dx(e,t,n){if(t!=null&&(t=""+ti(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ti(n):""}function px(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(nt(92));if(ko(i)){if(1<i.length)throw Error(nt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ti(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),td(e)}function $r(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var VE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function q0(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||VE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function mx(e,t,n){if(t!=null&&typeof t!="object")throw Error(nt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ce=!0);for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&(q0(e,a,i),ce=!0)}else for(var s in t)t.hasOwnProperty(s)&&q0(e,s,t[s])}function im(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),XE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wc(e){return XE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ki(){}var nd=null;function am(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wr=null,Hr=null;function Y0(e){var t=vo(e);if(t&&(e=t.stateNode)){var n=e[Qn]||null;t:switch(e=t.stateNode,t.type){case"input":if(ed(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+_i(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Qn]||null;if(!a)throw Error(nt(90));ed(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&fx(i)}break t;case"textarea":dx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Fr(e,!!n.multiple,t,!1)}}}var zf=!1;function gx(e,t,n){if(zf)return e(t,n);zf=!0;try{var i=e(t);return i}finally{if(zf=!1,(wr!==null||Hr!==null)&&(_f(),wr&&(t=wr,e=Hr,Hr=wr=null,Y0(t),e)))for(t=0;t<e.length;t++)Y0(e[t])}}function gl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Qn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(nt(231,t,typeof n));return n}var Ea=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),id=!1;if(Ea)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){id=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{id=!1}var Ka=null,sm=null,qc=null;function vx(){if(qc)return qc;var e,t=sm,n=t.length,i,a="value"in Ka?Ka.value:Ka.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===a[s-i];i++);return qc=a.slice(e,1<i?1-i:void 0)}function Yc(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ac(){return!0}function Z0(){return!1}function Hn(e){function t(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ac:Z0,this.isPropagationStopped=Z0,this}return Ae(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ac)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ac)},persist:function(){},isPersistent:ac}),t}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},sf=Hn(Ss),Gl=Ae({},Ss,{view:0,detail:0}),WE=Hn(Gl),Pf,If,No,rf=Ae({},Gl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==No&&(No&&e.type==="mousemove"?(Pf=e.screenX-No.screenX,If=e.screenY-No.screenY):If=Pf=0,No=e),Pf)},movementY:function(e){return"movementY"in e?e.movementY:If}}),K0=Hn(rf),qE=Ae({},rf,{dataTransfer:0}),YE=Hn(qE),ZE=Ae({},Gl,{relatedTarget:0}),Bf=Hn(ZE),KE=Ae({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),QE=Hn(KE),JE=Ae({},Ss,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),jE=Hn(JE),$E=Ae({},Ss,{data:0}),Q0=Hn($E),t1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},e1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},n1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function i1(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=n1[e])?!!t[e]:!1}function rm(){return i1}var a1=Ae({},Gl,{key:function(e){if(e.key){var t=t1[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yc(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?e1[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rm,charCode:function(e){return e.type==="keypress"?Yc(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yc(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),s1=Hn(a1),r1=Ae({},rf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),J0=Hn(r1),o1=Ae({},Ss,{submitter:0}),l1=Hn(o1),c1=Ae({},Gl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rm}),u1=Hn(c1),f1=Ae({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),h1=Hn(f1),d1=Ae({},rf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),p1=Hn(d1),m1=Ae({},Ss,{newState:0,oldState:0,source:0}),g1=Hn(m1),v1=[9,13,27,32],om=Ea&&"CompositionEvent"in window,jo=null;Ea&&"documentMode"in document&&(jo=document.documentMode);var _1=Ea&&"TextEvent"in window&&!jo,_x=Ea&&(!om||jo&&8<jo&&11>=jo),j0=" ",$0=!1;function xx(e,t){switch(e){case"keyup":return v1.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Nr=!1;function x1(e,t){switch(e){case"compositionend":return Sx(t);case"keypress":return t.which!==32?null:($0=!0,j0);case"textInput":return e=t.data,e===j0&&$0?null:e;default:return null}}function S1(e,t){if(Nr)return e==="compositionend"||!om&&xx(e,t)?(e=vx(),qc=sm=Ka=null,Nr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return _x&&t.locale!=="ko"?null:t.data;default:return null}}var M1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!M1[e.type]:t==="textarea"}function Mx(e,t,n,i){wr?Hr?Hr.push(i):Hr=[i]:wr=i,t=Gu(t,"onChange"),0<t.length&&(n=new sf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var $o=null,vl=null;function y1(e){gM(e,0)}function of(e){var t=Xo(e);if(fx(t))return e}function eg(e,t){if(e==="change")return t}var yx=!1;if(Ea){var Ff;if(Ea){var Hf="oninput"in document;if(!Hf){var ng=document.createElement("div");ng.setAttribute("oninput","return;"),Hf=typeof ng.oninput=="function"}Ff=Hf}else Ff=!1;yx=Ff&&(!document.documentMode||9<document.documentMode)}function ig(){$o&&($o.detachEvent("onpropertychange",Ex),vl=$o=null)}function Ex(e){if(e.propertyName==="value"&&of(vl)){var t=[];Mx(t,vl,e,am(e)),gx(y1,t)}}function E1(e,t,n){e==="focusin"?(ig(),$o=t,vl=n,$o.attachEvent("onpropertychange",Ex)):e==="focusout"&&ig()}function T1(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return of(vl)}function b1(e,t){if(e==="click")return of(t)}function A1(e,t){if(e==="input"||e==="change")return of(t)}function R1(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ci=typeof Object.is=="function"?Object.is:R1;function _l(e,t){if(ci(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!$h.call(t,a)||!ci(e[a],t[a]))return!1}return!0}function ad(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ag(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function sg(e,t){var n=ag(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=ag(n)}}function Tx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Tx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function bx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ad(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ad(e.document)}return t}function lm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var C1=Ea&&"documentMode"in document&&11>=document.documentMode,Dr=null,sd=null,tl=null,rd=!1;function rg(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;rd||Dr==null||Dr!==ad(i)||(i=Dr,"selectionStart"in i&&lm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),tl&&_l(tl,i)||(tl=i,i=Gu(sd,"onSelect"),0<i.length&&(t=new sf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Dr)))}function bs(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Lr={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionrun:bs("Transition","TransitionRun"),transitionstart:bs("Transition","TransitionStart"),transitioncancel:bs("Transition","TransitionCancel"),transitionend:bs("Transition","TransitionEnd")},Gf={},Ax={};Ea&&(Ax=document.createElement("div").style,"AnimationEvent"in window||(delete Lr.animationend.animation,delete Lr.animationiteration.animation,delete Lr.animationstart.animation),"TransitionEvent"in window||delete Lr.transitionend.transition);function er(e){if(Gf[e])return Gf[e];if(!Lr[e])return e;var t=Lr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ax)return Gf[e]=t[n];return e}var Rx=er("animationend"),Cx=er("animationiteration"),wx=er("animationstart"),w1=er("transitionrun"),N1=er("transitionstart"),D1=er("transitioncancel"),Nx=er("transitionend"),Dx=new Map,od="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");od.push("scrollEnd");function Ii(e,t){Dx.set(e,t),tr(t,[e])}var L1=0;function Ta(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Pi.identifierPrefix;var n=L1++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function og(e){if(e==null||typeof e=="string")return e;var t=null,n=Yr;if(n!==null)for(var i=0;i<n.length;i++){var a=e[n[i]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Na(e,t){return e=og(e),t=og(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Su=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},pi=[],Ur=0,cm=0;function lf(){for(var e=Ur,t=cm=Ur=0;t<e;){var n=pi[t];pi[t++]=null;var i=pi[t];pi[t++]=null;var a=pi[t];pi[t++]=null;var s=pi[t];if(pi[t++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&Lx(n,a,s)}}function cf(e,t,n,i){pi[Ur++]=e,pi[Ur++]=t,pi[Ur++]=n,pi[Ur++]=i,cm|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function um(e,t,n,i){return cf(e,t,n,i),Mu(e)}function nr(e,t){return cf(e,null,null,t),Mu(e)}function Lx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=e.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(a=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,a&&t!==null&&(a=31-oi(n),e=s.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),s):null}function Mu(e){if(50<ul)throw ul=0,iu=null,Error(nt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Or={};function U1(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(e,t,n,i){return new U1(e,t,n,i)}function fm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _a(e,t){var n=e.alternate;return n===null?(n=Wn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ux(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Zc(e,t,n,i,a,s){var r=0;if(i=e,typeof i=="function")fm(i)&&(r=1);else if(typeof i=="string")r=ob(e,n,$i.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Zh:return e=Wn(31,n,t,a),e.elementType=Zh,e.lanes=s,e;case Rr:return Bs(n.children,a,s,t);case Q_:r=8,a|=24;break;case Wh:return e=Wn(12,n,t,a|2),e.elementType=Wh,e.lanes=s,e;case qh:return e=Wn(13,n,t,a),e.elementType=qh,e.lanes=s,e;case Yh:return e=Wn(19,n,t,a),e.elementType=Yh,e.lanes=s,e;case SE:case Kh:return e=a|32,e=Wn(30,n,t,e),e.elementType=Kh,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Zi:r=10;break t;case J_:r=9;break t;case jp:r=11;break t;case $p:r=14;break t;case ka:r=16,i=null;break t}r=29,n=Error(nt(130,e===null?"null":typeof e,"")),i=null}return t=Wn(r,n,t,a),t.elementType=e,t.type=i,t.lanes=s,t}function Bs(e,t,n,i){return e=Wn(7,e,i,t),e.lanes=n,e}function Vf(e,t,n){return e=Wn(6,e,null,t),e.lanes=n,e}function Ox(e){var t=Wn(18,null,null,0);return t.stateNode=e,t}function kf(e,t,n){return t=Wn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var lg=new WeakMap;function xi(e,t){if(typeof e=="object"&&e!==null){var n=lg.get(e);return n!==void 0?n:(t={value:e,source:t,stack:F0(t)},lg.set(e,t),t)}return{value:e,source:t,stack:F0(t)}}var zr=[],Pr=0,yu=null,xl=0,mi=[],gi=0,ds=null,Qi=1,Ji="";function ma(e,t){zr[Pr++]=xl,zr[Pr++]=yu,yu=e,xl=t}function zx(e,t,n){mi[gi++]=Qi,mi[gi++]=Ji,mi[gi++]=ds,ds=e;var i=Qi;e=Ji;var a=32-oi(i)-1;i&=~(1<<a),n+=1;var s=32-oi(t)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Qi=1<<32-oi(t)+a|n<<a|i,Ji=s+e}else Qi=1<<s|n<<a|i,Ji=e}function uf(e){e.return!==null&&(ma(e,1),zx(e,1,0))}function hm(e){for(;e===yu;)yu=zr[--Pr],zr[Pr]=null,xl=zr[--Pr],zr[Pr]=null;for(;e===ds;)ds=mi[--gi],mi[gi]=null,Ji=mi[--gi],mi[gi]=null,Qi=mi[--gi],mi[gi]=null}function Px(e,t){mi[gi++]=Qi,mi[gi++]=Ji,mi[gi++]=ds,Qi=t.id,Ji=t.overflow,ds=e}var hn=null,De=null,jt=!1,is=null,Si=!1,ld=Error(nt(519));function ps(e){var t=Error(nt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Sl(xi(t,e)),ld}function cg(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[xn]=e,t[Qn]=i,n){case"dialog":$t("cancel",t),$t("close",t);break;case"iframe":case"object":case"embed":$t("load",t);break;case"video":case"audio":for(n=0;n<Tl.length;n++)$t(Tl[n],t);break;case"source":$t("error",t);break;case"img":case"image":case"link":$t("error",t),$t("load",t);break;case"details":$t("toggle",t);break;case"input":$t("invalid",t),hx(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":$t("invalid",t);break;case"textarea":$t("invalid",t),px(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||_M(t.textContent,n)?(i.popover!=null&&($t("beforetoggle",t),$t("toggle",t)),i.onScroll!=null&&$t("scroll",t),i.onScrollEnd!=null&&$t("scrollend",t),i.onClick!=null&&(t.onclick=Ki),t=!0):t=!1,t||ps(e,!0)}function Eu(e){for(hn=e.return;hn;)switch(hn.tag){case 5:case 31:case 13:Si=!1;return;case 27:case 3:Si=!0;return;default:hn=hn.return}}function rr(e){if(e!==hn)return!1;if(!jt)return Eu(e),jt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||qd(e.type,e.memoizedProps)),n=!n),n&&De&&ps(e),Eu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));De=iv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(317));De=iv(e)}else t===27?(t=De,Ms(e.type)?(e=Qd,Qd=null,De=e):De=t):De=hn?Mi(e.stateNode.nextSibling):null;return!0}function Vs(){De=hn=null,jt=!1}function Xf(){var e=is;return e!==null&&(kn===null?kn=e:kn.push.apply(kn,e),is=null),e}function Sl(e){is===null?is=[e]:is.push(e)}var cd=sa(null),ir=null,ga=null;function Qa(e,t,n){Ue(cd,t._currentValue),t._currentValue=n}function xa(e){e._currentValue=cd.current,yn(cd)}function Kc(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function ud(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;t:for(;s!==null;){var o=s;s=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Kc(s.return,n,e),i||(r=null);break t}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(nt(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),Kc(r,n,e),r=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),Kc(a.return,n,e),r=a.child,r=r!==null?r.sibling:null):r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function ks(e,t,n,i){e=null;for(var a=t,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(nt(387));if(r=r.memoizedProps,r!==null){var o=a.type;ci(a.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(a===mu.current){if(r=a.alternate,r===null)throw Error(nt(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(oo):e=[oo])}a=a.return}return e!==null&&ud(t,e,n,i),t.flags|=262144,e!==null}function Tu(e){for(e=e.firstContext;e!==null;){if(!ci(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xs(e){ir=e,ga=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return Ix(ir,e)}function sc(e,t){return ir===null&&Xs(e),Ix(e,t)}function Ix(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ga===null){if(e===null)throw Error(nt(308));ga=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ga=ga.next=t;return n}var O1=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},z1=en.unstable_scheduleCallback,P1=en.unstable_NormalPriority,Qe={$$typeof:Zi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function dm(){return{controller:new O1,data:new Map,refCount:0}}function Vl(e){e.refCount--,e.refCount===0&&z1(P1,function(){e.controller.abort()})}function ug(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Wo=null;function I1(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var el=null,fd=0,Ws=0,Gr=null;function B1(e,t){if(el===null){var n=el=[];fd=0,Ws=Gm(),Gr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return fd++,t.then(fg,fg),t}function fg(){if(--fd===0&&(Wo=null,el!==null)){Gr!==null&&(Gr.status="fulfilled");var e=el;el=null,Ws=0,Gr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function F1(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var hg=Bt.S;Bt.S=function(e,t){if(eM=si(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&B1(e,t),Wo!==null)for(var n=ao;n!==null;)ug(n,Wo),n=n.next;if(n=e.types,n!==null){for(var i=ao;i!==null;)ug(i,n),i=i.next;if(Ws!==0){i=Wo,i===null&&(i=Wo=[]);for(var a=0;a<n.length;a++){var s=n[a];i.indexOf(s)===-1&&i.push(s)}}}hg!==null&&hg(e,t)};var Fs=sa(null);function pm(){var e=Fs.current;return e!==null?e:be.pooledCache}function Qc(e,t){t===null?Ue(Fs,Fs.current):Ue(Fs,t.pool)}function Bx(){var e=pm();return e===null?null:{parent:Qe._currentValue,pool:e}}var _o=Error(nt(460)),mm=Error(nt(474)),ff=Error(nt(542)),bu={then:function(){}};function dg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Fx(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ki,Ki),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,mg(e),e===void 0&&!("reason"in t)?Error(nt(600)):e;default:if(typeof t.status=="string")t.then(Ki,Ki);else{if(e=be,e!==null&&100<e.shellSuspendCounter)throw Error(nt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,mg(e),e}throw Hs=t,_o}}function Ls(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Hs=n,_o):n}}var Hs=null;function pg(){if(Hs===null)throw Error(nt(459));var e=Hs;return Hs=null,e}function mg(e){if(e===_o||e===ff)throw Error(nt(483))}var Vr=null,Ml=0;function rc(e){var t=Ml;return Ml+=1,Vr===null&&(Vr=[]),Fx(Vr,e,t)}function za(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function oc(e,t){throw t.$$typeof===xE?Error(nt(525)):(e=Object.prototype.toString.call(t),Error(nt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Hx(e){function t(u,m){if(e){var S=u.deletions;S===null?(u.deletions=[m],u.flags|=16):S.push(m)}}function n(u,m){if(!e)return null;for(;m!==null;)t(u,m),m=m.sibling;return null}function i(u){for(var m=new Map;u!==null;)u.key===null?m.set(u.index,u):m.set(u.key,u),u=u.sibling;return m}function a(u,m){return u=_a(u,m),u.index=0,u.sibling=null,u}function s(u,m,S){return u.index=S,e?(S=u.alternate,S!==null?(S=S.index,S<m?(u.flags|=2,m):S):(u.flags|=134217730,m)):(u.flags|=1048576,m)}function r(u){return e&&u.alternate===null&&(u.flags|=134217730),u}function o(u,m,S,x){return m===null||m.tag!==6?(m=Vf(S,u.mode,x),m.return=u,m):(m=a(m,S),m.return=u,m)}function l(u,m,S,x){var b=S.type;return b===Rr?(u=h(u,m,S.props.children,x,S.key),za(u,S),u):m!==null&&(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ka&&Ls(b)===m.type)?(m=a(m,S.props),za(m,S),m.return=u,m):(m=Zc(S.type,S.key,S.props,null,u.mode,x),za(m,S),m.return=u,m)}function c(u,m,S,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=kf(S,u.mode,x),m.return=u,m):(m=a(m,S.children||[]),m.return=u,m)}function h(u,m,S,x,b){return m===null||m.tag!==7?(m=Bs(S,u.mode,x,b),m.return=u,m):(m=a(m,S),m.return=u,m)}function p(u,m,S){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Vf(""+m,u.mode,S),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case $l:return S=Zc(m.type,m.key,m.props,null,u.mode,S),za(S,m),S.return=u,S;case Vo:return m=kf(m,u.mode,S),m.return=u,m;case ka:return m=Ls(m),p(u,m,S)}if(ko(m)||Co(m))return m=Bs(m,u.mode,S,null),m.return=u,m;if(typeof m.then=="function")return p(u,rc(m),S);if(m.$$typeof===Zi)return p(u,sc(u,m),S);oc(u,m)}return null}function f(u,m,S,x){var b=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return b!==null?null:o(u,m,""+S,x);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case $l:return S.key===b?l(u,m,S,x):null;case Vo:return S.key===b?c(u,m,S,x):null;case ka:return S=Ls(S),f(u,m,S,x)}if(ko(S)||Co(S))return b!==null?null:h(u,m,S,x,null);if(typeof S.then=="function")return f(u,m,rc(S),x);if(S.$$typeof===Zi)return f(u,m,sc(u,S),x);oc(u,S)}return null}function d(u,m,S,x,b){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return u=u.get(S)||null,o(m,u,""+x,b);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case $l:return u=u.get(x.key===null?S:x.key)||null,l(m,u,x,b);case Vo:return u=u.get(x.key===null?S:x.key)||null,c(m,u,x,b);case ka:return x=Ls(x),d(u,m,S,x,b)}if(ko(x)||Co(x))return u=u.get(S)||null,h(m,u,x,b,null);if(typeof x.then=="function")return d(u,m,S,rc(x),b);if(x.$$typeof===Zi)return d(u,m,S,sc(m,x),b);oc(m,x)}return null}function _(u,m,S,x){for(var b=null,A=null,v=m,T=m=0,D=null;v!==null&&T<S.length;T++){v.index>T?(D=v,v=null):D=v.sibling;var C=f(u,v,S[T],x);if(C===null){v===null&&(v=D);break}e&&v&&C.alternate===null&&t(u,v),m=s(C,m,T),A===null?b=C:A.sibling=C,A=C,v=D}if(T===S.length)return n(u,v),jt&&ma(u,T),b;if(v===null){for(;T<S.length;T++)v=p(u,S[T],x),v!==null&&(m=s(v,m,T),A===null?b=v:A.sibling=v,A=v);return jt&&ma(u,T),b}for(v=i(v);T<S.length;T++)D=d(v,u,T,S[T],x),D!==null&&(e&&(C=D.alternate,C!==null&&v.delete(C.key===null?T:C.key)),m=s(D,m,T),A===null?b=D:A.sibling=D,A=D);return e&&v.forEach(function(z){return t(u,z)}),jt&&ma(u,T),b}function M(u,m,S,x){if(S==null)throw Error(nt(151));for(var b=null,A=null,v=m,T=m=0,D=null,C=S.next();v!==null&&!C.done;T++,C=S.next()){v.index>T?(D=v,v=null):D=v.sibling;var z=f(u,v,C.value,x);if(z===null){v===null&&(v=D);break}e&&v&&z.alternate===null&&t(u,v),m=s(z,m,T),A===null?b=z:A.sibling=z,A=z,v=D}if(C.done)return n(u,v),jt&&ma(u,T),b;if(v===null){for(;!C.done;T++,C=S.next())C=p(u,C.value,x),C!==null&&(m=s(C,m,T),A===null?b=C:A.sibling=C,A=C);return jt&&ma(u,T),b}for(v=i(v);!C.done;T++,C=S.next())C=d(v,u,T,C.value,x),C!==null&&(e&&(D=C.alternate,D!==null&&v.delete(D.key===null?T:D.key)),m=s(C,m,T),A===null?b=C:A.sibling=C,A=C);return e&&v.forEach(function(I){return t(u,I)}),jt&&ma(u,T),b}function g(u,m,S,x){if(typeof S=="object"&&S!==null&&S.type===Rr&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case $l:t:{for(var b=S.key;m!==null;){if(m.key===b){if(b=S.type,b===Rr){if(m.tag===7){n(u,m.sibling),x=a(m,S.props.children),za(x,S),x.return=u,u=x;break t}}else if(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===ka&&Ls(b)===m.type){n(u,m.sibling),x=a(m,S.props),za(x,S),x.return=u,u=x;break t}n(u,m);break}else t(u,m);m=m.sibling}S.type===Rr?(x=Bs(S.props.children,u.mode,x,S.key),za(x,S),x.return=u,u=x):(x=Zc(S.type,S.key,S.props,null,u.mode,x),za(x,S),x.return=u,u=x)}return r(u);case Vo:t:{for(b=S.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(u,m.sibling),x=a(m,S.children||[]),x.return=u,u=x;break t}else{n(u,m);break}else t(u,m);m=m.sibling}x=kf(S,u.mode,x),x.return=u,u=x}return r(u);case ka:return S=Ls(S),g(u,m,S,x)}if(ko(S))return _(u,m,S,x);if(Co(S)){if(b=Co(S),typeof b!="function")throw Error(nt(150));return S=b.call(S),M(u,m,S,x)}if(typeof S.then=="function")return g(u,m,rc(S),x);if(S.$$typeof===Zi)return g(u,m,sc(u,S),x);oc(u,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,m!==null&&m.tag===6?(n(u,m.sibling),x=a(m,S),x.return=u,u=x):(n(u,m),x=Vf(S,u.mode,x),x.return=u,u=x),r(u)):n(u,m)}return function(u,m,S,x){try{Ml=0;var b=g(u,m,S,x);return Vr=null,b}catch(v){if(v===_o||v===ff)throw v;var A=Wn(29,v,null,u.mode);return A.lanes=x,A.return=u,A}finally{}}}var qs=Hx(!0),Gx=Hx(!1),Xa=!1;function gm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function as(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ss(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,he&2){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=Mu(e),Lx(e,null,n),t}return cf(e,i,t,n),Mu(e)}function nl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ax(e,n)}}function Wf(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var dd=!1;function il(){if(dd){var e=Gr;if(e!==null)throw e}}function al(e,t,n,i){dd=!1;var a=e.updateQueue;Xa=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?s=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var p=a.baseState;r=0,h=c=l=null,o=s;do{var f=o.lane&-536870913,d=f!==o.lane;if(d?(ie&f)===f:(i&f)===f){f!==0&&f===Ws&&(dd=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,M=o;f=t;var g=n;switch(M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(g,p,f);break t}p=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,f=typeof _=="function"?_.call(g,p,f):_,f==null)break t;p=Ae({},p,f);break t;case 2:Xa=!0}}f=o.callback,f!==null&&(e.flags|=64,d&&(e.flags|=8192),d=a.callbacks,d===null?a.callbacks=[f]:d.push(f))}else d={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=d,l=p):h=h.next=d,r|=f;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;d=o,o=d.next,d.next=null,a.lastBaseUpdate=d,a.shared.pending=null}}while(!0);h===null&&(l=p),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=h,s===null&&(a.shared.lanes=0),vs|=r,e.lanes=r,e.memoizedState=p}}function Vx(e,t){if(typeof e!="function")throw Error(nt(191,e));e.call(t)}function kx(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Vx(n[e],t)}var ms=sa(null),Au=sa(0);function gg(e,t){e=Ca,Ue(Au,e),Ue(ms,t),Ca=e|t.baseLanes}function pd(){Ue(Au,Ca),Ue(ms,ms.current)}function vm(){Ca=Au.current,yn(ms),yn(Au)}var bn=sa(null),Nn=null;function rs(e){var t=e.alternate;Ue(En,En.current&1),Ue(bn,e),Nn===null&&(t===null||ms.current!==null||t.memoizedState!==null)&&(Nn=e)}function md(e){Ue(En,En.current),Ue(bn,e),Nn===null&&(Nn=e)}function Xx(e){e.tag===22?(Ue(En,En.current),Ue(bn,e),Nn===null&&(Nn=e)):os()}function os(){Ue(En,En.current),Ue(bn,bn.current)}function ei(e){yn(bn),Nn===e&&(Nn=null),yn(En)}var En=sa(0);function yl(e,t){Ue(bn,bn.current),Ue(En,t)}function _m(e){yn(En),yn(bn),Nn===e&&(Nn=null)}function Ru(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Kd(n)||Wm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ba=0,Xt=null,Me=null,Ke=null,Cu=!1,kr=!1,Ys=!1,wu=0,El=0,Xr=null,H1=0;function Ge(){throw Error(nt(321))}function xm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ci(e[n],t[n]))return!1;return!0}function Sm(e,t,n,i,a,s){return ba=s,Xt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Bt.H=e===null||e.memoizedState===null?MS:yS,Ys=!1,s=n(i,a),Ys=!1,kr&&(s=qx(t,n,i,a)),Wx(e),s}function Wx(e){Bt.H=Nu;var t=Me!==null&&Me.next!==null;if(ba=0,Ke=Me=Xt=null,Cu=!1,El=0,Xr=null,t)throw Error(nt(300));e===null||Je||(e=e.dependencies,e!==null&&Tu(e)&&(Je=!0))}function qx(e,t,n,i){Xt=e;var a=0;do{if(kr&&(Xr=null),El=0,kr=!1,25<=a)throw Error(nt(301));if(a+=1,Ke=Me=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Bt.H=Z1,s=t(n,i)}while(kr);return s}function G1(){var e=Bt.H,t=e.useState()[0];return t=typeof t.then=="function"?kl(t):t,e=e.useState()[0],(Me!==null?Me.memoizedState:null)!==e&&(Xt.flags|=1024),t}function Mm(){var e=wu!==0;return wu=0,e}function ym(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Em(e){if(Cu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Cu=!1}ba=0,Ke=Me=Xt=null,kr=!1,El=wu=0,Xr=null}function In(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ke===null?Xt.memoizedState=Ke=e:Ke=Ke.next=e,Ke}function We(){if(Me===null){var e=Xt.alternate;e=e!==null?e.memoizedState:null}else e=Me.next;var t=Ke===null?Xt.memoizedState:Ke.next;if(t!==null)Ke=t,Me=e;else{if(e===null)throw Xt.alternate===null?Error(nt(467)):Error(nt(310));Me=e,e={memoizedState:Me.memoizedState,baseState:Me.baseState,baseQueue:Me.baseQueue,queue:Me.queue,next:null},Ke===null?Xt.memoizedState=Ke=e:Ke=Ke.next=e}return Ke}function hf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function kl(e){var t=El;return El+=1,Xr===null&&(Xr=[]),e=Fx(Xr,e,t),t=Xt,(Ke===null?t.memoizedState:Ke.next)===null&&(t=t.alternate,Bt.H=t===null||t.memoizedState===null?MS:yS),e}function df(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return kl(e);if(e.$$typeof===yE)return;if(e.$$typeof===Zi)return Sn(e)}throw Error(nt(438,String(e)))}function Tm(e){var t=null,n=Xt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Xt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=hf(),Xt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=ME;return t.index++,n}function Aa(e,t){return typeof t=="function"?t(e):t}function Jc(e){var t=We();return bm(t,Me,e)}function bm(e,t,n){var i=e.queue;if(i===null)throw Error(nt(311));i.lastRenderedReducer=n;var a=e.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}t.baseQueue=a=s,i.pending=null}if(s=e.baseState,a===null)e.memoizedState=s;else{t=a.next;var o=r=null,l=null,c=t,h=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ie&p)===p:(ba&p)===p){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Ws&&(h=!0);else if((ba&f)===f){c=c.next,f===Ws&&(h=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,Xt.lanes|=f,vs|=f;p=c.action,Ys&&n(s,p),s=c.hasEagerState?c.eagerState:n(s,p)}else f={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=s):l=l.next=f,Xt.lanes|=p,vs|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=s:l.next=o,!ci(s,e.memoizedState)&&(Je=!0,h&&(n=Gr,n!==null)))throw n;e.memoizedState=s,e.baseState=r,e.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function qf(e){var t=We(),n=t.queue;if(n===null)throw Error(nt(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=e(s,r.action),r=r.next;while(r!==a);ci(s,t.memoizedState)||(Je=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,i]}function Yx(e,t,n){var i=Xt,a=We(),s=jt;if(s){if(n===void 0)throw Error(nt(407));n=n()}else n=t();var r=!ci((Me||a).memoizedState,n);if(r&&(a.memoizedState=n,Je=!0),a=a.queue,Am(Qx.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||r||Ke!==null&&(Ke.memoizedState.tag&1)!==0,to(e?9:8,{destroy:void 0},Kx.bind(null,i,a,n,t),null),e){if(i.flags|=2048,be===null)throw Error(nt(349));s||ba&127||Zx(i,t,n)}return n}function Zx(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Xt.updateQueue,t===null?(t=hf(),Xt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Kx(e,t,n,i){t.value=n,t.getSnapshot=i,Jx(t)&&jx(e)}function Qx(e,t,n){return n(function(){Jx(t)&&jx(e)})}function Jx(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ci(e,n)}catch{return!0}}function jx(e){var t=nr(e,2);t!==null&&Yn(t,e,2)}function gd(e){var t=In();if(typeof e=="function"){var n=e;if(e=n(),Ys){Za(!0);try{n()}finally{Za(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:e},t}function $x(e,t,n,i){return e.baseState=n,bm(e,Me,typeof i=="function"?i:Aa)}function V1(e,t,n,i,a){if(mf(e))throw Error(nt(485));if(e=t.action,e!==null){var s={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Bt.T!==null?n(!0):s.isTransition=!1,i(s),n=t.pending,n===null?(s.next=t.pending=s,tS(t,s)):(s.next=n.next,t.pending=n.next=s)}}function tS(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var s=Bt.T,r={};r.types=s!==null?s.types:null,Bt.T=r;try{var o=n(a,i),l=Bt.S;l!==null&&l(r,o),vg(e,t,o)}catch(c){vd(e,t,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),Bt.T=s}}else try{s=n(a,i),vg(e,t,s)}catch(c){vd(e,t,c)}}function vg(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){_g(e,t,i)},function(i){return vd(e,t,i)}):_g(e,t,n)}function _g(e,t,n){t.status="fulfilled",t.value=n,eS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,tS(e,n)))}function vd(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,eS(t),t=t.next;while(t!==i)}e.action=null}function eS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function nS(e,t){return t}function xg(e,t){if(jt){var n=be.formState;if(n!==null){t:{var i=Xt;if(jt){if(De){e:{for(var a=De,s=Si;a.nodeType!==8;){if(!s){a=null;break e}if(a=Mi(a.nextSibling),a===null){a=null;break e}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){De=Mi(a.nextSibling),i=a.data==="F!";break t}}ps(i)}i=!1}i&&(t=n[0])}}return n=In(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nS,lastRenderedState:t},n.queue=i,n=_S.bind(null,Xt,i),i.dispatch=n,i=gd(!1),s=Nm.bind(null,Xt,!1,i.queue),i=In(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=V1.bind(null,Xt,a,s,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function Sg(e){var t=We();return iS(t,Me,e)}function iS(e,t,n){if(t=bm(e,t,nS)[0],e=Jc(Aa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=kl(t)}catch(r){throw r===_o?ff:r}else i=t;t=We();var a=t.queue,s=a.dispatch;return n!==t.memoizedState&&(Xt.flags|=2048,to(9,{destroy:void 0},k1.bind(null,a,n),null)),[i,s,e]}function k1(e,t){e.action=t}function Mg(e){var t=We(),n=Me;if(n!==null)return iS(t,n,e);We(),t=t.memoizedState,n=We();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function to(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Xt.updateQueue,t===null&&(t=hf(),Xt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function aS(){return We().memoizedState}function jc(e,t,n,i){var a=In();Xt.flags|=e,a.memoizedState=to(1|t,{destroy:void 0},n,i===void 0?null:i)}function pf(e,t,n,i){var a=We();i=i===void 0?null:i;var s=a.memoizedState.inst;Me!==null&&i!==null&&xm(i,Me.memoizedState.deps)?a.memoizedState=to(t,s,n,i):(Xt.flags|=e,a.memoizedState=to(1|t,s,n,i))}function yg(e,t){jc(8390656,8,e,t)}function Am(e,t){pf(2048,8,e,t)}function X1(e){Xt.flags|=4;var t=Xt.updateQueue;if(t===null)t=hf(),Xt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function sS(e){var t=We().memoizedState;return X1({ref:t,nextImpl:e}),function(){if(he&2)throw Error(nt(440));return t.impl.apply(void 0,arguments)}}function rS(e,t){return pf(4,2,e,t)}function oS(e,t){return pf(4,4,e,t)}function lS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function cS(e,t,n){n=n!=null?n.concat([e]):null,pf(4,4,lS.bind(null,t,e),n)}function Rm(){}function uS(e,t){var n=We();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&xm(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function fS(e,t){var n=We();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&xm(t,i[1]))return i[0];if(i=e(),Ys){Za(!0);try{e()}finally{Za(!1)}}return n.memoizedState=[i,t],i}function Cm(e,t,n){return n===void 0||ba&1073741824&&!(ie&261930)?e.memoizedState=t:(e.memoizedState=n,e=iM(),Xt.lanes|=e,vs|=e,n)}function hS(e,t,n,i){return ci(n,t)?n:ms.current!==null?(e=Cm(e,n,i),ci(e,t)||(Je=!0),e):!(ba&106)||ba&1073741824&&!(ie&261930)?(Je=!0,e.memoizedState=n):(e=iM(),Xt.lanes|=e,vs|=e,t)}function dS(e,t,n,i,a){var s=de.p;de.p=s!==0&&8>s?s:8;var r=Bt.T,o={};o.types=r!==null?r.types:null,Bt.T=o,Nm(e,!1,t,n);try{var l=a(),c=Bt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=F1(l,i);sl(e,t,h,li(e))}else sl(e,t,i,li(e))}catch(p){sl(e,t,{then:function(){},status:"rejected",reason:p},li())}finally{de.p=s,r!==null&&o.types!==null&&(r.types=o.types),Bt.T=r}}function W1(){}function _d(e,t,n,i){if(e.tag!==5)throw Error(nt(476));var a=pS(e).queue;dS(e,a,t,Is,n===null?W1:function(){return mS(e),n(i)})}function pS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Is,baseState:Is,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:Is},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function mS(e){var t=pS(e);t.next===null&&(t=e.alternate.memoizedState),sl(e,t.next.queue,{},li())}function wm(){return Sn(oo)}function gS(){return We().memoizedState}function vS(){return We().memoizedState}function q1(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=li();e=as(n);var i=ss(t,e,n);i!==null&&(Yn(i,t,n),nl(i,t,n)),t={cache:dm()},e.payload=t;return}t=t.return}}function Y1(e,t,n){var i=li();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mf(e)?xS(t,n):(n=um(e,t,n,i),n!==null&&(Yn(n,e,i),SS(n,t,i)))}function _S(e,t,n){var i=li();sl(e,t,n,i)}function sl(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mf(e))xS(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var r=t.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,ci(o,r))return cf(e,t,a,0),be===null&&lf(),!1}catch{}finally{}if(n=um(e,t,a,i),n!==null)return Yn(n,e,i),SS(n,t,i),!0}return!1}function Nm(e,t,n,i){if(i={lane:2,revertLane:Gm(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},mf(e)){if(t)throw Error(nt(479))}else t=um(e,n,i,2),t!==null&&Yn(t,e,2)}function mf(e){var t=e.alternate;return e===Xt||t!==null&&t===Xt}function xS(e,t){kr=Cu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function SS(e,t,n){if(n&4194048){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,ax(e,n)}}var Nu={readContext:Sn,use:df,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge,useEffectEvent:Ge},MS={readContext:Sn,use:df,useCallback:function(e,t){return In().memoizedState=[e,t===void 0?null:t],e},useContext:Sn,useEffect:yg,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,jc(4194308,4,lS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return jc(4194308,4,e,t)},useInsertionEffect:function(e,t){jc(4,2,e,t)},useMemo:function(e,t){var n=In();t=t===void 0?null:t;var i=e();if(Ys){Za(!0);try{e()}finally{Za(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=In();if(n!==void 0){var a=n(t);if(Ys){Za(!0);try{n(t)}finally{Za(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=Y1.bind(null,Xt,e),[i.memoizedState,e]},useRef:function(e){var t=In();return e={current:e},t.memoizedState=e},useState:function(e){e=gd(e);var t=e.queue,n=_S.bind(null,Xt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Rm,useDeferredValue:function(e,t){var n=In();return Cm(n,e,t)},useTransition:function(){var e=gd(!1);return e=dS.bind(null,Xt,e.queue,!0,!1),In().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Xt,a=In();if(jt){if(n===void 0)throw Error(nt(407));n=n()}else{if(n=t(),be===null)throw Error(nt(349));ie&127||Zx(i,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,yg(Qx.bind(null,i,s,e),[e]),i.flags|=2048,to(9,{destroy:void 0},Kx.bind(null,i,s,n,t),null),n},useId:function(){var e=In(),t=be.identifierPrefix;if(jt){var n=Ji,i=Qi;n=(i&~(1<<32-oi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=wu++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=H1++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:wm,useFormState:xg,useActionState:xg,useOptimistic:function(e){var t=In();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Nm.bind(null,Xt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Tm,useCacheRefresh:function(){return In().memoizedState=q1.bind(null,Xt)},useEffectEvent:function(e){var t=In(),n={impl:e};return t.memoizedState=n,function(){if(he&2)throw Error(nt(440));return n.impl.apply(void 0,arguments)}}},yS={readContext:Sn,use:df,useCallback:uS,useContext:Sn,useEffect:Am,useImperativeHandle:cS,useInsertionEffect:rS,useLayoutEffect:oS,useMemo:fS,useReducer:Jc,useRef:aS,useState:function(){return Jc(Aa)},useDebugValue:Rm,useDeferredValue:function(e,t){var n=We();return hS(n,Me.memoizedState,e,t)},useTransition:function(){var e=Jc(Aa)[0],t=We().memoizedState;return[typeof e=="boolean"?e:kl(e),t]},useSyncExternalStore:Yx,useId:gS,useHostTransitionStatus:wm,useFormState:Sg,useActionState:Sg,useOptimistic:function(e,t){var n=We();return $x(n,Me,e,t)},useMemoCache:Tm,useCacheRefresh:vS,useEffectEvent:sS},Z1={readContext:Sn,use:df,useCallback:uS,useContext:Sn,useEffect:Am,useImperativeHandle:cS,useInsertionEffect:rS,useLayoutEffect:oS,useMemo:fS,useReducer:qf,useRef:aS,useState:function(){return qf(Aa)},useDebugValue:Rm,useDeferredValue:function(e,t){var n=We();return Me===null?Cm(n,e,t):hS(n,Me.memoizedState,e,t)},useTransition:function(){var e=qf(Aa)[0],t=We().memoizedState;return[typeof e=="boolean"?e:kl(e),t]},useSyncExternalStore:Yx,useId:gS,useHostTransitionStatus:wm,useFormState:Mg,useActionState:Mg,useOptimistic:function(e,t){var n=We();return Me!==null?$x(n,Me,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Tm,useCacheRefresh:vS,useEffectEvent:sS};function Yf(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ae({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xd={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=li(),a=as(i);a.payload=t,n!=null&&(a.callback=n),t=ss(e,a,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=li(),a=as(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=ss(e,a,i),t!==null&&(Yn(t,e,i),nl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=li(),i=as(n);i.tag=2,t!=null&&(i.callback=t),t=ss(e,i,n),t!==null&&(Yn(t,e,n),nl(t,e,n))}};function Eg(e,t,n,i,a,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,r):t.prototype&&t.prototype.isPureReactComponent?!_l(n,i)||!_l(a,s):!0}function Tg(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&xd.enqueueReplaceState(t,t.state,null)}function Zs(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ae({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function ES(e){Su(e)}function TS(e){console.error(e)}function bS(e){Su(e)}function Du(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function bg(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Sd(e,t,n){return n=as(n),n.tag=3,n.payload={element:null},n.callback=function(){Du(e,t)},n}function AS(e){return e=as(e),e.tag=3,e}function RS(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;e.payload=function(){return a(s)},e.callback=function(){bg(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){bg(t,n,i),typeof a!="function"&&(ls===null?ls=new Set([this]):ls.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function K1(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&ks(t,n,a,!0),n=bn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Nn===null?Fu():n.alternate===null&&Ve===0&&(Ve=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===bu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),th(e,i,a)),!1;case 22:return n.flags|=65536,i===bu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),th(e,i,a)),!1}throw Error(nt(435,n.tag))}return th(e,i,a),Fu(),!1}if(jt)return t=bn.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==ld&&(e=Error(nt(422),{cause:i}),Sl(xi(e,n)))):(i!==ld&&(t=Error(nt(423),{cause:i}),Sl(xi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=xi(i,n),a=Sd(e.stateNode,i,a),Wf(e,a),Ve!==4&&(Ve=2)),!1;var s=Error(nt(520),{cause:i});if(s=xi(s,n),cl===null?cl=[s]:cl.push(s),Ve!==4&&(Ve=2),t===null)return!0;i=xi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Sd(n.stateNode,i,e),Wf(n,e),!1;case 1:if(t=n.type,s=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(ls===null||!ls.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=AS(a),RS(a,e,n,i),Wf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Dm=Error(nt(461)),Je=!1;function $e(e,t,n,i){t.child=e===null?Gx(t,null,n,i):qs(t,e.child,n,i)}function Ag(e,t,n,i,a){n=n.render;var s=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Xs(t),i=Sm(e,t,n,r,s,a),o=Mm(),e!==null&&!Je?(ym(e,t,a),Ra(e,t,a)):(jt&&o&&uf(t),t.flags|=1,$e(e,t,i,a),t.child)}function Rg(e,t,n,i,a){if(e===null){var s=n.type;return typeof s=="function"&&!fm(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,CS(e,t,s,i,a)):(e=Zc(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!Um(e,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:_l,n(r,i)&&e.ref===t.ref)return Ra(e,t,a)}return t.flags|=1,e=_a(s,i),e.ref=t.ref,e.return=t,t.child=e}function CS(e,t,n,i,a){if(e!==null){var s=e.memoizedProps;if(_l(s,i)&&e.ref===t.ref)if(Je=!1,t.pendingProps=i=s,Um(e,a))e.flags&131072&&(Je=!0);else return t.lanes=e.lanes,Ra(e,t,a)}return Md(e,t,n,i,a)}function wS(e,t,n,i){var a=i.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(t.flags&128){if(s=s!==null?s.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,t.child=null;return Cg(e,t,s,n,i)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qc(t,s!==null?s.cachePool:null),s!==null?gg(t,s):pd(),Xx(t);else return i=t.lanes=536870912,Cg(e,t,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(Qc(t,s.cachePool),gg(t,s),os(),t.memoizedState=null):(e!==null&&Qc(t,null),pd(),os());return $e(e,t,a,n),t.child}function rl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Cg(e,t,n,i,a){var s=pm();return s=s===null?null:{parent:Qe._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Qc(t,null),pd(),Xx(t),e!==null&&ks(e,t,i,!0),t.childLanes=a,null}function $c(e,t){return t=gf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function wg(e,t,n){return qs(t,e.child,null,n),e=$c(t,t.pendingProps),e.flags|=2,ei(t),t.memoizedState=null,e}function Q1(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(jt){if(i.mode==="hidden")return e=$c(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},rl(null,e);if(md(t),(e=De)?(e=CM(e,Si),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ds!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},n=Ox(e),n.return=t,t.child=n,hn=t,De=null)):e=null,e===null)throw ps(t);return t.lanes=536870912,null}return $c(t,i)}var s=e.memoizedState;if(s!==null){var r=s.dehydrated;if(md(t),a)if(t.flags&256)t.flags&=-257,t=wg(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(nt(558));else if(Je||ks(e,t,n,!1),a=(n&e.childLanes)!==0,Je||a){if(ms.current===null){if(i=be,i!==null&&(r=sx(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,nr(e,r),Yn(i,e,r),Dm;Fu()}t=wg(e,t,n)}else e=s.treeContext,De=Mi(r.nextSibling),hn=t,jt=!0,is=null,Si=!1,e!==null&&Px(t,e),t=$c(t,i),t.flags|=134221824;return t}return e=_a(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function yr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(nt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Md(e,t,n,i,a){return Xs(t),n=Sm(e,t,n,i,void 0,a),i=Mm(),e!==null&&!Je?(ym(e,t,a),Ra(e,t,a)):(jt&&i&&uf(t),t.flags|=1,$e(e,t,n,a),t.child)}function Ng(e,t,n,i,a,s){return Xs(t),t.updateQueue=null,n=qx(t,i,n,a),Wx(e),i=Mm(),e!==null&&!Je?(ym(e,t,s),Ra(e,t,s)):(jt&&i&&uf(t),t.flags|=1,$e(e,t,n,s),t.child)}function Dg(e,t,n,i,a){if(Xs(t),t.stateNode===null){var s=Or,r=n.contextType;typeof r=="object"&&r!==null&&(s=Sn(r)),s=new n(i,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=xd,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=i,s.state=t.memoizedState,s.refs={},gm(t),r=n.contextType,s.context=typeof r=="object"&&r!==null?Sn(r):Or,s.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Yf(t,n,r,i),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&xd.enqueueReplaceState(s,s.state,null),al(t,i,s,a),il(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){s=t.stateNode;var o=t.memoizedProps,l=Zs(n,o);s.props=l;var c=s.context,h=n.contextType;r=Or,typeof h=="object"&&h!==null&&(r=Sn(h));var p=n.getDerivedStateFromProps;h=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==r)&&Tg(t,s,i,r),Xa=!1;var f=t.memoizedState;s.state=f,al(t,i,s,a),il(),c=t.memoizedState,o||f!==c||Xa?(typeof p=="function"&&(Yf(t,n,p,i),c=t.memoizedState),(l=Xa||Eg(t,n,l,i,f,c,r))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),s.props=i,s.state=c,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,hd(e,t),r=t.memoizedProps,h=Zs(n,r),s.props=h,p=t.pendingProps,f=s.context,c=n.contextType,l=Or,typeof c=="object"&&c!==null&&(l=Sn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||f!==l)&&Tg(t,s,i,l),Xa=!1,f=t.memoizedState,s.state=f,al(t,i,s,a),il();var d=t.memoizedState;r!==p||f!==d||Xa||e!==null&&e.dependencies!==null&&Tu(e.dependencies)?(typeof o=="function"&&(Yf(t,n,o,i),d=t.memoizedState),(h=Xa||Eg(t,n,h,i,f,d,l)||e!==null&&e.dependencies!==null&&Tu(e.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,d,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,d,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),s.props=i,s.state=d,s.context=l,i=h):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return s=i,yr(e,t),i=(t.flags&128)!==0,s||i?(s=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&i?(t.child=qs(t,e.child,null,a),t.child=qs(t,null,n,a)):$e(e,t,n,a),t.memoizedState=s.state,e=t.child):e=Ra(e,t,a),e}function Lg(e,t,n,i){return Vs(),t.flags|=256,$e(e,t,n,i),t.child}var yd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ed(e){return{baseLanes:e,cachePool:Bx()}}function Td(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ai),e}function NS(e,t,n){var i=t.pendingProps,a=!1,s=(t.flags&128)!==0,r;if((r=s)||(r=e!==null&&e.memoizedState===null?!1:(En.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(jt){if(a?rs(t):os(),(e=De)?(e=CM(e,Si),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ds!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},n=Ox(e),n.return=t,t.child=n,hn=t,De=null)):e=null,e===null)throw ps(t);return Wm(e)?t.lanes=32:t.lanes=536870912,null}return s=i.children,i=i.fallback,a?(os(),a=t.mode,s=gf({mode:"hidden",children:s},a),i=Bs(i,a,n,null),s.return=t,i.return=t,s.sibling=i,t.child=s,i=t.child,i.memoizedState=Ed(n),i.childLanes=Td(e,r,n),t.memoizedState=yd,rl(null,i)):(rs(t),Lm(t,s))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return J1(e,t,s,r,i,l,o,n)}return a?(os(),a=i.fallback,s=t.mode,o=e.child,l=o.sibling,i=_a(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?a=_a(l,a):(a=Bs(a,s,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,rl(null,i),i=t.child,a=e.child.memoizedState,a===null?a=Ed(n):(s=a.cachePool,s!==null?(o=Qe._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=Bx(),a={baseLanes:a.baseLanes|n,cachePool:s}),i.memoizedState=a,i.childLanes=Td(e,r,n),t.memoizedState=yd,rl(e.child,i)):(rs(t),n=e.child,e=n.sibling,n=_a(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Lm(e,t){return t=gf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function gf(e,t){return e=Wn(22,e,null,t),e.lanes=0,e}function lc(e,t,n){return qs(t,e.child,null,n),e=Lm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function J1(e,t,n,i,a,s,r,o){if(n)return t.flags&256?(rs(t),t.flags&=-257,lc(e,t,o)):t.memoizedState!==null?(os(),t.child=e.child,t.flags|=128,null):(os(),s=a.fallback,r=t.mode,a=gf({mode:"visible",children:a.children},r),s=Bs(s,r,o,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,qs(t,e.child,null,o),a=t.child,a.memoizedState=Ed(o),a.childLanes=Td(e,i,o),t.memoizedState=yd,rl(null,a));if(rs(t),Wm(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(a=Error(nt(419)),a.stack="",a.digest=i,Sl({value:a,source:null,stack:null})),lc(e,t,o)}if(Je||ks(e,t,o,!1),i=(o&e.childLanes)!==0,Je||i){if(ms.current!==null)return lc(e,t,o);if(i=be,i!==null&&(a=sx(i,o),a!==0&&a!==r.retryLane))throw r.retryLane=a,nr(e,a),Yn(i,e,a),Dm;return Kd(s)||Fu(),lc(e,t,o)}return Kd(s)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,De=Mi(s.nextSibling),hn=t,jt=!0,is=null,Si=!1,e!==null&&Px(t,e),t=Lm(t,a.children),t.flags|=134221824,t)}function Ug(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Kc(e.return,t,n)}function Og(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ru(n)===null&&(t=e),e=e.sibling}return t}function cc(e,t,n,i,a,s){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function Zf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function bd(e,t,n){var i=t.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=En.current;if(t.flags&128)return yl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,yl(t,r),a==="backwards"&&e!==null?(Zf(e),$e(e,t,i,n),Zf(e)):$e(e,t,i,n),i=jt?xl:0,!o&&e!==null&&e.flags&128)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ug(e,n,t);else if(e.tag===19)Ug(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Og(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Zf(t)),cc(t,!0,a,null,s,i);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Ru(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}cc(t,!0,n,null,s,i);break;case"together":cc(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Og(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),cc(t,!1,a,n,s,i)}return t.child}function zg(e,t,n){var i=t.pendingProps;return Qa(t,t.type,i.value),$e(e,t,i.children,n),t.child}function Ra(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),vs|=t.lanes,!(n&t.childLanes))if(e!==null){if(ks(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(nt(153));if(t.child!==null){for(e=t.child,n=_a(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_a(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Um(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Tu(e)))}function j1(e,t,n){switch(t.tag){case 3:gu(t,t.stateNode.containerInfo),Qa(t,Qe,e.memoizedState.cache),Vs();break;case 27:case 5:jh(t);break;case 4:gu(t,t.stateNode.containerInfo);break;case 10:Qa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,md(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return rs(t),t.flags|=128,null;i=ks(e,t,n,!1);var a=t.child.childLanes;return i||n&a?NS(e,t,n):(rs(t),e=Ra(e,t,n),e!==null?e.sibling:null)}rs(t);break;case 19:if(t.flags&128)return bd(e,t,n);if(a=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(ks(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return bd(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),yl(t,En.current),i)break;return null;case 22:return t.lanes=0,wS(e,t,n,t.pendingProps);case 24:Qa(t,Qe,e.memoizedState.cache)}return Ra(e,t,n)}function DS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Je=!0;else{if(!Um(e,n)&&!(t.flags&128))return Je=!1,j1(e,t,n);Je=!!(e.flags&131072)}else Je=!1,jt&&t.flags&1048576&&zx(t,xl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Ls(t.elementType),t.type=e,typeof e=="function")fm(e)?(i=Zs(e,i),t.tag=1,t=Dg(null,t,e,i,n)):(t.tag=0,t=Md(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===jp){t.tag=11,t=Ag(null,t,e,i,n);break t}else if(a===$p){t.tag=14,t=Rg(null,t,e,i,n);break t}else if(a===Zi){t.tag=10,t.type=e,t=zg(null,t,n);break t}}throw t=Qh(e)||e,Error(nt(306,t,""))}}return t;case 0:return Md(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=Zs(i,t.pendingProps),Dg(e,t,i,a,n);case 3:t:{if(gu(t,t.stateNode.containerInfo),e===null)throw Error(nt(387));i=t.pendingProps;var s=t.memoizedState;a=s.element,hd(e,t),al(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Qa(t,Qe,i),i!==s.cache&&ud(t,[Qe],n,!0),il(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=Lg(e,t,i,n);break t}else if(i!==a){a=xi(Error(nt(424)),t),Sl(a),t=Lg(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(De=Mi(e.firstChild),hn=t,jt=!0,is=null,Si=!0,n=Gx(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Vs(),i===a){t=Ra(e,t,n);break t}$e(e,t,i,n)}t=t.child}return t;case 26:return yr(e,t),e===null?(n=rv(t.type,null,t.pendingProps,null))?t.memoizedState=n:jt||(t.stateNode=SM(t.type,t.pendingProps,ns.current,t)):t.memoizedState=rv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return jh(t),e===null&&jt&&(i=t.stateNode=wM(t.type,t.pendingProps,ns.current),hn=t,Si=!0,a=De,Ms(t.type)?(Qd=a,De=Mi(i.firstChild)):De=a),$e(e,t,t.pendingProps.children,n),yr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&jt&&((a=i=De)&&(i=qT(i,t.type,t.pendingProps,Si),i!==null?(t.stateNode=i,hn=t,De=Mi(i.firstChild),Si=!1,a=!0):a=!1),a||ps(t)),jh(t),a=t.type,s=t.pendingProps,r=e!==null?e.memoizedProps:null,i=s.children,qd(a,s)?i=null:r!==null&&qd(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=Sm(e,t,G1,null,null,n),oo._currentValue=a),yr(e,t),$e(e,t,i,n),t.child;case 6:return e===null&&jt&&((e=n=De)&&(n=YT(n,t.pendingProps,Si),n!==null?(t.stateNode=n,hn=t,De=null,e=!0):e=!1),e||ps(t)),null;case 13:return NS(e,t,n);case 4:return gu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=qs(t,null,i,n):$e(e,t,i,n),t.child;case 11:return Ag(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,yr(e,t),$e(e,t,i,n),t.child;case 8:return $e(e,t,t.pendingProps.children,n),t.child;case 12:return $e(e,t,t.pendingProps.children,n),t.child;case 10:return zg(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,Xs(t),a=Sn(a),i=i(a),t.flags|=1,$e(e,t,i,n),t.child;case 14:return Rg(e,t,t.type,t.pendingProps,n);case 15:return CS(e,t,t.type,t.pendingProps,n);case 19:return bd(e,t,n);case 31:return Q1(e,t,n);case 22:return wS(e,t,n,t.pendingProps);case 24:return Xs(t),i=Sn(Qe),e===null?(a=pm(),a===null&&(a=be,s=dm(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),t.memoizedState={parent:i,cache:a},gm(t),Qa(t,Qe,a)):(e.lanes&n&&(hd(e,t),al(t,null,null,n),il()),a=e.memoizedState,s=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Qa(t,Qe,i)):(i=s.cache,Qa(t,Qe,i),i!==a.cache&&ud(t,[Qe],n,!0))),$e(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:jt&&uf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:yr(e,t),$e(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(nt(156,t.tag))}function ca(e){e.flags|=4}function Kf(e,t,n,i,a){var s;if((s=(e.mode&32)!==0)&&(s=n===null?cv(t,i):cv(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(rM())e.flags|=8192;else throw Hs=bu,mm}else e.flags&=-16777217}function Pg(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!UM(t))if(rM())e.flags|=8192;else throw Hs=bu,mm}function uc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?nx():536870912,e.lanes|=t,eo|=t)}function Do(e,t){if(!jt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&1206910976,i|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function $1(e,t,n){var i=t.pendingProps;switch(hm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),xa(Qe),Jr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(rr(t)?ca(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Xf())),Ne(t),null;case 26:var a=t.type,s=t.memoizedState;return e===null?(ca(t),s!==null?(Ne(t),Pg(t,s)):(Ne(t),Kf(t,a,null,i,n))):s?s!==e.memoizedState?(ca(t),Ne(t),Pg(t,s)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&ca(t),Ne(t),Kf(t,a,e,i,n)),null;case 27:if(vu(t),n=ns.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ca(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Ne(t),t.subtreeFlags&=-33554433,null}e=$i.current,rr(t)?cg(t):(e=wM(a,i,n),t.stateNode=e,ca(t))}return Ne(t),t.subtreeFlags&=-33554433,null;case 5:if(vu(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ca(t);else{if(!i){if(t.stateNode===null)throw Error(nt(166));return Ne(t),t.subtreeFlags&=-33554433,null}if(s=$i.current,rr(t))cg(t);else{var r=Al(ns.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[xn]=t,s[Qn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=s;t:switch(Tn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&ca(t)}}return Ne(t),t.subtreeFlags&=-33554433,Kf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&ca(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(nt(166));if(e=ns.current,rr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=hn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[xn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||_M(e.nodeValue,n)),e||ps(t,!0)}else e=Al(e).createTextNode(i),e[xn]=t,t.stateNode=e}return Ne(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=rr(t),n!==null){if(e===null){if(!i)throw Error(nt(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(nt(557));e[xn]=t}else Vs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else n=Xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ei(t),t):(ei(t),null);if(t.flags&128)throw Error(nt(558))}return Ne(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=rr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(nt(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(nt(317));a[xn]=t}else Vs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ne(t),a=!1}else a=Xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(ei(t),t):(ei(t),null)}return ei(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),uc(t,t.updateQueue),Ne(t),null);case 4:return Jr(),e===null&&Vm(t.stateNode.containerInfo),t.flags|=67108864,Ne(t),null;case 10:return xa(t.type),Ne(t),null;case 19:if(_m(t),i=t.memoizedState,i===null)return Ne(t),null;if(a=(t.flags&128)!==0,s=i.rendering,s===null)if(a)Do(i,!1);else{if(Ve!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Ru(e),s!==null){for(t.flags|=128,Do(i,!1),e=s.updateQueue,t.updateQueue=e,uc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ux(n,e),n=n.sibling;return yl(t,En.current&1|2),jt&&ma(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&si()>Iu&&(t.flags|=128,a=!0,Do(i,!1),t.lanes=4194304)}else{if(!a)if(e=Ru(s),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,uc(t,e),Do(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!s.alternate&&!jt)return Ne(t),null}else 2*si()-i.renderingStartTime>Iu&&n!==536870912&&(t.flags|=128,a=!0,Do(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(e=i.last,e!==null?e.sibling=s:t.child=s,i.last=s)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=si(),e.sibling=null,s=En.current,s=a?s&1|2:s&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||jt?yl(t,s):(n=s,Ue(bn,t),Ue(En,n),Nn===null&&(Nn=t)),jt&&ma(t,i.treeForkCount),e}return Ne(t),null;case 22:case 23:return ei(t),vm(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),n=t.updateQueue,n!==null&&uc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&yn(Fs),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),xa(Qe),Ne(t),null;case 25:return null;case 30:return t.flags|=33554432,Ne(t),null}throw Error(nt(156,t.tag))}function tT(e,t){switch(hm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return xa(Qe),Jr(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return vu(t),null;case 31:if(t.memoizedState!==null){if(ei(t),t.alternate===null)throw Error(nt(340));Vs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ei(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(nt(340));Vs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _m(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Jr(),null;case 10:return xa(t.type),null;case 22:case 23:return ei(t),vm(),e!==null&&yn(Fs),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return xa(Qe),null;case 25:return null;default:return null}}function LS(e,t){switch(hm(t),t.tag){case 3:xa(Qe),Jr();break;case 26:case 27:case 5:vu(t);break;case 4:Jr();break;case 31:t.memoizedState!==null&&ei(t);break;case 13:ei(t);break;case 19:_m(t);break;case 10:xa(t.type);break;case 22:case 23:ei(t),vm(),e!==null&&yn(Fs);break;case 24:xa(Qe)}}function Xl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){xe(t,t.return,o)}}function gs(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=t;var l=n,c=o;try{c()}catch(h){xe(a,l,h)}}}i=i.next}while(i!==s)}}catch(h){xe(t,t.return,h)}}function US(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{kx(t,n)}catch(i){xe(e,e.return,i)}}}function OS(e,t,n){n.props=Zs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){xe(e,t,i)}}function Xi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var a=e.stateNode,s=Ta(e.memoizedProps,a);(a.ref===null||a.ref.name!==s)&&(a.ref=EM(s)),i=a.ref;break;case 7:if(e.stateNode===null){var r=new ui(e);Kn(e.child,!1,XT,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){xe(e,t,o)}}function _n(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){xe(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){xe(e,t,a)}else n.current=null}function Lu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)RM(e.stateNode,t[n])}function Ig(e){for(var t=e.return;t!==null&&(zm(t)&&RM(e.stateNode,t.stateNode),!Om(t));)t=t.return}function ol(e){for(var t=e.return;t!==null&&(zm(t)&&WT(e.stateNode,t.stateNode),!Om(t));)t=t.return}function Om(e){return e.tag===5||e.tag===3||e.tag===27}function zm(e){return e&&e.tag===7&&e.stateNode!==null}function Ad(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){xe(e,e.return,a)}}function Qf(e,t,n){try{var i=e.stateNode;AT(i,e.type,n,t),i[Qn]=t}catch(a){xe(e,e.return,a)}}function zS(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ms(e.type)||e.tag===4}function Jf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||zS(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ms(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rd(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ki)),Lu(e,i),ce=!0;else if(a!==4&&(a===27&&(Lu(e,i),i=null,Ms(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rd(e,t,n,i),e=e.sibling;e!==null;)Rd(e,t,n,i),e=e.sibling}function Uu(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Lu(e,i),ce=!0;else if(a!==4&&(a===27&&(Lu(e,i),i=null,Ms(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Uu(e,t,n,i),e=e.sibling;e!==null;)Uu(e,t,n,i),e=e.sibling}function PS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Tn(t,i,n),t[xn]=e,t[Qn]=n}catch(s){xe(e,e.return,s)}}var Ou=!1,ni=null;function Bg(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ou=!0)}var qi=null;function Fg(){var e=qi;return qi=null,e}var Xn=0;function xo(e,t,n,i,a){return Xn=0,IS(e.child,t,n,i,a)}function IS(e,t,n,i,a){for(var s=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=Yd(r);i.push(o),o.view&&(s=!0)}else s||Yd(r).view&&(s=!0);Ou=!0,MM(r,Xn===0?t:t+"_"+Xn,n),Xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||IS(e.child,t,n,i,a)&&(s=!0));e=e.sibling}return s}function na(e,t){for(;e!==null;)e.tag===5?yM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||na(e.child,t)),e=e.sibling}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(tu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(nt(544));var n=t.name;t=Na(t.default,t.share),t!=="none"&&(xo(e,n,t,null,!1)||na(e.child,!1))}e=e.sibling}}function Cd(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,a=Ta(i,n),s=Na(i.default,n.paired?i.share:i.enter);s!=="none"?xo(e,a,s,null,!1)?(tu(e),n.paired||t||no(e,i.onEnter)):na(e.child,!1):tu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Cd(e,t),e=e.sibling;else tu(e)}function wd(e){if(ni!==null&&ni.size!==0){var t=ni;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var a=t.get(i);if(a!==void 0){var s=Na(n.default,n.share);if(s!=="none"&&(xo(e,i,s,null,!1)?(s=e.stateNode,a.paired=s,s.paired=a,no(e,n.onShare)):na(e.child,!1)),t.delete(i),t.size===0)break}}}wd(e)}e=e.sibling}}}function Nd(e){if(e.tag===30){var t=e.memoizedProps,n=Ta(t,e.stateNode),i=ni!==null?ni.get(n):void 0,a=Na(t.default,i!==void 0?t.share:t.exit);a!=="none"&&(xo(e,n,a,null,!1)?i!==void 0?(a=e.stateNode,i.paired=a,a.paired=i,ni.delete(n),no(e,t.onShare)):no(e,t.onExit):na(e.child,!1)),ni!==null&&wd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Nd(e),e=e.sibling;else ni!==null&&wd(e)}function BS(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ta(t,e.stateNode);t=Na(t.default,t.update),e.flags&=-5,t!=="none"&&xo(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&BS(e);e=e.sibling}}function Dd(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,na(e.child,!1))}Dd(e)}e=e.sibling}}function eu(e){if(e.tag===30)e.stateNode.paired=null,na(e.child,!1),Dd(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Dd(e)}function FS(e){for(e=e.child;e!==null;)e.tag===30?na(e.child,!1):e.subtreeFlags&33554432&&FS(e),e=e.sibling}function Pm(e,t,n,i,a,s,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(s!==null&&Xn<s.length){var c=s[Xn],h=Yd(l);(c.view||h.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(h.clip)p=!0;else{p=c.rect;var f=h.rect;p=p.y!==f.y||p.x!==f.x||p.height!==f.height||p.width!==f.width}p&&(e.flags|=4),h.abs?h=!c.abs:(c=c.rect,h=h.rect,h=c.height!==h.height||c.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;e.flags&4&&MM(l,Xn===0?n:n+"_"+Xn,a),o&&e.flags&4||(qi===null&&(qi=[]),qi.push(l,Xn===0?i:i+"_"+Xn,t.memoizedProps)),Xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Pm(e,t.child,n,i,a,s,r)&&(o=!0));t=t.sibling}return o}function HS(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,a=Ta(n,i),s=Na(n.default,n.update),r;r=e.memoizedState,e.memoizedState=null,i=e;var o=e.child;Xn=0,a=Pm(i,o,a,a,s,r,!1),e.flags&4&&a&&no(e,n.onUpdate)}else e.subtreeFlags&33554432&&HS(e);e=e.sibling}}var cn=!1,pe=!1,Bi=!1,jf=!1,Hg=typeof WeakSet=="function"?WeakSet:Set,un=null,Fi=!1,qo=!1,zu=!1,Ld=!1;function eT(e,t,n){if(e=e.containerInfo,Xd=lo,e=bx(e),lm(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var a=i.getSelection&&i.getSelection();if(a&&a.rangeCount!==0){i=a.anchorNode;var s=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,h=0,p=0,f=e,d=null;e:for(;;){for(var _;f!==i||s!==0&&f.nodeType!==3||(l=o+s),f!==r||a!==0&&f.nodeType!==3||(c=o+a),f.nodeType===3&&(o+=f.nodeValue.length),(_=f.firstChild)!==null;)d=f,f=_;for(;;){if(f===e)break e;if(d===i&&++h===s&&(l=o),d===r&&++p===a&&(c=o),(_=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=_}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Wd={focusedElem:e,selectionRange:i},lo=!1,n=(n&335544064)===n,un=t,t=n?9270:1024;un!==null;){if(e=un,n&&(i=e.deletions,i!==null))for(s=0;s<i.length;s++)n&&Nd(i[s]);if(e.alternate===null&&e.flags&2)n&&Bg(e),fc(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Nd(i),fc(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Bg(e),fc(n);continue}}i=e.child,e.subtreeFlags&t&&i!==null?(i.return=e,un=i):(n&&BS(e),fc(n))}}ni=null}function fc(e){for(;un!==null;){var t=un,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var s=t.stateNode;try{var r=Zs(t.type,a);n=s.getSnapshotBeforeUpdate(r,i),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){xe(t,t.return,o)}}break;case 3:if(a&1024){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Zd(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Zd(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ta(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=Na(a.default,a.update),a!=="none"&&xo(i,n,a,i.memoizedState=[],!0));break;default:if(a&1024)throw Error(nt(163))}if(i=t.sibling,i!==null){i.return=t.return,un=i;break}un=t.return}}function GS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Hi(e,n),i&4&&Xl(5,n);break;case 1:if(Hi(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){xe(n,n.return,r)}else{var a=Zs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){xe(n,n.return,r)}}i&64&&US(n),i&512&&Xi(n,n.return);break;case 3:if(Hi(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{kx(e,t)}catch(r){xe(n,n.return,r)}}break;case 27:t===null&&i&4&&PS(n);case 26:case 5:Hi(e,n),t===null&&i&4&&Ad(n),i&512&&Xi(n,n.return);break;case 12:Hi(e,n);break;case 31:Hi(e,n),i&4&&WS(e,n);break;case 13:Hi(e,n),i&4&&qS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=dT.bind(null,n),ZT(e,n))));break;case 22:if(i=n.memoizedState!==null||cn,!i){var s=t!==null&&t.memoizedState!==null||pe;t=cn,a=pe,cn=i,(pe=s)&&!a?(i=2,n.subtreeFlags&8772&&(i|=1),wi(e,n,i)):Hi(e,n),cn=t,pe=a}break;case 30:Hi(e,n),i&512&&Xi(n,n.return);break;case 7:i&512&&Xi(n,n.return);default:Hi(e,n)}}function Ud(e,t){for(e=e.child;e!==null;)VS(e,t),e=e.sibling}function VS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var a=e.stateNode,s=e.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;a.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){xe(e,e.return,l)}Od(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ce=!0}catch(l){xe(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?tv(o,!0):tv(e.stateNode,!1)}catch(l){xe(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Ud(e,t);break;default:Ud(e,t)}}function Od(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:VS(n,i);break t;case 22:n.memoizedState===null&&Od(n,i);break t;default:Od(n,i)}}e=e.sibling}}function kS(e){var t=e.alternate;t!==null&&(e.alternate=null,kS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&af(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ze=null,Vn=!1;function bi(e,t,n){for(n=n.child;n!==null;)XS(e,t,n),n=n.sibling}function XS(e,t,n){if(ri&&typeof ri.onCommitFiberUnmount=="function")try{ri.onCommitFiberUnmount(Il,n)}catch{}switch(n.tag){case 26:pe||_n(n,t),bi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!pe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:pe||_n(n,t),ol(n);var i=ze,a=Vn;Ms(n.type)&&(ze=n.stateNode,Vn=!1),bi(e,t,n),NM(n.stateNode,n.type,n.memoizedProps),ze=i,Vn=a;break;case 5:pe||_n(n,t),ol(n);case 6:if(n.tag===6&&ol(n),i=ze,a=Vn,ze=null,bi(e,t,n),ze=i,Vn=a,ze!==null)if(Vn)try{(ze.nodeType===9?ze.body:ze.nodeName==="HTML"?ze.ownerDocument.body:ze).removeChild(n.stateNode),ce=!0}catch(s){xe(n,t,s)}else try{ze.removeChild(n.stateNode),ce=!0}catch(s){xe(n,t,s)}break;case 18:ze!==null&&(Vn?(e=ze,$g(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),co(e)):$g(ze,n.stateNode));break;case 4:i=ze,a=Vn,ze=n.stateNode.containerInfo,Vn=!0,bi(e,t,n),ze=i,Vn=a;break;case 0:case 11:case 14:case 15:gs(2,n,t),pe||gs(4,n,t),bi(e,t,n);break;case 1:pe||(_n(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&OS(n,t,i)),bi(e,t,n);break;case 21:bi(e,t,n);break;case 22:pe=(i=pe)||n.memoizedState!==null,bi(e,t,n),pe=i;break;case 30:_n(n,t),bi(e,t,n);break;case 7:pe||_n(n,t),bi(e,t,n);break;default:bi(e,t,n)}}function WS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{co(e)}catch(n){xe(t,t.return,n)}}}function qS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{co(e)}catch(n){xe(t,t.return,n)}}function nT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Hg),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Hg),t;default:throw Error(nt(435,e.tag))}}function hc(e,t){var n=nT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=pT.bind(null,e,i);i.then(a,a)}})}function On(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var s=i[a],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ms(l.type)){ze=l.stateNode,Vn=!1;break t}break;case 5:ze=l.stateNode,Vn=!1;break t;case 3:case 4:ze=l.stateNode.containerInfo,Vn=!0;break t}l=l.return}if(ze===null)throw Error(nt(160));XS(r,o,s),ze=null,Vn=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)YS(t,e,n),t=t.sibling}var Ni=null;function YS(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var s=0;s<i.length;s++){var r=i[s];r.ref.impl=r.nextImpl}On(t,e,n),zn(e),a&4&&(gs(3,e,e.return),Xl(3,e),gs(5,e,e.return));break;case 1:On(t,e,n),zn(e),a&512&&(pe||i===null||_n(i,i.return)),a&64&&cn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=Ni,On(t,e,n),zn(e),a&512&&(pe||i===null||_n(i,i.return)),a&4)if(a=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(cn)e.stateNode=SM(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,a=s.ownerDocument||s;e:switch(t){case"title":i=a.getElementsByTagName("title")[0],(!i||i[Hl]||i[xn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(t),a.head.insertBefore(i,a.querySelector("head > title"))),Tn(i,t,n),i[xn]=e,fn(i),t=i;break t;case"link":if(s=lv("link","href",a).get(t+(n.href||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(r,1);break e}}i=a.createElement(t),Tn(i,t,n),a.head.appendChild(i);break;case"meta":if(s=lv("meta","content",a).get(t+(n.content||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(r,1);break e}}i=a.createElement(t),Tn(i,t,n),a.head.appendChild(i);break;default:throw Error(nt(468,t))}i[xn]=e,fn(i),t=i}e.stateNode=t}else cn||Jd(s,e.type,e.stateNode);else e.stateNode=ov(s,n,e.memoizedProps);else a!==n?(a===null?(t=i.stateNode,t===null||pe||t.parentNode.removeChild(t)):a.count--,n===null?cn||Jd(s,e.type,e.stateNode):ov(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Qf(e,e.memoizedProps,i.memoizedProps);break;case 27:On(t,e,n),zn(e),a&512&&(pe||i===null||_n(i,i.return)),i!==null&&a&4&&Qf(e,e.memoizedProps,i.memoizedProps);break;case 5:if(s=Bi,Bi=!1,On(t,e,n),Bi=s,zn(e),a&512&&(pe||i===null||_n(i,i.return)),e.flags&32){t=e.stateNode;try{$r(t,""),ce=!0}catch(h){xe(e,e.return,h)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Qf(e,t,i!==null?i.memoizedProps:t)),a&1024&&(jf=!0);break;case 6:if(On(t,e,n),zn(e),a&4){if(e.stateNode===null)throw Error(nt(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ce=!0}catch(h){xe(e,e.return,h)}}break;case 3:if(ce=!1,su=null,s=Ni,Ni=Rl(t.containerInfo),On(t,e,n),Ni=s,zn(e),a&4&&i!==null&&i.memoizedState.isDehydrated)try{co(t.containerInfo)}catch(h){xe(e,e.return,h)}jf&&(jf=!1,ZS(e)),ce=!1;break;case 4:a=Bi,Bi=cn,i=W0(),s=Ni,Ni=Rl(e.stateNode.containerInfo),On(t,e,n),zn(e),Ni=s,ce&&qo&&(zu=!0),ce=i,Bi=a;break;case 12:On(t,e,n),zn(e);break;case 31:On(t,e,n),zn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hc(e,t)));break;case 13:On(t,e,n),zn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(vf=si()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hc(e,t)));break;case 22:s=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=cn,l=pe,c=Bi;cn=o||s,Bi=c||s,pe=l||r,On(t,e,n),pe=l,Bi=c,cn=o,zn(e),a&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||i===null||r||cn||pe||(t=r||pe,n=cn,i=pe,cn=s||cn,pe=t,Va(e,2),cn=n,pe=i),!s&&Bi||Ud(e,s)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,hc(e,n))));break;case 19:On(t,e,n),zn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hc(e,t)));break;case 30:a&512&&(pe||i===null||_n(i,i.return)),a=W0(),s=qo,r=(n&335544064)===n,o=e.memoizedProps,qo=r&&Na(o.default,o.update)!=="none",On(t,e,n),zn(e),r&&i!==null&&ce&&(e.flags|=4),qo=s,ce=a;break;case 21:break;case 7:a&512&&(pe||i===null||_n(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:On(t,e,n),zn(e)}}function zn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(zS(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(zm(a)){var s=a.stateNode;i===null?i=[s]:i.push(s)}if(Om(a))break;a=a.return}var r=i;if(n==null)throw Error(nt(160));switch(n.tag){case 27:var o=n.stateNode,l=Jf(e);Uu(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&($r(c,""),n.flags&=-33);var h=Jf(e);Uu(e,h,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,f=Jf(e);Rd(e,f,p,r);break;default:throw Error(nt(161))}}catch(d){xe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ZS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ZS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,lo=!0,t.reset(),lo=!1),e=e.sibling}}function or(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)KS(t,e),t=t.sibling;else HS(t)}function KS(e,t){var n=e.alternate;if(n===null)Cd(e,!1);else switch(e.tag){case 3:if(Ld=Fi=!1,Fg(),or(t,e),!Fi&&!zu){if(e=qi,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var a=e[i+1];yM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ld=!0}qi=null;break;case 5:or(t,e);break;case 4:i=Fi,Fi=!1,or(t,e),Fi&&(zu=!0),Fi=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Cd(e,!1):or(t,e));break;case 30:i=Fi,a=Fg(),Fi=!1,or(t,e),Fi&&(e.flags|=4);var s=e.memoizedProps,r=e.stateNode;t=Ta(s,r),r=Ta(n.memoizedProps,r);var o=Na(s.default,s.update);o==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,Xn=0,t=Pm(e,n,t,r,o,s,!0),Xn!==(s===null?0:s.length)&&(e.flags|=32)),e.flags&4&&t?(no(e,e.memoizedProps.onUpdate),qi=a):a!==null&&(a.push.apply(a,qi),qi=a),Fi=e.flags&32?!0:i;break;default:or(t,e)}}function Hi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)GS(e,t.alternate,t),t=t.sibling}function Va(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:gs(4,n,n.return),Va(n,i);break;case 1:_n(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&OS(n,n.return,a),Va(n,i);break;case 27:i&2&&NM(n.stateNode,n.type,n.memoizedProps);case 5:_n(n,n.return),n.tag!==5&&n.tag!==27||ol(n),Va(n,i);break;case 6:ol(n);break;case 26:_n(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||pe||a.parentNode.removeChild(a),Va(n,i);break;case 22:n.memoizedState===null&&Va(n,i);break;case 30:_n(n,n.return),Va(n,i);break;case 7:_n(n,n.return);default:Va(n,i)}e=e.sibling}}function wi(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var i=t.alternate,a=e,s=t,r=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:wi(a,s,n),Xl(4,s);break;case 1:if(wi(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(h){xe(i,i.return,h)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var c=a.shared.hiddenCallbacks;if(c!==null)for(a.shared.hiddenCallbacks=null,a=0;a<c.length;a++)Vx(c[a],l)}catch(h){xe(i,i.return,h)}}o&&r&64&&US(s),Xi(s,s.return);break;case 27:n&2&&PS(s);case 5:s.tag!==5&&s.tag!==27||Ig(s),wi(a,s,n),o&&i===null&&r&4&&Ad(s),Xi(s,s.return);break;case 6:Ig(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||cn||Jd(Rl(l.ownerDocument),s.type,l),wi(a,s,n),o&&i===null&&r&4&&Ad(s),Xi(s,s.return);break;case 12:wi(a,s,n);break;case 31:wi(a,s,n),o&&r&4&&WS(a,s);break;case 13:wi(a,s,n),o&&r&4&&qS(a,s);break;case 22:s.memoizedState===null&&wi(a,s,n),Xi(s,s.return);break;case 30:wi(a,s,n),Xi(s,s.return);break;case 7:Xi(s,s.return);default:wi(a,s,n)}t=t.sibling}}function Im(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Vl(n))}function Bm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Vl(e))}function fi(e,t,n,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)QS(e,t,n,i),t=t.sibling;else a&&FS(t)}function QS(e,t,n,i){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&eu(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:fi(e,t,n,i),s&2048&&Xl(9,t);break;case 1:fi(e,t,n,i);break;case 3:fi(e,t,n,i),a&&Ld&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&Vl(s)));break;case 12:if(s&2048){fi(e,t,n,i),s=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(c){xe(t,t.return,c)}}else fi(e,t,n,i);break;case 31:fi(e,t,n,i);break;case 13:fi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(a&&o!==null&&o.memoizedState===null&&eu(o),r._visibility&2?fi(e,t,n,i):ll(e,t)):(a&&o!==null&&o.memoizedState!==null&&eu(t),r._visibility&2?fi(e,t,n,i):(r._visibility|=2,Er(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),s&2048&&Im(o,t);break;case 24:fi(e,t,n,i),s&2048&&Bm(t.alternate,t);break;case 30:a&&(s=t.alternate,s!==null&&(na(s.child,!0),na(t.child,!0))),fi(e,t,n,i);break;default:fi(e,t,n,i)}}function Er(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Er(s,r,o,l,a),Xl(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?Er(s,r,o,l,a):ll(s,r):(h._visibility|=2,Er(s,r,o,l,a)),a&&c&2048&&Im(r.alternate,r);break;case 24:Er(s,r,o,l,a),a&&c&2048&&Bm(r.alternate,r);break;default:Er(s,r,o,l,a)}t=t.sibling}}function ll(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:ll(n,i),a&2048&&Im(i.alternate,i);break;case 24:ll(n,i),a&2048&&Bm(i.alternate,i);break;default:ll(n,i)}t=t.sibling}}var Us=8192;function As(e,t,n){if(e.subtreeFlags&Us)for(e=e.child;e!==null;)JS(e,t,n),e=e.sibling}function JS(e,t,n){switch(e.tag){case 26:As(e,t,n),e.flags&Us&&(e.memoizedState!==null?lb(n,Ni,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&uv(n,e)));break;case 5:As(e,t,n),e.flags&Us&&(e=e.stateNode,(t&335544128)===t&&uv(n,e));break;case 3:case 4:var i=Ni;Ni=Rl(e.stateNode.containerInfo),As(e,t,n),Ni=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Us,Us=16777216,As(e,t,n),Us=i):As(e,t,n));break;case 30:if(e.flags&Us&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var a=e.stateNode;a.paired=null,ni===null&&(ni=new Map),ni.set(i,a)}As(e,t,n);break;default:As(e,t,n)}}function jS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Lo(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,tM(i,e)}jS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$S(e),e=e.sibling}function $S(e){switch(e.tag){case 0:case 11:case 15:Lo(e),e.flags&2048&&gs(9,e,e.return);break;case 3:Lo(e);break;case 12:Lo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,nu(e)):Lo(e);break;default:Lo(e)}}function nu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];un=i,tM(i,e)}jS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:gs(8,t,t.return),nu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,nu(t));break;default:nu(t)}e=e.sibling}}function tM(e,t){for(;un!==null;){var n=un;switch(n.tag){case 0:case 11:case 15:gs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Vl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,un=i;else t:for(n=e;un!==null;){i=un;var a=i.sibling,s=i.return;if(kS(i),i===n){un=null;break t}if(a!==null){a.return=s,un=a;break t}un=s}}}var iT={getCacheForType:function(e){var t=Sn(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Sn(Qe).controller.signal}},aT=typeof WeakMap=="function"?WeakMap:Map,he=0,be=null,te=null,ie=0,ve=0,$n=null,Ja=!1,So=!1,Fm=!1,Ca=0,Ve=0,vs=0,Gs=0,Pu=0,ai=0,eo=0,cl=null,kn=null,zd=!1,vf=0,eM=0,Iu=1/0,Bu=null,ls=null,Fe=0,Pi=null,Ks=null,ta=0,Pd=0,Id=null,nM=null,Wr=null,qr=null,Yr=null,ul=0,iu=null;function li(){return he&2&&ie!==0?ie&-ie:Bt.T!==null?Gm():rx()}function iM(){if(ai===0)if(!(ie&536870912)||jt){var e=ec;ec<<=1,!(ec&3932160)&&(ec=262144),ai=e}else ai=536870912;return e=bn.current,e!==null&&(e.flags|=32),ai}function no(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=EM(Ta(e.memoizedProps,n))),qr===null&&(qr=[]),qr.push(t.bind(null,i))}}function Yn(e,t,n){(e===be&&(ve===2||ve===9)||e.cancelPendingCommit!==null)&&(io(e,0),ja(e,ie,ai,!1)),Fl(e,n),(!(he&2)||e!==be)&&(e===be&&(!(he&2)&&(Gs|=n),Ve===4&&ja(e,ie,ai,!1)),ra(e))}function aM(e,t,n){if(he&6)throw Error(nt(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Bl(e,t),a=i?oT(e,t):$f(e,t,!0),s=i;do{if(a===0){So&&!i&&ja(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!sT(n)){a=$f(e,t,!1),s=!1;continue}if(a===2){if(s=t,e.errorRecoveryDisabledLanes&s)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;a=cl;var l=o.current.memoizedState.isDehydrated;if(l&&(io(o,r).flags|=256),r=$f(o,r,!1),r!==2&&r!==6){if(Fm&&!l){o.errorRecoveryDisabledLanes|=s,Gs|=s,a=4;break t}s=kn,kn=a,s!==null&&(kn===null?kn=s:kn.push.apply(kn,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){io(e,0),ja(e,t,0,!0);break}t:{switch(i=e,s=a,s){case 0:case 1:throw Error(nt(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ja(i,t,ai,!Ja);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(nt(329))}if((t&62914560)===t&&(a=vf+300-si(),10<a)){if(ja(i,t,ai,!Ja),nf(i,0,!0)!==0)break t;ta=t,i.timeoutHandle=km(Gg.bind(null,i,n,kn,Bu,zd,t,ai,Gs,eo,Ja,s,"Throttled",-0,0),a);break t}Gg(i,n,kn,Bu,zd,t,ai,Gs,eo,Ja,s,null,-0,0)}}break}while(!0);ra(e)}function Gg(e,t,n,i,a,s,r,o,l,c,h,p,f,d){e.timeoutHandle=-1;var _=t.subtreeFlags,M=(s&335544064)===s;if(p=null,(M||_&8192||(_&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},ni=null,JS(t,s,p),M&&(_=p,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(_.count++,_.waitingForViewTransition=!0,_=Cl.bind(_),M.finished.then(_,_))),_=(s&62914560)===s?vf-si():(s&4194048)===s?eM-si():0,_=cb(p,_),_!==null)){ta=s,e.cancelPendingCommit=_(kg.bind(null,e,t,s,n,i,a,r,o,l,c,h,p,null,f,d)),ja(e,s,r,!c);return}kg(e,t,s,n,i,a,r,o,l,c,h,p)}function sT(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!ci(s(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ja(e,t,n,i){t=ex(e,t),t&=~Pu,t&=~Gs,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var s=31-oi(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&ix(e,n,t)}function _f(){return he&6?!0:(Wl(0),!1)}function Hm(){if(te!==null){if(ve===0)var e=te.return;else e=te,ga=ir=null,Em(e),Vr=null,Ml=0,e=te;for(;e!==null;)LS(e.alternate,e),e=e.return;te=null}}function io(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,wT(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ta=0,Hm(),be=e,te=n=_a(e.current,null),ie=t,ve=0,$n=null,Ja=!1,So=Bl(e,t),Fm=!1,eo=ai=Pu=Gs=vs=Ve=0,kn=cl=null,zd=!1,Ca=ex(e,t),lf(),n}function sM(e,t){Xt=null,Bt.H=Nu,t===_o||t===ff?(t=pg(),ve=3):t===mm?(t=pg(),ve=4):ve=t===Dm?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,$n=t,te===null&&(Ve=1,Du(e,xi(t,e.current)))}function rM(){var e=bn.current;return e===null?!0:(ie&4194048)===ie?Nn===null:(ie&62914560)===ie||ie&536870912?e===Nn:!1}function oM(){var e=Bt.H;return Bt.H=Nu,e===null?Nu:e}function lM(){var e=Bt.A;return Bt.A=iT,e}function Fu(){Ve=4,Ja||(ie&4194048)!==ie&&bn.current!==null||(So=!0),!(vs&134217727)&&!(Gs&134217727)||be===null||ja(be,ie,ai,!1)}function $f(e,t,n){var i=he;he|=2;var a=oM(),s=lM();(be!==e||ie!==t)&&(Bu=null,io(e,t)),t=!1;var r=Ve;t:do try{if(ve!==0&&te!==null){var o=te,l=$n;switch(ve){case 8:Hm(),r=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(t=!0);var c=ve;if(ve=0,$n=null,Ir(e,o,l,c),n&&So){r=0;break t}break;default:c=ve,ve=0,$n=null,Ir(e,o,l,c)}}rT(),r=Ve;break}catch(h){sM(e,h)}while(!0);return t&&e.shellSuspendCounter++,ga=ir=null,he=i,Bt.H=a,Bt.A=s,te===null&&(be=null,ie=0,lf()),r}function rT(){for(;te!==null;)cM(te)}function oT(e,t){var n=he;he|=2;var i=oM(),a=lM();be!==e||ie!==t?(Bu=null,Iu=si()+500,io(e,t)):So=Bl(e,t);t:do try{if(ve!==0&&te!==null){t=te;var s=$n;e:switch(ve){case 1:ve=0,$n=null,Ir(e,t,s,1);break;case 2:case 9:if(dg(s)){ve=0,$n=null,Vg(t);break}t=function(){ve!==2&&ve!==9||be!==e||(ve=7),ra(e)},s.then(t,t);break t;case 3:ve=7;break t;case 4:ve=5;break t;case 7:dg(s)?(ve=0,$n=null,Vg(t)):(ve=0,$n=null,Ir(e,t,s,7));break;case 5:var r=null;switch(te.tag){case 26:r=te.memoizedState;case 5:case 27:var o=te;if(r?UM(r):o.stateNode.complete){ve=0,$n=null;var l=o.sibling;if(l!==null)te=l;else{var c=o.return;c!==null?(te=c,xf(c)):te=null}break e}}ve=0,$n=null,Ir(e,t,s,5);break;case 6:ve=0,$n=null,Ir(e,t,s,6);break;case 8:Hm(),Ve=6;break t;default:throw Error(nt(462))}}lT();break}catch(h){sM(e,h)}while(!0);return ga=ir=null,Bt.H=i,Bt.A=a,he=n,te!==null?0:(be=null,ie=0,lf(),Ve)}function lT(){for(;te!==null&&!bE();)cM(te)}function cM(e){var t=DS(e.alternate,e,Ca);e.memoizedProps=e.pendingProps,t===null?xf(e):te=t}function Vg(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Ng(n,t,t.pendingProps,t.type,void 0,ie);break;case 11:t=Ng(n,t,t.pendingProps,t.type.render,t.ref,ie);break;case 5:Em(t);var i=t;i===hn&&(jt?(Eu(i),i.tag===5&&i.stateNode!=null&&(De=i.stateNode)):(Eu(i),jt=!0));default:LS(n,t),t=te=Ux(t,Ca),t=DS(n,t,Ca)}e.memoizedProps=e.pendingProps,t===null?xf(e):te=t}function Ir(e,t,n,i){ga=ir=null,Em(t),Vr=null,Ml=0;var a=t.return;try{if(K1(e,a,t,n,ie)){Ve=1,Du(e,xi(n,e.current)),te=null;return}}catch(s){if(a!==null)throw te=a,s;Ve=1,Du(e,xi(n,e.current)),te=null;return}t.flags&32768?(jt||i===1?e=!0:So||ie&536870912?e=!1:(Ja=e=!0,(i===2||i===9||i===3||i===6)&&(i=bn.current,i!==null&&i.tag===13&&(i.flags|=16384))),uM(t,e)):xf(t)}function xf(e){var t=e;do{if(t.flags&32768){uM(t,Ja);return}e=t.return;var n=$1(t.alternate,t,Ca);if(n!==null){te=n;return}if(t=t.sibling,t!==null){te=t;return}te=t=e}while(t!==null);Ve===0&&(Ve=5)}function uM(e,t){do{var n=tT(e.alternate,e);if(n!==null){n.flags&=32767,te=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){te=e;return}te=e=n}while(e!==null);Ve=6,te=null}function kg(e,t,n,i,a,s,r,o,l,c,h,p){e.cancelPendingCommit=null;do Sf();while(Fe!==0);if(he&6)throw Error(nt(327));if(t!==null){if(t===e.current)throw Error(nt(177));e===be&&(te=be=null,ie=0),Ks=t,Pi=e,ta=n,Id=a,nM=i,cT(e,t,n,r,o,l,p)}}function cT(e,t,n,i,a,s,r){var o=t.lanes|t.childLanes;if(Pd=o,o|=cm,zE(e,n,o,i,a,s),qr=null,(n&335544064)===n?(Yr=I1(e),i=10262):(Yr=null,i=10256),t.subtreeFlags&i||t.flags&i?(e.callbackNode=null,e.callbackPriority=0,mT(_u,function(){return Gd(),null})):(e.callbackNode=null,e.callbackPriority=0),Ou=!1,i=(t.flags&13878)!==0,t.subtreeFlags&13878||i){i=Bt.T,Bt.T=null,a=de.p,de.p=2,s=he,he|=4;try{eT(e,t,n)}finally{he=s,de.p=a,Bt.T=i}}Fe=1,Ou?Wr=zT(r,e.containerInfo,Yr,Bd,Fd,fT,Hd,Gd,uT):(Bd(),Fd(),Hd())}function uT(e){if(Fe!==0){var t=Pi.onRecoverableError;t(e,{componentStack:null})}}function fT(){Fe===3&&(Fe=0,KS(Ks,Pi),Fe=4)}function Bd(){if(Fe===1){Fe=0;var e=Pi,t=Ks,n=ta,i=(t.flags&13878)!==0;if(t.subtreeFlags&13878||i){i=Bt.T,Bt.T=null;var a=de.p;de.p=2;var s=he;he|=4;try{qo=zu=!1,YS(t,e,n),n=Wd;var r=bx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Tx(o.ownerDocument.documentElement,o)){if(l!==null&&lm(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var p=o.ownerDocument||document,f=p&&p.defaultView||window;if(f.getSelection){var d=f.getSelection(),_=o.textContent.length,M=Math.min(l.start,_),g=l.end===void 0?M:Math.min(l.end,_);!d.extend&&M>g&&(r=g,g=M,M=r);var u=sg(o,M),m=sg(o,g);if(u&&m&&(d.rangeCount!==1||d.anchorNode!==u.node||d.anchorOffset!==u.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var S=p.createRange();S.setStart(u.node,u.offset),d.removeAllRanges(),M>g?(d.addRange(S),d.extend(m.node,m.offset)):(S.setEnd(m.node,m.offset),d.addRange(S))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}lo=!!Xd,Wd=Xd=null}finally{he=s,de.p=a,Bt.T=i}}e.current=t,Fe=2}}function Fd(){if(Fe===2){Fe=0;var e=Pi,t=Ks,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=Bt.T,Bt.T=null;var i=de.p;de.p=2;var a=he;he|=4;try{GS(e,t.alternate,t)}finally{he=a,de.p=i,Bt.T=n}}Fe=3}}function Hd(){if(Fe===4||Fe===3){Fe=0;var e=Wr;Wr=null,AE();var t=Pi,n=Ks,i=ta,a=nM,s=(i&335544064)===i?10262:10256;if(n.subtreeFlags&s||n.flags&s?Fe=5:(Fe=0,Ks=Pi=null,fM(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(ls=null),nm(i),n=n.stateNode,ri&&typeof ri.onCommitFiberRoot=="function")try{ri.onCommitFiberRoot(Il,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Bt.T,s=de.p,de.p=2,Bt.T=null;try{for(var r=t.onRecoverableError,o=0;o<a.length;o++){var l=a[o];r(l.value,{componentStack:l.stack})}}finally{Bt.T=n,de.p=s}}if(a=qr,r=Yr,Yr=null,a!==null&&(qr=null,r===null&&(r=[]),e!==null))for(l=0;l<a.length;l++)n=(0,a[l])(r),n!==void 0&&e.finished.finally(n);ta&3&&Sf(),ra(t),s=t.pendingLanes,i&261930&&s&42?t===iu?ul++:(ul=0,iu=t):(ul=0,iu=null),Wl(0)}}function fM(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Vl(t)))}function Sf(){return Wr!==null&&(Wr.skipTransition(),Wr=null),Bd(),Fd(),Hd(),Gd()}function Gd(){if(Fe!==5)return!1;var e=Pi,t=Pd;Pd=0;var n=nm(ta),i=Bt.T,a=de.p;try{de.p=32>n?32:n,Bt.T=null,n=Id,Id=null;var s=Pi,r=ta;if(Fe=0,Ks=Pi=null,ta=0,he&6)throw Error(nt(331));var o=he;if(he|=4,$S(s.current),QS(s,s.current,r,n),he=o,Wl(0,!1),ri&&typeof ri.onPostCommitFiberRoot=="function")try{ri.onPostCommitFiberRoot(Il,s)}catch{}return!0}finally{de.p=a,Bt.T=i,fM(e,t)}}function Xg(e,t,n){t=xi(n,t),t=Sd(e.stateNode,t,2),e=ss(e,t,2),e!==null&&(Fl(e,2),ra(e))}function xe(e,t,n){if(e.tag===3)Xg(e,e,n);else for(;t!==null;){if(t.tag===3){Xg(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ls===null||!ls.has(i))){e=xi(n,e),n=AS(2),i=ss(t,n,2),i!==null&&(RS(n,i,t,e),Fl(i,2),ra(i));break}}t=t.return}}function th(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new aT;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(Fm=!0,a.add(n),e=hT.bind(null,e,t,n),t.then(e,e))}function hT(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,be===e&&(ie&n)===n&&(Ve===4||Ve===3&&(ie&62914560)===ie&&300>si()-vf?he&2?Pu|=n:io(e,0):Pu|=n,eo===ie&&(eo=0)),ra(e)}function hM(e,t){t===0&&(t=nx()),e=nr(e,t),e!==null&&(Fl(e,t),ra(e))}function dT(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hM(e,n)}function pT(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(nt(314))}i!==null&&i.delete(t),hM(e,n)}function mT(e,t){return tm(e,t)}var ao=null,Tr=null,Vd=!1,Hu=!1,eh=!1,$a=0;function ra(e){e!==Tr&&e.next===null&&(Tr===null?ao=Tr=e:Tr=Tr.next=e),Hu=!0,Vd||(Vd=!0,vT())}function Wl(e,t){if(!eh&&Hu){eh=!0;do for(var n=!1,i=ao;i!==null;){if(e!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-oi(42|e)+1)-1,s&=a&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,Wg(i,s))}else s=ie,s=nf(i,i===be?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||Bl(i,s)||(n=!0,Wg(i,s));i=i.next}while(n);eh=!1}}function gT(){dM()}function dM(){Hu=Vd=!1;var e=0;$a!==0&&CT()&&(e=$a);for(var t=si(),n=null,i=ao;i!==null;){var a=i.next,s=pM(i,t);s===0?(i.next=null,n===null?ao=a:n.next=a,a===null&&(Tr=n)):(n=i,(e!==0||s&3)&&(Hu=!0)),i=a}Fe!==0&&Fe!==5||Wl(e),$a!==0&&($a=0)}function pM(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var r=31-oi(s),o=1<<r,l=a[r];l===-1?(!(o&n)||o&i)&&(a[r]=OE(o,t)):l<=t&&(e.expiredLanes|=o),s&=~o}if(t=be,n=ie,n=nf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ve===2||ve===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Lf(i),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Bl(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Lf(i),nm(n)){case 2:case 8:n=$_;break;case 32:n=_u;break;case 268435456:n=tx;break;default:n=_u}return i=mM.bind(null,e),n=tm(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Lf(i),e.callbackPriority=2,e.callbackNode=null,2}function mM(e,t){if(Fe!==0&&Fe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Sf()&&e.callbackNode!==n)return null;var i=ie;return i=nf(e,e===be?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(aM(e,i,t),pM(e,si()),e.callbackNode!=null&&e.callbackNode===n?mM.bind(null,e):null)}function Wg(e,t){if(Sf())return null;aM(e,t,!0)}function vT(){NT(function(){he&6?tm(j_,gT):dM()})}function Gm(){if($a===0){var e=Ws;e===0&&(e=tc,tc<<=1,!(tc&261888)&&(tc=256)),$a=e}return $a}function qg(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Wc(e)}function _T(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var s=qg((a[Qn]||null).action),r=i.submitter;r&&(t=(t=r[Qn]||null)?qg(t.formAction):r.getAttribute("formAction"),t!==null&&(s=t,r=null));var o=new sf("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if($a!==0){var l=new FormData(a,r);_d(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(a,r),_d(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(var nh=0;nh<od.length;nh++){var ih=od[nh],xT=ih.toLowerCase(),ST=ih[0].toUpperCase()+ih.slice(1);Ii(xT,"on"+ST)}Ii(Rx,"onAnimationEnd");Ii(Cx,"onAnimationIteration");Ii(wx,"onAnimationStart");Ii("dblclick","onDoubleClick");Ii("focusin","onFocus");Ii("focusout","onBlur");Ii(w1,"onTransitionRun");Ii(N1,"onTransitionStart");Ii(D1,"onTransitionCancel");Ii(Nx,"onTransitionEnd");jr("onMouseEnter",["mouseout","mouseover"]);jr("onMouseLeave",["mouseout","mouseover"]);jr("onPointerEnter",["pointerout","pointerover"]);jr("onPointerLeave",["pointerout","pointerover"]);tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),MT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Tl));function gM(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;t:{var s=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=c;try{s(a)}catch(h){Su(h)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=c;try{s(a)}catch(h){Su(h)}a.currentTarget=null,s=l}}}}function $t(e,t){var n=t[G0];n===void 0&&(n=t[G0]=new Set);var i=e+"__bubble";n.has(i)||(vM(t,e,2,!1),n.add(i))}function ah(e,t,n){var i=0;t&&(i|=4),vM(n,e,i,t)}var dc="_reactListening"+Math.random().toString(36).slice(2);function Vm(e){if(!e[dc]){e[dc]=!0,lx.forEach(function(n){n!=="selectionchange"&&(MT.has(n)||ah(n,!1,e),ah(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[dc]||(t[dc]=!0,ah("selectionchange",!1,t))}}function vM(e,t,n,i){switch(HM(t)){case 2:var a=db;break;case 8:a=pb;break;default:a=Km}n=a.bind(null,t,n,e),a=void 0,!id||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function sh(e,t,n,i,a){var s=i;if(!(t&1)&&!(t&2)&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;o!==null;){if(r=zs(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue t}o=o.parentNode}}i=i.return}gx(function(){var c=s,h=am(n),p=[];t:{var f=Dx.get(e);if(f!==void 0){var d=sf,_=e;switch(e){case"keypress":if(Yc(n)===0)break t;case"keydown":case"keyup":d=s1;break;case"focusin":_="focus",d=Bf;break;case"focusout":_="blur",d=Bf;break;case"beforeblur":case"afterblur":d=Bf;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=K0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=YE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=u1;break;case Rx:case Cx:case wx:d=QE;break;case Nx:d=h1;break;case"scroll":case"scrollend":d=WE;break;case"wheel":d=p1;break;case"copy":case"cut":case"paste":d=jE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=J0;break;case"submit":d=l1;break;case"toggle":case"beforetoggle":d=g1}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),u=M?f!==null?f+"Capture":null:f;M=[];for(var m=c,S;m!==null;){var x=m;if(S=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||S===null||u===null||(x=gl(m,u),x!=null&&M.push(bl(m,x,S))),g)break;m=m.return}0<M.length&&(f=new d(f,_,null,n,h),p.push({event:f,listeners:M}))}}if(!(t&7)){t:{if(d=e==="mouseover"||e==="pointerover",f=e==="mouseout"||e==="pointerout",d&&n!==nd&&(_=n.relatedTarget||n.fromElement)&&(zs(_)||_[go]))break t;(f||d)&&(_=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,f?(d=n.relatedTarget||n.toElement,f=c,d=d?zs(d):null,d!==null&&(g=Pl(d),M=d.tag,d!==g||M!==5&&M!==27&&M!==6)&&(d=null)):(f=null,d=c),f!==d&&(M=K0,x="onMouseLeave",u="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=J0,x="onPointerLeave",u="onPointerEnter",m="pointer"),g=f==null?_:Xo(f),S=d==null?_:Xo(d),_=new M(x,m+"leave",f,n,h),_.target=g,_.relatedTarget=S,x=null,zs(h)===c&&(M=new M(u,m+"enter",d,n,h),M.target=S,M.relatedTarget=g,x=M),g=x,M=f&&d?Xh(f,d,yT):null,f!==null&&Yg(p,_,f,M,!1),d!==null&&g!==null&&Yg(p,g,d,M,!0)))}t:{if(f=c?Xo(c):window,d=f.nodeName&&f.nodeName.toLowerCase(),d==="select"||d==="input"&&f.type==="file")var b=eg;else if(tg(f))if(yx)b=A1;else{b=T1;var A=E1}else d=f.nodeName,!d||d.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&im(c.elementType)&&(b=eg):b=b1;if(b&&(b=b(e,c))){Mx(p,b,n,h);break t}A&&A(e,f,c)}switch(A=c?Xo(c):window,e){case"focusin":(tg(A)||A.contentEditable==="true")&&(Dr=A,sd=c,tl=null);break;case"focusout":tl=sd=Dr=null;break;case"mousedown":rd=!0;break;case"contextmenu":case"mouseup":case"dragend":rd=!1,rg(p,n,h);break;case"selectionchange":if(C1)break;case"keydown":case"keyup":rg(p,n,h)}var v;if(om)t:{switch(e){case"compositionstart":var T="onCompositionStart";break t;case"compositionend":T="onCompositionEnd";break t;case"compositionupdate":T="onCompositionUpdate";break t}T=void 0}else Nr?xx(e,n)&&(T="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(_x&&n.locale!=="ko"&&(Nr||T!=="onCompositionStart"?T==="onCompositionEnd"&&Nr&&(v=vx()):(Ka=h,sm="value"in Ka?Ka.value:Ka.textContent,Nr=!0)),A=Gu(c,T),0<A.length&&(T=new Q0(T,e,null,n,h),p.push({event:T,listeners:A}),v?T.data=v:(v=Sx(n),v!==null&&(T.data=v)))),(v=_1?x1(e,n):S1(e,n))&&(T=Gu(c,"onBeforeInput"),0<T.length&&(A=new Q0("onBeforeInput","beforeinput",null,n,h),p.push({event:A,listeners:T}),A.data=v)),_T(p,e,c,n,h)}gM(p,t)})}function bl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Gu(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=gl(e,n),a!=null&&i.unshift(bl(e,a,s)),a=gl(e,t),a!=null&&i.push(bl(e,a,s))),e.tag===3)return i;e=e.return}return[]}function yT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yg(e,t,n,i,a){for(var s=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=gl(n,s),c!=null&&r.unshift(bl(n,c,l))):a||(c=gl(n,s),c!=null&&r.push(bl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var ET=/\r\n?/g,TT=/\u0000|\uFFFD/g;function Zg(e){return(typeof e=="string"?e:""+e).replace(ET,`
`).replace(TT,"")}function _M(e,t){return t=Zg(t),Zg(e)===t}function _e(e,t,n,i,a,s){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||$r(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&$r(e,""+i);else return;break;case"className":ic(e,"class",i);break;case"tabIndex":ic(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ic(e,n,i);break;case"style":mx(e,i,s);return;case"data":if(t!=="object"){ic(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Wc(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&_e(e,t,"name",a.name,a,null),_e(e,t,"formEncType",a.formEncType,a,null),_e(e,t,"formMethod",a.formMethod,a,null),_e(e,t,"formTarget",a.formTarget,a,null)):(_e(e,t,"encType",a.encType,a,null),_e(e,t,"method",a.method,a,null),_e(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Wc(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Ki);return;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(nt(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Wc(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":$t("beforetoggle",e),$t("toggle",e),Xc(e,"popover",i);break;case"xlinkActuate":la(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":la(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":la(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":la(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":la(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":la(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":la(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":la(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":la(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Xc(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=kE.get(n)||n,Xc(e,n,i);else return}ce=!0}function kd(e,t,n,i,a,s){switch(n){case"style":mx(e,i,s);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(nt(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(nt(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")$r(e,i);else if(typeof i=="number"||typeof i=="bigint")$r(e,""+i);else return;break;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!cx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),s=n.slice(2,a?n.length-7:void 0),t=e[Qn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,a),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,i,a);break t}ce=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Xc(e,n,i)}return}ce=!0}function Tn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$t("error",e),$t("load",e);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:_e(e,t,s,r,n,null)}}a&&_e(e,t,"srcSet",n.srcSet,n,null),i&&_e(e,t,"src",n.src,n,null);return;case"input":$t("invalid",e);var o=s=r=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":s=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(nt(137,t));break;default:_e(e,t,i,h,n,null)}}hx(e,s,o,l,c,r,a,!1);return;case"select":$t("invalid",e),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:_e(e,t,a,o,n,null)}t=s,n=r,e.multiple=!!i,t!=null?Fr(e,!!i,t,!1):n!=null&&Fr(e,!!i,n,!0);return;case"textarea":$t("invalid",e),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(nt(91));break;default:_e(e,t,r,o,n,null)}px(e,i,a,s);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:_e(e,t,l,i,n,null)}return;case"dialog":$t("beforetoggle",e),$t("toggle",e),$t("cancel",e),$t("close",e);break;case"iframe":case"object":$t("load",e);break;case"video":case"audio":for(i=0;i<Tl.length;i++)$t(Tl[i],e);break;case"image":$t("error",e),$t("load",e);break;case"details":$t("toggle",e);break;case"embed":case"source":case"link":$t("error",e),$t("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(nt(137,t));default:_e(e,t,c,i,n,null)}return;default:if(im(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&kd(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&_e(e,t,o,i,n,null))}var bT={};function AT(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,c=null,h=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||_e(e,t,d,null,i,p)}}for(var f in i){var d=i[f];if(p=n[f],i.hasOwnProperty(f)&&(d!=null||p!=null))switch(f){case"type":d!==p&&(ce=!0),s=d;break;case"name":d!==p&&(ce=!0),a=d;break;case"checked":d!==p&&(ce=!0),c=d;break;case"defaultChecked":d!==p&&(ce=!0),h=d;break;case"value":d!==p&&(ce=!0),r=d;break;case"defaultValue":d!==p&&(ce=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(nt(137,t));break;default:d!==p&&_e(e,t,f,d,i,p)}}ed(e,r,o,l,c,h,s,a);return;case"select":d=r=o=f=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(s)||_e(e,t,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":s!==l&&(ce=!0),f=s;break;case"defaultValue":s!==l&&(ce=!0),o=s;break;case"multiple":s!==l&&(ce=!0),r=s;default:s!==l&&_e(e,t,a,s,i,l)}t=o,n=r,i=d,f!=null?Fr(e,!!n,f,!1):!!i!=!!n&&(t!=null?Fr(e,!!n,t,!0):Fr(e,!!n,n?[]:"",!1));return;case"textarea":d=f=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:_e(e,t,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":a!==s&&(ce=!0),f=a;break;case"defaultValue":a!==s&&(ce=!0),d=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(nt(91));break;default:a!==s&&_e(e,t,r,a,i,s)}dx(e,f,d);return;case"option":for(var _ in n)if(f=n[_],n.hasOwnProperty(_)&&f!=null&&!i.hasOwnProperty(_))switch(_){case"selected":e.selected=!1;break;default:_e(e,t,_,null,i,f)}for(l in i)if(f=i[l],d=n[l],i.hasOwnProperty(l)&&f!==d&&(f!=null||d!=null))switch(l){case"selected":f!==d&&(ce=!0),e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:_e(e,t,l,f,i,d)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)f=n[M],n.hasOwnProperty(M)&&f!=null&&!i.hasOwnProperty(M)&&_e(e,t,M,null,i,f);for(c in i)if(f=i[c],d=n[c],i.hasOwnProperty(c)&&f!==d&&(f!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(nt(137,t));break;default:_e(e,t,c,f,i,d)}return;default:if(im(t)){for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!==void 0&&!i.hasOwnProperty(g)&&kd(e,t,g,void 0,i,f);for(h in i)f=i[h],d=n[h],!i.hasOwnProperty(h)||f===d||f===void 0&&d===void 0||kd(e,t,h,f,i,d);return}}for(var u in n)f=n[u],n.hasOwnProperty(u)&&f!=null&&!i.hasOwnProperty(u)&&_e(e,t,u,null,i,f);for(p in i)f=i[p],d=n[p],!i.hasOwnProperty(p)||f===d||f==null&&d==null||_e(e,t,p,f,i,d)}function Kg(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function RT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,o=a.duration;if(s&&o&&Kg(r)){for(r=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var h=l.transferSize,p=l.initiatorType;h&&Kg(p)&&(l=l.responseEnd,r+=h*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(s+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Xd=null,Wd=null;function Al(e){return e.nodeType===9?e:e.ownerDocument}function Qg(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function SM(e,t,n,i){return n=Al(n).createElement(e),n[xn]=i,n[Qn]=t,Tn(n,e,t),fn(n),n}function qd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var rh=null;function CT(){var e=window.event;return e&&e.type==="popstate"?e===rh?!1:(rh=e,!0):(rh=null,!1)}var km=typeof setTimeout=="function"?setTimeout:void 0,wT=typeof clearTimeout=="function"?clearTimeout:void 0,Jg=typeof Promise=="function"?Promise:void 0,jg=typeof requestAnimationFrame=="function"?requestAnimationFrame:km,NT=typeof queueMicrotask=="function"?queueMicrotask:typeof Jg<"u"?function(e){return Jg.resolve(null).then(e).catch(DT)}:km;function DT(e){setTimeout(function(){throw e})}function Ms(e){return e==="head"}function $g(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),co(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")lh(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,lh(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Hl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&lh(e.ownerDocument.body);n=a}while(n);co(t)}function tv(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function MM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var a=i=0;a<t.length;a++){var s=t[a];0<s.width&&0<s.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function yM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function LT(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Yd(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return LT(t,n,e)}function UT(e){return e.documentElement.clientHeight}function OT(e){this.addEventListener("load",e),this.addEventListener("error",e)}function zT(e,t,n,i,a,s,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var h=c.startViewTransition({update:function(){var f=c.defaultView,d=f.navigation&&f.navigation.transition,_=c.fonts.status;i();var M=[];if(_==="loaded"&&(UT(c),c.fonts.status==="loading"&&M.push(c.fonts.ready)),_=M.length,e!==null)for(var g=e.suspenseyImages,u=0,m=0;m<g.length;m++){var S=g[m];if(!S.complete){var x=S.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<f.innerHeight&&x.left<f.innerWidth){if(u+=OM(S),u>ru){M.length=_;break}S=new Promise(OT.bind(S)),M.push(S)}}}if(0<M.length)return f=Promise.race([Promise.all(M),new Promise(function(b){return setTimeout(b,500)})]).then(a,a),(d?Promise.allSettled([d.finished,f]):f).then(s,s);if(a(),d)return d.finished.then(s,s);s()},types:n});c.__reactViewTransition=h;var p=[];return h.ready.then(function(){for(var f=c.documentElement.getAnimations({subtree:!0}),d=0;d<f.length;d++){var _=f[d],M=_.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(_),_=M.getKeyframes();for(var u=g=void 0,m=!0,S=0;S<_.length;S++){var x=_[S],b=x.width;if(g===void 0)g=b;else if(g!==b){m=!1;break}if(b=x.height,u===void 0)u=b;else if(u!==b){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&g!==void 0&&u!==void 0&&(M.setKeyframes(_),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==u)&&(m=_[0],m.width=g,m.height=u,m=_[_.length-1],m.width=g,m.height=u,M.setKeyframes(_))}}r()},function(f){c.__reactViewTransition===h&&(c.__reactViewTransition=null);try{if(typeof f=="object"&&f!==null)switch(f.name){case"InvalidStateError":(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null)}f!==null&&l(f)}finally{i(),a(),r()}}),h.finished.finally(function(){for(var f=0;f<p.length;f++)p[f].cancel();c.__reactViewTransition===h&&(c.__reactViewTransition=null),o()}),h}catch{return i(),a(),r(),null}}function Ps(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Ps.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ae({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Ps.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],a=0;a<n.length;a++){var s=n[a].effect;s!==null&&s.target===e&&s.pseudoElement===t&&i.push(n[a])}return i};Ps.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function EM(e){return{name:e,group:new Ps("group",e),imagePair:new Ps("image-pair",e),old:new Ps("old",e),new:new Ps("new",e)}}function ui(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(e,t,n){var i=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(TM(s,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(a=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",a,{once:!0}),a=i.removeEventListener.bind(i,"abort",a)),i=so(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:a}),Kn(this._fragmentFiber.child,!1,PT,e,o,i)}this._eventListeners=s}};function PT(e,t,n,i){return tn(e).addEventListener(t,n,i),!1}ui.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=TM(i,e,t,n),t!==-1)){var a=i[t];n=a.attachedListener;var s=a.cleanup;a=so(a.optionsOrUseCapture),Kn(this._fragmentFiber.child,!1,IT,e,n,a),i.splice(t,1),s!==null&&s()}};function IT(e,t,n,i){return tn(e).removeEventListener(t,n,i),!1}function so(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ev(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function TM(e,t,n,i){if(e.length===0)return-1;i=ev(i);for(var a=0;a<e.length;a++){var s=e[a];if(s.type===t&&s.listener===n&&ev(s.optionsOrUseCapture)===i)return a}return-1}ui.prototype.dispatchEvent=function(e){var t=$s(this._fragmentFiber);if(t===null)return!0;t=tn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var s=n[a];i.addEventListener(s.type,s.attachedListener,so(s.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(a=0;a<n.length;a++)s=n[a],i.removeEventListener(s.type,s.attachedListener,so(s.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ui.prototype.focus=function(e){Kn(this._fragmentFiber.child,!0,bM,e,void 0,void 0)};function bM(e,t){return e.tag===6?!1:(e=tn(e),KT(e,t))}ui.prototype.focusLast=function(e){var t=[];Kn(this._fragmentFiber.child,!0,Xm,t,void 0,void 0);for(var n=t.length-1;0<=n&&!bM(t[n],e);n--);};function Xm(e,t){return t.push(e),!1}ui.prototype.blur=function(){var e=$s(this._fragmentFiber);e!==null&&(e=tn(e),e=Al(e).activeElement,e!==null&&Kn(this._fragmentFiber.child,!1,BT,e,void 0,void 0))};function BT(e,t){return e.tag===6?!1:(e=tn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ui.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Kn(this._fragmentFiber.child,!1,FT,e,void 0,void 0)};function FT(e,t){return e.tag===6||(e=tn(e),t.observe(e)),!1}ui.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Kn(this._fragmentFiber.child,!1,HT,e,void 0,void 0);for(var n=t=0;n<Ui.length;n++){var i=Ui[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Ui[t++]=i}Ui.length=t}};function HT(e,t){return e.tag===6||(e=tn(e),t.unobserve(e)),!1}var Ui=[],oh=!1;function GT(e,t,n){Ui.push({fragmentInstance:e,observer:t,instance:n}),oh||(oh=!0,QT(function(){oh=!1;var i=Ui;Ui=[];for(var a=0;a<i.length;a++){var s=i[a];s.observer.unobserve(s.instance)}}))}ui.prototype.getClientRects=function(){var e=[];return Kn(this._fragmentFiber.child,!1,VT,e,void 0,void 0),e};function VT(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=tn(e),t.push.apply(t,e.getClientRects());return!1}ui.prototype.getRootNode=function(e){var t=$s(this._fragmentFiber);return t===null?this:tn(t).getRootNode(e)};ui.prototype.compareDocumentPosition=function(e){var t=$s(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Kn(this._fragmentFiber.child,!1,Xm,n,void 0,void 0);var i=tn(t);if(n.length===0){if(n=i,z0(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=i=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Z_(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=tn(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=tn(n[0]),a=tn(n[n.length-1]);var s=z0(this._fragmentFiber)?t.parentElement:i;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=a.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||s&&a===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!s&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||kT(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function kT(e,t,n,i,a){var s=zs(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)t:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break t}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=a.ownerDocument,a===s||a===s.documentElement||a===s.body;t:{for(s=t,t=$s(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break t}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=Xh(n,s,P0),t===null?t=!1:(Kn(t,!0,vE,s,n),s=Ar,Ar=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===i)&&(t=Xh(i,s,P0),t===null?t=!1:(Kn(t,!0,_E,s,i),s=Ar,kh=Ar=null,t=s!==null)),t):!1}function nv(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(nt(566));var t=[];Kn(this._fragmentFiber.child,!1,Xm,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=Z_(this._fragmentFiber);if(i=n?i[1]||i[0]||$s(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=tn(i),nv(e,n);return}if(i=tn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var a=t[i];a.tag===6?(a=tn(a),nv(a,n)):tn(a).scrollIntoView(e),i+=n?-1:1}};function XT(e,t){return e=tn(e),AM(e,t),!1}function AM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function RM(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.addEventListener(a.type,a.attachedListener,so(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var r=0,o=0;o<Ui.length;o++){var l=Ui[o];(l.fragmentInstance!==t||l.observer!==s||l.instance!==e)&&(Ui[r++]=l)}Ui.length=r,s.observe(e)}),AM(e,t))}function WT(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.removeEventListener(a.type,a.attachedListener,so(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?GT(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Zd(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Zd(n),af(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function qT(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Hl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Mi(e.nextSibling),e===null)break}return null}function YT(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Mi(e.nextSibling),e===null))return null;return e}function CM(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Mi(e.nextSibling),e===null))return null;return e}function Kd(e){return e.data==="$?"||e.data==="$~"}function Wm(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ZT(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Mi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Qd=null;function iv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Mi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function av(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function KT(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function QT(e){jg(function(){jg(function(t){return e(t)})})}function wM(e,t,n){switch(t=Al(n),e){case"html":if(e=t.documentElement,!e)throw Error(nt(452));return e;case"head":if(e=t.head,!e)throw Error(nt(453));return e;case"body":if(e=t.body,!e)throw Error(nt(454));return e;default:throw Error(nt(451))}}function NM(e,t,n){for(var i in n){var a=n[i];n.hasOwnProperty(i)&&a!=null&&_e(e,t,i,null,bT,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ki&&(e.onclick=null),af(e)}function lh(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);af(e)}var yi=new Map,sv=new Set;function Rl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Da=de.d;de.d={f:JT,r:jT,D:$T,C:tb,L:eb,m:nb,X:ab,S:ib,M:sb};function JT(){var e=Da.f(),t=_f();return e||t}function jT(e){var t=vo(e);t!==null&&t.tag===5&&t.type==="form"?mS(t):Da.r(e)}var Mo=typeof document>"u"?null:document;function DM(e,t,n){var i=Mo;if(i&&typeof t=="string"&&t){var a=_i(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),sv.has(a)||(sv.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),Tn(t,"link",e),fn(t),i.head.appendChild(t)))}}function $T(e){Da.D(e),DM("dns-prefetch",e,null)}function tb(e,t){Da.C(e,t),DM("preconnect",e,t)}function eb(e,t,n){Da.L(e,t,n);var i=Mo;if(i&&e&&t){var a='link[rel="preload"][as="'+_i(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+_i(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+_i(n.imageSizes)+'"]')):a+='[href="'+_i(e)+'"]';var s=a;switch(t){case"style":s=ro(e);break;case"script":s=yo(e)}if(!(yi.has(s)||(e=Ae({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),yi.set(s,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(ql(s))||t==="script"&&i.querySelector(Yl(s))))){var r=i.createElement("link");Tn(r,"link",e),t==="style"&&(r[xu]=!0,r.onload=r.onerror=function(){ox(r)}),fn(r),i.head.appendChild(r)}}}function nb(e,t){Da.m(e,t);var n=Mo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+_i(i)+'"][href="'+_i(e)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=yo(e)}if(!yi.has(s)&&(e=Ae({rel:"modulepreload",href:e},t),yi.set(s,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Yl(s)))return}i=n.createElement("link"),Tn(i,"link",e),fn(i),n.head.appendChild(i)}}}function ib(e,t,n){Da.S(e,t,n);var i=Mo;if(i&&e){var a=Br(i).hoistableStyles,s=ro(e);t=t||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(ql(s)))o.loading=5;else{e=Ae({rel:"stylesheet",href:e,"data-precedence":t},n),(n=yi.get(s))&&qm(e,n);var l=r=i.createElement("link");fn(l),Tn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,au(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function ab(e,t){Da.X(e,t);var n=Mo;if(n&&e){var i=Br(n).hoistableScripts,a=yo(e),s=i.get(a);s||(s=n.querySelector(Yl(a)),s||(e=Ae({src:e,async:!0},t),(t=yi.get(a))&&Ym(e,t),s=n.createElement("script"),fn(s),Tn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function sb(e,t){Da.M(e,t);var n=Mo;if(n&&e){var i=Br(n).hoistableScripts,a=yo(e),s=i.get(a);s||(s=n.querySelector(Yl(a)),s||(e=Ae({src:e,async:!0,type:"module"},t),(t=yi.get(a))&&Ym(e,t),s=n.createElement("script"),fn(s),Tn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function rv(e,t,n,i){var a=(a=ns.current)?Rl(a):null;if(!a)throw Error(nt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=ro(n.href),t=Br(a).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=ro(n.href);var s=Br(a).hoistableStyles,r=s.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,r),(s=a.querySelector(ql(e)))?s._p||(r.instance=s,r.state.loading=5):(s=yi.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},yi.set(e,s)),rb(a,e,s,r.state))),t&&i===null)throw Error(nt(528,""));return r}if(t&&i!==null)throw Error(nt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=yo(n),t=Br(a).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(nt(444,e))}}function ro(e){return'href="'+_i(e)+'"'}function ql(e){return'link[rel="stylesheet"]['+e+"]"}function LM(e){return Ae({},e,{"data-precedence":e.precedence,precedence:null})}function rb(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[xu]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[xu]=!0,t.onload=t.onerror=ox.bind(null,t),Tn(t,"link",n),fn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function yo(e){return'[src="'+_i(e)+'"]'}function Yl(e){return"script[async]"+e}function ov(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+_i(n.href)+'"]');if(i)return t.instance=i,fn(i),i;var a=Ae({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fn(i),Tn(i,"style",a),au(i,n.precedence,e),t.instance=i;case"stylesheet":a=ro(n.href);var s=e.querySelector(ql(a));if(s)return t.state.loading|=4,t.instance=s,fn(s),s;i=LM(n),(a=yi.get(a))&&qm(i,a),s=(e.ownerDocument||e).createElement("link"),fn(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Tn(s,"link",i),t.state.loading|=4,au(s,n.precedence,e),t.instance=s;case"script":return s=yo(n.src),(a=e.querySelector(Yl(s)))?(t.instance=a,fn(a),a):(i=n,(a=yi.get(s))&&(i=Ae({},n),Ym(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),fn(a),Tn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(nt(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(i=t.instance,t.state.loading|=4,au(i,n.precedence,e));return t.instance}function au(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function qm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Ym(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var su=null;function lv(e,t,n){if(su===null){var i=new Map,a=su=new Map;a.set(n,i)}else a=su,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var s=n[a];if(!(s[Hl]||s[xn]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function Jd(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function ob(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function cv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function UM(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function OM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function uv(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=OM(t),e.suspenseyImages.push(t)),e=ub.bind(e),t.decode().then(e,e))}function lb(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=ro(i.href),s=t.querySelector(ql(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Cl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,fn(s);return}s=t.ownerDocument||t,i=LM(i),(a=yi.get(a))&&qm(i,a),s=s.createElement("link"),fn(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Tn(s,"link",i),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Cl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ru=0;function cb(e,t){return e.stylesheets&&e.count===0&&ou(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&ou(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&ru===0&&(ru=62500*RT());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ou(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>ru?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function zM(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ou(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Cl(){this.count--,zM(this)}function ub(){this.imgCount--,zM(this)}var Vu=null;function ou(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Vu=new Map,t.forEach(fb,e),Vu=null,Cl.call(e))}function fb(e,t){if(!(t.state.loading&4)){var n=Vu.get(e);if(n)var i=n.get(null);else{n=new Map,Vu.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=t.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Cl.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var oo={$$typeof:Zi,Provider:null,Consumer:null,_currentValue:Is,_currentValue2:Is,_threadCount:0};function hb(e,t,n,i,a,s,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Uf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uf(0),this.hiddenUpdates=Uf(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function PM(e,t,n,i,a,s,r,o,l,c,h,p){return e=new hb(e,t,n,r,l,c,h,p,o),t=1,s===!0&&(t|=24),s=Wn(3,null,null,t),e.current=s,s.stateNode=e,t=dm(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:t},gm(s),e}function IM(e){return e?(e=Or,e):Or}function BM(e,t,n,i,a,s){a=IM(a),i.context===null?i.context=a:i.pendingContext=a,i=as(t),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=ss(e,i,t),n!==null&&(Yn(n,e,t),nl(n,e,t))}function fv(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Zm(e,t){fv(e,t),(e=e.alternate)&&fv(e,t)}function FM(e){if(e.tag===13||e.tag===31){var t=nr(e,67108864);t!==null&&Yn(t,e,67108864),Zm(e,67108864)}}function hv(e){if(e.tag===13||e.tag===31){var t=li();t=em(t);var n=nr(e,t);n!==null&&Yn(n,e,t),Zm(e,t)}}var lo=!0;function db(e,t,n,i){var a=Bt.T;Bt.T=null;var s=de.p;try{de.p=2,Km(e,t,n,i)}finally{de.p=s,Bt.T=a}}function pb(e,t,n,i){var a=Bt.T;Bt.T=null;var s=de.p;try{de.p=8,Km(e,t,n,i)}finally{de.p=s,Bt.T=a}}function Km(e,t,n,i){if(lo){var a=jd(i);if(a===null)sh(e,t,i,ku,n),dv(e,i);else if(gb(a,e,t,n,i))i.stopPropagation();else if(dv(e,i),t&4&&-1<mb.indexOf(e)){for(;a!==null;){var s=vo(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ds(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-oi(r);o.entanglements[1]|=l,r&=~l}ra(s),!(he&6)&&(Iu=si()+500,Wl(0))}}break;case 31:case 13:o=nr(s,2),o!==null&&Yn(o,s,2),_f(),Zm(s,2)}if(s=jd(i),s===null&&sh(e,t,i,ku,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else sh(e,t,i,null,n)}}function jd(e){return e=am(e),Qm(e)}var ku=null;function Qm(e){if(ku=null,e=zs(e),e!==null){var t=Pl(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=W_(t),e!==null)return e;e=null}else if(n===31){if(e=q_(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ku=e,null}function HM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(RE()){case j_:return 2;case $_:return 8;case _u:case CE:return 32;case tx:return 268435456;default:return 32}default:return 32}}var $d=!1,cs=null,us=null,fs=null,wl=new Map,Nl=new Map,qa=[],mb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dv(e,t){switch(e){case"focusin":case"focusout":cs=null;break;case"dragenter":case"dragleave":us=null;break;case"mouseover":case"mouseout":fs=null;break;case"pointerover":case"pointerout":wl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nl.delete(t.pointerId)}}function Uo(e,t,n,i,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},t!==null&&(t=vo(t),t!==null&&FM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function gb(e,t,n,i,a){switch(t){case"focusin":return cs=Uo(cs,e,t,n,i,a),!0;case"dragenter":return us=Uo(us,e,t,n,i,a),!0;case"mouseover":return fs=Uo(fs,e,t,n,i,a),!0;case"pointerover":var s=a.pointerId;return wl.set(s,Uo(wl.get(s)||null,e,t,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Nl.set(s,Uo(Nl.get(s)||null,e,t,n,i,a)),!0}return!1}function GM(e){var t=zs(e.target);if(t!==null){var n=Pl(t);if(n!==null){if(t=n.tag,t===13){if(t=W_(n),t!==null){e.blockedOn=t,H0(e.priority,function(){hv(n)});return}}else if(t===31){if(t=q_(n),t!==null){e.blockedOn=t,H0(e.priority,function(){hv(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function lu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=jd(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);nd=i,n.target.dispatchEvent(i),nd=null}else return t=vo(n),t!==null&&FM(t),e.blockedOn=n,!1;t.shift()}return!0}function pv(e,t,n){lu(e)&&n.delete(t)}function vb(){$d=!1,cs!==null&&lu(cs)&&(cs=null),us!==null&&lu(us)&&(us=null),fs!==null&&lu(fs)&&(fs=null),wl.forEach(pv),Nl.forEach(pv)}function pc(e,t){e.blockedOn===t&&(e.blockedOn=null,$d||($d=!0,en.unstable_scheduleCallback(en.unstable_NormalPriority,vb)))}var mc=null;function mv(e){mc!==e&&(mc=e,en.unstable_scheduleCallback(en.unstable_NormalPriority,function(){mc===e&&(mc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(Qm(i||n)===null)continue;break}var s=vo(n);s!==null&&(e.splice(t,3),t-=3,_d(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function co(e){function t(l){return pc(l,e)}cs!==null&&pc(cs,e),us!==null&&pc(us,e),fs!==null&&pc(fs,e),wl.forEach(t),Nl.forEach(t);for(var n=0;n<qa.length;n++){var i=qa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<qa.length&&(n=qa[0],n.blockedOn===null);)GM(n),n.blockedOn===null&&qa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Qn]||null;if(typeof s=="function")r||mv(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Qn]||null)o=r.formAction;else if(Qm(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),mv(n)}}}function VM(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Jm(e){this._internalRoot=e}Mf.prototype.render=Jm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(nt(409));var n=t.current,i=li();BM(n,i,e,t,null,null)};Mf.prototype.unmount=Jm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;BM(e.current,2,null,e,null,null),_f(),t[go]=null}};function Mf(e){this._internalRoot=e}Mf.prototype.unstable_scheduleHydration=function(e){if(e){var t=rx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<qa.length&&t!==0&&t<qa[n].priority;n++);qa.splice(n,0,e),n===0&&GM(e)}};var gv=k_.version;if(gv!=="19.3.1")throw Error(nt(527,gv,"19.3.1"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(nt(188)):(e=Object.keys(e).join(","),Error(nt(268,e)));return e=gE(t),e=e!==null?Y_(e):null,e=e===null?null:e.stateNode,e};var _b={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gc.isDisabled&&gc.supportsFiber)try{Il=gc.inject(_b),ri=gc}catch{}}tf.createRoot=function(e,t){if(!X_(e))throw Error(nt(299));var n=!1,i="",a=ES,s=TS,r=bS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=PM(e,1,!1,null,null,n,i,null,a,s,r,VM),e[go]=t.current,Vm(e),new Jm(t)};tf.hydrateRoot=function(e,t,n){if(!X_(e))throw Error(nt(299));var i=!1,a="",s=ES,r=TS,o=bS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=PM(e,1,!0,t,n??null,i,a,l,s,r,o,VM),t.context=IM(null),n=t.current,i=li(),i=em(i),a=as(i),a.callback=null,ss(n,a,i),n=i,t.current.lanes=n,Fl(t,n),ra(t),e[go]=t.current,Vm(e),new Mf(t)};tf.version="19.3.1";function kM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kM)}catch(e){console.error(e)}}kM(),I_.exports=tf;var xb=I_.exports;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jm="187",Sb=0,vv=1,Mb=2,fl=1,yb=2,Yo=3,Qs=0,Zn=1,Yi=2,Zr=0,hl=1,_v=2,xv=3,Sv=4,Eb=5,br=100,Tb=101,bb=102,Ab=103,Rb=104,Cb=200,wb=201,Nb=202,Db=203,XM=204,WM=205,Lb=206,Ub=207,Ob=208,zb=209,Pb=210,Ib=211,Bb=212,Fb=213,Hb=214,tp=0,ep=1,np=2,Dl=3,ip=4,ap=5,sp=6,rp=7,qM=0,Gb=1,Vb=2,Sa=0,YM=1,ZM=2,KM=3,$m=4,QM=5,JM=6,jM=7,$M=300,uo=301,Ll=302,ch=303,uh=304,Xu=1e3,va=1001,op=1002,Mn=1003,kb=1004,vc=1005,qn=1006,fh=1007,ts=1008,ii=1009,ty=1010,ey=1011,Ul=1012,t0=1013,ia=1014,Oi=1015,aa=1016,e0=1017,n0=1018,fo=1020,ny=35902,iy=35899,ay=1021,sy=1022,ji=1023,_s=1026,es=1027,i0=1028,a0=1029,Js=1030,s0=1031,r0=1033,cu=33776,uu=33777,fu=33778,hu=33779,lp=35840,cp=35841,up=35842,fp=35843,hp=36196,dp=37492,pp=37496,mp=37488,gp=37489,Wu=37490,vp=37491,_p=37808,xp=37809,Sp=37810,Mp=37811,yp=37812,Ep=37813,Tp=37814,bp=37815,Ap=37816,Rp=37817,Cp=37818,wp=37819,Np=37820,Dp=37821,Lp=36492,Up=36494,Op=36495,zp=36283,Pp=36284,qu=36285,Ip=36286,Xb=3200,Bp=0,Wb=1,Ya="",vn="srgb",Yu="srgb-linear",Zu="linear",ge="srgb",hh=7680,qb=519,Yb=512,Zb=513,Kb=514,ry=515,Qb=516,Jb=517,oy=518,ly=519,jb=35044,Mv="300 es",zi=2e3,Ol=2001;function $b(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ku(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function tA(){const e=Ku("canvas");return e.style.display="block",e}const yv={};function Ev(...e){const t="THREE."+e.shift();console.log(t,...e)}function cy(e){const t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function It(...e){e=cy(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function fe(...e){e=cy(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function du(...e){const t=e.join(" ");t in yv||(yv[t]=!0,It(...e))}function eA(e,t,n){return new Promise(function(i,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const nA={[tp]:tp,[np]:sp,[ip]:ip,[Dl]:ap,[ep]:ep,[sp]:np,[rp]:rp,[ap]:Dl};class ar{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const a=i[t];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dh=Math.PI/180,Fp=180/Math.PI;function Zl(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[n&63|128]+Cn[n>>8&255]+"-"+Cn[n>>16&255]+Cn[n>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function iA(e,t){return(e%t+t)%t}function ph(e,t,n){return(1-n)*e+n*t}function aA(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function o0(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sA(e,t){if(t.constructor===Float32Array)return e;const n=o0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function rA(e,t){if(t.constructor===Float32Array)return e;const n=o0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}const p0=class p0{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};p0.prototype.isVector2=!0;let ae=p0;class Eo{constructor(t=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=a}static slerpFlat(t,n,i,a,s,r,o){let l=i[a+0],c=i[a+1],h=i[a+2],p=i[a+3],f=s[r+0],d=s[r+1],_=s[r+2],M=s[r+3];if(p!==M||l!==f||c!==d||h!==_){let g=l*f+c*d+h*_+p*M;g<0&&(f=-f,d=-d,_=-_,M=-M,g=-g);let u=1-o;if(g<.9995){const m=Math.acos(g),S=Math.sin(m);u=Math.sin(u*m)/S,o=Math.sin(o*m)/S,l=l*u+f*o,c=c*u+d*o,h=h*u+_*o,p=p*u+M*o}else{l=l*u+f*o,c=c*u+d*o,h=h*u+_*o,p=p*u+M*o;const m=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=m,c*=m,h*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],p=s[r],f=s[r+1],d=s[r+2],_=s[r+3];return t[n]=o*_+h*p+l*d-c*f,t[n+1]=l*_+h*f+c*p-o*d,t[n+2]=c*_+h*d+o*f-l*p,t[n+3]=h*_-o*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,a){return this._x=t,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),p=o(s/2),f=l(i/2),d=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=f*h*p+c*d*_,this._y=c*d*p-f*h*_,this._z=c*h*_+f*d*p,this._w=c*h*p-f*d*_;break;case"YXZ":this._x=f*h*p+c*d*_,this._y=c*d*p-f*h*_,this._z=c*h*_-f*d*p,this._w=c*h*p+f*d*_;break;case"ZXY":this._x=f*h*p-c*d*_,this._y=c*d*p+f*h*_,this._z=c*h*_+f*d*p,this._w=c*h*p-f*d*_;break;case"ZYX":this._x=f*h*p-c*d*_,this._y=c*d*p+f*h*_,this._z=c*h*_-f*d*p,this._w=c*h*p+f*d*_;break;case"YZX":this._x=f*h*p+c*d*_,this._y=c*d*p+f*h*_,this._z=c*h*_-f*d*p,this._w=c*h*p-f*d*_;break;case"XZY":this._x=f*h*p-c*d*_,this._y=c*d*p-f*h*_,this._z=c*h*_+f*d*p,this._w=c*h*p+f*d*_;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],p=n[10],f=i+o+p;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(r-a)*d}else if(i>o&&i>p){const d=2*Math.sqrt(1+i-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(a+r)/d,this._z=(s+c)/d}else if(o>p){const d=2*Math.sqrt(1+o-i-p);this._w=(s-c)/d,this._x=(a+r)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+p-i-o);this._w=(r-a)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,a=t._y,s=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-a*o,this._w=r*h-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,a=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const m0=class m0{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Tv.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Tv.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const n=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*i),h=2*(o*n-s*a),p=2*(s*i-r*n);return this.x=n+l*c+r*p-o*h,this.y=i+l*h+o*c-s*p,this.z=a+l*p+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,a=t.y,s=t.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};m0.prototype.isVector3=!0;let q=m0;const mh=new q,Tv=new Eo,g0=class g0{constructor(t,n,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,c)}set(t,n,i,a,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],d=i[5],_=i[8],M=a[0],g=a[3],u=a[6],m=a[1],S=a[4],x=a[7],b=a[2],A=a[5],v=a[8];return s[0]=r*M+o*m+l*b,s[3]=r*g+o*S+l*A,s[6]=r*u+o*x+l*v,s[1]=c*M+h*m+p*b,s[4]=c*g+h*S+p*A,s[7]=c*u+h*x+p*v,s[2]=f*M+d*m+_*b,s[5]=f*g+d*S+_*A,s[8]=f*u+d*x+_*v,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*s*h+i*o*l+a*s*c-a*r*l}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*r-o*c,f=o*l-h*s,d=c*s-r*l,_=n*p+i*f+a*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=p*M,t[1]=(a*c-h*i)*M,t[2]=(o*i-a*r)*M,t[3]=f*M,t[4]=(h*n-a*l)*M,t[5]=(a*s-o*n)*M,t[6]=d*M,t[7]=(i*l-c*n)*M,t[8]=(r*n-i*s)*M,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return du("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(t,n)),this}rotate(t){return du("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-t)),this}translate(t,n){return du("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};g0.prototype.isMatrix3=!0;let Gt=g0;const gh=new Gt,bv=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Av=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function oA(){const e={enabled:!0,workingColorSpace:Yu,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ge&&(a.r=Ma(a.r),a.g=Ma(a.g),a.b=Ma(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(a.r=Kr(a.r),a.g=Kr(a.g),a.b=Kr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ya?Zu:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Yu]:{primaries:t,whitePoint:i,transfer:Zu,toXYZ:bv,fromXYZ:Av,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:bv,fromXYZ:Av,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),e}const se=oA();function Ma(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Kr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let lr;class lA{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=Ku("canvas")),lr.width=t.width,lr.height=t.height;const a=lr.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=lr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Ku("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=Ma(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ma(n[i]/255)*255):n[i]=Ma(n[i]);return{data:n,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cA=0;class l0{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cA++}),this.uuid=Zl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(vh(a[r].image)):s.push(vh(a[r]))}else s=vh(a);i.url=s}return n||(t.images[this.uuid]=i),i}}function vh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?lA.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}let uA=0;const _h=new q;class Dn extends ar{constructor(t=Dn.DEFAULT_IMAGE,n=Dn.DEFAULT_MAPPING,i=va,a=va,s=qn,r=ts,o=ji,l=ii,c=Dn.DEFAULT_ANISOTROPY,h=Ya){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uA++}),this.uuid=Zl(),this.name="",this.source=new l0(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){It(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){It(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$M)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xu:t.x=t.x-Math.floor(t.x);break;case va:t.x=t.x<0?0:1;break;case op:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xu:t.y=t.y-Math.floor(t.y);break;case va:t.y=t.y<0?0:1;break;case op:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=$M;Dn.DEFAULT_ANISOTROPY=1;const v0=class v0{constructor(t=0,n=0,i=0,a=1){this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,s;const l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],d=l[5],_=l[9],M=l[2],g=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,x=(d+1)/2,b=(u+1)/2,A=(h+f)/4,v=(p+M)/4,T=(_+g)/4;return S>x&&S>b?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=A/i,s=v/i):x>b?x<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),i=A/a,s=T/a):b<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(b),i=v/s,a=T/s),this.set(i,a,s,n),this}let m=Math.sqrt((g-_)*(g-_)+(p-M)*(p-M)+(f-h)*(f-h));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(p-M)/m,this.z=(f-h)/m,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};v0.prototype.isVector4=!0;let He=v0;class fA extends ar{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new He(0,0,t,n),this.scissorTest=!1,this.viewport=new He(0,0,t,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new Dn({width:t,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){const n={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},t.textures[n].image);this.textures[n].source=new l0(a)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ea extends fA{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class uy extends Dn{constructor(t=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hA extends Dn{constructor(t=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const $u=class $u{constructor(t,n,i,a,s,r,o,l,c,h,p,f,d,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,c,h,p,f,d,_,M,g)}set(t,n,i,a,s,r,o,l,c,h,p,f,d,_,M,g){const u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=a,u[1]=s,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=d,u[7]=_,u[11]=M,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $u().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const n=this.elements,i=t.elements,a=1/cr.setFromMatrixColumn(t,0).length(),s=1/cr.setFromMatrixColumn(t,1).length(),r=1/cr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),p=Math.sin(s);if(t.order==="XYZ"){const f=r*h,d=r*p,_=o*h,M=o*p;n[0]=l*h,n[4]=-l*p,n[8]=c,n[1]=d+_*c,n[5]=f-M*c,n[9]=-o*l,n[2]=M-f*c,n[6]=_+d*c,n[10]=r*l}else if(t.order==="YXZ"){const f=l*h,d=l*p,_=c*h,M=c*p;n[0]=f+M*o,n[4]=_*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*h,n[9]=-o,n[2]=d*o-_,n[6]=M+f*o,n[10]=r*l}else if(t.order==="ZXY"){const f=l*h,d=l*p,_=c*h,M=c*p;n[0]=f-M*o,n[4]=-r*p,n[8]=_+d*o,n[1]=d+_*o,n[5]=r*h,n[9]=M-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){const f=r*h,d=r*p,_=o*h,M=o*p;n[0]=l*h,n[4]=_*c-d,n[8]=f*c+M,n[1]=l*p,n[5]=M*c+f,n[9]=d*c-_,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,_=o*l,M=o*c;n[0]=l*h,n[4]=M-f*p,n[8]=_*p+d,n[1]=p,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=d*p+_,n[10]=f-M*p}else if(t.order==="XZY"){const f=r*l,d=r*c,_=o*l,M=o*c;n[0]=l*h,n[4]=-p,n[8]=c*h,n[1]=f*p+M,n[5]=r*h,n[9]=d*p-_,n[2]=_*p-d,n[6]=o*h,n[10]=M*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dA,t,pA)}lookAt(t,n,i){const a=this.elements;return Jn.subVectors(t,n),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Pa.crossVectors(i,Jn),Pa.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Pa.crossVectors(i,Jn)),Pa.normalize(),_c.crossVectors(Jn,Pa),a[0]=Pa.x,a[4]=_c.x,a[8]=Jn.x,a[1]=Pa.y,a[5]=_c.y,a[9]=Jn.y,a[2]=Pa.z,a[6]=_c.z,a[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],d=i[13],_=i[2],M=i[6],g=i[10],u=i[14],m=i[3],S=i[7],x=i[11],b=i[15],A=a[0],v=a[4],T=a[8],D=a[12],C=a[1],z=a[5],I=a[9],X=a[13],w=a[2],B=a[6],L=a[10],U=a[14],Y=a[3],G=a[7],K=a[11],at=a[15];return s[0]=r*A+o*C+l*w+c*Y,s[4]=r*v+o*z+l*B+c*G,s[8]=r*T+o*I+l*L+c*K,s[12]=r*D+o*X+l*U+c*at,s[1]=h*A+p*C+f*w+d*Y,s[5]=h*v+p*z+f*B+d*G,s[9]=h*T+p*I+f*L+d*K,s[13]=h*D+p*X+f*U+d*at,s[2]=_*A+M*C+g*w+u*Y,s[6]=_*v+M*z+g*B+u*G,s[10]=_*T+M*I+g*L+u*K,s[14]=_*D+M*X+g*U+u*at,s[3]=m*A+S*C+x*w+b*Y,s[7]=m*v+S*z+x*B+b*G,s[11]=m*T+S*I+x*L+b*K,s[15]=m*D+S*X+x*U+b*at,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],d=t[14],_=t[3],M=t[7],g=t[11],u=t[15],m=l*d-c*f,S=o*d-c*p,x=o*f-l*p,b=r*d-c*h,A=r*f-l*h,v=r*p-o*h;return n*(M*m-g*S+u*x)-i*(_*m-g*b+u*A)+a*(_*S-M*b+u*v)-s*(_*x-M*A+g*v)}determinantAffine(){const t=this.elements,n=t[0],i=t[4],a=t[8],s=t[1],r=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return n*(r*h-o*c)-i*(s*h-o*l)+a*(s*c-r*l)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],d=t[11],_=t[12],M=t[13],g=t[14],u=t[15],m=n*o-i*r,S=n*l-a*r,x=n*c-s*r,b=i*l-a*o,A=i*c-s*o,v=a*c-s*l,T=h*M-p*_,D=h*g-f*_,C=h*u-d*_,z=p*g-f*M,I=p*u-d*M,X=f*u-d*g,w=m*X-S*I+x*z+b*C-A*D+v*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/w;return t[0]=(o*X-l*I+c*z)*B,t[1]=(a*I-i*X-s*z)*B,t[2]=(M*v-g*A+u*b)*B,t[3]=(f*A-p*v-d*b)*B,t[4]=(l*C-r*X-c*D)*B,t[5]=(n*X-a*C+s*D)*B,t[6]=(g*x-_*v-u*S)*B,t[7]=(h*v-f*x+d*S)*B,t[8]=(r*I-o*C+c*T)*B,t[9]=(i*C-n*I-s*T)*B,t[10]=(_*A-M*x+u*m)*B,t[11]=(p*x-h*A-d*m)*B,t[12]=(o*D-r*z-l*T)*B,t[13]=(n*z-i*D+a*T)*B,t[14]=(M*S-_*b-g*m)*B,t[15]=(h*b-p*S+f*m)*B,this}scale(t){const n=this.elements,i=t.x,a=t.y,s=t.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){const a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,c=s+s,h=r+r,p=o+o,f=s*c,d=s*h,_=s*p,M=r*h,g=r*p,u=o*p,m=l*c,S=l*h,x=l*p,b=i.x,A=i.y,v=i.z;return a[0]=(1-(M+u))*b,a[1]=(d+x)*b,a[2]=(_-S)*b,a[3]=0,a[4]=(d-x)*A,a[5]=(1-(f+u))*A,a[6]=(g+m)*A,a[7]=0,a[8]=(_+S)*v,a[9]=(g-m)*v,a[10]=(1-(f+M))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){const a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=cr.set(a[0],a[1],a[2]).length();const o=cr.set(a[4],a[5],a[6]).length(),l=cr.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Ai.copy(this);const c=1/r,h=1/o,p=1/l;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=h,Ai.elements[5]*=h,Ai.elements[6]*=h,Ai.elements[8]*=p,Ai.elements[9]*=p,Ai.elements[10]*=p,n.setFromRotationMatrix(Ai),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,a,s,r,o=zi,l=!1){const c=this.elements,h=2*s/(n-t),p=2*s/(i-a),f=(n+t)/(n-t),d=(i+a)/(i-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===zi)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===Ol)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,a,s,r,o=zi,l=!1){const c=this.elements,h=2/(n-t),p=2/(i-a),f=-(n+t)/(n-t),d=-(i+a)/(i-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===zi)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===Ol)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};$u.prototype.isMatrix4=!0;let ye=$u;const cr=new q,Ai=new ye,dA=new q(0,0,0),pA=new q(1,1,1),Pa=new q,_c=new q,Jn=new q,Rv=new ye,Cv=new Eo;class xs{constructor(t=0,n=0,i=0,a=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],p=a[2],f=a[6],d=a[10];switch(n){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Rv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rv,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Cv.setFromEuler(this),this.setFromQuaternion(Cv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class fy{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let mA=0;const wv=new q,ur=new Eo,ua=new ye,xc=new q,Oo=new q,gA=new q,vA=new Eo,Nv=new q(1,0,0),Dv=new q(0,1,0),Lv=new q(0,0,1),Uv={type:"added"},_A={type:"removed"},fr={type:"childadded",child:null},xh={type:"childremoved",child:null};class Te extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mA++}),this.uuid=Zl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new q,n=new xs,i=new Eo,a=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ye},normalMatrix:{value:new Gt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fy,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return ur.setFromAxisAngle(t,n),this.quaternion.multiply(ur),this}rotateOnWorldAxis(t,n){return ur.setFromAxisAngle(t,n),this.quaternion.premultiply(ur),this}rotateX(t){return this.rotateOnAxis(Nv,t)}rotateY(t){return this.rotateOnAxis(Dv,t)}rotateZ(t){return this.rotateOnAxis(Lv,t)}translateOnAxis(t,n){return wv.copy(t).applyQuaternion(this.quaternion),this.position.add(wv.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Nv,t)}translateY(t){return this.translateOnAxis(Dv,t)}translateZ(t){return this.translateOnAxis(Lv,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ua.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?xc.copy(t):xc.set(t,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ua.lookAt(Oo,xc,this.up):ua.lookAt(xc,Oo,this.up),this.quaternion.setFromRotationMatrix(ua),a&&(ua.extractRotation(a.matrixWorld),ur.setFromRotationMatrix(ua),this.quaternion.premultiply(ur.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uv),fr.child=t,this.dispatchEvent(fr),fr.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(_A),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ua.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ua.multiply(t.parent.matrixWorld)),t.applyMatrix4(ua),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uv),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,gA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,vA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,i=t.y,a=t.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];s(t.shapes,p)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(n){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),p=r(t.shapes),f=r(t.skeletons),d=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=a,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Te.DEFAULT_UP=new q(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Zo extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xA={type:"move"};class Sh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const g=n.getJointPose(M,i),u=this._getHandJoint(c,M);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=n.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xA)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Zo;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const hy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ia={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function Mh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Yt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,n),this}setRGB(t,n,i,a=se.workingColorSpace){return this.r=t,this.g=n,this.b=i,se.colorSpaceToWorking(this,a),this}setHSL(t,n,i,a=se.workingColorSpace){if(t=iA(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Mh(r,s,t+1/3),this.g=Mh(r,s,t),this.b=Mh(r,s,t-1/3)}return se.colorSpaceToWorking(this,a),this}setStyle(t,n=vn){function i(s){s!==void 0&&parseFloat(s)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:It("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vn){const i=hy[t.toLowerCase()];return i!==void 0?this.setHex(i,n):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return se.workingToColorSpace(wn.copy(this),t),Math.round(re(wn.r*255,0,255))*65536+Math.round(re(wn.g*255,0,255))*256+Math.round(re(wn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=se.workingColorSpace){se.workingToColorSpace(wn.copy(this),n);const i=wn.r,a=wn.g,s=wn.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const p=r-o;switch(c=h<=.5?p/(r+o):p/(2-r-o),r){case i:l=(a-s)/p+(a<s?6:0);break;case a:l=(s-i)/p+2;break;case s:l=(i-a)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=se.workingColorSpace){return se.workingToColorSpace(wn.copy(this),n),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=vn){se.workingToColorSpace(wn.copy(this),t);const n=wn.r,i=wn.g,a=wn.b;return t!==vn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,n,i){return this.getHSL(Ia),this.setHSL(Ia.h+t,Ia.s+n,Ia.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ia),t.getHSL(Sc);const i=ph(Ia.h,Sc.h,n),a=ph(Ia.s,Sc.s,n),s=ph(Ia.l,Sc.l,n);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Yt;Yt.NAMES=hy;class c0{constructor(t,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=n,this.far=i}clone(){return new c0(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class SA extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ri=new q,fa=new q,yh=new q,ha=new q,hr=new q,dr=new q,Ov=new q,Eh=new q,Th=new q,bh=new q,Ah=new He,Rh=new He,Ch=new He;class Li{constructor(t=new q,n=new q,i=new q){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),Ri.subVectors(t,n),a.cross(Ri);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,n,i,a,s){Ri.subVectors(a,n),fa.subVectors(i,n),yh.subVectors(t,n);const r=Ri.dot(Ri),o=Ri.dot(fa),l=Ri.dot(yh),c=fa.dot(fa),h=fa.dot(yh),p=r*c-o*o;if(p===0)return s.set(0,0,0),null;const f=1/p,d=(c*l-o*h)*f,_=(r*h-o*l)*f;return s.set(1-d-_,_,d)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,ha)===null?!1:ha.x>=0&&ha.y>=0&&ha.x+ha.y<=1}static getInterpolation(t,n,i,a,s,r,o,l){return this.getBarycoord(t,n,i,a,ha)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ha.x),l.addScaledVector(r,ha.y),l.addScaledVector(o,ha.z),l)}static getInterpolatedAttribute(t,n,i,a,s,r){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,i),Ch.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(Ah,s.x),r.addScaledVector(Rh,s.y),r.addScaledVector(Ch,s.z),r}static isFrontFacing(t,n,i,a){return Ri.subVectors(i,n),fa.subVectors(t,n),Ri.cross(fa).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),Ri.cross(fa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Li.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,s){return Li.getInterpolation(t,this.a,this.b,this.c,n,i,a,s)}containsPoint(t){return Li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,a=this.b,s=this.c;let r,o;hr.subVectors(a,i),dr.subVectors(s,i),Eh.subVectors(t,i);const l=hr.dot(Eh),c=dr.dot(Eh);if(l<=0&&c<=0)return n.copy(i);Th.subVectors(t,a);const h=hr.dot(Th),p=dr.dot(Th);if(h>=0&&p<=h)return n.copy(a);const f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),n.copy(i).addScaledVector(hr,r);bh.subVectors(t,s);const d=hr.dot(bh),_=dr.dot(bh);if(_>=0&&d<=_)return n.copy(s);const M=d*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(dr,o);const g=h*_-d*p;if(g<=0&&p-h>=0&&d-_>=0)return Ov.subVectors(s,a),o=(p-h)/(p-h+(d-_)),n.copy(a).addScaledVector(Ov,o);const u=1/(g+M+f);return r=M*u,o=f*u,n.copy(i).addScaledVector(hr,r).addScaledVector(dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class sr{constructor(t=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Ci.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Ci.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Ci.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Ci):Ci.fromBufferAttribute(s,r),Ci.applyMatrix4(t.matrixWorld),this.expandByPoint(Ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mc.copy(i.boundingBox)),Mc.applyMatrix4(t.matrixWorld),this.union(Mc)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ci),Ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zo),yc.subVectors(this.max,zo),pr.subVectors(t.a,zo),mr.subVectors(t.b,zo),gr.subVectors(t.c,zo),Ba.subVectors(mr,pr),Fa.subVectors(gr,mr),Rs.subVectors(pr,gr);let n=[0,-Ba.z,Ba.y,0,-Fa.z,Fa.y,0,-Rs.z,Rs.y,Ba.z,0,-Ba.x,Fa.z,0,-Fa.x,Rs.z,0,-Rs.x,-Ba.y,Ba.x,0,-Fa.y,Fa.x,0,-Rs.y,Rs.x,0];return!wh(n,pr,mr,gr,yc)||(n=[1,0,0,0,1,0,0,0,1],!wh(n,pr,mr,gr,yc))?!1:(Ec.crossVectors(Ba,Fa),n=[Ec.x,Ec.y,Ec.z],wh(n,pr,mr,gr,yc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const da=[new q,new q,new q,new q,new q,new q,new q,new q],Ci=new q,Mc=new sr,pr=new q,mr=new q,gr=new q,Ba=new q,Fa=new q,Rs=new q,zo=new q,yc=new q,Ec=new q,Cs=new q;function wh(e,t,n,i,a){for(let s=0,r=e.length-3;s<=r;s+=3){Cs.fromArray(e,s);const o=a.x*Math.abs(Cs.x)+a.y*Math.abs(Cs.y)+a.z*Math.abs(Cs.z),l=t.dot(Cs),c=n.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ze=new q,Tc=new ae;let MA=0;class hs extends ar{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MA++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=jb,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?o0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=n.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Tc.fromBufferAttribute(this,n),Tc.applyMatrix3(t),this.setXY(n,Tc.x,Tc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ze.fromBufferAttribute(this,n),Ze.applyMatrix3(t),this.setXYZ(n,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ze.fromBufferAttribute(this,n),Ze.applyMatrix4(t),this.setXYZ(n,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ze.fromBufferAttribute(this,n),Ze.applyNormalMatrix(t),this.setXYZ(n,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ze.fromBufferAttribute(this,n),Ze.transformDirection(t),this.setXYZ(n,Ze.x,Ze.y,Ze.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,n,i,a,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):sA(t,this.array)}_normalize(t){const n=this._normalizationScale;return n!==void 0?Math.round(t*n):rA(t,this.array)}}class dy extends hs{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class py extends hs{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class qe extends hs{constructor(t,n,i){super(new Float32Array(t),n,i)}}const yA=new sr,Po=new q,Nh=new q;class To{constructor(t=new q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):yA.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);const n=Po.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Po,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(Nh)),this.expandByPoint(Po.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let EA=0;const hi=new ye,Dh=new Te,vr=new q,jn=new sr,Io=new sr,on=new q;class Ei extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EA++}),this.uuid=Zl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($b(t)?py:dy)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Gt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,n,i){return hi.makeTranslation(t,n,i),this.applyMatrix4(hi),this}scale(t,n,i){return hi.makeScale(t,n,i),this.applyMatrix4(hi),this}lookAt(t){return Dh.lookAt(t),Dh.updateMatrix(),this.applyMatrix4(Dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new qe(i,3))}else{const i=Math.min(t.length,n.count);for(let a=0;a<i;a++){const s=t[a];n.setXYZ(a,s.x,s.y,s.z||0)}t.length>n.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){const o=n[s];Io.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(jn.min,Io.min),jn.expandByPoint(on),on.addVectors(jn.max,Io.max),jn.expandByPoint(on)):(jn.expandByPoint(Io.min),jn.expandByPoint(Io.max))}jn.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)on.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared(on));if(n)for(let s=0,r=n.length;s<r;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)on.fromBufferAttribute(o,c),l&&(vr.fromBufferAttribute(t,c),on.add(vr)),a=Math.max(a,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new hs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new q,l[D]=new q;const h=new q,p=new q,f=new q,d=new ae,_=new ae,M=new ae,g=new q,u=new q;function m(D,C,z){c[D]=c[C]=c[z]=1,h.fromBufferAttribute(i,D),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,z),d.fromBufferAttribute(s,D),_.fromBufferAttribute(s,C),M.fromBufferAttribute(s,z),p.sub(h),f.sub(h),_.sub(d),M.sub(d);const I=1/(_.x*M.y-M.x*_.y);isFinite(I)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(I),u.copy(f).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(I),o[D].add(g),o[C].add(g),o[z].add(g),l[D].add(u),l[C].add(u),l[z].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,C=S.length;D<C;++D){const z=S[D],I=z.start,X=z.count;for(let w=I,B=I+X;w<B;w+=3)m(t.getX(w+0),t.getX(w+1),t.getX(w+2))}const x=new q,b=new q,A=new q,v=new q;function T(D){A.fromBufferAttribute(a,D),v.copy(A);const C=o[D];x.copy(C),x.sub(A.multiplyScalar(A.dot(C))).normalize(),b.crossVectors(v,C);const I=b.dot(l[D])<0?-1:1;r.setXYZW(D,x.x,x.y,x.z,I)}for(let D=0,C=i.count;D<C;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new hs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const a=new q,s=new q,r=new q,o=new q,l=new q,c=new q,h=new q,p=new q;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);a.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=n.count;f<d;f+=3)a.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),h.subVectors(r,s),p.subVectors(a,s),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)on.fromBufferAttribute(t,n),on.normalize(),t.setXYZ(n,on.x,on.y,on.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h);let d=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*h;for(let u=0;u<h;u++)f[_++]=c[d++]}return new hs(f,h,p)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Ei,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){const f=c[h],d=t(f,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){const d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const a=t.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(n))}const s=t.morphAttributes;for(const c in s){const h=[],p=s[c];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lh=new q,TA=new q,bA=new Gt;class Wa{constructor(t=new q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,a){return this.normal.set(t,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const a=Lh.subVectors(i,n).cross(TA.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){const a=t.delta(Lh),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(a,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||bA.getNormalMatrix(t),a=this.coplanarPoint(Lh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let AA=0;class bo extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AA++}),this.uuid=Zl(),this.name="",this.type="Material",this.blending=hl,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=XM,this.blendDst=WM,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hh,this.stencilZFail=hh,this.stencilZPass=hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){It(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){It(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(n){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Wa().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const pa=new q,Uh=new q,bc=new q,Ac=new q;class my{constructor(t=new q,n=new q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pa)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=pa.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(pa.copy(this.origin).addScaledVector(this.direction,n),pa.distanceToSquared(t))}distanceSqToSegment(t,n,i,a){Uh.copy(t).add(n).multiplyScalar(.5),bc.copy(n).sub(t).normalize(),Ac.copy(this.origin).sub(Uh);const s=t.distanceTo(n)*.5,r=-this.direction.dot(bc),o=Ac.dot(this.direction),l=-Ac.dot(bc),c=Ac.lengthSq(),h=Math.abs(1-r*r);let p,f,d,_;if(h>0)if(p=r*l-o,f=r*o-l,_=s*h,p>=0)if(f>=-_)if(f<=_){const M=1/h;p*=M,f*=M,d=p*(p+r*f+2*o)+f*(r*p+f+2*l)+c}else f=s,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;else f=-s,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;else f<=-_?(p=Math.max(0,-(-r*s+o)),f=p>0?-s:Math.min(Math.max(-s,-l),s),d=-p*p+f*(f+2*l)+c):f<=_?(p=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(p=Math.max(0,-(r*s+o)),f=p>0?s:Math.min(Math.max(-s,-l),s),d=-p*p+f*(f+2*l)+c);else f=r>0?-s:s,p=Math.max(0,-(r*f+o)),d=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(Uh).addScaledVector(bc,f),d}intersectSphere(t,n){if(t.radius<0)return null;pa.subVectors(t.center,this.origin);const i=pa.dot(this.direction),a=pa.dot(pa)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,a,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,a=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,a=(t.min.x-f.x)*c),h>=0?(s=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(s=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(t){return this.intersectBox(t,pa)!==null}intersectTriangle(t,n,i,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-r.x,f=t.y-r.y,d=t.z-r.z,_=n.x-r.x,M=n.y-r.y,g=n.z-r.z,u=i.x-r.x,m=i.y-r.y,S=i.z-r.z,x=Math.abs(l),b=Math.abs(c),A=Math.abs(h);let v,T,D,C,z,I,X,w,B,L,U,Y;if(x>=b&&x>=A?(D=l,I=p,B=_,Y=u,l>=0?(v=c,T=h,C=f,z=d,X=M,w=g,L=m,U=S):(v=h,T=c,C=d,z=f,X=g,w=M,L=S,U=m)):b>=A?(D=c,I=f,B=M,Y=m,c>=0?(v=h,T=l,C=d,z=p,X=g,w=_,L=S,U=u):(v=l,T=h,C=p,z=d,X=_,w=g,L=u,U=S)):(D=h,I=d,B=g,Y=S,h>=0?(v=l,T=c,C=p,z=f,X=_,w=M,L=u,U=m):(v=c,T=l,C=f,z=p,X=M,w=_,L=m,U=u)),D===0)return null;const G=v/D,K=T/D,at=1/D,Mt=C-G*I,zt=z-K*I,Q=X-G*B,tt=w-K*B,st=L-G*Y,bt=U-K*Y,rt=st*tt-bt*Q,At=Mt*bt-zt*st,Ht=Q*zt-tt*Mt;if(a){if(rt<0||At<0||Ht<0)return null}else if((rt<0||At<0||Ht<0)&&(rt>0||At>0||Ht>0))return null;const F=rt+At+Ht;if(F===0)return null;const ct=at*(rt*I+At*B+Ht*Y);return(F>0?ct<0:ct>0)?null:this.at(ct/F,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Hp extends bo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=qM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const zv=new ye,ws=new my,Rc=new To,Pv=new q,Cc=new q,wc=new q,Nc=new q,Oh=new q,Dc=new q,Iv=new q,Lc=new q;class Pe extends Te{constructor(t=new Ei,n=new Hp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){Dc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],p=s[l];h!==0&&(Oh.fromBufferAttribute(p,t),r?Dc.addScaledVector(Oh,h):Dc.addScaledVector(Oh.sub(n),h))}n.add(Dc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),ws.copy(t.ray).recast(t.near),!(Rc.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Rc,Pv)===null||ws.origin.distanceToSquared(Pv)>(t.far-t.near)**2))&&(zv.copy(s).invert(),ws.copy(t.ray).applyMatrix4(zv),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ws)))}_computeIntersections(t,n,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=f.length;_<M;_++){const g=f[_],u=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,b=S;x<b;x+=3){const A=o.getX(x),v=o.getX(x+1),T=o.getX(x+2);a=Uc(this,u,t,i,c,h,p,A,v,T),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=_,u=M;g<u;g+=3){const m=o.getX(g),S=o.getX(g+1),x=o.getX(g+2);a=Uc(this,r,t,i,c,h,p,m,S,x),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=f.length;_<M;_++){const g=f[_],u=r[g.materialIndex],m=Math.max(g.start,d.start),S=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,b=S;x<b;x+=3){const A=x,v=x+1,T=x+2;a=Uc(this,u,t,i,c,h,p,A,v,T),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=_,u=M;g<u;g+=3){const m=g,S=g+1,x=g+2;a=Uc(this,r,t,i,c,h,p,m,S,x),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}}}function RA(e,t,n,i,a,s,r,o){let l;if(t.side===Zn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===Qs,o),l===null)return null;Lc.copy(o),Lc.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(Lc);return c<n.near||c>n.far?null:{distance:c,point:Lc.clone(),object:e}}function Uc(e,t,n,i,a,s,r,o,l,c){e.getVertexPosition(o,Cc),e.getVertexPosition(l,wc),e.getVertexPosition(c,Nc);const h=RA(e,t,n,i,Cc,wc,Nc,Iv);if(h){const p=new q;Li.getBarycoord(Iv,Cc,wc,Nc,p),a&&(h.uv=Li.getInterpolatedAttribute(a,o,l,c,p,new ae)),s&&(h.uv1=Li.getInterpolatedAttribute(s,o,l,c,p,new ae)),r&&(h.normal=Li.getInterpolatedAttribute(r,o,l,c,p,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new q,materialIndex:0};Li.getNormal(Cc,wc,Nc,f.normal),h.face=f,h.barycoord=p}return h}class gy extends Dn{constructor(t=null,n=1,i=1,a,s,r,o,l,c=Mn,h=Mn,p,f){super(null,r,o,l,c,h,a,s,p,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bv extends hs{constructor(t,n,i,a=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _r=new ye,Fv=new ye,Oc=[],Hv=new sr,CA=new ye,Bo=new Pe,Fo=new To;class Gv extends Pe{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Bv(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,CA)}computeBoundingBox(){const t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new sr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_r),Hv.copy(t.boundingBox).applyMatrix4(_r),this.boundingBox.union(Hv)}computeBoundingSphere(){const t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new To),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,_r),Fo.copy(t.boundingSphere).applyMatrix4(_r),this.boundingSphere.union(Fo)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){const i=n.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(t,n){const i=this.matrixWorld,a=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(i),t.ray.intersectsSphere(Fo)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,_r),Fv.multiplyMatrices(i,_r),Bo.matrixWorld=Fv,Bo.raycast(t,Oc);for(let r=0,o=Oc.length;r<o;r++){const l=Oc[r];l.instanceId=s,l.object=this,n.push(l)}Oc.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Bv(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){const i=n.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new gy(new Float32Array(a*this.count),a,this.count,i0,Oi));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*t;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ns=new To,wA=new ae(.5,.5),zc=new q;class zl{constructor(t=new Wa,n=new Wa,i=new Wa,a=new Wa,s=new Wa,r=new Wa){this.planes=[t,n,i,a,s,r]}set(t,n,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=zi,i=!1){const a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],p=s[5],f=s[6],d=s[7],_=s[8],M=s[9],g=s[10],u=s[11],m=s[12],S=s[13],x=s[14],b=s[15];if(a[0].setComponents(c-r,d-h,u-_,b-m).normalize(),a[1].setComponents(c+r,d+h,u+_,b+m).normalize(),a[2].setComponents(c+o,d+p,u+M,b+S).normalize(),a[3].setComponents(c-o,d-p,u-M,b-S).normalize(),i)a[4].setComponents(l,f,g,x).normalize(),a[5].setComponents(c-l,d-f,u-g,b-x).normalize();else if(a[4].setComponents(c-l,d-f,u-g,b-x).normalize(),n===zi)a[5].setComponents(c+l,d+f,u+g,b+x).normalize();else if(n===Ol)a[5].setComponents(l,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ns.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){Ns.center.set(0,0,0);const n=wA.distanceTo(t.center);return Ns.radius=.7071067811865476+n,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){const n=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(zc.x=a.normal.x>0?t.max.x:t.min.x,zc.y=a.normal.y>0?t.max.y:t.min.y,zc.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(zc)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Vv=new ye;class u0{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){const n=t.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];Vv.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new zl),i[a].setFromProjectionMatrix(Vv,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const n=this._frustums,i=t._frustums;for(let a=0;a<t._count;a++)n[a]===void 0&&(n[a]=new zl),n[a].copy(i[a]);return this._count=t._count,this}clone(){return new u0().copy(this)}}class vy extends bo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Qu=new q,Ju=new q,kv=new ye,Ho=new my,Pc=new To,zh=new q,Xv=new q;class NA extends Te{constructor(t=new Ei,n=new vy){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)Qu.fromBufferAttribute(n,a-1),Ju.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=Qu.distanceTo(Ju);t.setAttribute("lineDistance",new qe(i,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){const i=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(a),Pc.radius+=s,t.ray.intersectsSphere(Pc)===!1)return;kv.copy(a).invert(),Ho.copy(t.ray).applyMatrix4(kv);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let M=d,g=_-1;M<g;M+=c){const u=h.getX(M),m=h.getX(M+1),S=Ic(this,t,Ho,l,u,m,M);S&&n.push(S)}if(this.isLineLoop){const M=h.getX(_-1),g=h.getX(d),u=Ic(this,t,Ho,l,M,g,_-1);u&&n.push(u)}}else{const d=Math.max(0,r.start),_=Math.min(f.count,r.start+r.count);for(let M=d,g=_-1;M<g;M+=c){const u=Ic(this,t,Ho,l,M,M+1,M);u&&n.push(u)}if(this.isLineLoop){const M=Ic(this,t,Ho,l,_-1,d,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ic(e,t,n,i,a,s,r){const o=e.geometry.attributes.position;if(Qu.fromBufferAttribute(o,a),Ju.fromBufferAttribute(o,s),n.distanceSqToSegment(Qu,Ju,zh,Xv)>i)return;zh.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:Xv.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}const Wv=new q,qv=new q;class DA extends NA{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)Wv.fromBufferAttribute(n,a),qv.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+Wv.distanceTo(qv);t.setAttribute("lineDistance",new qe(i,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _y extends Dn{constructor(t=[],n=uo,i,a,s,r,o,l,c,h){super(t,n,i,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yf extends Dn{constructor(t,n,i,a,s,r,o,l,c){super(t,n,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ho extends Dn{constructor(t,n,i=ia,a,s,r,o=Mn,l=Mn,c,h=_s,p=1){if(h!==_s&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:n,depth:p};super(f,a,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new l0(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}}class xy extends ho{constructor(t,n=ia,i=uo,a,s,r=Mn,o=Mn,l,c=_s){const h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,n,i,a,s,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Sy extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class vi extends Ei{constructor(t=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],p=[];let f=0,d=0;_("z","y","x",-1,-1,i,n,t,r,s,0),_("z","y","x",1,-1,i,n,-t,r,s,1),_("x","z","y",1,1,t,i,n,a,r,2),_("x","z","y",1,-1,t,i,-n,a,r,3),_("x","y","z",1,-1,t,n,i,a,s,4),_("x","y","z",-1,-1,t,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(h,3)),this.setAttribute("uv",new qe(p,2));function _(M,g,u,m,S,x,b,A,v,T,D){const C=x/v,z=b/T,I=x/2,X=b/2,w=A/2,B=v+1,L=T+1;let U=0,Y=0;const G=new q;for(let K=0;K<L;K++){const at=K*z-X;for(let Mt=0;Mt<B;Mt++){const zt=Mt*C-I;G[M]=zt*m,G[g]=at*S,G[u]=w,c.push(G.x,G.y,G.z),G[M]=0,G[g]=0,G[u]=A>0?1:-1,h.push(G.x,G.y,G.z),p.push(Mt/v),p.push(1-K/T),U+=1}}for(let K=0;K<T;K++)for(let at=0;at<v;at++){const Mt=f+at+B*K,zt=f+at+B*(K+1),Q=f+(at+1)+B*(K+1),tt=f+(at+1)+B*K;l.push(Mt,zt,tt),l.push(zt,Q,tt),Y+=6}o.addGroup(d,Y,D),d+=Y,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Qr extends Ei{constructor(t=1,n=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const h=[],p=[],f=[],d=[];let _=0;const M=[],g=i/2;let u=0;m(),r===!1&&(t>0&&S(!0),n>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new qe(p,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function m(){const x=new q,b=new q;let A=0;const v=(n-t)/i;for(let T=0;T<=s;T++){const D=[],C=T/s,z=C*(n-t)+t;for(let I=0;I<=a;I++){const X=I/a,w=X*l+o,B=Math.sin(w),L=Math.cos(w);b.x=z*B,b.y=-C*i+g,b.z=z*L,p.push(b.x,b.y,b.z),x.set(B,v,L).normalize(),f.push(x.x,x.y,x.z),d.push(X,1-C),D.push(_++)}M.push(D)}for(let T=0;T<a;T++)for(let D=0;D<s;D++){const C=M[D][T],z=M[D+1][T],I=M[D+1][T+1],X=M[D][T+1];(t>0||D!==0)&&(h.push(C,z,X),A+=3),(n>0||D!==s-1)&&(h.push(z,I,X),A+=3)}c.addGroup(u,A,0),u+=A}function S(x){const b=_,A=new ae,v=new q;let T=0;const D=x===!0?t:n,C=x===!0?1:-1;for(let I=1;I<=a;I++)p.push(0,g*C,0),f.push(0,C,0),d.push(.5,.5),_++;const z=_;for(let I=0;I<=a;I++){const w=I/a*l+o,B=Math.cos(w),L=Math.sin(w);v.x=D*L,v.y=g*C,v.z=D*B,p.push(v.x,v.y,v.z),f.push(0,C,0),A.x=B*.5+.5,A.y=L*.5*C+.5,d.push(A.x,A.y),_++}for(let I=0;I<a;I++){const X=b+I,w=z+I;x===!0?h.push(w,w+1,X):h.push(w+1,w,X),T+=3}c.addGroup(u,T,x===!0?1:2),u+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qr(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ya extends Ei{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};const s=t/2,r=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,p=t/o,f=n/l,d=[],_=[],M=[],g=[];for(let u=0;u<h;u++){const m=u*f-r;for(let S=0;S<c;S++){const x=S*p-s;_.push(x,-m,0),M.push(0,0,1),g.push(S/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<o;m++){const S=m+c*u,x=m+c*(u+1),b=m+1+c*(u+1),A=m+1+c*u;d.push(S,x,A),d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(M,3)),this.setAttribute("uv",new qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.width,t.height,t.widthSegments,t.heightSegments)}}class f0 extends Ei{constructor(t=.5,n=1,i=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:a,thetaStart:s,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);const o=[],l=[],c=[],h=[];let p=t;const f=(n-t)/a,d=new q,_=new ae;for(let M=0;M<=a;M++){for(let g=0;g<=i;g++){const u=s+g/i*r;d.x=p*Math.cos(u),d.y=p*Math.sin(u),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/n+1)/2,_.y=(d.y/n+1)/2,h.push(_.x,_.y)}p+=f}for(let M=0;M<a;M++){const g=M*(i+1);for(let u=0;u<i;u++){const m=u+g,S=m,x=m+i+1,b=m+i+2,A=m+1;o.push(S,x,A),o.push(x,b,A)}}this.setIndex(o),this.setAttribute("position",new qe(l,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new f0(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ef extends Ei{constructor(t=1,n=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],p=new q,f=new q,d=[],_=[],M=[],g=[];for(let u=0;u<=i;u++){const m=[],S=u/i,x=r+S*o,b=t*Math.cos(x),A=Math.sqrt(t*t-b*b);let v=0;u===0&&r===0?v=.5/n:u===i&&l===Math.PI&&(v=-.5/n);for(let T=0;T<=n;T++){const D=T/n,C=a+D*s;p.x=-A*Math.cos(C),p.y=b,p.z=A*Math.sin(C),_.push(p.x,p.y,p.z),f.copy(p).normalize(),M.push(f.x,f.y,f.z),g.push(D+v,1-S),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){const S=h[u][m+1],x=h[u][m],b=h[u+1][m],A=h[u+1][m+1];(u!==0||r>0)&&d.push(S,x,A),(u!==i-1||l<Math.PI)&&d.push(x,b,A)}this.setIndex(d),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(M,3)),this.setAttribute("uv",new qe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ef(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function po(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const a=e[n][i];if(Yv(a))a.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone();else if(Array.isArray(a))if(Yv(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();t[n][i]=s}else t[n][i]=a.slice();else t[n][i]=a}}return t}function Pn(e){const t={};for(let n=0;n<e.length;n++){const i=po(e[n]);for(const a in i)t[a]=i[a]}return t}function Yv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function LA(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function My(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const UA={clone:po,merge:Pn};var OA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class js extends bo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OA,this.fragmentShader=zA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=LA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(const i in t.uniforms){const a=t.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(a.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(a.value);break;case"v3":this.uniforms[i].value=new q().fromArray(a.value);break;case"v4":this.uniforms[i].value=new He().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(a.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class PA extends js{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xe extends bo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bp,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class IA extends bo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class BA extends bo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class h0 extends Te{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class FA extends h0{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){const n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}}const Ph=new ye,Zv=new q,Kv=new q;class HA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zl,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera;Zv.setFromMatrixPosition(t.matrixWorld),n.position.copy(Zv),Kv.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Kv),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,a){Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;t.coordinateSystem===Ol||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Ph)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Bc=new q,Fc=new Eo,Gi=new q;class yy extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Bc,Fc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Fc,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Bc,Fc,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,Fc,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ha=new q,Qv=new ae,Jv=new ae;class Di extends yy{constructor(t=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Fp*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fp*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z)}getViewSize(t,n){return this.getViewBounds(t,Qv,Jv),n.subVectors(Jv,Qv)}setViewOffset(t,n,i,a,s,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(dh*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ey extends yy{constructor(t=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class GA extends HA{constructor(){super(new Ey(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jv extends h0{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new GA}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class VA extends h0{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const xr=-90,Sr=1;class Gp extends Te{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Di(xr,Sr,t,n);a.layers=this.layers,this.add(a);const s=new Di(xr,Sr,t,n);s.layers=this.layers,this.add(s);const r=new Di(xr,Sr,t,n);r.layers=this.layers,this.add(r);const o=new Di(xr,Sr,t,n);o.layers=this.layers,this.add(o);const l=new Di(xr,Sr,t,n);l.layers=this.layers,this.add(l);const c=new Di(xr,Sr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,o,l]=n;for(const c of n)this.remove(c);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ol)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(i,1,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(p,f,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class kA extends Di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}function $v(e,t,n,i){const a=XA(i);switch(n){case ay:return e*t;case i0:return e*t/a.components*a.byteLength;case a0:return e*t/a.components*a.byteLength;case Js:return e*t*2/a.components*a.byteLength;case s0:return e*t*2/a.components*a.byteLength;case sy:return e*t*3/a.components*a.byteLength;case ji:return e*t*4/a.components*a.byteLength;case r0:return e*t*4/a.components*a.byteLength;case cu:case uu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fu:case hu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cp:case fp:return Math.max(e,16)*Math.max(t,8)/4;case lp:case up:return Math.max(e,8)*Math.max(t,8)/2;case hp:case dp:case mp:case gp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pp:case Wu:case vp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _p:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Sp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ep:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Tp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ap:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Rp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Cp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Np:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Dp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Lp:case Up:case Op:return Math.ceil(e/4)*Math.ceil(t/4)*16;case zp:case Pp:return Math.ceil(e/4)*Math.ceil(t/4)*8;case qu:case Ip:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function XA(e){switch(e){case ii:case ty:return{byteLength:1,components:1};case Ul:case ey:case aa:return{byteLength:2,components:1};case e0:case n0:return{byteLength:2,components:4};case ia:case t0:case Oi:return{byteLength:4,components:1};case ny:case iy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jm}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ty(){let e=null,t=!1,n=null,i=null;function a(s,r){i=e.requestAnimationFrame(a),n(s,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function WA(e){const t=new WeakMap;function n(o,l){const c=o.array,h=o.usage,p=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){const h=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,h);else{p.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<p.length;d++){const _=p[f],M=p[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,p[f]=M)}p.length=f+1;for(let d=0,_=p.length;d<_;d++){const M=p[d];e.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var qA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YA=`#ifdef USE_ALPHAHASH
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
#endif`,ZA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jA=`#ifdef USE_AOMAP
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
#endif`,$A=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tR=`#ifdef USE_BATCHING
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
#endif`,eR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,aR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sR=`#ifdef USE_IRIDESCENCE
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
#endif`,rR=`#ifdef USE_BUMPMAP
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
#endif`,oR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mR=`#define PI 3.141592653589793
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
} // validated`,gR=`vec3 transformedNormal = objectNormal;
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
#endif`,vR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_R=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,SR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,MR="gl_FragColor = linearToOutputTexel( gl_FragColor );",yR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ER=`#ifdef USE_ENVMAP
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
#endif`,TR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bR=`#ifdef USE_ENVMAP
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
#endif`,AR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RR=`#ifdef USE_ENVMAP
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
#endif`,CR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LR=`#ifdef USE_GRADIENTMAP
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
}`,UR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,PR=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,IR=`#ifdef USE_ENVMAP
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
#endif`,BR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,FR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,HR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,GR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,VR=`PhysicalMaterial material;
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
#endif`,kR=`uniform sampler2D dfgLUT;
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
}`,XR=`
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
#endif`,WR=`#if defined( RE_IndirectDiffuse )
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
#endif`,qR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,YR=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ZR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,KR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$R=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e2=`#if defined( USE_POINTS_UV )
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
#endif`,n2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s2=`#if defined( USE_MORPHCOLORS )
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
#endif`,r2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o2=`#ifdef USE_MORPHTARGETS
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
#endif`,l2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p2=`#ifdef USE_NORMALMAP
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
#endif`,m2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N2=`float getShadowMask() {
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
}`,D2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L2=`#ifdef USE_SKINNING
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
#endif`,U2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O2=`#ifdef USE_SKINNING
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
#endif`,z2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F2=`#ifdef USE_TRANSMISSION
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
#endif`,H2=`#ifdef USE_TRANSMISSION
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q2=`uniform sampler2D t2D;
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
}`,Y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z2=`uniform float backgroundBlurriness;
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
}`,K2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J2=`#include <common>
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
}`,j2=`#if DEPTH_PACKING == 3200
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
}`,$2=`#define DISTANCE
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
}`,t3=`#define DISTANCE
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
}`,e3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i3=`uniform float scale;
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
}`,a3=`uniform vec3 diffuse;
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
}`,s3=`#include <common>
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
}`,r3=`uniform vec3 diffuse;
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
}`,o3=`#define LAMBERT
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
}`,l3=`#define LAMBERT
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
}`,c3=`#define MATCAP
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
}`,u3=`#define MATCAP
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
}`,f3=`#define NORMAL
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
}`,h3=`#define NORMAL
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
}`,d3=`#define PHONG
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
}`,p3=`#define PHONG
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
}`,m3=`#define STANDARD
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
}`,g3=`#define STANDARD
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
}`,v3=`#define TOON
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
}`,_3=`#define TOON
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
}`,x3=`uniform float size;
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
}`,S3=`uniform vec3 diffuse;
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
}`,M3=`#include <common>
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
}`,y3=`uniform vec3 color;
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
}`,E3=`uniform float rotation;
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
}`,T3=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:qA,alphahash_pars_fragment:YA,alphamap_fragment:ZA,alphamap_pars_fragment:KA,alphatest_fragment:QA,alphatest_pars_fragment:JA,aomap_fragment:jA,aomap_pars_fragment:$A,batching_pars_vertex:tR,batching_vertex:eR,begin_vertex:nR,beginnormal_vertex:iR,bsdfs:aR,iridescence_fragment:sR,bumpmap_pars_fragment:rR,clipping_planes_fragment:oR,clipping_planes_pars_fragment:lR,clipping_planes_pars_vertex:cR,clipping_planes_vertex:uR,color_fragment:fR,color_pars_fragment:hR,color_pars_vertex:dR,color_vertex:pR,common:mR,defaultnormal_vertex:gR,displacementmap_pars_vertex:vR,displacementmap_vertex:_R,emissivemap_fragment:xR,emissivemap_pars_fragment:SR,colorspace_fragment:MR,colorspace_pars_fragment:yR,envmap_fragment:ER,envmap_common_pars_fragment:TR,envmap_pars_fragment:bR,envmap_pars_vertex:AR,envmap_physical_pars_fragment:IR,envmap_vertex:RR,fog_vertex:CR,fog_pars_vertex:wR,fog_fragment:NR,fog_pars_fragment:DR,gradientmap_pars_fragment:LR,lightmap_pars_fragment:UR,lights_lambert_fragment:OR,lights_lambert_pars_fragment:zR,lights_pars_begin:PR,lights_toon_fragment:BR,lights_toon_pars_fragment:FR,lights_phong_fragment:HR,lights_phong_pars_fragment:GR,lights_physical_fragment:VR,lights_physical_pars_fragment:kR,lights_fragment_begin:XR,lights_fragment_maps:WR,lights_fragment_end:qR,lightprobes_pars_fragment:YR,logdepthbuf_fragment:ZR,logdepthbuf_pars_fragment:KR,logdepthbuf_pars_vertex:QR,logdepthbuf_vertex:JR,map_fragment:jR,map_pars_fragment:$R,map_particle_fragment:t2,map_particle_pars_fragment:e2,metalnessmap_fragment:n2,metalnessmap_pars_fragment:i2,morphinstance_vertex:a2,morphcolor_vertex:s2,morphnormal_vertex:r2,morphtarget_pars_vertex:o2,morphtarget_vertex:l2,normal_fragment_begin:c2,normal_fragment_maps:u2,normal_pars_fragment:f2,normal_pars_vertex:h2,normal_vertex:d2,normalmap_pars_fragment:p2,clearcoat_normal_fragment_begin:m2,clearcoat_normal_fragment_maps:g2,clearcoat_pars_fragment:v2,iridescence_pars_fragment:_2,opaque_fragment:x2,packing:S2,premultiplied_alpha_fragment:M2,project_vertex:y2,dithering_fragment:E2,dithering_pars_fragment:T2,roughnessmap_fragment:b2,roughnessmap_pars_fragment:A2,shadowmap_pars_fragment:R2,shadowmap_pars_vertex:C2,shadowmap_vertex:w2,shadowmask_pars_fragment:N2,skinbase_vertex:D2,skinning_pars_vertex:L2,skinning_vertex:U2,skinnormal_vertex:O2,specularmap_fragment:z2,specularmap_pars_fragment:P2,tonemapping_fragment:I2,tonemapping_pars_fragment:B2,transmission_fragment:F2,transmission_pars_fragment:H2,uv_pars_fragment:G2,uv_pars_vertex:V2,uv_vertex:k2,worldpos_vertex:X2,background_vert:W2,background_frag:q2,backgroundCube_vert:Y2,backgroundCube_frag:Z2,cube_vert:K2,cube_frag:Q2,depth_vert:J2,depth_frag:j2,distance_vert:$2,distance_frag:t3,equirect_vert:e3,equirect_frag:n3,linedashed_vert:i3,linedashed_frag:a3,meshbasic_vert:s3,meshbasic_frag:r3,meshlambert_vert:o3,meshlambert_frag:l3,meshmatcap_vert:c3,meshmatcap_frag:u3,meshnormal_vert:f3,meshnormal_frag:h3,meshphong_vert:d3,meshphong_frag:p3,meshphysical_vert:m3,meshphysical_frag:g3,meshtoon_vert:v3,meshtoon_frag:_3,points_vert:x3,points_frag:S3,shadow_vert:M3,shadow_frag:y3,sprite_vert:E3,sprite_frag:T3},Et={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Wi={basic:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Pn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Pn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Pn([Et.points,Et.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Pn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Pn([Et.common,Et.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Pn([Et.sprite,Et.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Pn([Et.common,Et.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Pn([Et.lights,Et.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Wi.physical={uniforms:Pn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Hc={r:0,b:0,g:0},b3=new ye,by=new Gt;by.set(-1,0,0,0,1,0,0,0,1);function A3(e,t,n,i,a,s){const r=new Yt(0);let o=a===!0?0:1,l,c,h=null,p=0,f=null;function d(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const x=m.backgroundBlurriness>0;S=t.get(S,x)}return S}function _(m){let S=!1;const x=d(m);x===null?g(r,o):x&&x.isColor&&(g(x,1),S=!0);const b=e.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,S){const x=d(S);x&&x.isCubeTexture?(c===void 0&&(c=new Pe(new vi(1,1,1),new js({name:"BackgroundCubeMaterial",uniforms:po(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b3.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(by),c.material.toneMapped=se.getTransfer(x.colorSpace)!==ge,(h!==x||p!==x.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,f=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Pe(new ya(2,2),new js({name:"BackgroundMaterial",uniforms:po(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=se.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,S){m.getRGB(Hc,My(e)),n.buffers.color.setClear(Hc.r,Hc.g,Hc.b,S,s)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,S=1){r.set(m),o=S,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:_,addToRenderList:M,dispose:u}}function R3(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=f(null);let s=a,r=!1;function o(z,I,X,w,B){let L=!1;const U=p(z,w,X,I);s!==U&&(s=U,c(s.object)),L=d(z,w,X,B),L&&_(z,w,X,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,x(z,I,X,w),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function c(z){return e.bindVertexArray(z)}function h(z){return e.deleteVertexArray(z)}function p(z,I,X,w){const B=w.wireframe===!0;let L=i[I.id];L===void 0&&(L={},i[I.id]=L);const U=z.isInstancedMesh===!0?z.id:0;let Y=L[U];Y===void 0&&(Y={},L[U]=Y);let G=Y[X.id];G===void 0&&(G={},Y[X.id]=G);let K=G[B];return K===void 0&&(K=f(l()),G[B]=K),K}function f(z){const I=[],X=[],w=[];for(let B=0;B<n;B++)I[B]=0,X[B]=0,w[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:X,attributeDivisors:w,object:z,attributes:{},index:null}}function d(z,I,X,w){const B=s.attributes,L=I.attributes;let U=0;const Y=X.getAttributes();for(const G in Y)if(Y[G].location>=0){const at=B[G];let Mt=L[G];if(Mt===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(Mt=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(Mt=z.instanceColor)),at===void 0||at.attribute!==Mt||Mt&&at.data!==Mt.data)return!0;U++}return s.attributesNum!==U||s.index!==w}function _(z,I,X,w){const B={},L=I.attributes;let U=0;const Y=X.getAttributes();for(const G in Y)if(Y[G].location>=0){let at=L[G];at===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(at=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(at=z.instanceColor));const Mt={};Mt.attribute=at,at&&at.data&&(Mt.data=at.data),B[G]=Mt,U++}s.attributes=B,s.attributesNum=U,s.index=w}function M(){const z=s.newAttributes;for(let I=0,X=z.length;I<X;I++)z[I]=0}function g(z){u(z,0)}function u(z,I){const X=s.newAttributes,w=s.enabledAttributes,B=s.attributeDivisors;X[z]=1,w[z]===0&&(e.enableVertexAttribArray(z),w[z]=1),B[z]!==I&&(e.vertexAttribDivisor(z,I),B[z]=I)}function m(){const z=s.newAttributes,I=s.enabledAttributes;for(let X=0,w=I.length;X<w;X++)I[X]!==z[X]&&(e.disableVertexAttribArray(X),I[X]=0)}function S(z,I,X,w,B,L,U){U===!0?e.vertexAttribIPointer(z,I,X,B,L):e.vertexAttribPointer(z,I,X,w,B,L)}function x(z,I,X,w){M();const B=w.attributes,L=X.getAttributes(),U=I.defaultAttributeValues;for(const Y in L){const G=L[Y];if(G.location>=0){let K=B[Y];if(K===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(K=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(K=z.instanceColor)),K!==void 0){const at=K.normalized,Mt=K.itemSize,zt=t.get(K);if(zt===void 0)continue;const Q=zt.buffer,tt=zt.type,st=zt.bytesPerElement,bt=tt===e.INT||tt===e.UNSIGNED_INT||K.gpuType===t0;if(K.isInterleavedBufferAttribute){const rt=K.data,At=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Ht=K.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let F=0;F<G.locationSize;F++)u(G.location+F,rt.meshPerAttribute);z.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let F=0;F<G.locationSize;F++)g(G.location+F);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let F=0;F<G.locationSize;F++)S(G.location+F,Mt/G.locationSize,tt,at,At*st,(Ht+Mt/G.locationSize*F)*st,bt)}else{if(K.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)u(G.location+rt,K.meshPerAttribute);z.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let rt=0;rt<G.locationSize;rt++)g(G.location+rt);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let rt=0;rt<G.locationSize;rt++)S(G.location+rt,Mt/G.locationSize,tt,at,Mt*st,Mt/G.locationSize*rt*st,bt)}}else if(U!==void 0){const at=U[Y];if(at!==void 0)switch(at.length){case 2:e.vertexAttrib2fv(G.location,at);break;case 3:e.vertexAttrib3fv(G.location,at);break;case 4:e.vertexAttrib4fv(G.location,at);break;default:e.vertexAttrib1fv(G.location,at)}}}}m()}function b(){D();for(const z in i){const I=i[z];for(const X in I){const w=I[X];for(const B in w){const L=w[B];for(const U in L)h(L[U].object),delete L[U];delete w[B]}}delete i[z]}}function A(z){if(i[z.id]===void 0)return;const I=i[z.id];for(const X in I){const w=I[X];for(const B in w){const L=w[B];for(const U in L)h(L[U].object),delete L[U];delete w[B]}}delete i[z.id]}function v(z){for(const I in i){const X=i[I];for(const w in X){const B=X[w];if(B[z.id]===void 0)continue;const L=B[z.id];for(const U in L)h(L[U].object),delete L[U];delete B[z.id]}}}function T(z){for(const I in i){const X=i[I],w=z.isInstancedMesh===!0?z.id:0,B=X[w];if(B!==void 0){for(const L in B){const U=B[L];for(const Y in U)h(U[Y].object),delete U[Y];delete B[L]}delete X[w],Object.keys(X).length===0&&delete i[I]}}}function D(){C(),r=!0,s!==a&&(s=a,c(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function C3(e,t,n){let i;function a(l){i=l}function s(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];n.update(f,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function w3(e,t,n,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(v){return!(v!==ji&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const T=v===aa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Oi&&!T&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:x,maxSamples:b,samples:A}}function N3(e){const t=this;let n=null,i=0,a=!1,s=!1;const r=new Wa,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const d=p.length!==0||f||i!==0||a;return a=f,i=p.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=h(p,f,0)},this.setState=function(p,f,d){const _=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,u=e.get(p);if(!a||_===null||_.length===0||s&&!g)s?h(null):c();else{const m=s?0:i,S=m*4;let x=u.clippingState||null;l.value=x,x=h(_,f,S,d);for(let b=0;b!==S;++b)x[b]=n[b];u.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,d,_){const M=p!==null?p.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const u=d+M*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let S=0,x=d;S!==M;++S,x+=4)r.copy(p[S]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}class d0 extends ea{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new _y(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new vi(5,5,5),s=new js({name:"CubemapFromEquirect",uniforms:po(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Zr});s.uniforms.tEquirect.value=n;const r=new Pe(a,s),o=n.minFilter;return n.minFilter===ts&&(n.minFilter=qn),new Gp(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,a);t.setRenderTarget(s)}}const t_=256,D3=3,L3=20,Ay=256,Ry=16,U3=3,O3=new q,z3=new Yt;class ju{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gp(1,10,null),this._boxMesh=new Pe(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,a=100,s={}){const{size:r=256,position:o=O3}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(z3));const g=new Gp(i,a,h);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=M,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(t_,aA(t))}_fromTexture(t,n){t.mapping===uo||t.mapping===Ll?this._setSize(t.image.length===0?t_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){const t=this._cubeSize,n=e_(t,!1,!1),i=Math.log2(t)-D3;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:t>>a,height:t>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=e_(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=t,s.activeMipmapLevel=n;const r=t.width>>n;t.viewport.set(0,0,r,r),s.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===uo||t.mapping===Ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=i_()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n_()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=P3(),this._integrationMaterial=I3());const n=this._cubeSize,i=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Ry);for(let r=0;r<=i;r++){const o=ju.lodToRoughness(r,i);if(r>i-U3)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Ay*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=B3());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(t,0,i),a.envMap.value=t.texture,this._renderCube(s,0,i)}}function e_(e,t,n){return new d0(e,{minFilter:ts,generateMipmaps:t,type:aa,colorSpace:Yu,depthBuffer:n})}function Kl(e,t,n){return new js({name:e,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:n,side:Zn,blending:Zr,depthTest:!1,depthWrite:!1})}function P3(){return Kl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ay}u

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
	`)}function I3(){return Kl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ry}},`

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
	`)}function B3(){return Kl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${L3}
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
	`)}function n_(){return Kl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function i_(){return Kl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function F3(e){let t=new WeakMap,n=new WeakMap,i=null;function a(f,d=!1){return f==null?null:d?r(f):s(f)}function s(f){if(f&&f.isTexture){const d=f.mapping;if(d===ch||d===uh)if(t.has(f)){const _=t.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new d0(_.height);return M.fromEquirectangularTexture(e,f),t.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,_=d===ch||d===uh,M=d===uo||d===Ll;if(_||M){let g=n.get(f);const u=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new ju(e)),g=_?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),g.texture;if(g!==void 0)return g.texture;{const m=f.image;return _&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new ju(e)),g=_?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,n.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===ch?f.mapping=uo:d===uh&&(f.mapping=Ll),f}function l(f){let d=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&d++;return d===_}function c(f){const d=f.target;d.removeEventListener("dispose",c);const _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function H3(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&du("WebGLRenderer: "+i+" extension not supported."),a}}}function G3(e,t,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(_=>delete a[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete a[_.id],r.unregister(_);const M=s.get(_);M&&(t.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,M){return a[M.id]!==void 0||(M.addEventListener("dispose",o),a[M.id]=new WeakRef(M),r.register(M,M.id,M),n.memory.geometries++),M}function h(_){const M=_.attributes;for(const g in M)t.update(M[g],e.ARRAY_BUFFER)}function p(_){const M=_.index,g=_.attributes.position;let u=0;if(g===void 0)return;const m=M!==null?M.array.length:g.array.length/3-1,S=g.count>=65535?py:dy,x=new S(Math.ceil(m/3)*6,1),b=x.array;if(M!==null){const v=M.array;u=M.version;for(let T=0,D=0;T<m;T+=3){const C=v[T+0],z=v[T+1],I=v[T+2];b[D++]=C,b[D++]=z,b[D++]=z,b[D++]=I,b[D++]=I,b[D++]=C}}else{u=g.version;for(let v=0,T=0;v<m;v+=3){const D=v+0,C=v+1,z=v+2;b[T++]=D,b[T++]=C,b[T++]=C,b[T++]=z,b[T++]=z,b[T++]=D}}x.version=u;const A=s.get(_);A&&t.remove(A),s.set(_,x)}function f(_){const M=s.get(_);if(M){const g=_.index;g!==null&&M.version<g.version&&p(_)}else p(_);return s.get(_)}function d(){for(const _ in a){const M=a[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function V3(e,t,n){let i;function a(p){i=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,f){e.drawElements(i,f,s,p*r),n.update(f,i,1)}function c(p,f,d){d!==0&&(e.drawElementsInstanced(i,f,s,p*r,d),n.update(f,i,d))}function h(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,d);let M=0;for(let g=0;g<d;g++)M+=f[g];n.update(M,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function k3(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(s/3);break;case e.LINES:n.lines+=o*(s/2);break;case e.LINE_STRIP:n.lines+=o*(s-1);break;case e.LINE_LOOP:n.lines+=o*s;break;case e.POINTS:n.points+=o*s;break;default:fe("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function X3(e,t,n){const i=new WeakMap,a=new He;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==p){let C=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var d=C;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let x=0;_===!0&&(x=1),M===!0&&(x=2),g===!0&&(x=3);let b=o.attributes.position.count*x,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const v=new Float32Array(b*A*4*p),T=new uy(v,b,A,p);T.type=Oi,T.needsUpdate=!0;const D=x*4;for(let z=0;z<p;z++){const I=u[z],X=m[z],w=S[z],B=b*A*4*z;for(let L=0;L<I.count;L++){const U=L*D;_===!0&&(a.fromBufferAttribute(I,L),v[B+U+0]=a.x,v[B+U+1]=a.y,v[B+U+2]=a.z,v[B+U+3]=0),M===!0&&(a.fromBufferAttribute(X,L),v[B+U+4]=a.x,v[B+U+5]=a.y,v[B+U+6]=a.z,v[B+U+7]=0),g===!0&&(a.fromBufferAttribute(w,L),v[B+U+8]=a.x,v[B+U+9]=a.y,v[B+U+10]=a.z,v[B+U+11]=w.itemSize===4?a.w:1)}}f={count:p,texture:T,size:new ae(b,A)},i.set(o,f),o.addEventListener("dispose",C)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",M),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:s}}function W3(e,t,n,i,a){let s=new WeakMap;function r(c){const h=a.render.frame,p=c.geometry,f=t.get(c,p);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}const q3={[YM]:"LINEAR_TONE_MAPPING",[ZM]:"REINHARD_TONE_MAPPING",[KM]:"CINEON_TONE_MAPPING",[$m]:"ACES_FILMIC_TONE_MAPPING",[JM]:"AGX_TONE_MAPPING",[jM]:"NEUTRAL_TONE_MAPPING",[QM]:"CUSTOM_TONE_MAPPING"};function Y3(e,t,n,i,a,s){const r=new ea(t,n,{type:e,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Ei;h.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new qe([0,2,0,0,2,0],2));const p=new PA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(h,p),d=new Ey(-1,1,1,-1,0,1);let _=null,M=null,g=!1,u,m=null,S=[],x=!1;this.setSize=function(b,A){r.setSize(b,A),o!==null&&o.setSize(b,A),l!==null&&l.setSize(b,A);for(let v=0;v<S.length;v++){const T=S[v];T.setSize&&T.setSize(b,A)}},this.setEffects=function(b){S=b,x=S.length>0&&S[0].isRenderPass===!0;const A=r.width,v=r.height;S.length>0&&o===null&&(o=new ea(A,v,{type:aa,depthBuffer:!1,stencilBuffer:!1}),l=new ea(A,v,{type:aa,depthBuffer:!1,stencilBuffer:!1}));const T=a===!0&&S.some(D=>D.needsDepthTexture===!0);T!==(r.depthTexture!==null)&&(T===!0&&c===null&&(c=new ho(A,v),s===!0&&(c.format=es,c.type=fo)),r.dispose(),r.depthTexture=T?c:null,r.resolveDepthBuffer=T,r.storeMultisampledDepthBuffer=T);for(let D=0;D<S.length;D++){const C=S[D];C.setSize&&C.setSize(A,v),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,A){if(g||b.toneMapping===Sa&&S.length===0)return!1;if(m=A,A!==null){const v=A.width,T=A.height;(r.width!==v||r.height!==T)&&this.setSize(v,T)}return x===!1&&b.setRenderTarget(r),u=b.toneMapping,b.toneMapping=Sa,!0},this.hasRenderPass=function(){return x},this.end=function(b,A){b.toneMapping=u,g=!0;let v=r,T=o;for(let D=0;D<S.length;D++){const C=S[D];C.enabled!==!1&&(C.render(b,T,v,A),C.needsSwap!==!1&&(v=T,T=T===o?l:o))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,p.defines={},se.getTransfer(_)===ge&&(p.defines.SRGB_TRANSFER="");const D=q3[M];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,b.setRenderTarget(m),b.render(f,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}const Cy=new Dn,wy=new ho(1,1),Ny=new xy(1),Dy=new uy,Ly=new hA,Uy=new _y,a_=[],s_=[],r_=new Float32Array(16),o_=new Float32Array(9),l_=new Float32Array(4);function Ao(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let s=a_[a];if(s===void 0&&(s=new Float32Array(a),a_[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(s,o)}return s}function nn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function an(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Tf(e,t){let n=s_[t];n===void 0&&(n=new Int32Array(t),s_[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Z3(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function K3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2fv(this.addr,t),an(n,t)}}function Q3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(nn(n,t))return;e.uniform3fv(this.addr,t),an(n,t)}}function J3(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4fv(this.addr,t),an(n,t)}}function j3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),an(n,t)}else{if(nn(n,i))return;l_.set(i),e.uniformMatrix2fv(this.addr,!1,l_),an(n,i)}}function $3(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),an(n,t)}else{if(nn(n,i))return;o_.set(i),e.uniformMatrix3fv(this.addr,!1,o_),an(n,i)}}function tC(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(nn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),an(n,t)}else{if(nn(n,i))return;r_.set(i),e.uniformMatrix4fv(this.addr,!1,r_),an(n,i)}}function eC(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2iv(this.addr,t),an(n,t)}}function iC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3iv(this.addr,t),an(n,t)}}function aC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4iv(this.addr,t),an(n,t)}}function sC(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(nn(n,t))return;e.uniform2uiv(this.addr,t),an(n,t)}}function oC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(nn(n,t))return;e.uniform3uiv(this.addr,t),an(n,t)}}function lC(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(nn(n,t))return;e.uniform4uiv(this.addr,t),an(n,t)}}function bf(e){return e.version===0&&(e.compareFunction=ly,e.needsUpdate=!0),e}function cC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?s=bf(wy):s=Cy,n.setTexture2D(t||s,a)}function uC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||Ly,a)}function fC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_CUBE_SHADOW?s=bf(Ny):s=Uy,n.setTextureCube(t||s,a)}function hC(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||Dy,a)}function dC(e){switch(e){case 5126:return Z3;case 35664:return K3;case 35665:return Q3;case 35666:return J3;case 35674:return j3;case 35675:return $3;case 35676:return tC;case 5124:case 35670:return eC;case 35667:case 35671:return nC;case 35668:case 35672:return iC;case 35669:case 35673:return aC;case 5125:return sC;case 36294:return rC;case 36295:return oC;case 36296:return lC;case 35678:case 36198:case 36298:case 36306:case 35682:return cC;case 35679:case 36299:case 36307:return uC;case 35680:case 36300:case 36308:case 36293:return fC;case 36289:case 36303:case 36311:case 36292:return hC}}function pC(e,t){e.uniform1fv(this.addr,t)}function mC(e,t){const n=Ao(t,this.size,2);e.uniform2fv(this.addr,n)}function gC(e,t){const n=Ao(t,this.size,3);e.uniform3fv(this.addr,n)}function vC(e,t){const n=Ao(t,this.size,4);e.uniform4fv(this.addr,n)}function _C(e,t){const n=Ao(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xC(e,t){const n=Ao(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function SC(e,t){const n=Ao(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function MC(e,t){e.uniform1iv(this.addr,t)}function yC(e,t){e.uniform2iv(this.addr,t)}function EC(e,t){e.uniform3iv(this.addr,t)}function TC(e,t){e.uniform4iv(this.addr,t)}function bC(e,t){e.uniform1uiv(this.addr,t)}function AC(e,t){e.uniform2uiv(this.addr,t)}function RC(e,t){e.uniform3uiv(this.addr,t)}function CC(e,t){e.uniform4uiv(this.addr,t)}function wC(e,t,n){const i=this.cache,a=t.length,s=Tf(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));let r;this.type===e.SAMPLER_2D_SHADOW?r=bf(wy):r=Cy;for(let o=0;o!==a;++o)n.setTexture2D(t[o]||r,s[o])}function NC(e,t,n){const i=this.cache,a=t.length,s=Tf(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||Ly,s[r])}function DC(e,t,n){const i=this.cache,a=t.length,s=Tf(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=bf(Ny):r=Uy;for(let o=0;o!==a;++o)n.setTextureCube(t[o]||r,s[o])}function LC(e,t,n){const i=this.cache,a=t.length,s=Tf(n,a);nn(i,s)||(e.uniform1iv(this.addr,s),an(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||Dy,s[r])}function UC(e){switch(e){case 5126:return pC;case 35664:return mC;case 35665:return gC;case 35666:return vC;case 35674:return _C;case 35675:return xC;case 35676:return SC;case 5124:case 35670:return MC;case 35667:case 35671:return yC;case 35668:case 35672:return EC;case 35669:case 35673:return TC;case 5125:return bC;case 36294:return AC;case 36295:return RC;case 36296:return CC;case 35678:case 36198:case 36298:case 36306:case 35682:return wC;case 35679:case 36299:case 36307:return NC;case 35680:case 36300:case 36308:case 36293:return DC;case 36289:case 36303:case 36311:case 36292:return LC}}class OC{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=dC(n.type)}}class zC{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=UC(n.type)}}class PC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,n[o.id],i)}}}const Ih=/(\w+)(\])?(\[|\.)?/g;function c_(e,t){e.seq.push(t),e.map[t.id]=t}function IC(e,t,n){const i=e.name,a=i.length;for(Ih.lastIndex=0;;){const s=Ih.exec(i),r=Ih.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){c_(n,c===void 0?new OC(o,e,t):new zC(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new PC(o),c_(n,p)),n=p}}}class pu{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);IC(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(t,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let s=0,r=n.length;s!==r;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in n&&i.push(r)}return i}}function u_(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const BC=37297;let FC=0;function HC(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}const f_=new Gt;function GC(e){se._getMatrix(f_,se.workingColorSpace,e);const t=`mat3( ${f_.elements.map(n=>n.toFixed(4))} )`;switch(se.getTransfer(e)){case Zu:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function h_(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+HC(e.getShaderSource(t),o)}else return s}function VC(e,t){const n=GC(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kC={[YM]:"Linear",[ZM]:"Reinhard",[KM]:"Cineon",[$m]:"ACESFilmic",[JM]:"AgX",[jM]:"Neutral",[QM]:"Custom"};function XC(e,t){const n=kC[t];return n===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Gc=new q;function WC(){se.getLuminanceCoefficients(Gc);const e=Gc.x.toFixed(4),t=Gc.y.toFixed(4),n=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qC(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function YC(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function ZC(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=e.getActiveAttrib(t,a),r=s.name;let o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Ko(e){return e!==""}function d_(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const KC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vp(e){return e.replace(KC,QC)}function QC(e,t){const n=Jt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vp(n)}const JC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m_(e){return e.replace(JC,jC)}function jC(e,t,n,i){let a="";for(let s=parseInt(t);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function g_(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}const $C={[fl]:"SHADOWMAP_TYPE_PCF",[Yo]:"SHADOWMAP_TYPE_VSM"};function tw(e){return $C[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ew={[Ll]:"ENVMAP_MODE_REFRACTION"};function nw(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ew[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iw={[qM]:"ENVMAP_BLENDING_MULTIPLY",[Gb]:"ENVMAP_BLENDING_MIX",[Vb]:"ENVMAP_BLENDING_ADD"};function aw(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":iw[e.combine]||"ENVMAP_BLENDING_NONE"}function sw(e,t,n,i){const a=e.getContext(),s=n.defines;let r=n.vertexShader,o=n.fragmentShader;const l=tw(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nw(n),p=aw(n),f=qC(n),d=YC(s),_=a.createProgram();let M,g,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Ko).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Ko).join(`
`),g.length>0&&(g+=`
`)):(M=[g_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),g=[g_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Sa?"#define TONE_MAPPING":"",n.toneMapping!==Sa?Jt.tonemapping_pars_fragment:"",n.toneMapping!==Sa?XC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,VC("linearToOutputTexel",n.outputColorSpace),WC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ko).join(`
`)),r=Vp(r),r=d_(r,n),r=p_(r,n),o=Vp(o),o=d_(o,n),o=p_(o,n),r=m_(r),o=m_(o),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",n.glslVersion===Mv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Mv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const m=u+M+r,S=u+g+o,x=u_(a,a.VERTEX_SHADER,m),b=u_(a,a.FRAGMENT_SHADER,S);a.attachShader(_,x),a.attachShader(_,b),n.index0AttributeName!==void 0?a.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function A(C){if(e.debug.checkShaderErrors){const z=a.getProgramInfoLog(_)||"",I=a.getShaderInfoLog(x)||"",X=a.getShaderInfoLog(b)||"",w=z.trim(),B=I.trim(),L=X.trim();let U=!0,Y=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,x,b);else{const G=h_(a,x,"vertex"),K=h_(a,b,"fragment");fe("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+w+`
`+G+`
`+K)}else w!==""?It("WebGLProgram: Program Info Log:",w):(B===""||L==="")&&(Y=!1);Y&&(C.diagnostics={runnable:U,programLog:w,vertexShader:{log:B,prefix:M},fragmentShader:{log:L,prefix:g}})}a.deleteShader(x),a.deleteShader(b),v=new pu(a,_),T=ZC(a,_)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=a.getProgramParameter(_,BC)),D},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=FC++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=b,this}let rw=0;class ow{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){const a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new lw(t),n.set(t,i)),i}}class lw{constructor(t){this.id=rw++,this.code=t,this.usedTimes=0}}function cw(e){return e===Js||e===Wu||e===qu}function uw(e,t,n,i,a,s){const r=new fy,o=new ow,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,D,C,z,I){const X=C.fog,w=z.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||B,L),Y=f[v.type];let G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&It("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const K=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,at=K!==void 0?K.length:0;let Mt=0;w.morphAttributes.position!==void 0&&(Mt=1),w.morphAttributes.normal!==void 0&&(Mt=2),w.morphAttributes.color!==void 0&&(Mt=3);let zt,Q,tt,st;if(Y){const yt=Wi[Y];zt=yt.vertexShader,Q=yt.fragmentShader}else{zt=v.vertexShader,Q=v.fragmentShader;const yt=o.getVertexShaderStage(v),me=o.getFragmentShaderStage(v);o.update(v,yt,me),tt=yt.id,st=me.id}const bt=e.getRenderTarget(),rt=e.state.buffers.depth.getReversed(),At=z.isInstancedMesh===!0,Ht=z.isBatchedMesh===!0,F=!!v.map,ct=!!v.matcap,ut=!!U,_t=ut&&U.isPMREMTexture===!0,Pt=!!v.aoMap,Ut=!!v.lightMap,Zt=!!v.bumpMap&&v.wireframe===!1,Kt=!!v.normalMap,Ie=!!v.displacementMap,Se=!!v.emissiveMap,ke=!!v.metalnessMap,je=!!v.roughnessMap,dn=v.anisotropy>0,P=v.clearcoat>0,Gn=v.diffuseRoughness>0,Re=v.dispersion>0,Ce=v.retroreflectivity>0,ht=v.iridescence>0,Wt=v.sheen>0,Lt=v.transmission>0,Ft=dn&&!!v.anisotropyMap,R=P&&!!v.clearcoatMap,y=P&&!!v.clearcoatNormalMap,k=P&&!!v.clearcoatRoughnessMap,ot=Gn&&!!v.diffuseRoughnessMap,it=ht&&!!v.iridescenceMap,dt=ht&&!!v.iridescenceThicknessMap,xt=Wt&&!!v.sheenColorMap,j=Wt&&!!v.sheenRoughnessMap,$=!!v.specularMap,mt=!!v.specularColorMap,N=!!v.specularIntensityMap,et=Lt&&!!v.transmissionMap,J=Lt&&!!v.thicknessMap,gt=!!v.gradientMap,ft=!!v.alphaMap,pt=v.alphaTest>0,Dt=!!v.alphaHash,Qt=!!v.extensions;let lt=Sa;v.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(lt=e.toneMapping);const Ot=_t?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,qt={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:zt,fragmentShader:Q,defines:v.defines,customVertexShaderID:tt,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Ht,batchingColor:Ht&&z._colorsTexture!==null,instancing:At,instancingColor:At&&z.instanceColor!==null,instancingMorph:At&&z.morphTexture!==null,outputColorSpace:bt===null?e.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:F,matcap:ct,envMap:ut,envMapMode:ut&&U.mapping,envMapPMREM:_t,envMapMaxLod:_t?Ot.length-1:null,envMapSize:_t?Ot[0].width:null,aoMap:Pt,lightMap:Ut,bumpMap:Zt,normalMap:Kt,displacementMap:Ie,emissiveMap:Se,normalMapObjectSpace:Kt&&v.normalMapType===Wb,normalMapTangentSpace:Kt&&v.normalMapType===Bp,packedNormalMap:Kt&&v.normalMapType===Bp&&cw(v.normalMap.format),metalnessMap:ke,roughnessMap:je,anisotropy:dn,anisotropyMap:Ft,clearcoat:P,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:Gn,diffuseRoughnessMap:ot,dispersion:Re,retroreflection:Ce,iridescence:ht,iridescenceMap:it,iridescenceThicknessMap:dt,sheen:Wt,sheenColorMap:xt,sheenRoughnessMap:j,specularMap:$,specularColorMap:mt,specularIntensityMap:N,transmission:Lt,transmissionMap:et,thicknessMap:J,gradientMap:gt,opaque:v.transparent===!1&&v.blending===hl&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:pt,alphaHash:Dt,combine:v.combine,mapUv:F&&d(v.map.channel),aoMapUv:Pt&&d(v.aoMap.channel),lightMapUv:Ut&&d(v.lightMap.channel),bumpMapUv:Zt&&d(v.bumpMap.channel),normalMapUv:Kt&&d(v.normalMap.channel),displacementMapUv:Ie&&d(v.displacementMap.channel),emissiveMapUv:Se&&d(v.emissiveMap.channel),metalnessMapUv:ke&&d(v.metalnessMap.channel),roughnessMapUv:je&&d(v.roughnessMap.channel),anisotropyMapUv:Ft&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(v.sheenRoughnessMap.channel),specularMapUv:$&&d(v.specularMap.channel),specularColorMapUv:mt&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:et&&d(v.transmissionMap.channel),thicknessMapUv:J&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Kt||dn),vertexNormals:!!w.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!w.attributes.uv&&(F||ft),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||w.attributes.normal===void 0&&Kt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Mt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:I.filter(yt=>yt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:F&&v.map.isVideoTexture===!0&&se.getTransfer(v.map.colorSpace)===ge,decodeVideoTextureEmissive:Se&&v.emissiveMap.isVideoTexture===!0&&se.getTransfer(v.emissiveMap.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Yi,flipSided:v.side===Zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function M(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const D in v.defines)T.push(D),T.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(g(T,v),u(T,v),T.push(e.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function g(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function u(v,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){const T=f[v.type];let D;if(T){const C=Wi[T];D=UA.clone(C.uniforms)}else D=v.uniforms;return D}function S(v,T){let D=h.get(T);return D!==void 0?++D.usedTimes:(D=new sw(e,T,v,a),c.push(D),h.set(T,D)),D}function x(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function b(v){o.remove(v)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:m,acquireProgram:S,releaseProgram:x,releaseShaderCache:b,programs:c,dispose:A}}function fw(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function a(r,o,l){e.get(r)[o]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:s}}function hw(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function v_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function __(){const e=[];let t=0;const n=[],i=[],a=[];function s(){t=0,n.length=0,i.length=0,a.length=0}function r(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,M,g,u){let m=e[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:_,materialVariant:r(f),groupOrder:M,renderOrder:f.renderOrder,z:g,group:u},e[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=_,m.materialVariant=r(f),m.groupOrder=M,m.renderOrder=f.renderOrder,m.z=g,m.group=u),t++,m}function l(f,d,_,M,g,u,m){m.reversedDepth===!0&&(g=-g);const S=o(f,d,_,M,g,u);_.transmission>0?i.push(S):_.transparent===!0?a.push(S):n.push(S)}function c(f,d,_,M,g,u){const m=o(f,d,_,M,g,u);_.transmission>0?i.unshift(m):_.transparent===!0?a.unshift(m):n.unshift(m)}function h(f,d){n.length>1&&n.sort(f||hw),i.length>1&&i.sort(d||v_),a.length>1&&a.sort(d||v_)}function p(){for(let f=t,d=e.length;f<d;f++){const _=e[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:p,sort:h}}function dw(){let e=new WeakMap;function t(i,a){const s=e.get(i);let r;return s===void 0?(r=new __,e.set(i,[r])):a>=s.length?(r=new __,s.push(r)):r=s[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function pw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new Yt};break;case"SpotLight":n={position:new q,direction:new q,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":n={color:new Yt,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=n,n}}}function mw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let gw=0;function vw(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function _w(e){const t=new pw,n=mw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const a=new q,s=new ye,r=new ye;function o(c){let h=0,p=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,_=0,M=0,g=0,u=0,m=0,S=0,x=0,b=0,A=0,v=0,T=0,D=0,C=0;c.sort(vw);for(let I=0,X=c.length;I<X;I++){const w=c[I],B=w.color,L=w.intensity,U=w.distance;let Y=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Js?Y=w.shadow.map.texture:Y=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=B.r*L,p+=B.g*L,f+=B.b*L;else if(w.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(w.sh.coefficients[G],L);C++}else if(w.isSunLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const K=w.shadow,at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[_]=at,i.sunShadowMap[_]=Y;const Mt=K.getViewportCount();for(let zt=0;zt<Mt;zt++)i.sunShadowMatrix[M+zt]=K.getMatrix(zt),i.sunShadowCascade[M+zt]=K._cascadeData[zt];M+=Mt,_++}i.sun[d]=G,d++}else if(w.isDirectionalLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const K=w.shadow,at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize=K.mapSize,i.directionalShadow[g]=at,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=w.shadow.matrix,b++}i.directional[g]=G,g++}else if(w.isSpotLight){const G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(B).multiplyScalar(L),G.distance=U,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,i.spot[m]=G;const K=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,K.updateMatrices(w),w.castShadow&&D++),i.spotLightMatrix[m]=K.matrix,w.castShadow){const at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize=K.mapSize,i.spotShadow[m]=at,i.spotShadowMap[m]=Y,v++}m++}else if(w.isRectAreaLight){const G=t.get(w);G.color.copy(B).multiplyScalar(L),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),i.rectArea[S]=G,S++}else if(w.isPointLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){const K=w.shadow,at=n.get(w);at.shadowIntensity=K.intensity,at.shadowBias=K.bias,at.shadowNormalBias=K.normalBias,at.shadowRadius=K.radius,at.shadowMapSize=K.mapSize,at.shadowCameraNear=K.camera.near,at.shadowCameraFar=K.camera.far,i.pointShadow[u]=at,i.pointShadowMap[u]=Y,i.pointShadowMatrix[u]=w.shadow.matrix,A++}i.point[u]=G,u++}else if(w.isHemisphereLight){const G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(L),G.groundColor.copy(w.groundColor).multiplyScalar(L),i.hemi[x]=G,x++}}S>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;const z=i.hash;(z.sunLength!==d||z.directionalLength!==g||z.pointLength!==u||z.spotLength!==m||z.rectAreaLength!==S||z.hemiLength!==x||z.numSunShadows!==_||z.numDirectionalShadows!==b||z.numPointShadows!==A||z.numSpotShadows!==v||z.numSpotMaps!==T||z.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=S,i.point.length=u,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,z.sunLength=d,z.directionalLength=g,z.pointLength=u,z.spotLength=m,z.rectAreaLength=S,z.hemiLength=x,z.numSunShadows=_,z.numDirectionalShadows=b,z.numPointShadows=A,z.numSpotShadows=v,z.numSpotMaps=T,z.numLightProbes=C,i.version=gw++)}function l(c,h){let p=0,f=0,d=0,_=0,M=0,g=0;const u=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const x=c[m];if(x.isSunLight){const b=i.sun[p];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(u),p++}else if(x.isDirectionalLight){const b=i.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(u),f++}else if(x.isSpotLight){const b=i.spot[_];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(u),b.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(u),_++}else if(x.isRectAreaLight){const b=i.rectArea[M];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(u),r.identity(),s.copy(x.matrixWorld),s.premultiply(u),r.extractRotation(s),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),M++}else if(x.isPointLight){const b=i.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(u),d++}else if(x.isHemisphereLight){const b=i.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:i}}function x_(e){const t=new _w(e),n=[],i=[],a=[];function s(p){h.camera=p,n.length=0,i.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),a.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function xw(e){let t=new WeakMap;function n(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new x_(e),t.set(a,[o])):s>=r.length?(o=new x_(e),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:n,dispose:i}}const Sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mw=`uniform sampler2D shadow_pass;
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
}`,yw=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Ew=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],S_=new ye,Go=new q,Bh=new q;function Tw(e,t,n){let i=new zl;const a=new ae,s=new ae,r=new He,o=new IA,l=new BA,c={},h=n.maxTextureSize,p={[Qs]:Zn,[Zn]:Qs,[Yi]:Yi},f=new js({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Sw,fragmentShader:Mw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new Ei;_.setAttribute("position",new hs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Pe(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let u=this.type;this.render=function(A,v,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===yb&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fl);const D=e.getRenderTarget(),C=e.getActiveCubeFace(),z=e.getActiveMipmapLevel(),I=e.state;I.setBlending(Zr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const X=u!==this.type;X&&v.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(B=>B.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,B=A.length;w<B;w++){const L=A[w],U=L.shadow;if(U===void 0){It("WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);const Y=U.getFrameExtents();a.multiply(Y),s.copy(U.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/Y.x),a.x=s.x*Y.x,U.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/Y.y),a.y=s.y*Y.y,U.mapSize.y=s.y));const G=e.state.buffers.depth.getReversed();if(U.camera._reversedDepth=G,U.map===null||X===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Yo){if(L.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ea(a.x,a.y,{format:Js,type:aa,minFilter:qn,magFilter:qn,generateMipmaps:!1}),U.map.texture.name=L.name+".shadowMap",U.map.depthTexture=new ho(a.x,a.y,Oi),U.map.depthTexture.name=L.name+".shadowMapDepth",U.map.depthTexture.format=_s,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Mn,U.map.depthTexture.magFilter=Mn}else L.isPointLight?(U.map=new d0(a.x),U.map.depthTexture=new xy(a.x,ia)):(U.map=new ea(a.x,a.y),U.map.depthTexture=new ho(a.x,a.y,ia)),U.map.depthTexture.name=L.name+".shadowMap",U.map.depthTexture.format=_s,this.type===fl?(U.map.depthTexture.compareFunction=G?oy:ry,U.map.depthTexture.minFilter=qn,U.map.depthTexture.magFilter=qn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Mn,U.map.depthTexture.magFilter=Mn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);const K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();L.isPointLight!==!0&&U.updateMatrices(L,T);const at=U.camera.layers.mask&4294967294?U.camera.layers:T.layers;for(let Mt=0;Mt<K;Mt++){const zt=U.getCamera(Mt);if(L.isPointLight){const Q=U.camera,tt=U.matrix,st=L.distance||Q.far;st!==Q.far&&(Q.far=st,Q.updateProjectionMatrix()),Go.setFromMatrixPosition(L.matrixWorld),Q.position.copy(Go),Bh.copy(Q.position),Bh.add(yw[Mt]),Q.up.copy(Ew[Mt]),Q.lookAt(Bh),Q.updateMatrixWorld(),tt.makeTranslation(-Go.x,-Go.y,-Go.z),S_.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(S_,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)e.setRenderTarget(U.map,Mt),e.clear();else{Mt===0&&(e.setRenderTarget(U.map),e.clear());const Q=U.getViewport(Mt);r.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),I.viewport(r)}i=U.getFrustum(Mt),x(v,T,zt,L,at,this.type)}U.isPointLightShadow!==!0&&this.type===Yo&&m(U,T),U.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(D,C,z)};function m(A,v){const T=t.update(M);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new ea(a.x,a.y,{format:Js,type:aa}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,T,f,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,T,d,M,null)}function S(A,v,T,D){let C=null;const z=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(z!==void 0)C=z;else if(C=T.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=C.uuid,X=v.uuid;let w=c[I];w===void 0&&(w={},c[I]=w);let B=w[X];B===void 0&&(B=C.clone(),w[X]=B,v.addEventListener("dispose",b)),C=B}if(C.visible=v.visible,C.wireframe=v.wireframe,D===Yo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=e.properties.get(C);I.light=T}return C}function x(A,v,T,D,C,z){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&z===Yo)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const w=t.update(A),B=A.material;if(Array.isArray(B)){const L=w.groups;for(let U=0,Y=L.length;U<Y;U++){const G=L[U],K=B[G.materialIndex];if(K&&K.visible){const at=S(A,K,D,z);A.onBeforeShadow(e,A,v,T,w,at,G),e.renderBufferDirect(T,null,w,at,A,G),A.onAfterShadow(e,A,v,T,w,at,G)}}}else if(B.visible){const L=S(A,B,D,z);A.onBeforeShadow(e,A,v,T,w,L,null),e.renderBufferDirect(T,null,w,L,A,null),A.onAfterShadow(e,A,v,T,w,L,null)}}const X=A.children;for(let w=0,B=X.length;w<B;w++)x(X[w],v,T,D,C,z)}function b(A){A.target.removeEventListener("dispose",b);for(const T in c){const D=c[T],C=A.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function bw(e,t){function n(){let N=!1;const et=new He;let J=null;const gt=new He(0,0,0,0);return{setMask:function(ft){J!==ft&&!N&&(e.colorMask(ft,ft,ft,ft),J=ft)},setLocked:function(ft){N=ft},setClear:function(ft,pt,Dt,Qt,lt){lt===!0&&(ft*=Qt,pt*=Qt,Dt*=Qt),et.set(ft,pt,Dt,Qt),gt.equals(et)===!1&&(e.clearColor(ft,pt,Dt,Qt),gt.copy(et))},reset:function(){N=!1,J=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,J=null,gt=null,ft=null;return{setReversed:function(pt){if(et!==pt){const Dt=t.get("EXT_clip_control");pt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),et=pt;const Qt=ft;ft=null,this.setClear(Qt)}},getReversed:function(){return et},setTest:function(pt){pt?rt(e.DEPTH_TEST):At(e.DEPTH_TEST)},setMask:function(pt){J!==pt&&!N&&(e.depthMask(pt),J=pt)},setFunc:function(pt){if(et&&(pt=nA[pt]),gt!==pt){switch(pt){case tp:e.depthFunc(e.NEVER);break;case ep:e.depthFunc(e.ALWAYS);break;case np:e.depthFunc(e.LESS);break;case Dl:e.depthFunc(e.LEQUAL);break;case ip:e.depthFunc(e.EQUAL);break;case ap:e.depthFunc(e.GEQUAL);break;case sp:e.depthFunc(e.GREATER);break;case rp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}gt=pt}},setLocked:function(pt){N=pt},setClear:function(pt){ft!==pt&&(ft=pt,et&&(pt=1-pt),e.clearDepth(pt))},reset:function(){N=!1,J=null,gt=null,ft=null,et=!1}}}function a(){let N=!1,et=null,J=null,gt=null,ft=null,pt=null,Dt=null,Qt=null,lt=null;return{setTest:function(Ot){N||(Ot?rt(e.STENCIL_TEST):At(e.STENCIL_TEST))},setMask:function(Ot){et!==Ot&&!N&&(e.stencilMask(Ot),et=Ot)},setFunc:function(Ot,qt,yt){(J!==Ot||gt!==qt||ft!==yt)&&(e.stencilFunc(Ot,qt,yt),J=Ot,gt=qt,ft=yt)},setOp:function(Ot,qt,yt){(pt!==Ot||Dt!==qt||Qt!==yt)&&(e.stencilOp(Ot,qt,yt),pt=Ot,Dt=qt,Qt=yt)},setLocked:function(Ot){N=Ot},setClear:function(Ot){lt!==Ot&&(e.clearStencil(Ot),lt=Ot)},reset:function(){N=!1,et=null,J=null,gt=null,ft=null,pt=null,Dt=null,Qt=null,lt=null}}}const s=new n,r=new i,o=new a;let l={};const c=new WeakMap;let h={},p={},f={},d=new WeakMap,_=[],M=null,g=!1,u=null,m=null,S=null,x=null,b=null,A=null,v=null,T=new Yt(0,0,0),D=0,C=!1,z=null,I=null,X=null,w=null,B=null;const L=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),U=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),U=Y>=2);let K=null,at={};const Mt=e.getParameter(e.SCISSOR_BOX),zt=e.getParameter(e.VIEWPORT),Q=new He().fromArray(Mt),tt=new He().fromArray(zt);function st(N,et,J,gt){const ft=new Uint8Array(4),pt=e.createTexture();e.bindTexture(N,pt),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<J;Dt++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(et,0,e.RGBA,1,1,gt,0,e.RGBA,e.UNSIGNED_BYTE,ft):e.texImage2D(et+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ft);return pt}const bt={};bt[e.TEXTURE_2D]=st(e.TEXTURE_2D,e.TEXTURE_2D,1),bt[e.TEXTURE_CUBE_MAP]=st(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[e.TEXTURE_2D_ARRAY]=st(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),bt[e.TEXTURE_3D]=st(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),rt(e.DEPTH_TEST),r.setFunc(Dl),Zt(!1),Kt(vv),rt(e.CULL_FACE),Pt(Zr);function rt(N){h[N]!==!0&&(e.enable(N),h[N]=!0)}function At(N){h[N]!==!1&&(e.disable(N),h[N]=!1)}function Ht(N,et){return f[N]!==et?(e.bindFramebuffer(N,et),f[N]=et,N===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=et),N===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=et),!0):!1}function F(N,et){let J=_,gt=!1;if(N){J=d.get(et),J===void 0&&(J=[],d.set(et,J));const ft=N.textures;if(J.length!==ft.length||J[0]!==e.COLOR_ATTACHMENT0){for(let pt=0,Dt=ft.length;pt<Dt;pt++)J[pt]=e.COLOR_ATTACHMENT0+pt;J.length=ft.length,gt=!0}}else J[0]!==e.BACK&&(J[0]=e.BACK,gt=!0);gt&&e.drawBuffers(J)}function ct(N){return M!==N?(e.useProgram(N),M=N,!0):!1}const ut={[br]:e.FUNC_ADD,[Tb]:e.FUNC_SUBTRACT,[bb]:e.FUNC_REVERSE_SUBTRACT};ut[Ab]=e.MIN,ut[Rb]=e.MAX;const _t={[Cb]:e.ZERO,[wb]:e.ONE,[Nb]:e.SRC_COLOR,[XM]:e.SRC_ALPHA,[Pb]:e.SRC_ALPHA_SATURATE,[Ob]:e.DST_COLOR,[Lb]:e.DST_ALPHA,[Db]:e.ONE_MINUS_SRC_COLOR,[WM]:e.ONE_MINUS_SRC_ALPHA,[zb]:e.ONE_MINUS_DST_COLOR,[Ub]:e.ONE_MINUS_DST_ALPHA,[Ib]:e.CONSTANT_COLOR,[Bb]:e.ONE_MINUS_CONSTANT_COLOR,[Fb]:e.CONSTANT_ALPHA,[Hb]:e.ONE_MINUS_CONSTANT_ALPHA};function Pt(N,et,J,gt,ft,pt,Dt,Qt,lt,Ot){if(N===Zr){g===!0&&(At(e.BLEND),g=!1);return}if(g===!1&&(rt(e.BLEND),g=!0),N!==Eb){if(N!==u||Ot!==C){if((m!==br||b!==br)&&(e.blendEquation(e.FUNC_ADD),m=br,b=br),Ot)switch(N){case hl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _v:e.blendFunc(e.ONE,e.ONE);break;case xv:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Sv:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:fe("WebGLState: Invalid blending: ",N);break}else switch(N){case hl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _v:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case xv:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sv:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",N);break}S=null,x=null,A=null,v=null,T.set(0,0,0),D=0,u=N,C=Ot}return}ft=ft||et,pt=pt||J,Dt=Dt||gt,(et!==m||ft!==b)&&(e.blendEquationSeparate(ut[et],ut[ft]),m=et,b=ft),(J!==S||gt!==x||pt!==A||Dt!==v)&&(e.blendFuncSeparate(_t[J],_t[gt],_t[pt],_t[Dt]),S=J,x=gt,A=pt,v=Dt),(Qt.equals(T)===!1||lt!==D)&&(e.blendColor(Qt.r,Qt.g,Qt.b,lt),T.copy(Qt),D=lt),u=N,C=!1}function Ut(N,et){N.side===Yi?At(e.CULL_FACE):rt(e.CULL_FACE);let J=N.side===Zn;et&&(J=!J),Zt(J),N.blending===hl&&N.transparent===!1?Pt(Zr):Pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Se(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(e.SAMPLE_ALPHA_TO_COVERAGE):At(e.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(N){z!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),z=N)}function Kt(N){N!==Sb?(rt(e.CULL_FACE),N!==I&&(N===vv?e.cullFace(e.BACK):N===Mb?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):At(e.CULL_FACE),I=N}function Ie(N){N!==X&&(U&&e.lineWidth(N),X=N)}function Se(N,et,J){N?(rt(e.POLYGON_OFFSET_FILL),(w!==et||B!==J)&&(w=et,B=J,r.getReversed()&&(et=-et,J=-J),e.polygonOffset(et,J))):At(e.POLYGON_OFFSET_FILL)}function ke(N){N?rt(e.SCISSOR_TEST):At(e.SCISSOR_TEST)}function je(N){N===void 0&&(N=e.TEXTURE0+L-1),K!==N&&(e.activeTexture(N),K=N)}function dn(N,et,J){J===void 0&&(K===null?J=e.TEXTURE0+L-1:J=K);let gt=at[J];gt===void 0&&(gt={type:void 0,texture:void 0},at[J]=gt),(gt.type!==N||gt.texture!==et)&&(K!==J&&(e.activeTexture(J),K=J),e.bindTexture(N,et||bt[N]),gt.type=N,gt.texture=et)}function P(){const N=at[K];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Gn(){try{e.compressedTexImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function Re(){try{e.compressedTexImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function ht(){try{e.texSubImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function Wt(){try{e.compressedTexSubImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function Lt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function Ft(){try{e.texStorage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function R(){try{e.texStorage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function y(){try{e.texImage2D(...arguments)}catch(N){fe("WebGLState:",N)}}function k(){try{e.texImage3D(...arguments)}catch(N){fe("WebGLState:",N)}}function ot(N){return p[N]!==void 0?p[N]:e.getParameter(N)}function it(N,et){p[N]!==et&&(e.pixelStorei(N,et),p[N]=et)}function dt(N){Q.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function xt(N){tt.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),tt.copy(N))}function j(N,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let gt=J.get(N);gt===void 0&&(gt=e.getUniformBlockIndex(et,N.name),e.uniformBlockBinding(et,gt,gt),J.set(N,gt))}function $(N,et,J){const ft=c.get(et).get(N);l[ft]!==J&&(e.bindBufferBase(e.UNIFORM_BUFFER,ft,J),l[ft]=J)}function mt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},p={},K=null,at={},f={},l={},d=new WeakMap,_=[],M=null,g=!1,u=null,m=null,S=null,x=null,b=null,A=null,v=null,T=new Yt(0,0,0),D=0,C=!1,z=null,I=null,X=null,w=null,B=null,Q.set(0,0,e.canvas.width,e.canvas.height),tt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:rt,disable:At,bindFramebuffer:Ht,drawBuffers:F,useProgram:ct,setBlending:Pt,setMaterial:Ut,setFlipSided:Zt,setCullFace:Kt,setLineWidth:Ie,setPolygonOffset:Se,setScissorTest:ke,activeTexture:je,bindTexture:dn,unbindTexture:P,compressedTexImage2D:Gn,compressedTexImage3D:Re,texImage2D:y,texImage3D:k,pixelStorei:it,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:$,texStorage2D:Ft,texStorage3D:R,texSubImage2D:Ce,texSubImage3D:ht,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Lt,scissor:dt,viewport:xt,reset:mt}}function Aw(e,t,n,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,p=new Set;let f;const d=new WeakMap,_=new Set,M=new FinalizationRegistry(R=>_.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,y){return g?new OffscreenCanvas(R,y):Ku("canvas")}function m(R,y,k){let ot=1;const it=Ft(R);if((it.width>k||it.height>k)&&(ot=k/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const dt=Math.floor(ot*it.width),xt=Math.floor(ot*it.height);f===void 0&&(f=u(dt,xt));const j=y?u(dt,xt):f;return j.width=dt,j.height=xt,j.getContext("2d").drawImage(R,0,0,dt,xt),It("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+dt+"x"+xt+")."),j}else return"data"in R&&It("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function S(R){return R.generateMipmaps}function x(R){e.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(R,y,k,ot,it,dt=!1){if(R!==null){if(e[R]!==void 0)return e[R];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===e.RED&&(k===e.FLOAT&&(j=e.R32F),k===e.HALF_FLOAT&&(j=e.R16F),k===e.UNSIGNED_BYTE&&(j=e.R8),k===e.UNSIGNED_SHORT&&xt&&(j=xt.R16_EXT),k===e.SHORT&&xt&&(j=xt.R16_SNORM_EXT)),y===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.R8UI),k===e.UNSIGNED_SHORT&&(j=e.R16UI),k===e.UNSIGNED_INT&&(j=e.R32UI),k===e.BYTE&&(j=e.R8I),k===e.SHORT&&(j=e.R16I),k===e.INT&&(j=e.R32I)),y===e.RG&&(k===e.FLOAT&&(j=e.RG32F),k===e.HALF_FLOAT&&(j=e.RG16F),k===e.UNSIGNED_BYTE&&(j=e.RG8),k===e.UNSIGNED_SHORT&&xt&&(j=xt.RG16_EXT),k===e.SHORT&&xt&&(j=xt.RG16_SNORM_EXT)),y===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RG8UI),k===e.UNSIGNED_SHORT&&(j=e.RG16UI),k===e.UNSIGNED_INT&&(j=e.RG32UI),k===e.BYTE&&(j=e.RG8I),k===e.SHORT&&(j=e.RG16I),k===e.INT&&(j=e.RG32I)),y===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RGB8UI),k===e.UNSIGNED_SHORT&&(j=e.RGB16UI),k===e.UNSIGNED_INT&&(j=e.RGB32UI),k===e.BYTE&&(j=e.RGB8I),k===e.SHORT&&(j=e.RGB16I),k===e.INT&&(j=e.RGB32I)),y===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),k===e.UNSIGNED_INT&&(j=e.RGBA32UI),k===e.BYTE&&(j=e.RGBA8I),k===e.SHORT&&(j=e.RGBA16I),k===e.INT&&(j=e.RGBA32I)),y===e.RGB&&(k===e.UNSIGNED_SHORT&&xt&&(j=xt.RGB16_EXT),k===e.SHORT&&xt&&(j=xt.RGB16_SNORM_EXT),k===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),k===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),y===e.RGBA){const $=dt?Zu:se.getTransfer(it);k===e.FLOAT&&(j=e.RGBA32F),k===e.HALF_FLOAT&&(j=e.RGBA16F),k===e.UNSIGNED_BYTE&&(j=$===ge?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT&&xt&&(j=xt.RGBA16_EXT),k===e.SHORT&&xt&&(j=xt.RGBA16_SNORM_EXT),k===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(R,y){let k;return R?y===null||y===ia||y===fo?k=e.DEPTH24_STENCIL8:y===Oi?k=e.DEPTH32F_STENCIL8:y===Ul&&(k=e.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ia||y===fo?k=e.DEPTH_COMPONENT24:y===Oi?k=e.DEPTH_COMPONENT32F:y===Ul&&(k=e.DEPTH_COMPONENT16),k}function T(R,y){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mn&&R.minFilter!==qn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function D(R){const y=new WeakRef(R);i.get(R).__ref=y,_.add(y),M.register(R,y,y)}function C(R){const y=i.get(R).__ref;y!==void 0&&(_.delete(y),M.unregister(y))}function z(R){X(R.target)}function I(R){w(R.target)}function X(R){R.removeEventListener("dispose",z),C(R),L(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function w(R){R.removeEventListener("dispose",I),C(R),Y(R)}function B(){for(const R of _){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?w(y):X(y))}_.clear(),p.clear()}function L(R){const y=i.get(R);if(y.__webglInit===void 0)return;const k=R.source,ot=d.get(k);if(ot){const it=ot[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(R),Object.keys(ot).length===0&&d.delete(k)}i.remove(R)}function U(R){const y=i.get(R);e.deleteTexture(y.__webglTexture);const k=R.source,ot=d.get(k);delete ot[y.__cacheKey],r.memory.textures--}function Y(R){const y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const k=R.depthTexture;if(k&&k.renderTarget===R&&X(k),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let dt=0;dt<y.__webglFramebuffer[it].length;dt++)e.deleteFramebuffer(y.__webglFramebuffer[it][dt]);else e.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)e.deleteFramebuffer(y.__webglFramebuffer[it]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&e.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&e.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&e.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ot=R.textures;for(let it=0,dt=ot.length;it<dt;it++){const xt=i.get(ot[it]);xt.__webglTexture&&(e.deleteTexture(xt.__webglTexture),r.memory.textures--),i.remove(ot[it])}i.remove(R)}let G=0;function K(){G=0}function at(){return G}function Mt(R){G=R}function zt(){const R=G;return R>=a.maxTextures&&It("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,R}function Q(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function tt(R,y){const k=i.get(R);if(R.isVideoTexture&&Wt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){const ot=R.image;if(ot===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(k,R,y);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+y)}function st(R,y){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ut(k,R,y);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+y)}function bt(R,y){const k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ut(k,R,y);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+y)}function rt(R,y){const k=i.get(R);if(R.version>0&&k.__version!==R.version){Zt(k,R,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+y)}const At={[Xu]:e.REPEAT,[va]:e.CLAMP_TO_EDGE,[op]:e.MIRRORED_REPEAT},Ht={[Mn]:e.NEAREST,[kb]:e.NEAREST_MIPMAP_NEAREST,[vc]:e.NEAREST_MIPMAP_LINEAR,[qn]:e.LINEAR,[fh]:e.LINEAR_MIPMAP_NEAREST,[ts]:e.LINEAR_MIPMAP_LINEAR},F={[Yb]:e.NEVER,[ly]:e.ALWAYS,[Zb]:e.LESS,[ry]:e.LEQUAL,[Kb]:e.EQUAL,[oy]:e.GEQUAL,[Qb]:e.GREATER,[Jb]:e.NOTEQUAL};function ct(R,y){if(y.type===Oi&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===qn||y.magFilter===fh||y.magFilter===vc||y.magFilter===ts||y.minFilter===qn||y.minFilter===fh||y.minFilter===vc||y.minFilter===ts)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,At[y.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,At[y.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,At[y.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Ht[y.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Ht[y.minFilter]),y.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,F[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Mn||y.minFilter!==vc&&y.minFilter!==ts||y.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,a.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ut(R,y){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",z),D(y));const ot=y.source;let it=d.get(ot);it===void 0&&(it={},d.set(ot,it));const dt=Q(y);if(dt!==R.__cacheKey){it[dt]===void 0&&(it[dt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,k=!0),it[dt].usedTimes++;const xt=it[R.__cacheKey];xt!==void 0&&(it[R.__cacheKey].usedTimes--,xt.usedTimes===0&&U(y)),R.__cacheKey=dt,R.__webglTexture=it[dt].texture}return k}function _t(R,y,k){return Math.floor(Math.floor(R/k)/y)}function Pt(R,y,k,ot){const dt=R.updateRanges;if(dt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,k,ot,y.data);else{dt.sort((N,et)=>N.start-et.start);let xt=0;for(let N=1;N<dt.length;N++){const et=dt[xt],J=dt[N],gt=et.start+et.count,ft=_t(J.start,y.width,4),pt=_t(et.start,y.width,4);J.start<=gt+1&&ft===pt&&_t(J.start+J.count-1,y.width,4)===ft?et.count=Math.max(et.count,J.start+J.count-et.start):(++xt,dt[xt]=J)}dt.length=xt+1;const j=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),mt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let N=0,et=dt.length;N<et;N++){const J=dt[N],gt=Math.floor(J.start/4),ft=Math.ceil(J.count/4),pt=gt%y.width,Dt=Math.floor(gt/y.width),Qt=ft,lt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,pt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Dt),n.texSubImage2D(e.TEXTURE_2D,0,pt,Dt,Qt,lt,k,ot,y.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,j),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,mt)}}function Ut(R,y,k){let ot=e.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ot=e.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ot=e.TEXTURE_3D);const it=ut(R,y),dt=y.source;n.bindTexture(ot,R.__webglTexture,e.TEXTURE0+k);const xt=i.get(dt);if(dt.version!==xt.__version||it===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const lt=se.getPrimaries(se.workingColorSpace),Ot=y.colorSpace===Ya?null:se.getPrimaries(y.colorSpace),qt=y.colorSpace===Ya||lt===Ot?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let $=m(y.image,!1,a.maxTextureSize);$=Lt(y,$);const mt=s.convert(y.format,y.colorSpace),N=s.convert(y.type);let et=A(y.internalFormat,mt,N,y.normalized,y.colorSpace,y.isVideoTexture);ct(ot,y);let J;const gt=y.mipmaps,ft=y.isVideoTexture!==!0,pt=xt.__version===void 0||it===!0,Dt=dt.dataReady,Qt=T(y,$);if(y.isDepthTexture)et=v(y.format===es,y.type),pt&&(ft?n.texStorage2D(e.TEXTURE_2D,1,et,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,et,$.width,$.height,0,mt,N,null));else if(y.isDataTexture)if(gt.length>0){ft&&pt&&n.texStorage2D(e.TEXTURE_2D,Qt,et,gt[0].width,gt[0].height);for(let lt=0,Ot=gt.length;lt<Ot;lt++)J=gt[lt],ft?Dt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,J.width,J.height,mt,N,J.data):n.texImage2D(e.TEXTURE_2D,lt,et,J.width,J.height,0,mt,N,J.data);y.generateMipmaps=!1}else ft?(pt&&n.texStorage2D(e.TEXTURE_2D,Qt,et,$.width,$.height),Dt&&Pt(y,$,mt,N)):n.texImage2D(e.TEXTURE_2D,0,et,$.width,$.height,0,mt,N,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ft&&pt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,et,gt[0].width,gt[0].height,$.depth);for(let lt=0,Ot=gt.length;lt<Ot;lt++)if(J=gt[lt],y.format!==ji)if(mt!==null)if(ft){if(Dt)if(y.layerUpdates.size>0){const qt=$v(J.width,J.height,y.format,y.type);for(const yt of y.layerUpdates){const me=J.data.subarray(yt*qt/J.data.BYTES_PER_ELEMENT,(yt+1)*qt/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,yt,J.width,J.height,1,mt,me)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,$.depth,mt,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,lt,et,J.width,J.height,$.depth,0,J.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Dt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,J.width,J.height,$.depth,mt,N,J.data):n.texImage3D(e.TEXTURE_2D_ARRAY,lt,et,J.width,J.height,$.depth,0,mt,N,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ft&&pt&&n.texStorage2D(e.TEXTURE_2D,Qt,et,gt[0].width,gt[0].height);for(let lt=0,Ot=gt.length;lt<Ot;lt++)J=gt[lt],y.format!==ji?mt!==null?ft?Dt&&n.compressedTexSubImage2D(e.TEXTURE_2D,lt,0,0,J.width,J.height,mt,J.data):n.compressedTexImage2D(e.TEXTURE_2D,lt,et,J.width,J.height,0,J.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Dt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,J.width,J.height,mt,N,J.data):n.texImage2D(e.TEXTURE_2D,lt,et,J.width,J.height,0,mt,N,J.data)}else if(y.isDataArrayTexture)if(ft){if(pt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Qt,et,$.width,$.height,$.depth),Dt)if(y.layerUpdates.size>0){const lt=$v($.width,$.height,y.format,y.type);for(const Ot of y.layerUpdates){const qt=$.data.subarray(Ot*lt/$.data.BYTES_PER_ELEMENT,(Ot+1)*lt/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ot,$.width,$.height,1,mt,N,qt)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,N,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,et,$.width,$.height,$.depth,0,mt,N,$.data);else if(y.isData3DTexture)ft?(pt&&n.texStorage3D(e.TEXTURE_3D,Qt,et,$.width,$.height,$.depth),Dt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,N,$.data)):n.texImage3D(e.TEXTURE_3D,0,et,$.width,$.height,$.depth,0,mt,N,$.data);else if(y.isFramebufferTexture){if(pt)if(ft)n.texStorage2D(e.TEXTURE_2D,Qt,et,$.width,$.height);else{let lt=$.width,Ot=$.height;for(let qt=0;qt<Qt;qt++)n.texImage2D(e.TEXTURE_2D,qt,et,lt,Ot,0,mt,N,null),lt>>=1,Ot>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in e){const lt=e.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),$.parentNode!==lt){lt.appendChild($),p.add(y),lt.onpaint=Ot=>{const qt=Ot.changedElements;for(const yt of p)qt.includes(yt.image)&&(yt.needsUpdate=!0)},lt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,$);else{const qt=e.RGBA,yt=e.RGBA,me=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,qt,yt,me,$)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(gt.length>0){if(ft&&pt){const lt=Ft(gt[0]);n.texStorage2D(e.TEXTURE_2D,Qt,et,lt.width,lt.height)}for(let lt=0,Ot=gt.length;lt<Ot;lt++)J=gt[lt],ft?Dt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,mt,N,J):n.texImage2D(e.TEXTURE_2D,lt,et,mt,N,J);y.generateMipmaps=!1}else if(ft){if(pt){const lt=Ft($);n.texStorage2D(e.TEXTURE_2D,Qt,et,lt.width,lt.height)}Dt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,N,$)}else n.texImage2D(e.TEXTURE_2D,0,et,mt,N,$);S(y)&&y.mipmapsAutoUpdate===!0&&x(ot),xt.__version=dt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Zt(R,y,k){if(y.image.length!==6)return;const ot=ut(R,y),it=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+k);const dt=i.get(it);if(it.version!==dt.__version||ot===!0){n.activeTexture(e.TEXTURE0+k);const xt=se.getPrimaries(se.workingColorSpace),j=y.colorSpace===Ya?null:se.getPrimaries(y.colorSpace),$=y.colorSpace===Ya||xt===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const mt=y.isCompressedTexture||y.image[0].isCompressedTexture,N=y.image[0]&&y.image[0].isDataTexture,et=[];for(let yt=0;yt<6;yt++)!mt&&!N?et[yt]=m(y.image[yt],!0,a.maxCubemapSize):et[yt]=N?y.image[yt].image:y.image[yt],et[yt]=Lt(y,et[yt]);const J=et[0],gt=s.convert(y.format,y.colorSpace),ft=s.convert(y.type);let pt=A(y.internalFormat,gt,ft,y.normalized,y.colorSpace);const Dt=y.isVideoTexture!==!0,Qt=dt.__version===void 0||ot===!0,lt=it.dataReady;let Ot=T(y,J);ct(e.TEXTURE_CUBE_MAP,y);let qt;if(y.isDepthTexture){if(pt=v(y.format===es,y.type),Qt)if(Dt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,pt,J.width,J.height);else for(let yt=0;yt<6;yt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pt,J.width,J.height,0,gt,ft,null)}else if(mt){Dt&&Qt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ot,pt,J.width,J.height);for(let yt=0;yt<6;yt++){qt=et[yt].mipmaps;for(let me=0;me<qt.length;me++){const sn=qt[me];y.format!==ji?gt!==null?Dt?lt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,0,0,sn.width,sn.height,gt,sn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,pt,sn.width,sn.height,0,sn.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,0,0,sn.width,sn.height,gt,ft,sn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me,pt,sn.width,sn.height,0,gt,ft,sn.data)}}}else{if(qt=y.mipmaps,Dt&&Qt){qt.length>0&&Ot++;const yt=Ft(et[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ot,pt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(N){Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,et[yt].width,et[yt].height,gt,ft,et[yt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pt,et[yt].width,et[yt].height,0,gt,ft,et[yt].data);for(let me=0;me<qt.length;me++){const La=qt[me].image[yt].image;Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,0,0,La.width,La.height,gt,ft,La.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,pt,La.width,La.height,0,gt,ft,La.data)}}else{Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,gt,ft,et[yt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,pt,gt,ft,et[yt]);for(let me=0;me<qt.length;me++){const sn=qt[me];Dt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,0,0,gt,ft,sn.image[yt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+yt,me+1,pt,gt,ft,sn.image[yt])}}}S(y)&&y.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),dt.__version=it.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Kt(R,y,k,ot,it,dt){const xt=s.convert(k.format,k.colorSpace),j=s.convert(k.type),$=A(k.internalFormat,xt,j,k.normalized,k.colorSpace),mt=i.get(y),N=i.get(k);if(N.__renderTarget=y,!mt.__hasExternalTextures){const et=Math.max(1,y.width>>dt),J=Math.max(1,y.height>>dt);it===e.TEXTURE_3D||it===e.TEXTURE_2D_ARRAY?n.texImage3D(it,dt,$,et,J,y.depth,0,xt,j,null):n.texImage2D(it,dt,$,et,J,0,xt,j,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),ht(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ot,it,N.__webglTexture,0,Ce(y)):(it===e.TEXTURE_2D||it>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ot,it,N.__webglTexture,dt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ie(R,y,k){if(e.bindRenderbuffer(e.RENDERBUFFER,R),y.depthBuffer){const ot=y.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,dt=v(y.stencilBuffer,it),xt=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ht(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(y),dt,y.width,y.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(y),dt,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,dt,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xt,e.RENDERBUFFER,R)}else{const ot=y.textures;for(let it=0;it<ot.length;it++){const dt=ot[it],xt=s.convert(dt.format,dt.colorSpace),j=s.convert(dt.type),$=A(dt.internalFormat,xt,j,dt.normalized,dt.colorSpace);ht(y)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(y),$,y.width,y.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(y),$,y.width,y.height):e.renderbufferStorage(e.RENDERBUFFER,$,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(R,y,k){const ot=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const it=i.get(y.depthTexture);it.__renderTarget=y;const dt=ot?y.depthTexture.image[0]:y.depthTexture.image;(!it.__webglTexture||dt.width!==y.width||dt.height!==y.height)&&(dt.width=y.width,dt.height=y.height,y.depthTexture.needsUpdate=!0),ot?rt(y.depthTexture,0):tt(y.depthTexture,0);const xt=it.__webglTexture,j=Ce(y),$=ot?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,mt=y.depthTexture.format===es?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===_s)ht(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,mt,$,xt,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,mt,$,xt,0);else if(y.depthTexture.format===es)ht(y)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,mt,$,xt,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,mt,$,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(R){const y=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const ot=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ot){const it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=ot}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let ot=0;ot<6;ot++)Se(y.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Se(y.__webglFramebuffer[0],R,0):Se(y.__webglFramebuffer,R,0);else if(k){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]===void 0)y.__webglDepthbuffer[ot]=e.createRenderbuffer(),Ie(y.__webglDepthbuffer[ot],R,!1);else{const it=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer[ot];e.bindRenderbuffer(e.RENDERBUFFER,dt),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,dt)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ie(y.__webglDepthbuffer,R,!1);else{const it=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,dt=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,dt),e.framebufferRenderbuffer(e.FRAMEBUFFER,it,e.RENDERBUFFER,dt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function je(R,y,k){const ot=i.get(R);y!==void 0&&Kt(ot.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&ke(R)}function dn(R){const y=R.texture,k=i.get(R),ot=i.get(y);R.addEventListener("dispose",I),D(R);const it=R.textures,dt=R.isWebGLCubeRenderTarget===!0,xt=it.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=e.createTexture()),ot.__version=y.version,r.memory.textures++),dt){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let $=0;$<y.mipmaps.length;$++)k.__webglFramebuffer[j][$]=e.createFramebuffer()}else k.__webglFramebuffer[j]=e.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)k.__webglFramebuffer[j]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(xt)for(let j=0,$=it.length;j<$;j++){const mt=i.get(it[j]);mt.__webglTexture===void 0&&(mt.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&ht(R)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){const $=it[j];k.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[j]);const mt=s.convert($.format,$.colorSpace),N=s.convert($.type),et=A($.internalFormat,mt,N,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),J=Ce(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,et,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,k.__webglColorRenderbuffer[j])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),Ie(k.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(dt){n.bindTexture(e.TEXTURE_CUBE_MAP,ot.__webglTexture),ct(e.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Kt(k.__webglFramebuffer[j][$],R,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,$);else Kt(k.__webglFramebuffer[j],R,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(y)?x(e.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}else if(xt){for(let j=0,$=it.length;j<$;j++){const mt=it[j],N=i.get(mt);let et=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(et,N.__webglTexture),ct(et,mt),Kt(k.__webglFramebuffer,R,mt,e.COLOR_ATTACHMENT0+j,et,0),S(mt)&&x(et)}n.unbindTexture()}else{let j=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(j,ot.__webglTexture),ct(j,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Kt(k.__webglFramebuffer[$],R,y,e.COLOR_ATTACHMENT0,j,$);else Kt(k.__webglFramebuffer,R,y,e.COLOR_ATTACHMENT0,j,0);S(y)?x(j):y.mipmaps.length>0&&e.texParameteri(j,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&ke(R)}function P(R){const y=R.textures;for(let k=0,ot=y.length;k<ot;k++){const it=y[k];if(S(it)&&it.mipmapsAutoUpdate===!0){const dt=b(R),xt=i.get(it).__webglTexture;n.bindTexture(dt,xt),x(dt),n.unbindTexture()}}}const Gn=[];function Re(R){if(R.samples>0){if(ht(R)===!1){const y=R.textures,k=R.width,ot=R.height;let it=e.COLOR_BUFFER_BIT;const dt=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xt=i.get(R),j=y.length>1;if(j)for(let mt=0;mt<y.length;mt++)n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=e.STENCIL_BUFFER_BIT)),j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);const N=i.get(y[mt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}e.blitFramebuffer(0,0,k,ot,0,0,k,ot,it,e.NEAREST),l===!0&&(Gn.length=0,Gn.push(e.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Gn.push(dt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Gn))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let mt=0;mt<y.length;mt++){n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);const N=i.get(y[mt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function Ce(R){return Math.min(a.maxSamples,R.samples)}function ht(R){const y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Wt(R){const y=r.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Lt(R,y){const k=R.colorSpace,ot=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Yu&&k!==Ya&&(se.getTransfer(k)===ge?(ot!==ji||it!==ii)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",k)),y}function Ft(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=K,this.getTextureUnits=at,this.setTextureUnits=Mt,this.setTexture2D=tt,this.setTexture2DArray=st,this.setTexture3D=bt,this.setTextureCube=rt,this.rebindTextures=je,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Kt,this.useMultisampledRTT=ht,this.dispose=B}function Rw(e,t){function n(i,a=Ya){let s;const r=se.getTransfer(a);if(i===ii)return e.UNSIGNED_BYTE;if(i===e0)return e.UNSIGNED_SHORT_4_4_4_4;if(i===n0)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ny)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===iy)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===ty)return e.BYTE;if(i===ey)return e.SHORT;if(i===Ul)return e.UNSIGNED_SHORT;if(i===t0)return e.INT;if(i===ia)return e.UNSIGNED_INT;if(i===Oi)return e.FLOAT;if(i===aa)return e.HALF_FLOAT;if(i===ay)return e.ALPHA;if(i===sy)return e.RGB;if(i===ji)return e.RGBA;if(i===_s)return e.DEPTH_COMPONENT;if(i===es)return e.DEPTH_STENCIL;if(i===i0)return e.RED;if(i===a0)return e.RED_INTEGER;if(i===Js)return e.RG;if(i===s0)return e.RG_INTEGER;if(i===r0)return e.RGBA_INTEGER;if(i===cu||i===uu||i===fu||i===hu)if(r===ge)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===cu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===cu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===uu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lp||i===cp||i===up||i===fp)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===up)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hp||i===dp||i===pp||i===mp||i===gp||i===Wu||i===vp)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===hp||i===dp)return r===ge?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===pp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===mp)return s.COMPRESSED_R11_EAC;if(i===gp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wu)return s.COMPRESSED_RG11_EAC;if(i===vp)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_p||i===xp||i===Sp||i===Mp||i===yp||i===Ep||i===Tp||i===bp||i===Ap||i===Rp||i===Cp||i===wp||i===Np||i===Dp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===_p)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ep)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Tp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ap)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Np)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dp)return r===ge?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lp||i===Up||i===Op)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Lp)return r===ge?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Up)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Op)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zp||i===Pp||i===qu||i===Ip)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===zp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Pp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ip)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const Cw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ww=`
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

}`;class Nw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new Sy(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new js({vertexShader:Cw,fragmentShader:ww,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Pe(new ya(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dw extends ar{constructor(t,n){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,d=null,_=null;const M=typeof XRWebGLBinding<"u",g=new Nw,u={},m=n.getContextAttributes();let S=null,x=null;const b=[],A=[],v=new ae;let T=null,D=null;const C=new Di;C.viewport=new He;const z=new Di;z.viewport=new He;const I=[C,z],X=new kA;let w=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let tt=b[Q];return tt===void 0&&(tt=new Sh,b[Q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Q){let tt=b[Q];return tt===void 0&&(tt=new Sh,b[Q]=tt),tt.getGripSpace()},this.getHand=function(Q){let tt=b[Q];return tt===void 0&&(tt=new Sh,b[Q]=tt),tt.getHandSpace()};function L(Q){const tt=A.indexOf(Q.inputSource);if(tt===-1)return;const st=b[tt];st!==void 0&&(st.update(Q.inputSource,Q.frame,c||r),st.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){a.removeEventListener("select",L),a.removeEventListener("selectstart",L),a.removeEventListener("selectend",L),a.removeEventListener("squeeze",L),a.removeEventListener("squeezestart",L),a.removeEventListener("squeezeend",L),a.removeEventListener("end",U),a.removeEventListener("inputsourceschange",Y);for(let Q=0;Q<b.length;Q++){const tt=A[Q];tt!==null&&(A[Q]=null,b[Q].disconnect(tt))}w=null,B=null,g.reset();for(const Q in u)delete u[Q];if(t.setRenderTarget(S),d=null,f=null,p=null,a=null,x=null,zt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),D!==null){const Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(Q){if(a=Q,a!==null){if(S=t.getRenderTarget(),a.addEventListener("select",L),a.addEventListener("selectstart",L),a.addEventListener("selectend",L),a.addEventListener("squeeze",L),a.addEventListener("squeezestart",L),a.addEventListener("squeezeend",L),a.addEventListener("end",U),a.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await n.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,bt=null,rt=null;m.depth&&(rt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,st=m.stencil?es:_s,bt=m.stencil?fo:ia);const At={colorFormat:n.RGBA8,depthFormat:rt,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(At),a.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ea(f.textureWidth,f.textureHeight,{format:ji,type:ii,depthTexture:new ho(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(a,n,st),a.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new ea(d.framebufferWidth,d.framebufferHeight,{format:ji,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),zt.setContext(a),zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(Q){for(let tt=0;tt<Q.removed.length;tt++){const st=Q.removed[tt],bt=A.indexOf(st);bt>=0&&(A[bt]=null,b[bt].disconnect(st))}for(let tt=0;tt<Q.added.length;tt++){const st=Q.added[tt];let bt=A.indexOf(st);if(bt===-1){for(let At=0;At<b.length;At++)if(At>=A.length){A.push(st),bt=At;break}else if(A[At]===null){A[At]=st,bt=At;break}if(bt===-1)break}const rt=b[bt];rt&&rt.connect(st)}}function G(Q,tt){tt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(tt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(a===null)return;let tt=Q.near,st=Q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(st=g.depthFar)),X.near=z.near=C.near=tt,X.far=z.far=C.far=st,(w!==X.near||B!==X.far)&&(a.updateRenderState({depthNear:X.near,depthFar:X.far}),w=X.near,B=X.far),X.layers.mask=Q.layers.mask|6,C.layers.mask=X.layers.mask&-5,z.layers.mask=X.layers.mask&-3;const bt=Q.parent,rt=X.cameras;G(X,bt);for(let At=0;At<rt.length;At++)G(rt[At],bt);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,X,bt)};function K(Q,tt,st){st===null?Q.matrix.copy(tt.matrixWorld):(Q.matrix.copy(st.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(tt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(tt.projectionMatrix),Q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Fp*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(Q){return u[Q]};let at=null;function Mt(Q,tt){if(h=tt.getViewerPose(c||r),_=tt,h!==null){const st=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let bt=!1;st.length!==X.cameras.length&&(X.cameras.length=0,bt=!0);for(let F=0;F<st.length;F++){const ct=st[F];let ut=null;if(d!==null)ut=d.getViewport(ct);else{const Pt=p.getViewSubImage(f,ct);ut=Pt.viewport,F===0&&(t.setRenderTargetTextures(x,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(x))}let _t=I[F];_t===void 0&&(_t=new Di,_t.layers.enable(F),_t.viewport=new He,I[F]=_t),_t.matrix.fromArray(ct.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(ct.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(ut.x,ut.y,ut.width,ut.height),F===0&&(X.matrix.copy(_t.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),bt===!0&&X.cameras.push(_t)}const rt=a.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const F=p.getDepthInformation(st[0]);F&&F.isValid&&F.texture&&g.init(F,a.renderState)}if(rt&&rt.includes("camera-access")&&M){t.state.unbindTexture(),p=i.getBinding();for(let F=0;F<st.length;F++){const ct=st[F].camera;if(ct){let ut=u[ct];ut||(ut=new Sy,u[ct]=ut);const _t=p.getCameraImage(ct);ut.sourceTexture=_t}}}}for(let st=0;st<b.length;st++){const bt=A[st],rt=b[st];bt!==null&&rt!==void 0&&rt.update(bt,tt,c||r)}at&&at(Q,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),_=null}const zt=new Ty;zt.setAnimationLoop(Mt),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}}const Lw=new ye,Oy=new Gt;Oy.set(-1,0,0,0,1,0,0,0,1);function Uw(e,t){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,My(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function a(g,u,m,S,x){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(g,u):u.isMeshLambertMaterial?(s(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(g,u),p(g,u)):u.isMeshPhongMaterial?(s(g,u),h(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(g,u),f(g,u),u.isMeshPhysicalMaterial&&d(g,u,x)):u.isMeshMatcapMaterial?(s(g,u),_(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),M(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,m,S):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Zn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Zn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const m=t.get(u),S=m.envMap,x=m.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Lw.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Oy),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,m,S){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=S*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,m){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Zn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function M(g,u){const m=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Ow(e,t,n,i){let a={},s={};function r(m,S){const x=S.program;i.uniformBlockBinding(m,x,a[m.id])}function o(m,S){let x=a[m.id];x===void 0&&(_(m),x=l(m),a[m.id]=x,m.addEventListener("dispose",g));const b=S.program;i.updateUBOMapping(m,b);const A=t.render.frame;s[m.id]!==A&&(c(m),s[m.id]=A)}function l(m){const S=e.createBuffer(),x=m.__size,b=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,x,b),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(m){const S=a[m.id],x=m.uniforms,b=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let A=0,v=x.length;A<v;A++){const T=x[A];if(Array.isArray(T))for(let D=0,C=T.length;D<C;D++)h(T[D],A,D,b);else h(T,A,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(m,S,x,b){if(f(m,S,x,b)===!0){const A=m.__offset,v=m.value;if(Array.isArray(v)){let T=0;for(let D=0;D<v.length;D++){const C=v[D],z=M(C,!0);p(C,m.__data,T),T+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,S,x){typeof m=="number"||typeof m=="boolean"?S[x]=m:m.isMatrix3?(S[x]=m.elements[0],S[x+1]=m.elements[1],S[x+2]=m.elements[2],S[x+3]=0,S[x+4]=m.elements[3],S[x+5]=m.elements[4],S[x+6]=m.elements[5],S[x+7]=0,S[x+8]=m.elements[6],S[x+9]=m.elements[7],S[x+10]=m.elements[8],S[x+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-x),x):m.toArray(S,x)}function f(m,S,x,b){const A=m.value,v=S+"_"+x;if(Array.isArray(A)){b[v]===void 0&&(b[v]=[]);const T=b[v];let D=!1;for(let C=0;C<A.length;C++)d(A[C],T,C)===!0&&(D=!0);return D}return d(A,b,v)}function d(m,S,x){if(S[x]===void 0)return typeof m=="number"||typeof m=="boolean"?S[x]=m:ArrayBuffer.isView(m)?S[x]=m.slice():S[x]=m.clone(),!0;{const b=S[x];if(typeof m=="number"||typeof m=="boolean"){if(b!==m)return S[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(b.equals(m)===!1)return b.copy(m),!0}}return!1}function _(m){const S=m.uniforms;let x=0;const b=16;for(let v=0,T=S.length;v<T;v++){const D=Array.isArray(S[v])?S[v]:[S[v]];for(let C=0,z=D.length;C<z;C++){const I=D[C],X=Array.isArray(I.value)?I.value:[I.value],w=Array.isArray(S[v])||Array.isArray(I.value);let B=x;for(let U=0,Y=X.length;U<Y;U++){const G=X[U],K=M(G,w),at=x%b,Mt=at%K.boundary,zt=at+Mt;x+=Mt,zt!==0&&b-zt<K.storage&&(x+=b-zt),U===0&&(B=x),x+=K.storage}const L=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new L((x-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}const A=x%b;return A>0&&(x+=b-A),m.__size=x,m.__cache={},this}function M(m,S){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):It("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(m){const S=m.target;S.removeEventListener("dispose",g),e.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function u(){for(const m in a)e.deleteBuffer(a[m]);a={},s={}}return{bind:r,update:o,dispose:u}}const zw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vi=null;function Pw(){return Vi===null&&(Vi=new gy(zw,16,16,Js,aa),Vi.name="DFG_LUT",Vi.minFilter=qn,Vi.magFilter=qn,Vi.wrapS=va,Vi.wrapT=va,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}class Iw{constructor(t={}){const{canvas:n=tA(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=ii}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const M=d,g=new Set([r0,s0,a0]),u=new Set([ii,ia,Ul,fo,e0,n0]),m=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let b=null,A=null;const v=[],T=[];let D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let z=!1,I=null,X=null,w=null,B=null;this._outputColorSpace=vn;let L=0,U=0,Y=null,G=-1,K=null;const at=new He,Mt=new He;let zt=null;const Q=new Yt(0);let tt=0,st=n.width,bt=n.height,rt=1,At=null,Ht=null;const F=new He(0,0,st,bt),ct=new He(0,0,st,bt);let ut=!1;const _t=new zl,Pt=new u0;let Ut=!1,Zt=!1;const Kt=new ye,Ie=new q,Se=new He,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function dn(){return Y===null?rt:1}let P=i;function Gn(E,O){return n.getContext(E,O)}let Re,Ce,ht,Wt,Lt,Ft,R,y,k,ot,it,dt,xt,j,$,mt,N,et,J,gt,ft,pt,Dt;try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${jm}`),n.addEventListener("webglcontextlost",Ot,!1),n.addEventListener("webglcontextrestored",qt,!1),n.addEventListener("webglcontextcreationerror",yt,!1),P===null){const O="webgl2";if(P=Gn(O,E),P===null)throw Gn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(E){throw n.removeEventListener("webglcontextlost",Ot,!1),n.removeEventListener("webglcontextrestored",qt,!1),n.removeEventListener("webglcontextcreationerror",yt,!1),fe("WebGLRenderer: "+E.message),E}function Qt(){Re=new H3(P),Re.init(),ft=new Rw(P,Re),Ce=new w3(P,Re,t,ft),ht=new bw(P,Re),Ce.reversedDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),X=P.createFramebuffer(),w=P.createFramebuffer(),B=P.createFramebuffer(),Wt=new k3(P),Lt=new fw,Ft=new Aw(P,Re,ht,Lt,Ce,ft,Wt),R=new F3(C),y=new WA(P),pt=new R3(P,y),k=new G3(P,y,Wt,pt),ot=new W3(P,k,y,pt,Wt),et=new X3(P,Ce,Ft),$=new N3(Lt),it=new uw(C,R,Re,Ce,pt,$),dt=new Uw(C,Lt),xt=new dw,j=new xw(Re),N=new A3(C,R,ht,ot,_,l),mt=new Tw(C,ot,Ce),Dt=new Ow(P,Wt,Ce,ht),J=new C3(P,Re,Wt),gt=new V3(P,Re,Wt),Wt.programs=it.programs,C.capabilities=Ce,C.extensions=Re,C.properties=Lt,C.renderLists=xt,C.shadowMap=mt,C.state=ht,C.info=Wt}M!==ii&&(D=new Y3(M,n.width,n.height,o,a,s));const lt=new Dw(C,P);this.xr=lt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=Re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(E){E!==void 0&&(rt=E,this.setSize(st,bt,!1))},this.getSize=function(E){return E.set(st,bt)},this.setSize=function(E,O,Z=!0){if(lt.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,bt=O,n.width=Math.floor(E*rt),n.height=Math.floor(O*rt),Z===!0&&(n.style.width=E+"px",n.style.height=O+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(st*rt,bt*rt).floor()},this.setDrawingBufferSize=function(E,O,Z){st=E,bt=O,rt=Z,n.width=Math.floor(E*Z),n.height=Math.floor(O*Z),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(M===ii){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(at)},this.getViewport=function(E){return E.copy(F)},this.setViewport=function(E,O,Z,V){E.isVector4?F.set(E.x,E.y,E.z,E.w):F.set(E,O,Z,V),ht.viewport(at.copy(F).multiplyScalar(dn()).round())},this.getScissor=function(E){return E.copy(ct)},this.setScissor=function(E,O,Z,V){E.isVector4?ct.set(E.x,E.y,E.z,E.w):ct.set(E,O,Z,V),ht.scissor(Mt.copy(ct).multiplyScalar(dn()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){ht.setScissorTest(ut=E)},this.setOpaqueSort=function(E){At=E},this.setTransparentSort=function(E){Ht=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let V=0;if(E){let W=!1;if(Y!==null){const St=Y.texture.format;W=g.has(St)}if(W){const St=Y.texture.type,Rt=u.has(St),vt=N.getClearColor(),Tt=N.getClearAlpha(),Nt=vt.r,kt=vt.g,ee=vt.b;Rt?(m[0]=Nt,m[1]=kt,m[2]=ee,m[3]=Tt,P.clearBufferuiv(P.COLOR,0,m)):(S[0]=Nt,S[1]=kt,S[2]=ee,S[3]=Tt,P.clearBufferiv(P.COLOR,0,S))}else V|=P.COLOR_BUFFER_BIT}O&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){n.removeEventListener("webglcontextlost",Ot,!1),n.removeEventListener("webglcontextrestored",qt,!1),n.removeEventListener("webglcontextcreationerror",yt,!1),N.dispose(),xt.dispose(),j.dispose(),Ft.dispose(),Lt.dispose(),R.dispose(),ot.dispose(),k.dispose(),pt.dispose(),Dt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",x0),lt.removeEventListener("sessionend",S0),ys.stop()};function Ot(E){E.preventDefault(),Ev("WebGLRenderer: Context Lost."),z=!0}function qt(){Ev("WebGLRenderer: Context Restored."),z=!1;const E=Wt.autoReset,O=mt.enabled,Z=mt.autoUpdate,V=mt.needsUpdate,W=mt.type;Qt(),Wt.autoReset=E,mt.enabled=O,mt.autoUpdate=Z,mt.needsUpdate=V,mt.type=W}function yt(E){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){const O=E.target;O.removeEventListener("dispose",me),sn(O)}function sn(E){La(E),Lt.remove(E)}function La(E){const O=Lt.get(E).programs;O!==void 0&&(O.forEach(function(Z){it.releaseProgram(Z)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,V,W,St){O===null&&(O=ke);const Rt=W.isMesh&&W.matrixWorld.determinantAffine()<0,vt=Vy(E,O,Z,V,W);ht.setMaterial(V,Rt);let Tt=Z.index,Nt=1;if(V.wireframe===!0){if(Tt=k.getWireframeAttribute(Z),Tt===void 0)return;Nt=2}const kt=Z.drawRange,ee=Z.attributes.position;let Ct=kt.start*Nt,ne=(kt.start+kt.count)*Nt;St!==null&&(Ct=Math.max(Ct,St.start*Nt),ne=Math.min(ne,(St.start+St.count)*Nt)),Tt!==null?(Ct=Math.max(Ct,0),ne=Math.min(ne,Tt.count)):ee!=null&&(Ct=Math.max(Ct,0),ne=Math.min(ne,ee.count));const Ye=ne-Ct;if(Ye<0||Ye===1/0)return;pt.setup(W,V,vt,Z,Tt);let we,Ee=J;if(Tt!==null&&(we=y.get(Tt),Ee=gt,Ee.setIndex(we)),W.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*dn()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(W.isLine){let An=V.linewidth;An===void 0&&(An=1),ht.setLineWidth(An*dn()),W.isLineSegments?Ee.setMode(P.LINES):W.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else W.isPoints?Ee.setMode(P.POINTS):W.isSprite&&Ee.setMode(P.TRIANGLES);if(W.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const An=W._multiDrawStarts,wt=W._multiDrawCounts,Un=W._multiDrawCount,ue=Tt?y.get(Tt).bytesPerElement:1,Es=Lt.get(V).currentProgram.getUniforms();for(let Rn=0;Rn<Un;Rn++)Es.setValue(P,"_gl_DrawID",Rn),Ee.render(An[Rn]/ue,wt[Rn])}else if(W.isInstancedMesh)Ee.renderInstances(Ct,Ye,W.count);else if(Z.isInstancedBufferGeometry){const An=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,An);Ee.renderInstances(Ct,Ye,wt)}else Ee.render(Ct,Ye)};function _0(E,O,Z,V){I!==null&&E.isNodeMaterial&&I.setObject(V,E),Ut===!0&&$.setState(E,Z,!1),E.transparent===!0&&E.side===Yi&&E.forceSinglePass===!1?(E.side=Zn,E.needsUpdate=!0,Ro(E,O,V),E.side=Qs,E.needsUpdate=!0,Ro(E,O,V),E.side=Yi):Ro(E,O,V)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),I!==null&&I.renderStart(E,O,Z),A=j.get(Z),A.init(O),T.push(A),Z.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),I!==null&&I.updateLights(A.state.lightsArray),Zt=this.localClippingEnabled,Ut=$.init(this.clippingPlanes,Zt),Ut===!0&&$.setGlobalState(this.clippingPlanes,O),I!==null&&mt.render(A.state.shadowsArray,Z,O);const V=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const St=W.material;if(St)if(Array.isArray(St))for(let Rt=0;Rt<St.length;Rt++){const vt=St[Rt];_0(vt,Z,O,W),V.add(vt)}else _0(St,Z,O,W),V.add(St)}),A=T.pop(),I!==null&&I.renderEnd(),V},this.compileAsync=function(E,O,Z=null){const V=this.compile(E,O,Z);return new Promise(W=>{function St(){if(V.forEach(function(Rt){const Tt=Lt.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&V.delete(Rt)}),V.size===0){W(E);return}setTimeout(St,10)}Re.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Af=null;function Hy(E){Af&&Af(E)}function x0(){ys.stop()}function S0(){ys.start()}const ys=new Ty;ys.setAnimationLoop(Hy),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(E){Af=E,lt.setAnimationLoop(E),E===null?ys.stop():ys.start()},lt.addEventListener("sessionstart",x0),lt.addEventListener("sessionend",S0),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;I!==null&&I.renderStart(E,O);const Z=lt.enabled===!0&&lt.isPresenting===!0,V=D!==null&&(Y===null||Z)&&D.begin(C,Y);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(O),O=lt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,O,Y),A=j.get(E,T.length),A.init(O),A.state.textureUnits=Ft.getTextureUnits(),T.push(A),Kt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Pt.setFromArrayCamera(O):_t.setFromProjectionMatrix(Kt,zi,O.reversedDepth),Zt=this.localClippingEnabled,Ut=$.init(this.clippingPlanes,Zt),b=xt.get(E,v.length),b.init(),v.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){const Rt=C.xr.getDepthSensingMesh();Rt!==null&&Rf(Rt,O,-1/0,C.sortObjects)}Rf(E,O,0,C.sortObjects),b.finish(),I!==null&&I.updateLights(A.state.lightsArray),C.sortObjects===!0&&b.sort(At,Ht),je=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,je&&N.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&$.beginShadows();const W=A.state.shadowsArray;if(mt.render(W,E,O),Ut===!0&&$.endShadows(),(V&&D.hasRenderPass())===!1){const Rt=b.opaque,vt=b.transmissive;if(A.setupLights(),O.isArrayCamera){const Tt=O.cameras;if(vt.length>0)for(let Nt=0,kt=Tt.length;Nt<kt;Nt++){const ee=Tt[Nt];y0(Rt,vt,E,ee)}je&&N.render(E);for(let Nt=0,kt=Tt.length;Nt<kt;Nt++){const ee=Tt[Nt];M0(b,E,ee,ee.viewport)}}else vt.length>0&&y0(Rt,vt,E,O),je&&N.render(E),M0(b,E,O)}Y!==null&&U===0&&(Ft.updateMultisampleRenderTarget(Y),Ft.updateRenderTargetMipmap(Y)),V&&D.end(C),E.isScene===!0&&E.onAfterRender(C,E,O),pt.resetDefaultState(),G=-1,K=null,T.pop(),T.length>0?(A=T[T.length-1],Ft.setTextureUnits(A.state.textureUnits),Ut===!0&&$.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,I!==null&&I.renderEnd()};function Rf(E,O,Z,V){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const Rt=O.isArrayCamera?Pt:_t;if(!E.frustumCulled||E.intersectsFrustum(Rt)){V&&Se.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Kt);const vt=ot.update(E),Tt=E.material;Tt.visible&&b.push(E,vt,Tt,Z,Se.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const Rt=O.isArrayCamera?Pt:_t;if(!E.frustumCulled||E.intersectsFrustum(Rt)){const vt=ot.update(E),Tt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Se.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Se.copy(vt.boundingSphere.center)),Se.applyMatrix4(E.matrixWorld).applyMatrix4(Kt)),Array.isArray(Tt)){const Nt=vt.groups;for(let kt=0,ee=Nt.length;kt<ee;kt++){const Ct=Nt[kt],ne=Tt[Ct.materialIndex];ne&&ne.visible&&b.push(E,vt,ne,Z,Se.z,Ct,O)}}else Tt.visible&&b.push(E,vt,Tt,Z,Se.z,null,O)}}}const St=E.children;for(let Rt=0,vt=St.length;Rt<vt;Rt++)Rf(St[Rt],O,Z,V)}function M0(E,O,Z,V){const{opaque:W,transmissive:St,transparent:Rt}=E;A.setupLightsView(Z),Ut===!0&&$.setGlobalState(C.clippingPlanes,Z),V&&ht.viewport(at.copy(V)),W.length>0&&Ql(W,O,Z),St.length>0&&Ql(St,O,Z),Rt.length>0&&Ql(Rt,O,Z),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function y0(E,O,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){const Ct=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new ea(1,1,{generateMipmaps:!0,type:Ct?aa:ii,minFilter:ts,samples:Math.max(4,Ce.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}const St=A.state.transmissionRenderTarget[V.id],Rt=V.viewport||at;St.setSize(Rt.z*C.transmissionResolutionScale,Rt.w*C.transmissionResolutionScale);const vt=C.getRenderTarget(),Tt=C.getActiveCubeFace(),Nt=C.getActiveMipmapLevel();C.setRenderTarget(St),C.getClearColor(Q),tt=C.getClearAlpha(),tt<1&&C.setClearColor(16777215,.5),C.clear(),je&&N.render(Z);const kt=C.toneMapping;C.toneMapping=Sa;const ee=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),Ut===!0&&$.setGlobalState(C.clippingPlanes,V),Ql(E,Z,V),Ft.updateMultisampleRenderTarget(St),Ft.updateRenderTargetMipmap(St),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ne=0,Ye=O.length;ne<Ye;ne++){const we=O[ne],{object:Ee,geometry:An,material:wt,group:Un}=we;if(wt.side===Yi&&Ee.layers.test(V.layers)){const ue=wt.side;wt.side=Zn,wt.needsUpdate=!0,E0(Ee,Z,V,An,wt,Un),wt.side=ue,wt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Ft.updateMultisampleRenderTarget(St),Ft.updateRenderTargetMipmap(St))}C.setRenderTarget(vt,Tt,Nt),C.setClearColor(Q,tt),ee!==void 0&&(V.viewport=ee),C.toneMapping=kt}function Ql(E,O,Z){const V=O.isScene===!0?O.overrideMaterial:null;for(let W=0,St=E.length;W<St;W++){const Rt=E[W],{object:vt,geometry:Tt,group:Nt}=Rt;let kt=Rt.material;kt.allowOverride===!0&&V!==null&&(kt=V),vt.layers.test(Z.layers)&&E0(vt,O,Z,Tt,kt,Nt)}}function E0(E,O,Z,V,W,St){I!==null&&W.isNodeMaterial&&I.setObject(E,W),E.onBeforeRender(C,O,Z,V,W,St),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(C,O,Z,V,E,St),W.transparent===!0&&W.side===Yi&&W.forceSinglePass===!1?(W.side=Zn,W.needsUpdate=!0,C.renderBufferDirect(Z,O,V,W,E,St),W.side=Qs,W.needsUpdate=!0,C.renderBufferDirect(Z,O,V,W,E,St),W.side=Yi):C.renderBufferDirect(Z,O,V,W,E,St),E.onAfterRender(C,O,Z,V,W,St)}function T0(E){let O=0;for(const Z of E)Z.texture!==null&&O++;return O}function Ro(E,O,Z){O.isScene!==!0&&(O=ke);const V=Lt.get(E),W=A.state.lights,St=A.state.shadowsArray,Rt=W.state.version,vt=it.getParameters(E,W.state,St,O,Z,A.state.lightProbeGridArray),Tt=it.getProgramCacheKey(vt);let Nt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=R.get(E.envMap||V.environment,kt),V.envMapRotation=V.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",me),Nt=new Map,V.programs=Nt,V.programVariants=new Map);let ee=Nt.get(Tt);if(ee!==void 0){if(V.currentProgram===ee&&V.lightsStateVersion===Rt)return A0(E,vt),ee}else vt.uniforms=it.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Z,vt),E.onBeforeCompile(vt,C),ee=it.acquireProgram(vt,Tt),Nt.set(Tt,ee),V.uniforms=vt.uniforms;const Ct=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=$.uniform),A0(E,vt),V.needsLights=Xy(E),V.lightsStateVersion=Rt,V.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.lightProbe.value=W.state.probe,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=T0(A.state.lightProbeGridArray),V.currentProgram=ee,V.uniformsList=null,ee}function Gy(E,O,Z,V,W){const St=Lt.get(E),Rt=St.currentProgram.id+","+V+","+W;let vt=St.programVariants.get(Rt);return vt===void 0?(vt=Ro(E,O,Z),St.programVariants.set(Rt,vt)):(St.currentProgram=vt,St.uniformsList=null,St.outputColorSpace=V,St.toneMapping=W),vt}function b0(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=pu.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function A0(E,O){const Z=Lt.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Vy(E,O,Z,V,W){O.isScene!==!0&&(O=ke),Ft.resetTextureUnits();const St=O.fog,Rt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,vt=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:se.workingColorSpace,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Nt=R.get(V.envMap||Rt,Tt),kt=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ee=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!Z.morphAttributes.position,ne=!!Z.morphAttributes.normal,Ye=!!Z.morphAttributes.color;let we=Sa;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(we=C.toneMapping);const Ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,An=Ee!==void 0?Ee.length:0,wt=Lt.get(V),Un=A.state.lights;if(Ut===!0&&(Zt===!0||E!==K)){const Be=E===K&&V.id===G;$.setState(V,E,Be)}let ue=!1,Es=!1;V.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Un.state.version||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==Nt||V.fog===!0&&wt.fog!==St||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==$.numPlanes||wt.numIntersection!==$.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==ee||wt.morphTargets!==Ct||wt.morphNormals!==ne||wt.morphColors!==Ye||wt.morphTargetsCount!==An||wt.numLightProbeGrids!==T0(A.state.lightProbeGridArray)?ue=!0:(wt.outputColorSpace!==vt||wt.toneMapping!==we)&&(Es=!0):(ue=!0,wt.__version=V.version);let Rn=wt.currentProgram;(ue===!0||Es===!0)&&(Rn=Es===!0?Gy(V,O,W,vt,we):Ro(V,O,W),I&&V.isNodeMaterial&&I.onUpdateProgram(V,Rn,wt));let Jl=!1,Ua=!1,Ts=!1;const oe=Rn.getUniforms(),pn=wt.uniforms;if(ht.useProgram(Rn.program)&&(Jl=!0,Ua=!0,Ts=!0),V.id!==G&&(G=V.id,Ua=!0),Jl||K!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),oe.setValue(P,"projectionMatrix",E.projectionMatrix),oe.setValue(P,"viewMatrix",E.matrixWorldInverse);const rn=oe.map.cameraPosition;rn!==void 0&&rn.setValue(P,Ie.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&oe.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&oe.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,Ua=!0,Ts=!0)}if(wt.needsLights&&(Un.state.sunShadowMap.length>0&&oe.setValue(P,"sunShadowMap",Un.state.sunShadowMap,Ft),Un.state.directionalShadowMap.length>0&&oe.setValue(P,"directionalShadowMap",Un.state.directionalShadowMap,Ft),Un.state.spotShadowMap.length>0&&oe.setValue(P,"spotShadowMap",Un.state.spotShadowMap,Ft),Un.state.pointShadowMap.length>0&&oe.setValue(P,"pointShadowMap",Un.state.pointShadowMap,Ft)),W.isSkinnedMesh){oe.setOptional(P,W,"bindMatrix"),oe.setOptional(P,W,"bindMatrixInverse");const Be=W.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),oe.setValue(P,"boneTexture",Be.boneTexture,Ft))}W.isBatchedMesh&&(oe.setOptional(P,W,"batchingTexture"),oe.setValue(P,"batchingTexture",W._matricesTexture,Ft),oe.setOptional(P,W,"batchingIdTexture"),oe.setValue(P,"batchingIdTexture",W._indirectTexture,Ft),oe.setOptional(P,W,"batchingColorTexture"),W._colorsTexture!==null&&oe.setValue(P,"batchingColorTexture",W._colorsTexture,Ft));const Ti=Z.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&et.update(W,Z,Rn),(Ua||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,oe.setValue(P,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(pn.envMapIntensity.value=O.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=Pw()),Ua){if(oe.setValue(P,"toneMappingExposure",C.toneMappingExposure),wt.needsLights&&ky(pn,Ts),St&&V.fog===!0&&dt.refreshFogUniforms(pn,St),dt.refreshMaterialUniforms(pn,V,rt,bt,A.state.transmissionRenderTarget[E.id]),wt.needsLights&&wt.numLightProbeGrids>0){const Be=x;let rn=0;for(const oa of A.state.lightProbeGridArray)oa.texture!==null&&(Be.textures[rn]=oa.texture,Be.min[rn]=oa.boundingBox.min,Be.max[rn]=oa.boundingBox.max,Be.resolution[rn]=oa.resolution,rn++);for(const oa in Be)Be[oa].length=rn;pn.probesSH.value=Be.textures,pn.probesMin.value=Be.min,pn.probesMax.value=Be.max,pn.probesResolution.value=Be.resolution}pu.upload(P,b0(wt),pn,Ft)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(pu.upload(P,b0(wt),pn,Ft),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&oe.setValue(P,"center",W.center),oe.setValue(P,"modelViewMatrix",W.modelViewMatrix),oe.setValue(P,"normalMatrix",W.normalMatrix),oe.setValue(P,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const Be=V.uniformsGroups;for(let rn=0,oa=Be.length;rn<oa;rn++){const C0=Be[rn];Dt.update(C0,Rn),Dt.bind(C0,Rn)}}return Rn}function ky(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function Xy(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(E,O,Z){const V=Lt.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=O,Lt.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const Z=Lt.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){Y=E,L=O,U=Z;let V=null,W=!1,St=!1;if(E){const vt=Lt.get(E);if(vt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(P.FRAMEBUFFER,vt.__webglFramebuffer),at.copy(E.viewport),Mt.copy(E.scissor),zt=E.scissorTest,ht.viewport(at),ht.scissor(Mt),ht.setScissorTest(zt),G=-1;return}else if(vt.__webglFramebuffer===void 0)Ft.setupRenderTarget(E);else if(vt.__hasExternalTextures)Ft.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const kt=E.depthTexture;if(vt.__boundDepthTexture!==kt){if(kt!==null&&Lt.has(kt)&&(E.width!==kt.image.width||E.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(E)}}const Tt=E.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(St=!0);const Nt=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Nt[O])?V=Nt[O][Z]:V=Nt[O],W=!0):E.samples>0&&Ft.useMultisampledRTT(E)===!1?V=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Nt)?V=Nt[Z]:V=Nt,at.copy(E.viewport),Mt.copy(E.scissor),zt=E.scissorTest}else at.copy(F).multiplyScalar(rt).floor(),Mt.copy(ct).multiplyScalar(rt).floor(),zt=ut;if(Z!==0&&(V=X),ht.bindFramebuffer(P.FRAMEBUFFER,V)&&ht.drawBuffers(E,V),ht.viewport(at),ht.scissor(Mt),ht.setScissorTest(zt),W){const vt=Lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,vt.__webglTexture,Z)}else if(St){const vt=O;for(let Tt=0;Tt<E.textures.length;Tt++){const Nt=Lt.get(E.textures[Tt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Tt,Nt.__webglTexture,Z,vt)}}else if(E!==null&&Z!==0){const vt=Lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vt.__webglTexture,Z)}G=-1};function R0(E){const O=Lt.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=Ce.textureFormatReadable(E.format),O.__typeReadable=Ce.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Z,V,W,St,Rt,vt=0){if(!(E&&E.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){ht.bindFramebuffer(P.FRAMEBUFFER,Tt);try{const Nt=E.textures[vt],kt=Nt.format,ee=Nt.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt);const Ct=R0(Nt);if(Ct.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-V&&Z>=0&&Z<=E.height-W&&P.readPixels(O,Z,V,W,ft.convert(kt),ft.convert(ee),St)}finally{const Nt=Y!==null?Lt.get(Y).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,V,W,St,Rt,vt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(O>=0&&O<=E.width-V&&Z>=0&&Z<=E.height-W){ht.bindFramebuffer(P.FRAMEBUFFER,Tt);const Nt=E.textures[vt],kt=Nt.format,ee=Nt.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+vt);const Ct=R0(Nt);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.bufferData(P.PIXEL_PACK_BUFFER,St.byteLength,P.STREAM_READ),P.readPixels(O,Z,V,W,ft.convert(kt),ft.convert(ee),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);const Ye=Y!==null?Lt.get(Y).__webglFramebuffer:null;ht.bindFramebuffer(P.FRAMEBUFFER,Ye);const we=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await eA(P,we,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ne),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,St),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(ne),P.deleteSync(we),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){const V=Math.pow(2,-Z),W=Math.floor(E.image.width*V),St=Math.floor(E.image.height*V),Rt=O!==null?O.x:0,vt=O!==null?O.y:0;Ft.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Rt,vt,W,St),ht.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,V=null,W=0,St=0){let Rt,vt,Tt,Nt,kt,ee,Ct,ne,Ye;const we=E.isCompressedTexture?E.mipmaps[St]:E.image;if(Z!==null)Rt=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,Nt=Z.min.x,kt=Z.min.y,ee=Z.isBox3?Z.min.z:0;else{const oe=Math.pow(2,-W);Rt=Math.floor(we.width*oe),vt=Math.floor(we.height*oe),E.isDataArrayTexture?Tt=we.depth:E.isData3DTexture?Tt=Math.floor(we.depth*oe):Tt=1,Nt=0,kt=0,ee=0}V!==null?(Ct=V.x,ne=V.y,Ye=V.z):(Ct=0,ne=0,Ye=0);const Ee=ft.convert(O.format),An=ft.convert(O.type);let wt;O.isData3DTexture?(Ft.setTexture3D(O,0),wt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ft.setTexture2DArray(O,0),wt=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(O,0),wt=P.TEXTURE_2D),ht.activeTexture(P.TEXTURE0),ht.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),ht.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ht.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const Un=ht.getParameter(P.UNPACK_ROW_LENGTH),ue=ht.getParameter(P.UNPACK_IMAGE_HEIGHT),Es=ht.getParameter(P.UNPACK_SKIP_PIXELS),Rn=ht.getParameter(P.UNPACK_SKIP_ROWS),Jl=ht.getParameter(P.UNPACK_SKIP_IMAGES);ht.pixelStorei(P.UNPACK_ROW_LENGTH,we.width),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,we.height),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),ht.pixelStorei(P.UNPACK_SKIP_ROWS,kt),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,ee);const Ua=E.isDataArrayTexture||E.isData3DTexture,Ts=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const oe=Lt.get(E),pn=Lt.get(O),Ti=Lt.get(oe.__renderTarget),Be=Lt.get(pn.__renderTarget);ht.bindFramebuffer(P.READ_FRAMEBUFFER,Ti.__webglFramebuffer),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let rn=0;rn<Tt;rn++)Ua&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,W,ee+rn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(O).__webglTexture,St,Ye+rn)),P.blitFramebuffer(Nt,kt,Nt+Rt,kt+vt,Ct,ne,Ct+Rt,ne+vt,P.DEPTH_BUFFER_BIT,P.NEAREST);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Lt.has(E)){const oe=Lt.get(E),pn=Lt.get(O);ht.bindFramebuffer(P.READ_FRAMEBUFFER,w),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,B);for(let Ti=0;Ti<Tt;Ti++)Ua?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,oe.__webglTexture,W,ee+Ti):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,oe.__webglTexture,W),Ts?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,pn.__webglTexture,St,Ye+Ti):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,pn.__webglTexture,St),W!==0?P.blitFramebuffer(Nt,kt,Nt+Rt,kt+vt,Ct,ne,Ct+Rt,ne+vt,P.COLOR_BUFFER_BIT,P.NEAREST):Ts?P.copyTexSubImage3D(wt,St,Ct,ne,Ye+Ti,Nt,kt,Rt,vt):P.copyTexSubImage2D(wt,St,Ct,ne,Nt,kt,Rt,vt);ht.bindFramebuffer(P.READ_FRAMEBUFFER,null),ht.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Ts?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(wt,St,Ct,ne,Ye,Rt,vt,Tt,Ee,An,we.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(wt,St,Ct,ne,Ye,Rt,vt,Tt,Ee,we.data):P.texSubImage3D(wt,St,Ct,ne,Ye,Rt,vt,Tt,Ee,An,we):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,St,Ct,ne,Rt,vt,Ee,An,we.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,St,Ct,ne,we.width,we.height,Ee,we.data):P.texSubImage2D(P.TEXTURE_2D,St,Ct,ne,Rt,vt,Ee,An,we);ht.pixelStorei(P.UNPACK_ROW_LENGTH,Un),ht.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ue),ht.pixelStorei(P.UNPACK_SKIP_PIXELS,Es),ht.pixelStorei(P.UNPACK_SKIP_ROWS,Rn),ht.pixelStorei(P.UNPACK_SKIP_IMAGES,Jl),St===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&P.generateMipmap(wt),ht.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&Ft.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ft.setTextureCube(E,0):E.isData3DTexture?Ft.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ft.setTexture2DArray(E,0):Ft.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){L=0,U=0,Y=null,ht.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),n.unpackColorSpace=se._getUnpackColorSpace()}}const mn=(e,t,n)=>e<t?t:e>n?n:e,kp=(e,t,n)=>e+(t-e)*n,ln=(e,t,n,i)=>kp(e,t,1-Math.exp(-n*i));(()=>{const e=new Float32Array(16);return e[0]=1,e[5]=1,e[10]=1,e[15]=1,e})();const le=26,gn=17,Bn=3.66,ki=2.44,M_=()=>({y:0,pitch:0,roll:0,pelvis:.04,head:0,thigh:[0,0],thighRoll:[.06,-.06],knee:[.1,.1],foot:[0,0],arm:[.1,-.1],armRoll:[.12,-.12],elbow:[.35,.35]}),zy={barca:{id:"barca",name:"برشلونة",short:"FCB",c1:"#a50044",c2:"#004d98",c3:"#edbb00",pattern:"stripes",shape:"shield",text:"FCB"},madrid:{id:"madrid",name:"ريال مدريد",short:"RMA",c1:"#f4f5f8",c2:"#d4af37",c3:"#00529f",pattern:"solid",shape:"circle",text:"RMA"},city:{id:"city",name:"مانشستر سيتي",short:"MCI",c1:"#6cabdd",c2:"#1c2c5b",c3:"#ffffff",pattern:"solid",shape:"circle",text:"MCI"},liverpool:{id:"liverpool",name:"ليفربول",short:"LIV",c1:"#c8102e",c2:"#00b2a9",c3:"#f6eb61",pattern:"solid",shape:"shield",text:"LFC"},bayern:{id:"bayern",name:"بايرن ميونخ",short:"FCB",c1:"#dc052d",c2:"#0066b2",c3:"#ffffff",pattern:"solid",shape:"circle",text:"FCB"},psg:{id:"psg",name:"باريس سان جيرمان",short:"PSG",c1:"#004170",c2:"#da291c",c3:"#ffffff",pattern:"sash",shape:"shield",text:"PSG"},inter:{id:"inter",name:"إنتر ميلان",short:"INT",c1:"#0068a8",c2:"#111111",c3:"#d4af37",pattern:"stripes",shape:"circle",text:"INT"},milan:{id:"milan",name:"ميلان",short:"ACM",c1:"#fb090b",c2:"#111111",c3:"#ffffff",pattern:"stripes",shape:"shield",text:"ACM"},juve:{id:"juve",name:"يوفنتوس",short:"JUV",c1:"#f4f5f8",c2:"#111111",c3:"#d4af37",pattern:"stripes",shape:"shield",text:"JUV"},arsenal:{id:"arsenal",name:"أرسنال",short:"ARS",c1:"#ef0107",c2:"#ffffff",c3:"#063672",pattern:"solid",shape:"shield",text:"ARS"},united:{id:"united",name:"مانشستر يونايتد",short:"MUN",c1:"#da291c",c2:"#fbe122",c3:"#111111",pattern:"solid",shape:"shield",text:"MUN"},chelsea:{id:"chelsea",name:"تشيلسي",short:"CHE",c1:"#034694",c2:"#dba111",c3:"#ffffff",pattern:"solid",shape:"circle",text:"CHE"},spurs:{id:"spurs",name:"توتنهام",short:"TOT",c1:"#f4f5f8",c2:"#132257",c3:"#d4af37",pattern:"solid",shape:"shield",text:"TOT"},atleti:{id:"atleti",name:"أتلتيكو مدريد",short:"ATM",c1:"#cb3524",c2:"#f4f5f8",c3:"#1c2c5b",pattern:"stripes",shape:"shield",text:"ATM"},dortmund:{id:"dortmund",name:"بوروسيا دورتموند",short:"BVB",c1:"#fde100",c2:"#111111",c3:"#ffffff",pattern:"hoops",shape:"circle",text:"BVB"},napoli:{id:"napoli",name:"نابولي",short:"NAP",c1:"#12a0d7",c2:"#ffffff",c3:"#1c2c5b",pattern:"solid",shape:"circle",text:"NAP"},nassr:{id:"nassr",name:"النصر",short:"NSR",c1:"#f7d117",c2:"#1c3f94",c3:"#ffffff",pattern:"solid",shape:"shield",text:"NSR"},hilal:{id:"hilal",name:"الهلال",short:"HIL",c1:"#0b6ec7",c2:"#ffffff",c3:"#0a2a5e",pattern:"solid",shape:"shield",text:"HIL"},ahly:{id:"ahly",name:"الأهلي المصري",short:"AHL",c1:"#c8102e",c2:"#ffffff",c3:"#111111",pattern:"solid",shape:"shield",text:"AHL"},zamalek:{id:"zamalek",name:"الزمالك",short:"ZAM",c1:"#f4f5f8",c2:"#c8102e",c3:"#111111",pattern:"solid",shape:"shield",text:"ZAM"},miami:{id:"miami",name:"إنتر ميامي",short:"MIA",c1:"#f7b5cd",c2:"#111111",c3:"#ffffff",pattern:"solid",shape:"shield",text:"MIA"},alhilal:{id:"alhilal",name:"الهلال",short:"HIL",c1:"#0b6ec7",c2:"#ffffff",c3:"#0a2a5e",pattern:"solid",shape:"shield",text:"HIL"},roma:{id:"roma",name:"روما",short:"ROM",c1:"#8e1f2f",c2:"#f0bc42",c3:"#ffffff",pattern:"solid",shape:"shield",text:"ROM"},ajax:{id:"ajax",name:"أياكس",short:"AJX",c1:"#d2122e",c2:"#ffffff",c3:"#111111",pattern:"sash",shape:"shield",text:"AJX"},benfica:{id:"benfica",name:"بنفيكا",short:"BEN",c1:"#e32636",c2:"#ffffff",c3:"#111111",pattern:"solid",shape:"shield",text:"BEN"},porto:{id:"porto",name:"بورتو",short:"POR",c1:"#0033a0",c2:"#ffffff",c3:"#d4af37",pattern:"stripes",shape:"circle",text:"FCP"}},Fh={};function Py(e,t,n,i,a){const s=a,r=s/2,o=()=>{if(e.beginPath(),t.shape==="circle")e.arc(n,i,s*.44,0,Math.PI*2);else{const l=s*.4,c=s*.44;e.moveTo(n-l,i-c),e.lineTo(n+l,i-c),e.lineTo(n+l,i+c*.25),e.quadraticCurveTo(n+l*.6,i+c*1.15,n,i+c*1.3),e.quadraticCurveTo(n-l*.6,i+c*1.15,n-l,i+c*.25),e.closePath()}};if(e.save(),o(),e.clip(),e.fillStyle=t.c1,e.fillRect(n-r,i-r,s,s),t.pattern==="stripes"){e.fillStyle=t.c2;for(let l=0;l<5;l+=2)e.fillRect(n-r+l*s/5,i-r,s/5,s)}else if(t.pattern==="hoops"){e.fillStyle=t.c2;for(let l=0;l<5;l+=2)e.fillRect(n-r,i-r+l*s/5,s,s/5)}else t.pattern==="sash"?(e.fillStyle=t.c2,e.save(),e.translate(n,i),e.rotate(-.6),e.fillRect(-s,-s*.13,s*2,s*.26),e.restore()):t.pattern==="halves"&&(e.fillStyle=t.c2,e.fillRect(n,i-r,r,s));e.strokeStyle=t.c3,e.lineWidth=s*.05,e.beginPath(),e.arc(n,i,s*.33,0,Math.PI*2),e.stroke(),e.fillStyle=t.c3,e.font=`bold ${s*.22}px system-ui, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.fillText(t.text,n,i+s*.01),e.restore(),e.strokeStyle="rgba(255,255,255,.85)",e.lineWidth=s*.035,o(),e.stroke()}const Iy={c1:"#d11f2e",c2:"#f7f8fb",c3:"#e9c46a",pattern:"stripes",shape:"shield",text:"ZV"};function By(e){if(Fh[e])return Fh[e];const t=zy[e]||Iy,n=160,i=document.createElement("canvas");i.width=n,i.height=n;const a=i.getContext("2d");a.clearRect(0,0,n,n),Py(a,t,n/2,n/2,n);const s=i.toDataURL("image/png");return Fh[e]=s,s}const Xp=le*2,Wp=gn*2;function Bw(){const n=document.createElement("canvas");n.width=2048,n.height=1340;const i=n.getContext("2d");i.fillStyle="#3d9257",i.fillRect(0,0,2048,1340);const a=16;for(let p=0;p<a;p++){const f=p*2048/a;i.fillStyle=p%2?"#37874d":"#419a5c",i.fillRect(f,0,2048/a,1340)}for(let p=0;p<26e3;p++){const f=Math.random()*2048,d=Math.random()*1340;i.fillStyle=`rgba(${Math.random()>.5?255:0},${Math.random()>.5?255:0},${Math.random()>.5?255:0},0.035)`,i.fillRect(f,d,3,3)}const s=2048/(Xp+8),r=1340/(Wp+6),o=p=>(p+Xp/2+4)*s,l=p=>(p+Wp/2+3)*r;i.strokeStyle="rgba(255,255,255,0.92)",i.lineWidth=Math.max(3,s*.14);const c=(p,f,d,_)=>{i.strokeRect(o(p),l(f),(d-p)*s,(_-f)*r)};c(-le,-gn,le,gn),i.beginPath(),i.moveTo(o(0),l(-gn)),i.lineTo(o(0),l(gn)),i.stroke(),i.beginPath(),i.arc(o(0),l(0),7*s,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(o(0),l(0),s*.25,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.92)",i.fill();for(const p of[-1,1]){c(p>0?le-9:-le,-11,p>0?le:-le+9,11),c(p>0?le-3.4:-le,-6,p>0?le:-le+3.4,6),i.beginPath(),i.arc(o(p*(le-6.6)),l(0),s*.22,0,Math.PI*2),i.fillStyle="rgba(255,255,255,.92)",i.fill(),i.beginPath(),i.arc(o(p*(le-6.6)),l(0),6.2*s,p>0?Math.PI*.62:-Math.PI*.38,p>0?Math.PI*1.38:Math.PI*.38),i.stroke();for(const f of[-1,1])i.beginPath(),i.arc(o(p*le),l(f*gn),s*.9,0,Math.PI*2),i.stroke()}const h=new yf(n);return h.colorSpace=vn,h.anisotropy=8,h}function Fw(){const n=document.createElement("canvas");n.width=2048,n.height=128;const i=n.getContext("2d"),a=i.createLinearGradient(0,0,0,128);a.addColorStop(0,"#16203a"),a.addColorStop(1,"#0a1020"),i.fillStyle=a,i.fillRect(0,0,2048,128),i.fillStyle="#e9c46a",i.font="bold 62px system-ui, sans-serif",i.textBaseline="middle";const s=["ZV FOOTBALL","ZV  •  كرة القدم","PLAY ZV","ZV FOOTBALL","ZV  •  كرة القدم","PLAY ZV"];s.forEach((o,l)=>{i.fillStyle=l%2?"#f4f7ff":"#e9c46a",i.fillText(o,40+l*(2048/s.length),128/2),i.fillStyle="rgba(255,255,255,.14)",i.fillRect(l*(2048/s.length),0,4,128)});const r=new yf(n);return r.colorSpace=vn,r.wrapS=Xu,r}function Hw(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");t.clearRect(0,0,512,512),t.fillStyle="#ffffff",t.font="bold 150px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle";for(let i=0;i<10;i++)t.fillText(String(i),i%5*102+51,Math.floor(i/5)*200+130);const n=new yf(e);return n.colorSpace=vn,n}function Gw(e){const t=new Iw({canvas:e,antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.shadowMap.enabled=!0,t.shadowMap.type=fl,t.outputColorSpace=vn,t.toneMapping=$m,t.toneMappingExposure=1.42;const n=new SA;n.background=new Yt("#0a1120"),n.fog=new c0("#0d1526",70,190);const i=new Di(38,2.4,.3,400),a=new FA("#9fc4ff","#22422a",.75);n.add(a);const s=new VA("#ffffff",.35);n.add(s);const r=new jv("#fff6e0",2.6);r.position.set(28,46,20),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);const o=r.shadow.camera;o.left=-42,o.right=42,o.top=32,o.bottom=-32,o.near=1,o.far=140,r.shadow.bias=-7e-4,r.shadow.normalBias=.02,n.add(r);const l=new jv("#7fa8ff",.5);l.position.set(-30,26,-22),n.add(l);const c=new ya(Xp+8,Wp+6),h=new Xe({map:Bw(),roughness:.95,metalness:0}),p=new Pe(c,h);p.rotation.x=-Math.PI/2,p.receiveShadow=!0,n.add(p);const f=new Xe({color:"#12202c",roughness:1}),d=new Pe(new ya(300,300),f);d.rotation.x=-Math.PI/2,d.position.y=-.02,d.receiveShadow=!0,n.add(d);const _=Fw(),M=1.15,g=gn+2.6,u=le+2.8,m=new Xe({map:_,emissive:"#ffffff",emissiveMap:_,emissiveIntensity:.35,roughness:.6}),S=(tt,st,bt,rt)=>{const At=new Pe(new ya(tt,M),m);At.position.set(st,M/2,bt),At.rotation.y=rt,n.add(At);const Ht=new Pe(new vi(tt,M,.25),new Xe({color:"#0b1420",roughness:.9}));Ht.position.set(st,M/2,bt-Math.sign(Math.cos(rt))*.14*Math.cos(rt)*0),Ht.rotation.y=rt,n.add(Ht)};S(u*2,0,-g,0),S(u*2,0,g,Math.PI),S(g*2,u,0,-Math.PI/2),S(g*2,-u,0,Math.PI/2);const x=new Xe({color:"#f7f9ff",roughness:.35,metalness:.1}),b=new vy({color:"#c9d8ea",transparent:!0,opacity:.5});for(const tt of[-1,1]){const st=tt*le,bt=new Qr(.07,.07,ki,8);for(const ct of[-1,1]){const ut=new Pe(bt,x);ut.position.set(st,ki/2,ct*Bn),ut.castShadow=!0,n.add(ut)}const rt=new Pe(new Qr(.07,.07,Bn*2,8),x);rt.rotation.x=Math.PI/2,rt.position.set(st,ki,0),rt.castShadow=!0,n.add(rt);const At=[],Ht=1.9;for(let ct=0;ct<=10;ct++){const ut=-Bn+ct*Bn*2/10;At.push(st,0,ut,st+tt*Ht,0,ut*.55,st+tt*Ht,ki*.98,ut*.55,st,ki,ut),At.push(st,0,ut,st,ki,ut),At.push(st,ki,ut,st+tt*Ht,ki*.98,ut*.55)}for(let ct=0;ct<=6;ct++){const ut=ct*ki/6;At.push(st,ut,-Bn,st+tt*Ht,ut*.98,-Bn*.55,st+tt*Ht,ut*.98,Bn*.55,st,ut,Bn)}const F=new Ei;F.setAttribute("position",new qe(At,3)),n.add(new DA(F,b))}const A=new Xe({color:"#1b2230",roughness:.95}),v=new vi(.5,.62,.5),T=new vi(.3,.28,.3),D=["#2b3a55","#3c4a63","#5b2b2b","#4a4a52","#2b4a3a","#6b5320","#233046"],C=D.map(tt=>new Xe({color:tt,roughness:.9})),z=new Xe({color:"#c9a07a",roughness:.85}),I=9,X=1.75,w=1,B=1.6,L=[],U=[],Y=(tt,st)=>{const bt=(tt==="z"?g:u)+1.4,rt=(tt==="z"?u:g)+3;for(let ut=0;ut<I;ut++){const _t=B+ut*w,Pt=bt+ut*X,Ut=X,Zt=new vi(tt==="z"?rt*2:Ut,w+.6,tt==="z"?Ut:rt*2),Kt=new Pe(Zt,A);Kt.position.set(tt==="z"?0:st*(Pt+Ut/2),_t-w/2+.3,tt==="z"?st*(Pt+Ut/2):0),Kt.receiveShadow=!0,n.add(Kt);const Ie=tt==="z"?74:48;for(let Se=0;Se<Ie;Se++){if(Math.random()<.12)continue;const ke=-rt+(Se+.5)*rt*2/Ie,je=tt==="z"?ke:st*(Pt+Ut*.55),dn=tt==="z"?st*(Pt+Ut*.55):ke;L.push(new q(je,_t+.42,dn)),U.push(Math.random()*D.length|0)}}const At=bt+I*X+2,Ht=bt-2.2,F=B+I*w+3.2,ct=new Pe(new vi(tt==="z"?(u+5)*2:At-Ht,.5,tt==="z"?At-Ht:(g+5)*2),new Xe({color:"#121824",roughness:1}));ct.position.set(tt==="z"?0:st*(Ht+At)/2,F,tt==="z"?st*(Ht+At)/2:0),n.add(ct)};Y("z",1),Y("z",-1),Y("x",1),Y("x",-1);const G=D.map(()=>[]);U.forEach((tt,st)=>G[tt].push(st));const K=new ye;G.forEach((tt,st)=>{if(!tt.length)return;const bt=new Gv(v,C[st],tt.length);tt.forEach((rt,At)=>{const Ht=L[rt];K.makeTranslation(Ht.x,Ht.y+.3,Ht.z),bt.setMatrixAt(At,K)}),bt.instanceMatrix.needsUpdate=!0,n.add(bt)});const at=new Gv(T,z,L.length);L.forEach((tt,st)=>{K.makeTranslation(tt.x,tt.y+.78,tt.z),at.setMatrixAt(st,K)}),at.instanceMatrix.needsUpdate=!0,n.add(at);const Mt=new Xe({color:"#2a3242",roughness:.7,metalness:.4}),zt=new Xe({color:"#ffffff",emissive:"#fff6d8",emissiveIntensity:2.4});for(const tt of[-1,1])for(const st of[-1,1]){const bt=tt*(u+6),rt=st*(g+6),At=new Pe(new Qr(.35,.45,26,10),Mt);At.position.set(bt,13,rt),At.castShadow=!0,n.add(At);const Ht=new Pe(new vi(5.2,1.6,.5),zt);Ht.position.set(bt,26.4,rt),Ht.lookAt(0,0,0),n.add(Ht)}const Q=Hw();return{renderer:t,scene:n,camera:i,digitTex:Q,render:()=>t.render(n,i),resize:(tt,st)=>{t.setSize(tt,st,!1),i.aspect=tt/st,i.updateProjectionMatrix()},dispose:()=>{t.dispose()}}}function y_(e,t,n){const s=document.createElement("canvas");s.width=256,s.height=256;const r=s.getContext("2d");if(r.fillStyle=e.c1,r.fillRect(0,0,256,256),e.pattern==="stripes"){r.fillStyle=e.c2;for(let c=0;c<7;c+=2)r.fillRect(c*256/7,0,256/7,256)}else if(e.pattern==="hoops"){r.fillStyle=e.c2;for(let c=0;c<7;c+=2)r.fillRect(0,c*256/7,256,256/7)}else e.pattern==="sash"?(r.save(),r.translate(256/2,256/2),r.rotate(-.7),r.fillStyle=e.c2,r.fillRect(-256,-256*.11,256*2,256*.22),r.restore()):e.pattern==="halves"&&(r.fillStyle=e.c2,r.fillRect(256/2,0,256/2,256));const o=r.createLinearGradient(0,0,256,0);o.addColorStop(0,"rgba(0,0,0,.35)"),o.addColorStop(.18,"rgba(0,0,0,0)"),o.addColorStop(.82,"rgba(0,0,0,0)"),o.addColorStop(1,"rgba(0,0,0,.35)"),r.fillStyle=o,r.fillRect(0,0,256,256),r.fillStyle=e.c3,r.beginPath(),r.ellipse(256/2,8,256*.16,256*.06,0,0,Math.PI*2),r.fill(),n==="front"?(Py(r,e,256*.26,256*.28,256*.3),r.fillStyle="rgba(255,255,255,.92)",r.font=`bold ${256*.13}px system-ui, sans-serif`,r.textAlign="center",r.fillText("ZV",256/2,256*.52),r.font=`bold ${256*.05}px system-ui, sans-serif`,r.fillText("FOOTBALL",256/2,256*.6)):(r.fillStyle=e.c3,r.font=`bold ${256*.42}px system-ui, sans-serif`,r.textAlign="center",r.textBaseline="middle",r.fillText(String(t),256/2,256*.45));const l=new yf(s);return l.colorSpace=vn,l.anisotropy=4,l}function Vw(e,t){const n=new Xe({color:e.c1,roughness:.78}),i=new Xe({map:y_(e,t,"front"),roughness:.78}),a=new Xe({map:y_(e,t,"back"),roughness:.78});return[n,n,n,n,i,a]}const di={box:new vi(1,1,1),sphere:new Ef(1,14,10),cyl:new Qr(1,1,1,10),plane:new ya(1,1)};function kw(e,t,n,i,a){const s=zy[e]||Iy,r=Vw(s,t);r[4];const o=new Xe({color:s.c1,roughness:.8}),l=new Xe({color:new Yt(s.c2),roughness:.8}),c=new Xe({color:new Yt(s.c1),roughness:.8}),h=new Xe({color:new Yt(n),roughness:.65}),p=new Xe({color:new Yt(i),roughness:.9}),f=new Xe({color:"#101010",roughness:.5,metalness:.2}),d=new Hp({map:a,transparent:!0}),_=(X,w,B,L,U,Y,G=0,K=0,at=0)=>{const Mt=new Pe(X,w);return Mt.scale.set(L,U,Y),Mt.position.set(G,K,at),Mt.castShadow=!0,B.add(Mt),Mt},M=new Zo,g=new Te;g.position.y=.92,M.add(g),_(di.box,l,g,.4,.26,.27,0,-.05,0);const u=new Te;u.position.y=0,g.add(u);const m=new Pe(di.box,r);m.scale.set(.42,.55,.25),m.position.set(0,.28,0),m.castShadow=!0,u.add(m),_(di.box,o,u,.44,.1,.26,0,.52,0),_(di.cyl,h,u,.07,.1,.07,0,.57,0);const S=String(Math.abs(Math.round(t))||1),x=[];for(let X=0;X<S.length;X++){const w=parseInt(S[X],10),B=new ya(.19,.24),L=B.attributes.uv,U=w%5*.2,Y=1-Math.floor(w/5)*.5,G=Y-.5;L.setXY(0,U,G),L.setXY(1,U+.2,G),L.setXY(2,U,Y),L.setXY(3,U+.2,Y),L.needsUpdate=!0;const K=new Pe(B,d);K.position.set(S.length===1?0:X===0?.105:-.105,.3,-.132),K.rotation.y=Math.PI,u.add(K),x.push(K)}const b=new Te;b.position.y=.68,u.add(b),_(di.sphere,h,b,.145,.165,.15,0,.02,0);const A=_(di.sphere,p,b,.152,.12,.157,0,.075,-.005),v=[],T=[];for(let X=0;X<2;X++){const w=X===0?1:-1,B=new Te;B.position.set(w*.255,.47,0),u.add(B),_(di.box,o,B,.115,.15,.13,0,-.07,0);const L=new Te;B.add(L),_(di.cyl,h,L,.055,.26,.055,0,-.28,0);const U=new Te;U.position.y=-.28,L.add(U),_(di.cyl,h,U,.05,.24,.05,0,-.12,0),v.push(L),T.push(U)}const D=[],C=[],z=[];for(let X=0;X<2;X++){const w=X===0?1:-1,B=new Te;B.position.set(w*.115,-.1,0),g.add(B),_(di.cyl,h,B,.078,.4,.078,0,-.2,0);const L=new Te;L.position.y=-.4,B.add(L),_(di.cyl,c,L,.068,.4,.068,0,-.2,0);const U=new Te;U.position.y=-.4,L.add(U),_(di.box,f,U,.13,.075,.26,0,-.02,.05),D.push(B),C.push(L),z.push(U)}const I=new Pe(new f0(.52,.66,24),new Hp({color:"#ffd447",transparent:!0,opacity:.9,side:Yi}));return I.rotation.x=-Math.PI/2,I.position.y=.02,I.visible=!1,M.add(I),{group:M,pelvis:g,torso:u,head:b,hair:A,arms:v,fores:T,thighs:D,shins:C,feet:z,numMeshes:x,marker:I}}const E_={id:"x",name:"لاعب",pos:"CM",rating:80,pace:80,shot:80,pass:80,drib:80,def:80,phys:80,nation:"مصر",num:8,skin:"#e3b389",hair:"#171008"};class T_{constructor(t,n,i,a,s){this.ents=[],this.ball={x:0,y:.11,z:0,vx:0,vy:0,vz:0,spin:0,rot:0,curve:0},this.owner=-1,this.controlled=5,this.manualT=0,this.score=[0,0],this.clock=0,this.duration=180,this.state="kickoff",this.stateT=0,this.msg="",this.kickoffTeam=0,this.input={ix:0,iz:0,sprint:!1,pass:!1,shoot:!1,sw:!1},this.cam={x:-16,y:12,z:0,tx:0,ty:0,tz:0,shake:0},this.running=!1,this.raf=0,this.last=0,this.hudT=0,this.onHud=()=>{},this.idm=null,this.goalFlash=0,this.paused=!1,this.lastW=0,this.lastH=0,this.s3=t,this.canvas=n,this.sound=i,this.home=a,this.away=s,this.ballMesh=new Pe(new Ef(.115,18,14),new Xe({color:"#f7f9ff",roughness:.45})),this.ballMesh.castShadow=!0,t.scene.add(this.ballMesh),this.buildEnts(),this.resetKickoff(0)}buildEnts(){this.ents=[];const t=[{role:"GK",x:-24,z:0},{role:"DEF",x:-15,z:-7},{role:"DEF",x:-15,z:7},{role:"MID",x:-5,z:-6},{role:"MID",x:-5,z:6},{role:"ATT",x:7,z:-5},{role:"ATT",x:7,z:5}];for(let n=0;n<2;n++){const i=n===0?this.home:this.away,a=n===0?1:-1;t.forEach((s,r)=>{const o=i.players&&(i.players[r]||i.players[i.players.length-1])||E_,l=kw(i.kitId||(n===0?"zv":"city"),o&&o.num||r+1,o&&o.skin||"#e3b389",o&&o.hair||"#171008",this.s3.digitTex);this.s3.scene.add(l.group),this.ents.push({obj:l,team:n,role:s.role,p:o,x:s.x*a,z:s.z*a,vx:0,vz:0,yaw:n===0?Math.PI/2:-Math.PI/2,bx:s.x*a,bz:s.z*a,gait:Math.random()*6,anim:"run",animT:0,pose:M_(),cool:0,aiT:0,isGK:s.role==="GK"})})}}resetKickoff(t){this.ents.forEach(n=>{n.x=n.bx,n.z=n.bz,n.vx=0,n.vz=0,n.anim="run",n.animT=0,n.pose=M_(),n.yaw=n.team===0?Math.PI/2:-Math.PI/2}),this.ball.x=0,this.ball.z=0,this.ball.y=.11,this.ball.vx=0,this.ball.vy=0,this.ball.vz=0,this.owner=-1,this.kickoffTeam=t,this.state="kickoff",this.stateT=0,this.msg="",this.controlled=5,this.cam.x=-42,this.cam.y=24,this.cam.z=26,this.sound.setCrowd(.05)}start(){if(this.running)return;this.running=!0,this.last=performance.now(),this.sound.setCrowd(.06);const t=n=>{if(!this.running)return;const i=Math.min(.05,Math.max(.001,(n-this.last)/1e3));this.last=n,this.paused||this.update(i),this.render(),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}stop(){this.running=!1,cancelAnimationFrame(this.raf),this.sound.setCrowd(0)}setInput(t){Object.assign(this.input,t)}maxSpeed(t){return 6+(t.p||E_).pace/99*3.1}update(t){if(this.state==="end"){this.camUpdate(t);return}if(this.stateT+=t,this.state==="kickoff"){if(this.camUpdate(t),this.stateT>.9){this.state="play";const i=this.kickoffTeam*7+5;this.owner=i,this.ents[i].yaw=this.kickoffTeam===0?Math.PI/2:-Math.PI/2}this.animAll(t),this.updateHud(t);return}if(this.state==="goal"){this.goalFlash=Math.max(0,this.goalFlash-t),this.animAll(t),this.camGoal(t),this.stateT>3.2&&this.resetKickoff(1-this.kickoffTeam),this.updateHud(t);return}if(this.state==="restart"){this.animAll(t),this.camUpdate(t),this.stateT>.85&&(this.state="play",this.stateT=0),this.updateHud(t);return}this.clock+=t;const n=Math.max(0,1-Math.abs(this.ball.x)/le);if(this.sound.setCrowd(.05+n*.12),this.clock>=this.duration){this.state="end",this.sound.whistle(),this.sound.setCrowd(.1),this.onHud({type:"end",score:this.score,clock:this.clock});return}this.ents.forEach(i=>{i.cool=Math.max(0,i.cool-t)}),this.humanInput(t),this.ai(t),this.physics(t),this.animAll(t),this.camUpdate(t),this.updateHud(t)}humanInput(t){const n=this.ents[this.controlled];if(!n)return;const i=this.input.ix,a=this.input.iz,s=Math.hypot(i,a),r=this.input.sprint;if(s>.14){const o=a/Math.max(1,s),l=i/Math.max(1,s),c=this.maxSpeed(n)*(r?1.1:.86)*(this.owner===this.controlled?.94:1);n.vx=ln(n.vx,o*c*s,9,t),n.vz=ln(n.vz,l*c*s,9,t),Math.hypot(n.vx,n.vz)>.4&&(n.yaw=Math.atan2(n.vx,n.vz))}else n.vx=ln(n.vx,0,11,t),n.vz=ln(n.vz,0,11,t);n.x+=n.vx*t,n.z+=n.vz*t,this.clampEnt(n),this.input.pass&&(this.input.pass=!1,this.doPass(this.controlled)),this.input.shoot&&(this.input.shoot=!1,this.doShoot(this.controlled)),this.input.sw&&(this.input.sw=!1,this.switchPlayer())}switchPlayer(){let t=-1,n=1e9;for(let i=0;i<this.ents.length;i++){const a=this.ents[i];if(a.team!==0||a.isGK||i===this.controlled)continue;const s=Math.hypot(a.x-this.ball.x,a.z-this.ball.z);s<n&&(n=s,t=i)}t>=0&&(this.controlled=t,this.manualT=1.6)}nearestOfTeam(t,n,i,a=!0){let s=-1,r=1e9;return this.ents.forEach((o,l)=>{if(o.team!==t||a&&o.isGK)return;const c=Math.hypot(o.x-n,o.z-i);c<r&&(r=c,s=l)}),s}ai(t){const n=this.ball;if(this.owner>=0&&this.ents[this.owner].team===0)this.controlled=this.owner,this.manualT=0;else if(this.manualT>0)this.manualT-=t;else if(this.owner<0||this.ents[this.owner].team===1){const a=this.nearestOfTeam(0,n.x,n.z);a>=0&&(this.controlled=a)}const i=[this.nearestOfTeam(0,n.x,n.z),this.nearestOfTeam(1,n.x,n.z)];this.ents.forEach((a,s)=>{if(s===this.controlled&&a.team===0)return;const r=a.team===0?1:-1,o=this.owner>=0&&this.ents[this.owner].team===a.team;let l=a.bx,c=a.bz,h=1;if(a.isGK){const p=-r*(le-1.4);l=p,c=mn(n.z*.5,-Bn+.8,Bn-.8),Math.hypot(n.x-p,n.z-c)<7&&!o&&(l=p+r*2.2),h=1.1,this.moveEnt(a,l,c,h,t);return}if(this.owner===s){const p=r*le;let f=0,d=1e9,_=0;this.ents.forEach(u=>{if(u.team===a.team)return;const m=Math.hypot(u.x-a.x,u.z-a.z);m<d&&(d=m,_=u.z)});const M=a.z>_?1:-1;f=mn(a.z+M*(d<4?3.2:.6),-gn+2,gn-2);const g=p+(Math.abs(a.z)>10?(0-a.z)*.3:0);this.moveEnt(a,g,f,.92,t),this.aiOwner(a,t);return}if(i[a.team]===s&&!o){this.moveEnt(a,n.x+n.vx*.18,n.z+n.vz*.18,1,t);return}l=a.bx+r*(o?4.5:-1.5),c=a.bz+(n.z-a.bz)*.24,l+=(n.x-a.bx)*.16,c=mn(c,-gn+1.5,gn-1.5),o&&a.role==="ATT"&&(l+=r*3),this.moveEnt(a,l,c,.82,t)})}aiOwner(t,n){if(t.aiT-=n,t.aiT>0)return;t.aiT=.14;const a=(t.team===0?1:-1)*le,s=Math.hypot(a-t.x,t.z);let r=99;this.ents.forEach(l=>{l.team!==t.team&&(r=Math.min(r,Math.hypot(l.x-t.x,l.z-t.z)))});const o=s<17?.55:s<24?.18:0;if(Math.random()<o){this.doShoot(this.ents.indexOf(t));return}(r<3||Math.random()<.02)&&this.doPass(this.ents.indexOf(t))}moveEnt(t,n,i,a,s){const r=n-t.x,o=i-t.z,l=Math.hypot(r,o),c=this.maxSpeed(t)*a;let h=0,p=0;if(l>.2){const d=Math.min(c,l*3);h=r/l*d,p=o/l*d}t.vx=ln(t.vx,h,8,s),t.vz=ln(t.vz,p,8,s),t.x+=t.vx*s,t.z+=t.vz*s,Math.hypot(t.vx,t.vz)>.5&&(t.yaw=Math.atan2(t.vx,t.vz)),this.clampEnt(t)}clampEnt(t){t.x=mn(t.x,-le-2,le+2),t.z=mn(t.z,-gn-2,gn+2)}doPass(t){const n=this.ents[t];if(!n)return;const i=n.team===0?1:-1,a=this.input.ix,s=this.input.iz;let r=-1,o=-1e9,l=0,c=0;if(this.ents.forEach((_,M)=>{if(_.team!==n.team||M===t||_.isGK)return;const g=_.x-n.x,u=_.z-n.z,m=Math.hypot(g,u);if(m<2.2||m>32)return;let S=99;this.ents.forEach(v=>{v.team!==n.team&&(S=Math.min(S,Math.hypot(v.x-_.x,v.z-_.z)))});const x=Math.hypot(a,s)>.2?(g*s+u*a)/m:.2,b=g*i/30,A=x*5+b*4+Math.min(S,9)*.55-m*.1;A>o&&(o=A,r=M,l=_.x+_.vx*.25,c=_.z+_.vz*.25)}),r<0)return;const h=l-n.x,p=c-n.z,f=Math.hypot(h,p)||1,d=mn(f*1.35,10,26);this.ball.vx=h/f*d,this.ball.vz=p/f*d,this.ball.vy=.4,this.ball.y=.14,n.cool=.3,this.owner=-1,this.sound.pass(),n.anim="kick",n.animT=0}doShoot(t){const n=this.ents[t];if(!n)return;const a=(n.team===0?1:-1)*le,s=mn((Math.random()-.5)*Bn*1.5,-Bn+.5,Bn-.5),r=a-n.x,o=s-n.z,l=Math.hypot(r,o)||1,c=.86+n.p.shot/99*.2,h=mn(19+n.p.shot/99*13,19,33)*(.94+Math.random()*.12);this.ball.vx=r/l*h*c,this.ball.vz=o/l*h*c,this.ball.curve=(Math.random()-.5)*.9*(.4+n.p.drib/140),this.ball.vy=mn(l*.06,.8,3.6)*(.8+Math.random()*.4),this.ball.y=.18,n.cool=.35,this.owner=-1,n.anim="kick",n.animT=0,this.sound.kick(1),n.team===0&&this.sound.speak("تسديدة!")}physics(t){const n=this.ball;if(this.owner>=0){const i=this.ents[this.owner],a=Math.hypot(n.x-i.x,n.z-i.z);if(i.cool>0||a>2)this.owner=-1;else{const s=Math.sin(i.yaw),r=Math.cos(i.yaw);n.x=i.x+s*.46,n.z=i.z+r*.46,n.y=.11,n.vx=i.vx,n.vz=i.vz,n.vy=0,n.rot+=Math.hypot(i.vx,i.vz)*t*2;return}}if(n.vy-=15*t,n.curve&&n.y>.2){const i=Math.hypot(n.vx,n.vz)||1,a=-n.vz/i,s=n.vx/i;n.vx+=a*n.curve*t*9,n.vz+=s*n.curve*t*9,n.curve*=1-t*.9}if(n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.y<.11){n.y=.11,Math.abs(n.vy)>1.4?(n.vy=-n.vy*.52,this.sound.burst(300,1.2,.08,.07)):n.vy=0;const i=Math.exp(-1.35*t);n.vx*=i,n.vz*=i,Math.hypot(n.vx,n.vz)<.25&&(n.vx=0,n.vz=0)}if(n.rot+=Math.hypot(n.vx,n.vz)*t*2.4,this.ents.forEach((i,a)=>{if(!i.isGK)return;const s=i.team===0?1:-1,r=s*le,o=(r-n.x)*s;if(o>0&&o<20&&Math.abs(n.vz)>5&&i.anim!=="dive"){const h=Math.abs((r-n.x)/(n.vx||.01));if(h<1.1){const p=n.z+n.vz*h;Math.abs(p)<Bn+1.8&&(i.anim="dive",i.animT=0,i.pose.roll=(p>i.z?1:-1)*1.1,i.pose.y=.4,i.vz=mn((p-i.z)*5,-9,9))}}const l=Math.hypot(n.x-i.x,n.z-i.z),c=i.anim==="dive"?1.85:1.35;l<c&&n.y<2.4&&Math.hypot(n.vx,n.vz)<34&&(this.owner=a,i.cool=0,this.sound.save(),i.team===1&&this.sound.speak("إنقاذ من الحارس"),setTimeout(()=>{if(this.owner===a){i.aiT=0,this.owner=-1;const h=i.team===0?1:-1;n.vx=h*14,n.vz=(Math.random()-.5)*10,n.vy=3,n.y=.5,i.cool=.4}},900))}),this.owner<0&&Math.hypot(n.vx,n.vz)<20){let i=-1,a=.95;this.ents.forEach((s,r)=>{if(s.cool>0||s.isGK)return;const o=Math.hypot(n.x-s.x,n.z-s.z);o<a&&(a=o,i=r)}),i>=0&&n.y<1.6&&(this.owner=i)}if(n.x>le||n.x<-le){const i=n.x>0?0:1;Math.abs(n.z)<Bn&&n.y<ki&&Math.abs(n.x)<le+2.4?this.scoreGoal(i):Math.abs(n.x)>le+2.2&&this.throwIn(-Math.sign(n.x)*(le-.6),mn(n.z,-gn+.5,gn-.5),i===0?1:0)}else Math.abs(n.z)>gn+1.4&&this.throwIn(mn(n.x,-le+1,le-1),Math.sign(n.z)*(gn-.6),this.owner>=0?1-this.ents[this.owner].team:0)}scoreGoal(t){this.score[t]++,this.state="goal",this.stateT=0,this.goalFlash=1,this.sound.cheer(),this.sound.speak("جوووووول!",!0),this.onHud({type:"goal",side:t,score:this.score});const n=this.owner>=0?this.ents[this.owner]:null;n&&(n.anim="celebrate",n.animT=0),this.kickoffTeam=1-t}throwIn(t,n,i){this.state="restart",this.stateT=0,this.ball.x=t,this.ball.z=n,this.ball.y=.11,this.ball.vx=0,this.ball.vy=0,this.ball.vz=0,this.owner=-1,this.msg=i===0?"الكرة لك":"الكرة للخصم";const a=this.nearestOfTeam(i,t,n,!1);if(a>=0){const s=this.ents[a];s.x=t-(i===0?1:-1)*.8,s.z=n,this.owner=a}this.sound.whistle()}animAll(t){this.ents.forEach(n=>{n.anim==="dive"&&(n.animT+=t,n.animT>.9&&(n.anim="run",n.pose.roll=0,n.pose.y=0));const i=Math.hypot(n.vx,n.vz);n.gait+=t*(2.2+i*.9),n.anim==="kick"?(n.animT+=t,n.animT>.42&&(n.anim="run")):n.anim==="celebrate"&&(n.animT+=t,n.animT>2.4&&(n.anim="run")),this.poseFor(n,i)})}poseFor(t,n){const i=t.pose,a=mn(n/7.2,0,1.25);if(t.anim==="kick"){const r=t.animT/.42,o=r<.35?kp(0,-.9,r/.35):kp(-.9,1.15,(r-.35)/.65);i.thigh[1]=o,i.knee[1]=r<.35?1.5:.25,i.thigh[0]=-o*.25,i.knee[0]=.35,i.arm[0]=-.9,i.arm[1]=.7,i.armRoll[0]=.5,i.armRoll[1]=-.5,i.pelvis=.1,i.y=0,i.roll=0,i.pitch=0;return}if(t.anim==="celebrate"){const r=t.animT;i.arm[0]=-2.5,i.arm[1]=-2.5,i.armRoll[0]=.5,i.armRoll[1]=-.5,i.elbow[0]=.3,i.elbow[1]=.3,i.y=Math.abs(Math.sin(r*6))*.35,i.thigh[0]=.2,i.thigh[1]=-.2,i.knee[0]=.3,i.knee[1]=.3,i.pelvis=-.1,i.pitch=0,i.roll=0;return}const s=t.gait;i.thigh[0]=.8*Math.sin(s)*a,i.thigh[1]=.8*Math.sin(s+Math.PI)*a,i.knee[0]=mn(.25+1*Math.max(0,Math.sin(s+2.3))*a,0,1.9),i.knee[1]=mn(.25+1*Math.max(0,Math.sin(s+Math.PI+2.3))*a,0,1.9),i.foot[0]=-.2*a,i.foot[1]=-.2*a,i.arm[0]=-.75*Math.sin(s)*a-.1,i.arm[1]=-.75*Math.sin(s+Math.PI)*a-.1,i.armRoll[0]=.16+.1*a,i.armRoll[1]=-.16-.1*a,i.elbow[0]=.55+.3*a,i.elbow[1]=.55+.3*a,i.pelvis=.05+.2*a,i.y=.035*Math.abs(Math.sin(s))*a,i.head=-.05*a,i.pitch=0,i.roll=0}camUpdate(t){const n=this.ball,i=n.x+5,a=mn(n.x-14.5,-le-4,le-8),s=8.8+Math.min(3.5,Math.hypot(n.vx,n.vz)*.05),r=mn(n.z*.62,-10,10);this.cam.x=ln(this.cam.x,a,3.4,t),this.cam.y=ln(this.cam.y,s,3,t),this.cam.z=ln(this.cam.z,r,3.2,t),this.cam.tx=ln(this.cam.tx,i,4.2,t),this.cam.ty=ln(this.cam.ty,1,4,t),this.cam.tz=ln(this.cam.tz,n.z*.85,4.2,t)}camGoal(t){const n=this.ball,i=this.stateT,a=n.x>0?1:-1,s=Math.sin(i*.9)*.7,r=n.x-a*10,o=n.z+Math.sin(s)*7;this.cam.x=ln(this.cam.x,r,2.2,t),this.cam.y=ln(this.cam.y,4.6,2.2,t),this.cam.z=ln(this.cam.z,o,2.2,t),this.cam.tx=ln(this.cam.tx,n.x,5,t),this.cam.ty=ln(this.cam.ty,1.2,5,t),this.cam.tz=ln(this.cam.tz,n.z,5,t)}updateHud(t){if(this.hudT-=t,this.hudT>0)return;this.hudT=.12;const n=this.owner>=0?this.ents[this.owner]:null;this.onHud({type:"tick",clock:this.clock,duration:this.duration,score:this.score,state:this.state,msg:this.msg,ownerName:n&&n.p?n.p.name:"",ownerTeam:n?n.team:-1,controlledName:this.ents[this.controlled]&&this.ents[this.controlled].p?this.ents[this.controlled].p.name:""})}render(){const t=this.s3,n=this.canvas,i=n.clientWidth||640,a=n.clientHeight||360;if((i!==this.lastW||a!==this.lastH)&&(t.resize(i,a),this.lastW=i,this.lastH=a),this.idle){const o=performance.now()/1e3,l=Math.sin(o*.12)*4;this.cam.x=-26+l,this.cam.y=17.5,this.cam.z=24-l*.5,this.cam.tx=2,this.cam.ty=.8,this.cam.tz=-2}const s=t.camera;s.position.set(this.cam.x,this.cam.y,this.cam.z),s.lookAt(this.cam.tx,this.cam.ty,this.cam.tz);const r=i/a;s.fov=r>2.3?30:r>1.7?34:r>1.15?42:52,s.updateProjectionMatrix(),this.ents.forEach((o,l)=>{const c=o.obj;if(c){c.group.position.set(o.x,0,o.z),c.group.rotation.set(o.pose.pitch,o.yaw,o.pose.roll),c.pelvis.position.y=.92+o.pose.y,c.pelvis.rotation.x=o.pose.pelvis,c.head.rotation.x=o.pose.head;for(let h=0;h<2;h++){const p=h===0?1:-1;c.arms[h].rotation.set(o.pose.arm[h],0,p*o.pose.armRoll[h]),c.fores[h].rotation.x=o.pose.elbow[h],c.thighs[h].rotation.set(o.pose.thigh[h],0,p*o.pose.thighRoll[h]),c.shins[h].rotation.x=o.pose.knee[h],c.feet[h].rotation.x=o.pose.foot[h]}c.marker.visible=l===this.controlled&&!this.idle}}),this.ballMesh.position.set(this.ball.x,this.ball.y,this.ball.z),this.ballMesh.rotation.x=this.ball.rot,t.render()}}class Xw{constructor(){this.ctx=null,this.master=null,this.crowdGain=null,this.noise=null,this.enabled=!0,this.voiceOn=!0,this.lastSpeak=0,this.music=null}init(){if(!this.ctx)try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.9,this.master.connect(this.ctx.destination);const n=Math.floor(this.ctx.sampleRate*2),i=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=i.getChannelData(0);for(let o=0;o<n;o++)a[o]=Math.random()*2-1;this.noise=i;const s=this.ctx.createBufferSource();s.buffer=i,s.loop=!0;const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=700,r.Q.value=.6,this.crowdGain=this.ctx.createGain(),this.crowdGain.gain.value=0,s.connect(r),r.connect(this.crowdGain),this.crowdGain.connect(this.master),s.start(),this.setCrowd(.05)}catch{}}resume(){try{this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}catch{}}setCrowd(t){if(!(!this.crowdGain||!this.ctx))try{this.crowdGain.gain.setTargetAtTime(this.enabled?t:0,this.ctx.currentTime,.4)}catch{}}burst(t,n,i,a,s){if(!(!this.ctx||!this.enabled))try{const r=this.ctx.currentTime,o=this.ctx.createBufferSource();o.buffer=this.noise;const l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=t,l.Q.value=n,s&&l.frequency.exponentialRampToValueAtTime(s,r+a);const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.exponentialRampToValueAtTime(i,r+.01),c.gain.exponentialRampToValueAtTime(1e-4,r+a),o.connect(l),l.connect(c),c.connect(this.master),o.start(r),o.stop(r+a+.05)}catch{}}tone(t,n,i,a="sine",s){if(!(!this.ctx||!this.enabled))try{const r=this.ctx.currentTime,o=this.ctx.createOscillator();o.type=a,o.frequency.value=t,s&&o.frequency.exponentialRampToValueAtTime(s,r+i);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(n,r+.01),l.gain.exponentialRampToValueAtTime(1e-4,r+i),o.connect(l),l.connect(this.master),o.start(r),o.stop(r+i+.05)}catch{}}kick(t=1){this.burst(260+t*240,1.1,.26*t,.13),this.tone(120,.14*t,.1,"sine",60)}pass(){this.burst(420,1.4,.13,.08)}save(){this.burst(900,.8,.18,.12),this.tone(220,.09,.1,"triangle")}post(){this.tone(900,.2,.35,"triangle",500)}whistle(){this.tone(2350,.12,.35,"square",2100),this.tone(2600,.08,.35,"square",2400)}cheer(){this.burst(700,.5,.4,1.9,1300),this.burst(1800,.7,.16,1.6,2600),this.tone(180,.09,1.2,"sine",240)}speak(t,n=!1){if(this.voiceOn)try{const i=window.speechSynthesis;if(!i)return;const a=Date.now();if(!n&&a-this.lastSpeak<3200)return;const r=(i.getVoices?i.getVoices():[]).find(l=>(l.lang||"").toLowerCase().startsWith("ar"));if(!r)return;this.lastSpeak=a,i.cancel();const o=new SpeechSynthesisUtterance(t);o.voice=r,o.lang=r.lang,o.rate=1.06,o.pitch=1,o.volume=.95,i.speak(o)}catch{}}startMusic(){if(!(!this.ctx||this.music))try{const t=this.ctx.currentTime,n=this.ctx.createGain();n.gain.value=0,n.connect(this.master);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.value=1400,i.Q.value=.8,i.connect(n);const a=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[196,246.9,293.7]],s=[];a.forEach((l,c)=>{l.forEach(h=>{const p=this.ctx.createOscillator();p.type="triangle",p.frequency.value=h;const f=this.ctx.createGain();f.gain.value=0,p.connect(f),f.connect(i),p.start(t);const d=t+c*4;f.gain.setValueAtTime(1e-4,d),f.gain.linearRampToValueAtTime(.055,d+1.2),f.gain.linearRampToValueAtTime(1e-4,d+3.9),s.push(p)})});const r=this.ctx.createOscillator();r.type="sine",r.frequency.value=55;const o=this.ctx.createGain();o.gain.value=.05,r.connect(o),o.connect(this.master),r.start(t),n.gain.linearRampToValueAtTime(.5,t+2),this.music={g:n,oscs:s,pulse:r,filt:i}}catch{}}stopMusic(){try{if(!this.music)return;const t=this.ctx.currentTime;this.music.g.gain.linearRampToValueAtTime(1e-4,t+.6);const n=this.music;this.music=null,setTimeout(()=>{try{n.oscs.forEach(i=>i.stop()),n.pulse.stop()}catch{}},800)}catch{}}setEnabled(t){this.enabled=t;try{this.master&&this.ctx&&this.master.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.1)}catch{}}}const b_=["#f2cba4","#e3b389","#cf9765","#a9713f","#7d4a2b"],A_=["#171008","#2c1a0d","#5c3a1e","#c8a35b","#0b0b0b"],Ww=[["messi","Messi","RW",93,86,93,94,96,38,66,"الأرجنتين",10,0,1,"miami"],["ronaldo","Ronaldo","ST",92,88,95,82,88,35,78,"البرتغال",7,1,0,"nassr"],["mbappe","Mbappé","ST",92,97,90,80,92,36,76,"فرنسا",9,3,0,"madrid"],["haaland","Haaland","ST",91,89,94,66,78,45,92,"النرويج",9,0,2,"city"],["salah","Salah","RW",90,92,88,85,91,45,74,"مصر",11,2,0,"liverpool"],["vinicius","Vinícius Jr","LW",90,96,86,80,94,34,70,"البرازيل",7,3,0,"madrid"],["debruyne","De Bruyne","AM",90,76,88,96,86,62,78,"بلجيكا",17,0,2,"napoli"],["bellingham","Bellingham","CM",89,84,85,86,88,76,86,"إنجلترا",5,2,1,"madrid"],["rodri","Rodri","DM",89,74,78,89,84,90,88,"إسبانيا",16,1,1,"city"],["vandijk","Van Dijk","CB",88,78,62,76,72,93,94,"هولندا",4,2,1,"liverpool"],["courtois","Courtois","GK",89,60,40,66,52,92,88,"بلجيكا",1,0,2,"madrid"],["alisson","Alisson","GK",88,62,38,72,54,91,86,"البرازيل",1,0,2,"liverpool"],["kane","Kane","ST",89,72,93,86,82,48,86,"إنجلترا",9,0,2,"bayern"],["lewa","Lewandowski","ST",88,76,92,80,84,42,84,"بولندا",9,0,2,"barca"],["kimmich","Kimmich","DM",87,78,76,90,82,84,76,"ألمانيا",6,0,1,"bayern"],["modric","Modrić","CM",87,72,78,92,88,68,66,"كرواتيا",10,0,2,"milan"],["valverde","Valverde","CM",87,88,84,84,82,78,88,"أوروغواي",15,1,1,"madrid"],["saka","Saka","RW",87,90,84,84,88,48,68,"إنجلترا",7,4,0,"arsenal"],["wirtz","Wirtz","AM",87,84,82,89,90,52,66,"ألمانيا",10,0,1,"liverpool"],["musiala","Musiala","AM",87,90,80,82,92,44,62,"ألمانيا",42,4,0,"bayern"],["yamal","Lamine Yamal","RW",86,92,82,84,91,40,60,"إسبانيا",19,2,0,"barca"],["foden","Foden","LW",86,88,84,85,89,50,62,"إنجلترا",47,0,3,"city"],["osimhen","Osimhen","ST",86,94,88,64,78,38,88,"نيجيريا",9,4,0,"galatasaray"],["hakimi","Hakimi","RB",86,94,74,82,84,76,76,"المغرب",2,3,1,"psg"],["diaz","Luis Díaz","LW",86,92,84,76,90,44,70,"كولومبيا",7,4,0,"bayern"],["marquinhos","Marquinhos","CB",86,82,58,78,74,89,84,"البرازيل",5,3,1,"psg"],["rudiger","Rüdiger","CB",86,84,54,72,70,90,92,"ألمانيا",22,4,0,"madrid"],["alaba","Alaba","CB",85,82,70,84,78,85,78,"النمسا",4,3,0,"madrid"],["neuer","Neuer","GK",87,66,44,76,60,89,84,"ألمانيا",1,0,2,"bayern"],["oblak","Oblak","GK",88,58,36,64,50,92,84,"سلوفينيا",13,0,1,"atleti"],["son","Son Heung-min","LW",86,88,87,82,86,46,70,"كوريا",7,0,0,"spurs"],["kvaratskhelia","Kvaratskhelia","LW",86,90,80,80,92,42,68,"جورجيا",77,1,1,"psg"],["pedri","Pedri","CM",86,80,76,90,89,66,62,"إسبانيا",8,1,1,"barca"],["gavi","Gavi","CM",84,82,74,84,84,74,76,"إسبانيا",6,1,1,"barca"],["tchouameni","Tchouaméni","DM",85,78,70,82,76,88,88,"فرنسا",8,4,0,"madrid"],["camavinga","Camavinga","CM",84,86,72,82,84,80,80,"فرنسا",25,4,0,"madrid"],["trent","Alexander-Arnold","RB",85,82,76,92,82,74,72,"إنجلترا",66,2,1,"madrid"],["robertson","Robertson","LB",84,88,70,86,78,82,80,"اسكتلندا",26,0,2,"liverpool"],["cancelo","Cancelo","LB",84,86,74,86,84,76,72,"البرتغال",20,2,1,"hilal"],["zidane","Zidane","AM",92,78,86,94,95,56,82,"فرنسا",5,0,2,"madrid"],["vanbasten","Van Basten","ST",91,80,94,80,86,40,86,"هولندا",9,0,3,"milan"],["delpiero","Del Piero","AM",90,82,90,88,90,44,70,"إيطاليا",10,0,1,"juve"],["maldini","Maldini","CB",90,82,50,78,76,95,90,"إيطاليا",3,0,1,"milan"],["gerrard","Gerrard","CM",89,80,88,90,84,82,86,"إنجلترا",8,0,2,"liverpool"],["drogba","Drogba","ST",88,86,90,74,80,42,92,"كوت ديفوار",11,4,0,"chelsea"],["sneijder","Sneijder","AM",87,76,84,90,86,60,70,"هولندا",10,0,3,"ajax"],["buffon","Buffon","GK",89,56,34,68,52,93,86,"إيطاليا",1,0,1,"juve"],["etoo","Eto'o","ST",89,92,90,74,84,40,84,"الكاميرون",9,4,0,"barca"]],dl=Ww.map(e=>({id:e[0],name:e[1],pos:e[2],rating:e[3],pace:e[4],shot:e[5],pass:e[6],drib:e[7],def:e[8],phys:e[9],nation:e[10],num:e[11],skin:b_[e[12]%b_.length],hair:A_[e[13]%A_.length],club:e[14]||"ahly"})),Os=e=>dl.find(t=>t.id===e),qw=[{id:"starter",name:"باقة البداية",sub:"٣ لاعبين للانطلاق",price:500,count:3,minR:78,maxR:87,star:1,c1:"#1d4ed8",c2:"#0b1a3a",badge:"★"},{id:"potw",name:"لاعب الأسبوع",sub:"لاعب واحد قوي",price:2500,count:1,minR:86,maxR:92,star:3,c1:"#0f766e",c2:"#05201d",badge:"POTW"},{id:"gold",name:"باقة النجوم",sub:"٥ لاعبين ٨٥+",price:4e3,count:5,minR:85,maxR:89,star:2,c1:"#b8860b",c2:"#2a1c05",badge:"★★"},{id:"black",name:"باقة النخبة",sub:"لاعب ٨٨+ مضمون",price:12e3,count:3,minR:87,maxR:91,star:3,c1:"#4b5563",c2:"#0d1117",badge:"★★★"},{id:"legends",name:"باقة الأساطير",sub:"أسطورة ٩٠+ مضمونة",price:25e3,count:2,minR:89,maxR:93,star:4,c1:"#7c3aed",c2:"#1a0b33",badge:"★★★★"},{id:"icon",name:"باقة الأيقونات",sub:"أفضل ما في اللعبة",price:6e4,count:3,minR:90,maxR:93,star:5,c1:"#c2410c",c2:"#2a0d02",badge:"★★★★★"}],Qo=[{id:"433",name:"٤-٣-٣",slots:[{pos:"GK",x:-.94,z:0},{pos:"LB",x:-.56,z:-.76},{pos:"CB",x:-.64,z:-.26},{pos:"CB",x:-.64,z:.26},{pos:"RB",x:-.56,z:.76},{pos:"DM",x:-.26,z:0},{pos:"CM",x:-.14,z:-.44},{pos:"CM",x:-.14,z:.44},{pos:"LW",x:.34,z:-.78},{pos:"ST",x:.46,z:0},{pos:"RW",x:.34,z:.78}]},{id:"4231",name:"٤-٢-٣-١",slots:[{pos:"GK",x:-.94,z:0},{pos:"LB",x:-.56,z:-.76},{pos:"CB",x:-.64,z:-.26},{pos:"CB",x:-.64,z:.26},{pos:"RB",x:-.56,z:.76},{pos:"DM",x:-.3,z:-.22},{pos:"DM",x:-.3,z:.22},{pos:"LW",x:.16,z:-.74},{pos:"AM",x:.14,z:0},{pos:"RW",x:.16,z:.74},{pos:"ST",x:.46,z:0}]},{id:"352",name:"٣-٥-٢",slots:[{pos:"GK",x:-.94,z:0},{pos:"CB",x:-.62,z:-.46},{pos:"CB",x:-.68,z:0},{pos:"CB",x:-.62,z:.46},{pos:"LB",x:-.2,z:-.86},{pos:"CM",x:-.16,z:-.3},{pos:"DM",x:-.12,z:0},{pos:"CM",x:-.16,z:.3},{pos:"RB",x:-.2,z:.86},{pos:"ST",x:.44,z:-.24},{pos:"ST",x:.44,z:.24}]},{id:"442",name:"٤-٤-٢",slots:[{pos:"GK",x:-.94,z:0},{pos:"LB",x:-.56,z:-.78},{pos:"CB",x:-.64,z:-.26},{pos:"CB",x:-.64,z:.26},{pos:"RB",x:-.56,z:.78},{pos:"LW",x:0,z:-.82},{pos:"CM",x:-.12,z:-.26},{pos:"CM",x:-.12,z:.26},{pos:"RW",x:0,z:.82},{pos:"ST",x:.42,z:-.2},{pos:"ST",x:.42,z:.2}]}],Yw={GK:["GK"],CB:["CB","LB","RB","DM"],LB:["LB","CB","LW","DM"],RB:["RB","CB","RW","DM"],DM:["DM","CM","CB"],CM:["CM","DM","AM"],AM:["AM","CM","LW","RW","ST"],LW:["LW","RW","AM","ST"],RW:["RW","LW","AM","ST"],ST:["ST","AM","LW","RW"]};function pl(e,t){return e===t?1:(Yw[t]||[]).includes(e)?.72:t==="GK"||e==="GK"?.1:.4}const Zw=e=>Math.max(0,Math.min(1,e));function Kw(e,t){const n=e.filter(Boolean);if(!n.length)return{chem:0,rating:0};let i=0,a=0,s=0;const r={};n.forEach((h,p)=>{i+=pl(h.pos,t.slots[p]?.pos||h.pos),a+=h.rating,r[h.nation]=(r[h.nation]||0)+1,s++});const o=Object.values(r).reduce((h,p)=>h+Math.max(0,p-1),0),l=Zw(o/4),c=i/s;return{chem:Math.round((c*.68+l*.32)*100),rating:Math.round(a/s)}}const R_=[{name:"ريال مدريد",kitId:"madrid",shirt:"#f4f5f8",shorts:"#f4f5f8",sock:"#f4f5f8"},{name:"مانشستر سيتي",kitId:"city",shirt:"#6cabdd",shorts:"#1c2c5b",sock:"#6cabdd"},{name:"ليفربول",kitId:"liverpool",shirt:"#c8102e",shorts:"#c8102e",sock:"#c8102e"},{name:"بايرن ميونخ",kitId:"bayern",shirt:"#dc052d",shorts:"#dc052d",sock:"#dc052d"},{name:"باريس سان جيرمان",kitId:"psg",shirt:"#004170",shorts:"#004170",sock:"#004170"},{name:"إنتر ميلان",kitId:"inter",shirt:"#0068a8",shorts:"#111111",sock:"#111111"},{name:"الأهلي المصري",kitId:"ahly",shirt:"#c8102e",shorts:"#f4f5f8",sock:"#c8102e"},{name:"الهلال",kitId:"hilal",shirt:"#0b6ec7",shorts:"#0b6ec7",sock:"#ffffff"}];function Hh(e,t,n){const i=dl.filter(r=>r.rating>=e&&r.rating<=t),a=[],s=new Set;for(;a.length<n&&i.length;){const r=i[Math.random()*i.length|0];s.has(r.id)&&i.length>n||(s.add(r.id),a.push(r))}return a}function Qw(e,t){const n=[],i=new Set;for(let a=0;a<e.count;a++){const r=a===0?Math.max(e.minR,e.maxR-3):e.minR;let o=dl.filter(c=>c.rating>=r&&c.rating<=e.maxR&&!i.has(c.id)&&!t.has(c.id));o.length||(o=dl.filter(c=>c.rating>=r&&c.rating<=e.maxR&&!i.has(c.id))),o.length||(o=dl.filter(c=>c.rating>=e.minR&&c.rating<=e.maxR));const l=o[Math.random()*o.length|0];l&&(i.add(l.id),n.push(l))}return n}const Fy=["messi","ronaldo","salah","debruyne","vandijk","courtois","hakimi","pedri","kane","kvaratskhelia","marquinhos"];function Jw(e){const t=e.slots.map(()=>null),n=[...Fy];return e.slots.forEach((i,a)=>{let s=-1,r=-1;n.forEach((o,l)=>{const c=Os(o);if(!c)return;const h=pl(c.pos,i.pos)*100+c.rating;h>r&&(r=h,s=l)}),s>=0&&(t[a]=n[s],n.splice(s,1))}),t}const Vc={v:1,coins:5e5,owned:[...Fy],squad:Jw(Qo[0]),formation:"433",wins:0,played:0,goals:0},qp=e=>e>=91?"legend":e>=88?"black":e>=85?"gold":e>=82?"silver":"bronze",jw=e=>e>=91?"أسطوري":e>=88?"نخبة":e>=85?"ذهبي":e>=82?"فضي":"برونزي";function $w({id:e,big:t}){const n=Os(e);if(!n)return null;const i=qp(n.rating);return H.createElement("div",{className:`zv-card zv-card-${i} ${t?"zv-card-big":""}`},H.createElement("div",{className:"zv-card-shine"}),H.createElement("div",{className:"zv-card-num"},n.num),H.createElement("div",{className:"zv-card-top"},H.createElement("div",{className:"zv-card-rating"},n.rating),H.createElement("div",{className:"zv-card-pos"},n.pos)),H.createElement("div",{className:"zv-card-name"},n.name),H.createElement("div",{className:"zv-card-club"},H.createElement("img",{src:By(n.club),alt:""}),H.createElement("span",null,n.nation)),t&&H.createElement("div",{className:"zv-card-stats"},[["سرعة",n.pace],["تسديد",n.shot],["تمرير",n.pass],["مهارة",n.drib],["دفاع",n.def],["قوة",n.phys]].map(([a,s])=>H.createElement("div",{key:a,className:"zv-stat"},H.createElement("span",null,a),H.createElement("b",null,s)))))}function tN(e,t){const[n,i]=H.useState(()=>{try{const o=window.localStorage.getItem(e);if(o)return{...t,...JSON.parse(o)}}catch{}return t}),[a,s]=H.useState(!1),r=H.useCallback(o=>{i(l=>{const c=typeof o=="function"?o(l):o;try{window.localStorage.setItem(e,JSON.stringify(c)),s(!0)}catch{s(!1)}return c})},[e]);return[n,r,{ready:!0,message:a?"تقدمك محفوظ على المتصفح ده":"التقدم بيفضل ما دام الصفحة مفتوحة"}]}function kc({n:e}){return H.createElement("span",{className:"zv-coin"},H.createElement("i",null,"◈"),Number(e||0).toLocaleString("en-US"))}function eN(){const[e,t,n]=tN("zv-football.v1",Vc),[i,a]=Oe.useState("home"),[s,r]=Oe.useState({clock:0,score:[0,0],state:"idle"}),[o,l]=Oe.useState(null),[c,h]=Oe.useState(null),[p,f]=Oe.useState(null),[d,_]=Oe.useState(null),[M,g]=Oe.useState(""),[u,m]=Oe.useState(!0),[S,x]=Oe.useState({x:0,y:0,on:!1}),[b,A]=Oe.useState(""),v=Oe.useRef(null),T=Oe.useRef(null),D=Oe.useRef(null),C=Oe.useRef(null),z=Oe.useRef(null),I=Oe.useRef(!1),X=Oe.useRef(e);X.current=e;const w=e||Vc,B=Qo.find(F=>F.id===w.formation)||Qo[0],L=(w.squad||[]).map(F=>F?Os(F):null),{chem:U,rating:Y}=Kw(L,B);Oe.useEffect(()=>{if(!v.current)return;let F="scene";try{const ct=Gw(v.current);T.current=ct,F="sound";const ut=new Xw;D.current=ut,F="match";const _t=new T_(ct,v.current,ut,{name:"ZV FC",kits:{shirt:[.85,.13,.16],shorts:[.95,.95,.97],sock:[.85,.13,.16],number:[1,1,1]},players:Hh(84,90,7)},{name:"الخصم",kits:{shirt:[.12,.3,.75],shorts:[.1,.12,.25],sock:[.12,.3,.75],number:[1,1,1]},players:Hh(84,90,7)});_t.idle=!0,C.current=_t,F="start",_t.start(),window.__zv=_t}catch(ct){try{console.error("ZV boot failed at",F,ct&&ct.stack)}catch{}g("الرسم 3D مش شغال هنا ("+F+"): "+String(ct&&(ct.message||ct)||""))}return()=>{try{C.current?.stop()}catch{}}},[]),Oe.useEffect(()=>{const F={},ct=()=>{const Pt=(F.arrowright||F.d?1:0)-(F.arrowleft||F.a?1:0),Ut=(F.arrowup||F.w?1:0)-(F.arrowdown||F.s?1:0);C.current?.setInput({ix:Pt,iz:Ut,sprint:!!F.shift})},ut=Pt=>{const Ut=Pt.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(Ut)&&Pt.preventDefault(),F[Ut]=!0,Ut==="j"&&C.current?.setInput({pass:!0}),Ut==="k"&&C.current?.setInput({shoot:!0}),Ut===" "&&C.current?.setInput({sw:!0}),ct()},_t=Pt=>{F[Pt.key.toLowerCase()]=!1,ct()};return window.addEventListener("keydown",ut),window.addEventListener("keyup",_t),()=>{window.removeEventListener("keydown",ut),window.removeEventListener("keyup",_t)}},[]);const G=Oe.useCallback(F=>{const ct=F.score[0],ut=F.score[1],_t=ct>ut,Pt=ct===ut,Ut=_t?9e3:Pt?5e3:3e3;h({myScore:ct,opp:ut,win:_t,draw:Pt,reward:Ut}),t(Zt=>({...Zt,coins:Zt.coins+Ut,played:Zt.played+1,wins:Zt.wins+(_t?1:0),goals:Zt.goals+ct}));try{C.current?.stop()}catch{}C.current=null},[t]),K=Oe.useCallback(F=>{if(F.type==="end"){G(F);return}if(F.type==="goal"){f({side:F.side}),setTimeout(()=>f(null),2600);return}r(F)},[G]),at=()=>{const F=T.current;if(!F)return;D.current?.init(),D.current?.resume(),D.current?.stopMusic();const ct=R_[Math.random()*R_.length|0],ut=(X.current?.squad||Vc.squad).map(Wt=>Wt?Os(Wt):null).filter(Boolean),_t=(X.current?.owned||Vc.owned).map(Wt=>Os(Wt)).filter(Boolean),Pt=ut.length>=7?ut:_t,Ut=Wt=>Pt.filter(Wt),Zt=Wt=>[...Wt].sort((Lt,Ft)=>Ft.rating-Lt.rating),Kt=Ut(Wt=>Wt.pos==="GK"),Ie=Ut(Wt=>["CB","LB","RB"].includes(Wt.pos)),Se=Ut(Wt=>["DM","CM","AM"].includes(Wt.pos)),ke=Ut(Wt=>["ST","LW","RW"].includes(Wt.pos)),je=[Zt(Kt)[0],Zt(Ie)[0],Zt(Ie)[1],Zt(Se)[0],Zt(Se)[1],Zt(ke)[0],Zt(ke)[1]].filter(Boolean),dn=Zt(Pt).filter(Wt=>!je.includes(Wt));for(;je.length<7&&dn.length;)je.push(dn.shift());const P=Math.round(Pt.reduce((Wt,Lt)=>Wt+Lt.rating,0)/Math.max(1,Pt.length)),Gn=Hh(P-5,P+5,7),Re={name:"ZV FC",kits:{shirt:[.82,.11,.15],shorts:[.96,.96,.98],sock:[.82,.11,.15],number:[1,1,1]},players:je},Ce={name:ct.name,kitId:ct.kitId,kits:{shirt:Gh(ct.shirt),shorts:Gh(ct.shorts),sock:Gh(ct.sock),number:[1,1,1]},players:Gn};try{C.current?.stop()}catch{}const ht=new T_(F,v.current,D.current,Re,Ce);ht.onHud=K,ht.idle=!1,C.current=ht,h(null),r({clock:0,score:[0,0],state:"kickoff"}),a("match"),A(""),ht.start(),window.__zv=ht,D.current?.whistle()},Mt=F=>{const ut=F.currentTarget.getBoundingClientRect(),_t=ut.left+ut.width/2,Pt=ut.top+ut.height/2;let Ut=F.clientX-_t,Zt=F.clientY-Pt;const Kt=ut.width*.42,Ie=Math.hypot(Ut,Zt);Ie>Kt&&(Ut=Ut/Ie*Kt,Zt=Zt/Ie*Kt);const Se=Ut/Kt,ke=Zt/Kt;x({x:Se,y:ke,on:!0}),C.current?.setInput({ix:Se,iz:-ke,sprint:I.current})},zt=F=>{try{F.currentTarget.setPointerCapture(F.pointerId)}catch{}Mt(F)},Q=()=>{x({x:0,y:0,on:!1}),C.current?.setInput({ix:0,iz:0})},tt=F=>{if(w.coins<F.price){A("الكوينز مش كافية"),setTimeout(()=>A(""),1800);return}D.current?.init();const ct=new Set(w.owned),ut=Qw(F,ct);t(_t=>({..._t,coins:_t.coins-F.price,owned:[..._t.owned,...ut.map(Pt=>Pt.id)]})),l({pack:F,list:ut,i:0,stage:0}),D.current?.cheer(),setTimeout(()=>l(_t=>_t&&{..._t,stage:1}),700),setTimeout(()=>l(_t=>_t&&{..._t,stage:2}),1250)},st=(F,ct)=>{t(ut=>{const _t=[...ut.squad||[]],Pt=_t.indexOf(ct);return Pt>=0&&Pt!==F&&(_t[Pt]=_t[F]||null),_t[F]=ct,{...ut,squad:_t}}),_(null)},bt=()=>{const F=(w.owned||[]).map(_t=>Os(_t)).filter(Boolean),ct=B.slots.map(()=>null),ut=new Set;B.slots.forEach((_t,Pt)=>{let Ut=null,Zt=-1e9;F.forEach(Kt=>{if(ut.has(Kt.id))return;const Ie=pl(Kt.pos,_t.pos)*200+Kt.rating;Ie>Zt&&(Zt=Ie,Ut=Kt)}),Ut&&(ct[Pt]=Ut.id,ut.add(Ut.id))}),t(_t=>({..._t,squad:ct}))},rt=F=>{t(ct=>{const ut=ct.squad||[],_t=Qo.find(Pt=>Pt.id===F).slots.map((Pt,Ut)=>ut[Ut]||null);return{...ct,formation:F,squad:_t}})},At=(w.owned||[]).map(F=>Os(F)).filter(Boolean),Ht=Oe.useMemo(()=>{const F=Math.min(s.clock||0,180),ct=Math.floor(F/180*90),ut=Math.floor(F/180*90%1*60);return`${String(ct).padStart(2,"0")}:${String(ut).padStart(2,"0")}`},[s.clock]);return H.createElement("div",{className:"zv-wrap"},H.createElement("div",{className:"zv-stage",ref:z,dir:"rtl",onPointerDown:()=>{const F=D.current;F&&(F.init(),F.resume(),i!=="match"&&F.startMusic())}},H.createElement("canvas",{ref:v,className:"zv-canvas"}),H.createElement("div",{className:"zv-vig"}),M&&H.createElement("div",{className:"zv-err"},M),i==="home"&&!o&&!c&&H.createElement("div",{className:"zv-layer zv-home"},H.createElement("div",{className:"zv-topbar"},H.createElement("div",{className:"zv-logo"},"ZV",H.createElement("span",null,"FOOTBALL")),H.createElement("div",{className:"zv-topright"},H.createElement(kc,{n:w.coins}),H.createElement("button",{className:`zv-icon ${u?"":"off"}`,onClick:()=>{m(!u),D.current?.setEnabled(!u)}},u?"🔊":"🔇"))),H.createElement("div",{className:"zv-hero"},H.createElement("div",{className:"zv-hero-badge"},"الدوري العالمي"),H.createElement("h1",null,"ZV ",H.createElement("b",null,"FOOTBALL")),H.createElement("p",null,"اجمع النجوم، ابني تشكيلتك، والعب ماتشات 3D."),H.createElement("div",{className:"zv-actions"},H.createElement("button",{className:"zv-btn zv-btn-gold",onClick:()=>{D.current?.init(),at()}},"العب ماتش"),H.createElement("button",{className:"zv-btn",onClick:()=>a("store")},"افتح بكج"),H.createElement("button",{className:"zv-btn",onClick:()=>a("squad")},"التشكيلة"))),H.createElement("div",{className:"zv-home-stats"},H.createElement("div",null,H.createElement("b",null,Y),H.createElement("span",null,"تقييم الفريق")),H.createElement("div",null,H.createElement("b",null,U),H.createElement("span",null,"الانسجام")),H.createElement("div",null,H.createElement("b",null,w.wins,"/",w.played),H.createElement("span",null,"فوز/ماتش")),H.createElement("div",null,H.createElement("b",null,At.length),H.createElement("span",null,"لاعب"))),H.createElement("div",{className:"zv-nav"},H.createElement("button",{className:"on",onClick:()=>a("home")},"الرئيسية"),H.createElement("button",{onClick:()=>a("store")},"البكجات"),H.createElement("button",{onClick:()=>a("squad")},"التشكيلة"),H.createElement("button",{onClick:()=>{D.current?.init(),at()}},"ماتش"))),i==="store"&&!o&&!c&&H.createElement("div",{className:"zv-layer zv-panel"},H.createElement("div",{className:"zv-topbar"},H.createElement("button",{className:"zv-back",onClick:()=>a("home")},"‹"),H.createElement("div",{className:"zv-title"},"متجر البكجات"),H.createElement(kc,{n:w.coins})),b&&H.createElement("div",{className:"zv-hint"},b),H.createElement("div",{className:"zv-packs"},qw.map(F=>H.createElement("div",{key:F.id,className:"zv-pack",style:{background:`linear-gradient(160deg, ${F.c1}, ${F.c2})`}},H.createElement("div",{className:"zv-pack-badge"},F.badge),H.createElement("div",{className:"zv-pack-name"},F.name),H.createElement("div",{className:"zv-pack-sub"},F.sub),H.createElement("div",{className:"zv-pack-stars"},"★".repeat(F.star)),H.createElement("button",{className:"zv-pack-open",onClick:()=>tt(F),disabled:w.coins<F.price},H.createElement(kc,{n:F.price}))))),H.createElement("div",{className:"zv-nav"},H.createElement("button",{onClick:()=>a("home")},"الرئيسية"),H.createElement("button",{className:"on",onClick:()=>a("store")},"البكجات"),H.createElement("button",{onClick:()=>a("squad")},"التشكيلة"),H.createElement("button",{onClick:()=>{D.current?.init(),at()}},"ماتش"))),i==="squad"&&!o&&!c&&H.createElement("div",{className:"zv-layer zv-panel"},H.createElement("div",{className:"zv-topbar"},H.createElement("button",{className:"zv-back",onClick:()=>a("home")},"‹"),H.createElement("div",{className:"zv-title"},"التشكيلة والخطط"),H.createElement("div",{className:"zv-squadmeta"},H.createElement("span",null,"تقييم ",H.createElement("b",null,Y)),H.createElement("span",null,"انسجام ",H.createElement("b",null,U)))),H.createElement("div",{className:"zv-squad"},H.createElement("div",{className:"zv-pitch"},H.createElement("div",{className:"zv-pitch-lines"}),B.slots.map((F,ct)=>{const ut=L[ct];return H.createElement("button",{key:ct,className:`zv-slot ${ut?"filled":""}`,style:{left:`${(F.z+1)/2*100}%`,top:`${(1-(F.x+1)/2)*100}%`},onClick:()=>_(ct)},ut?H.createElement(H.Fragment,null,H.createElement("b",null,ut.rating),H.createElement("span",null,ut.name.split(" ")[0])):H.createElement(H.Fragment,null,H.createElement("b",null,"+"),H.createElement("span",null,F.pos)))})),H.createElement("div",{className:"zv-squadside"},H.createElement("div",{className:"zv-formations"},Qo.map(F=>H.createElement("button",{key:F.id,className:F.id===B.id?"on":"",onClick:()=>rt(F.id)},F.name))),H.createElement("button",{className:"zv-btn zv-btn-small",onClick:bt},"تشكيلة تلقائية"),H.createElement("div",{className:"zv-owned"},At.map(F=>H.createElement("div",{key:F.id,className:`zv-owner zv-t-${qp(F.rating)}`},H.createElement("b",null,F.rating),H.createElement("img",{src:By(F.club),alt:""}),H.createElement("span",null,F.name),H.createElement("i",null,F.pos)))))),H.createElement("div",{className:"zv-nav"},H.createElement("button",{onClick:()=>a("home")},"الرئيسية"),H.createElement("button",{onClick:()=>a("store")},"البكجات"),H.createElement("button",{className:"on",onClick:()=>a("squad")},"التشكيلة"),H.createElement("button",{onClick:()=>{D.current?.init(),at()}},"ماتش"))),i==="match"&&H.createElement("div",{className:"zv-layer zv-match"},H.createElement("div",{className:"zv-score"},H.createElement("div",{className:"zv-score-team"},H.createElement("span",null,"ZV FC"),H.createElement("b",null,s.score?s.score[0]:0)),H.createElement("div",{className:"zv-score-clock"},Ht),H.createElement("div",{className:"zv-score-team"},H.createElement("b",null,s.score?s.score[1]:0),H.createElement("span",null,"الخصم"))),H.createElement("div",{className:"zv-ticker"},s.msg||s.ownerName||""),H.createElement("button",{className:"zv-pause",onClick:()=>{const F=s.score||[0,0];try{C.current?.stop()}catch{}C.current=null,h({myScore:F[0],opp:F[1],win:F[0]>F[1],draw:F[0]===F[1],reward:0,quit:!0})}},"إيقاف"),p&&H.createElement("div",{className:"zv-goal"},"GOAL",H.createElement("small",null,p.side===0?"ZV FC":"الخصم")),H.createElement("div",{className:"zv-controls"},H.createElement("div",{className:"zv-joy",onPointerDown:zt,onPointerMove:F=>{(F.buttons||F.pressure)&&Mt(F)},onPointerUp:Q,onPointerCancel:Q},H.createElement("div",{className:"zv-joy-ring"}),H.createElement("div",{className:"zv-joy-dot",style:{transform:`translate(${S.x*46}%, ${S.y*46}%)`}})),H.createElement("div",{className:"zv-buttons"},H.createElement("button",{className:"zv-b zv-b-pass",onPointerDown:()=>C.current?.setInput({pass:!0})},"تمرير"),H.createElement("button",{className:"zv-b zv-b-shoot",onPointerDown:()=>C.current?.setInput({shoot:!0})},"تسديد"),H.createElement("button",{className:"zv-b zv-b-sprint",onPointerDown:()=>{I.current=!0,C.current?.setInput({sprint:!0})},onPointerUp:()=>{I.current=!1,C.current?.setInput({sprint:!1})}},"سرعة"),H.createElement("button",{className:"zv-b zv-b-sw",onPointerDown:()=>C.current?.setInput({sw:!0})},"تبديل")))),o&&H.createElement("div",{className:"zv-walkout"},H.createElement("div",{className:"zv-rays"}),H.createElement("div",{className:`zv-walkcard ${o.stage>=1?"in":""} ${o.stage>=2?"full":""}`},H.createElement($w,{id:o.list[o.i]?.id,big:!0}),H.createElement("div",{className:"zv-walktier"},jw(o.list[o.i]?.rating||80))),H.createElement("div",{className:"zv-walkfoot"},H.createElement("span",null,o.i+1," / ",o.list.length),H.createElement("button",{className:"zv-btn zv-btn-gold",onClick:()=>{o.i+1<o.list.length?l({...o,i:o.i+1,stage:2}):l(null)}},o.i+1<o.list.length?"التالي":"تم"))),c&&H.createElement("div",{className:"zv-result"},H.createElement("div",{className:"zv-result-card"},H.createElement("div",{className:"zv-result-title"},c.quit?"خرجت من الماتش":c.win?"فوز!":c.draw?"تعادل":"خسارة"),H.createElement("div",{className:"zv-result-score"},H.createElement("b",null,c.myScore),H.createElement("span",null,"-"),H.createElement("b",null,c.opp)),!c.quit&&H.createElement("div",{className:"zv-result-reward"},"+",H.createElement(kc,{n:c.reward})),H.createElement("div",{className:"zv-result-btns"},H.createElement("button",{className:"zv-btn zv-btn-gold",onClick:()=>{h(null),at()}},"ماتش تاني"),H.createElement("button",{className:"zv-btn",onClick:()=>{h(null),a("home")}},"الرئيسية")))),d!==null&&H.createElement("div",{className:"zv-picker",onClick:()=>_(null)},H.createElement("div",{className:"zv-picker-inner",onClick:F=>F.stopPropagation()},H.createElement("div",{className:"zv-picker-head"},"اختار لاعب لمركز ",B.slots[d]?.pos),H.createElement("div",{className:"zv-picker-list"},[...At].sort((F,ct)=>pl(ct.pos,B.slots[d].pos)*200+ct.rating-(pl(F.pos,B.slots[d].pos)*200+F.rating)).map(F=>H.createElement("button",{key:F.id,className:`zv-owner zv-t-${qp(F.rating)}`,onClick:()=>st(d,F.id)},H.createElement("b",null,F.rating),H.createElement("span",null,F.name),H.createElement("i",null,F.pos))))))),H.createElement("div",{className:"zv-status"},n&&n.ready?n.message||"تقدمك محفوظ على الجهاز":"جاري تجهيز الحفظ…"))}function Gh(e){const t=e.replace("#","");return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255]}function nN(){return H.createElement("div",{className:"zv-page"},H.createElement(eN,null))}xb.createRoot(document.getElementById("root")).render(H.createElement(nN,null));
